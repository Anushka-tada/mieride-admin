// src/call/twilio-voice.tsx
import { Device, type Call } from '@twilio/voice-sdk';
import { Mic, MicOff, Phone, Video, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { cn } from '@/utils/cn';

import { fetchTwilioToken } from './call.api';
import { useCallStore, type ActiveCall } from './call-store';

type TwilioStatus = 'connecting' | 'ringing' | 'connected' | 'ended' | 'error';

/* ────────────────────── Mount wrapper ────────────────────── */

export function TwilioVoiceMount() {
  const activeCall = useCallStore((s) => s.activeCall);
  const endCall = useCallStore((s) => s.endCall);
  if (!activeCall) return null;
  return <TwilioVoice call={activeCall} onClose={endCall} />;
}

/* ────────────────────── Main component ────────────────────── */

interface TwilioVoiceProps {
  call: ActiveCall;
  onClose: () => void;
}

export function TwilioVoice({ call, onClose }: TwilioVoiceProps) {
  const [status, setStatus] = useState<TwilioStatus>('connecting');
  const [seconds, setSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [speakerOn, setSpeakerOn] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);

  const deviceRef = useRef<Device | null>(null);
  const callRef = useRef<Call | null>(null);
  const timerRef = useRef<number | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ dragging: false, offsetX: 0, offsetY: 0 });

  /* ───── timer ───── */

  const startTimer = () => {
    stopTimer();
    setSeconds(0);
    timerRef.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
  };

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  /* ───── SDK lifecycle ───── */

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    console.log('[Twilio] Setup starting for', call.phoneNumber);

    const run = async () => {
      try {
        setStatus('connecting');
        setError(null);

        const token = await fetchTwilioToken(controller.signal);
        if (cancelled) return;
        console.log('[Twilio] Token received', { length: token.length });

        const device = new Device(token, { logLevel: 1 });
        deviceRef.current = device;

        device.on('registered', () => console.log('[Twilio] Device registered'));
        device.on('unregistered', () => console.warn('[Twilio] Device unregistered'));
        device.on('error', (err) => {
          if (cancelled) return;
          console.error('[Twilio] Device error', err);
          setError(err?.message ?? 'Twilio device error');
          setStatus('error');
          stopTimer();
        });

        await device.register();
        if (cancelled) {
          try { device.destroy(); } catch { /* ignore */ }
          return;
        }
        console.log('[Twilio] Device registered, connecting call...');

        const outbound = await device.connect({ params: { To: call.phoneNumber } });
        callRef.current = outbound;
        console.log('[Twilio] Call object created', {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          callSid: (outbound as any)?.parameters?.CallSid,
        });

        outbound.on('ringing', () => {
          console.log('[Twilio] ringing');
          setStatus('ringing');
        });
        outbound.on('accept', () => {
          console.log('[Twilio] accepted');
          setStatus('connected');
          startTimer();
        });
        outbound.on('disconnect', () => {
          console.log('[Twilio] disconnected');
          stopTimer();
          setIsMuted(false);
          callRef.current = null;
          setStatus('ended');
        });
        outbound.on('cancel', () => {
          console.log('[Twilio] canceled');
          stopTimer();
          setStatus('ended');
        });
        outbound.on('reject', () => {
          console.log('[Twilio] rejected');
          stopTimer();
          setStatus('ended');
        });
        outbound.on('error', (err) => {
          if (cancelled) return;
          console.error('[Twilio] Call error', err);
          setError(err?.message ?? 'Call failed');
          setStatus('error');
          stopTimer();
        });
      } catch (err) {
        if (cancelled || controller.signal.aborted) return;
        console.error('[Twilio] Fatal error', err);
        setError(err instanceof Error ? err.message : 'Unable to make call');
        setStatus('error');
        stopTimer();
      }
    };

    void run();

    return () => {
      cancelled = true;
      controller.abort();
      stopTimer();
      if (callRef.current) {
        try { callRef.current.disconnect(); } catch { /* ignore */ }
        callRef.current = null;
      }
      if (deviceRef.current) {
        try { deviceRef.current.destroy(); } catch { /* ignore */ }
        deviceRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [call.phoneNumber]);

  /* ───── drag handlers ───── */

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button')) return; // don't drag when clicking buttons
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    dragState.current = {
      dragging: true,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    };
    card.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.dragging) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - dragState.current.offsetX;
    const y = e.clientY - dragState.current.offsetY;
    setPosition({
      x: Math.max(0, Math.min(x, window.innerWidth - rect.width)),
      y: Math.max(0, Math.min(y, window.innerHeight - rect.height)),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragState.current.dragging = false;
    try { cardRef.current?.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
  };

  /* ───── icon actions ───── */

  const handleToggleMic = () => {
    if (!callRef.current) return;
    const next = !isMuted;
    try {
      callRef.current.mute(next);
      setIsMuted(next);
      console.log('[Twilio] Mic muted:', next);
    } catch (err) {
      console.error('[Twilio] Mute toggle failed', err);
    }
  };

  const handleToggleSpeaker = () => {
    setSpeakerOn((v) => {
      const next = !v;
      toast.info(next ? 'Speaker on' : 'Speaker off', { duration: 1200 });
      return next;
    });
  };

  const handleToggleVideo = () => {
    toast.info('Video calling is not supported on voice calls', { duration: 2000 });
  };

  const handleEnd = () => {
    if (callRef.current) {
      try { callRef.current.disconnect(); } catch { /* ignore */ }
    }
    stopTimer();
    setStatus('ended');
  };

   const handleClose = () => {
    // UI close is the priority — SDK cleanup is best-effort and can't block it.
    stopTimer();

    try { callRef.current?.disconnect(); } catch { /* ignore */ }
    try { deviceRef.current?.destroy(); } catch { /* ignore */ }

    callRef.current = null;
    deviceRef.current = null;

    // This drives unmount via the store — must always run.
    onClose();
  };

  /* ───── derived ───── */

  const initials = (call.riderName ?? '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const statusText =
    status === 'connecting'
      ? 'Calling...'
      : status === 'ringing'
        ? 'Ringing...'
        : status === 'connected'
          ? formatDuration(seconds)
          : status === 'ended'
            ? 'Call ended'
            : status === 'error'
              ? (error ?? 'Call failed')
              : '';

  const canControl =
    status === 'connecting' || status === 'ringing' || status === 'connected';

  /* ───── render ───── */

  return (
    <div
      ref={cardRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
          style={position ? { left: position.x, top: position.y } : undefined}
      className={cn(
        'fixed z-[100]',
         'pointer-events-auto', 
        !position && 'bottom-4 right-4', // ← bottom-RIGHT (sidebar se overlap nahi hoga)
        'w-[380px] max-w-[calc(100vw-30px)]',
        'cursor-grab select-none rounded-[14px] bg-[#1C1C1C] p-[12px]',
        'shadow-[0_8px_24px_rgba(0,0,0,0.35)]',
        // eslint-disable-next-line react-hooks/refs
        dragState.current.dragging && 'cursor-grabbing',
      )}
    >
          {/* Row 1 — avatar + name + status */}
      <div className="flex items-center gap-2.5">
        <Avatar className="size-[48px] shrink-0 rounded-[10px]">
          <AvatarImage src={call.riderImage ?? undefined} alt={call.riderName ?? ''} />
          <AvatarFallback className="rounded-[10px] bg-[#2E2E2E] text-[18px] font-semibold text-white">
            {initials || '--'}
          </AvatarFallback>
        </Avatar>

        <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
          <p className="truncate text-[17px] font-semibold text-white">
            {call.riderName ?? call.phoneNumber}
          </p>
          <p
            className={cn(
              'shrink-0 text-[13px] font-light tabular-nums',
              status === 'error' ? 'text-[#FF8A80]' : 'text-[#9B9B9B]',
            )}
          >
            {statusText}
          </p>
        </div>
      </div>

      {/* Row 2 — icons + end/close */}
      <div className="mt-2.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <IconButton onClick={handleToggleVideo} disabled={!canControl} label="Video">
            <Video className="size-[16px]" strokeWidth={1.8} />
          </IconButton>

          <IconButton
            onClick={handleToggleSpeaker}
            disabled={!canControl}
            active={speakerOn}
            label={speakerOn ? 'Speaker on' : 'Speaker off'}
          >
            {speakerOn ? (
              <Volume2 className="size-[16px]" strokeWidth={1.8} />
            ) : (
              <VolumeX className="size-[16px]" strokeWidth={1.8} />
            )}
          </IconButton>

          <IconButton
            onClick={handleToggleMic}
            disabled={!canControl}
            active={!isMuted}
            label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? (
              <MicOff className="size-[16px]" strokeWidth={1.8} />
            ) : (
              <Mic className="size-[16px]" strokeWidth={1.8} />
            )}
          </IconButton>
        </div>

        {canControl ? (
          <button
            type="button"
            aria-label="End call"
            onClick={handleEnd}
            className="flex h-[38px] w-[110px] items-center justify-center rounded-full bg-[#DD4132] text-white transition-colors hover:bg-[#c93a2c]"
          >
            <Phone className="size-[16px] rotate-[135deg] fill-white" strokeWidth={0} />
          </button>
        ) : (
          <button
            type="button"
            aria-label="Close"
            onClick={handleClose}
            className="flex h-[38px] w-[110px] items-center justify-center rounded-full bg-[#353535] text-[13px] font-semibold text-white transition-colors hover:bg-[#2E2E2E]"
          >
            Close
          </button>
        )}
      </div>
    </div>
  );
}

/* ────────────────────── Small pieces ────────────────────── */

function IconButton({
  onClick,
  label,
  disabled,
  active = true,
  children,
}: {
  onClick: () => void;
  label: string;
  disabled?: boolean;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex size-[42px] items-center justify-center rounded-full transition-colors',
        'bg-[#353535] text-white hover:bg-[#2E2E2E]',
        !active && 'bg-[#1C1C1C] ring-1 ring-[#353535]',
        disabled && 'cursor-not-allowed opacity-40',
      )}
    >
      {children}
    </button>
  );
}

function formatDuration(total: number): string {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}