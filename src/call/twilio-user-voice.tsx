/* eslint-disable no-empty */
// src/call/twilio-user-voice.tsx
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Device, type Call } from '@twilio/voice-sdk';
import {
  Mic, MicOff, Volume2, VolumeX, Phone, Video,
  Minimize2, Maximize2,  Mail, User as UserIcon,
   Clock, CreditCard, RotateCcw, Gift, ShoppingBag, ArrowRight
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { cn } from '@/utils/cn';
/* eslint-disable no-restricted-imports */
import { walletTransactionsQuery, riderRidesQuery } from '@/components/directory/hooks/use-directory';
import type { WalletTransaction } from '@/components/directory/apis/directory.api';
/* eslint-enable no-restricted-imports */

import { fetchTwilioToken } from './call.api';
import { useCallStore, type ActiveCall } from './call-store';

type TwilioStatus = 'connecting' | 'ringing' | 'connected' | 'ended' | 'error';

export function TwilioUserVoiceMount() {
  const activeCall = useCallStore((s) => s.activeCall);
  const endCall = useCallStore((s) => s.endCall);

  // Sirf tab mount karo jab 'view' field ho (i.e. user-directory originated calls)
  if (!activeCall || !activeCall.view) return null;

  return <TwilioUserVoice call={activeCall} onClose={endCall} />;
}

interface TwilioUserVoiceProps {
  call: ActiveCall;
  onClose: () => void;
}

interface ViewProps {
  call: ActiveCall;
  initials: string;
  statusText: string;
  status: TwilioStatus;
  canControl: boolean;
  speakerOn: boolean;
  isMuted: boolean;
  onToggleSpeaker: () => void;
  onToggleMic: () => void;
  onEnd: () => void;
  onClose: () => void;
}

export function TwilioUserVoice({ call, onClose }: TwilioUserVoiceProps) {
  const setCallView = useCallStore((s) => s.setCallView);
  const view = call.view ?? 'expanded';

  const [status, setStatus] = useState<TwilioStatus>('connecting');
  const [seconds, setSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [speakerOn, setSpeakerOn] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const deviceRef = useRef<Device | null>(null);
  const callRef = useRef<Call | null>(null);
  const timerRef = useRef<number | null>(null);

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

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    const run = async () => {
      try {
        setStatus('connecting');
        setError(null);

        const token = await fetchTwilioToken(controller.signal);
        if (cancelled) return;

        const device = new Device(token, { logLevel: 1 });
        deviceRef.current = device;
        device.on('error', (err) => {
          if (cancelled) return;
          setError(err?.message ?? 'Twilio device error');
          setStatus('error');
          stopTimer();
        });

        await device.register();
        if (cancelled) { try { device.destroy(); } catch {} return; }

        const outbound = await device.connect({ params: { To: call.phoneNumber } });
        callRef.current = outbound;

        outbound.on('ringing', () => setStatus('ringing'));
        outbound.on('accept', () => { setStatus('connected'); startTimer(); });
        outbound.on('disconnect', () => { stopTimer(); setIsMuted(false); callRef.current = null; setStatus('ended'); });
        outbound.on('cancel', () => { stopTimer(); setStatus('ended'); });
        outbound.on('reject', () => { stopTimer(); setStatus('ended'); });
        outbound.on('error', (err) => {
          if (cancelled) return;
          setError(err?.message ?? 'Call failed');
          setStatus('error');
          stopTimer();
        });
      } catch (err) {
        if (cancelled || controller.signal.aborted) return;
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
      try { callRef.current?.disconnect(); } catch {}
      try { deviceRef.current?.destroy(); } catch {}
      callRef.current = null;
      deviceRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [call.phoneNumber]);

  const handleToggleMic = () => {
    if (!callRef.current) return;
    const next = !isMuted;
    try { callRef.current.mute(next); setIsMuted(next); } catch {}
  };

  const handleEnd = () => {
    try { callRef.current?.disconnect(); } catch {}
    stopTimer();
    setStatus('ended');
  };

  const handleClose = () => {
    stopTimer();
    try { callRef.current?.disconnect(); } catch {}
    try { deviceRef.current?.destroy(); } catch {}
    callRef.current = null;
    deviceRef.current = null;
    onClose();
  };

  const initials = (call.riderName ?? '')
    .split(/\s+/).filter(Boolean).slice(0, 2)
    .map((w) => w[0]?.toUpperCase()).join('');

  const statusText =
    status === 'connecting' ? 'Calling...'
    : status === 'ringing' ? 'Ringing...'
    : status === 'connected' ? formatDuration(seconds)
    : status === 'ended' ? 'Call ended'
    : status === 'error' ? (error ?? 'Call failed')
    : '';

  const canControl = status === 'connecting' || status === 'ringing' || status === 'connected';

  const handleCopy = (text?: string) => {
    if (!text) return;
    void navigator.clipboard.writeText(text).catch(() => undefined);
  };

  const shared: ViewProps = {
    call,
    initials,
    statusText,
    status,
    canControl,
    speakerOn,
    isMuted,
    onToggleSpeaker: () => setSpeakerOn((v) => !v),
    onToggleMic: handleToggleMic,
    onEnd: handleEnd,
    onClose: handleClose,
  };

  if (view === 'compact') {
    return <CompactCard {...shared} onMaximize={() => setCallView('expanded')} />;
  }

  return (
    <ExpandedPopup
      {...shared}
      onMinimize={() => setCallView('compact')}
      onCopy={handleCopy}
    />
  );
}

/* ────────────────────── Compact card (Figma: Frame 1010112297) ────────────────────── */

function CompactCard({
  call, initials, statusText, status, canControl, speakerOn, isMuted,
  onToggleSpeaker, onToggleMic, onEnd, onClose, onMaximize,
}: ViewProps & { onMaximize: () => void }) {
  return (
    <div className="fixed bottom-4 right-4 z-[100] w-[400px] max-w-[calc(100vw-30px)]">
      {/* Maximize tab — white, card ke top-right se juda hua */}
      <div className="flex justify-end">
        <button
          type="button"
          aria-label="Maximize call"
          onClick={onMaximize}
          className="flex h-[38px] items-center gap-2.5 rounded-t-[12px] bg-white px-5 text-[15px] font-semibold text-[#1C1C1C] transition-colors hover:bg-[#F7F7F7]"
        >
          <Maximize2 className="size-[18px]" strokeWidth={2} />
          Maximize
        </button>
      </div>

      {/* Card */}
      <div className="rounded-[14px] rounded-tr-none bg-[#1C1C1C] p-3.5 text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
        {/* Row 1: avatar + name + timer */}
        <div className="flex items-center gap-3">
          <Avatar className="size-[44px] shrink-0 rounded-[8px]">
            <AvatarImage src={call.riderImage ?? undefined} alt={call.riderName ?? ''} className="object-cover" />
            <AvatarFallback className="rounded-[8px] bg-[#2E2E2E] text-[15px] font-semibold text-white">
              {initials || '--'}
            </AvatarFallback>
          </Avatar>

          <div className="flex min-w-0 flex-1 items-center">
            <p className="w-[136px] shrink-0 truncate text-[16px] font-semibold">
              {call.riderName ?? call.phoneNumber}
            </p>
            <p
              className={cn(
                'truncate text-[14px] tabular-nums',
                status === 'error' ? 'text-[#FF8A80]' : 'text-[#B5B5B5]',
              )}
            >
              {statusText}
            </p>
          </div>
        </div>

        {/* Row 2: controls + end */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Video: sirf design ke liye (voice call me video nahi hota) */}
            <IconBtn label="Video" onClick={() => undefined}>
              <Video className="size-[16px]" />
            </IconBtn>
            <IconBtn label="Speaker" onClick={onToggleSpeaker} active={speakerOn} disabled={!canControl}>
              {speakerOn ? <Volume2 className="size-[16px]" /> : <VolumeX className="size-[16px]" />}
            </IconBtn>
            <IconBtn label="Mute" onClick={onToggleMic} active={!isMuted} disabled={!canControl}>
              {isMuted ? <MicOff className="size-[16px]" /> : <Mic className="size-[16px]" />}
            </IconBtn>
          </div>

          {canControl ? (
            <button
              type="button"
              aria-label="End call"
              onClick={onEnd}
              className="flex h-[32px] w-[76px] items-center justify-center rounded-full bg-[#DD4132] text-white transition-colors hover:bg-[#c93a2c]"
            >
              <Phone className="size-[14px] rotate-[135deg] fill-white" strokeWidth={0} />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="flex h-[32px] w-[76px] items-center justify-center rounded-full bg-[#353535] text-[12px] font-semibold text-white transition-colors hover:bg-[#2E2E2E]"
            >
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ────────────────────── Expanded popup (Figma: User Call Popup - Connected) ────────────────────── */

function ExpandedPopup({
  call, initials, statusText, canControl, speakerOn, isMuted,
  onToggleSpeaker, onToggleMic, onEnd, onClose, onMinimize, onCopy,
}: ViewProps & { onMinimize: () => void; onCopy: (text?: string) => void }) {
  const [tab, setTab] = useState<'rides' | 'wallet'>('rides');

  return (
    <>
      <style>{`
        @keyframes tuv-slide-up {
          from { transform: translateY(32px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes tuv-fade-in { from { opacity: 0; } to { opacity: 1; } }
      `}</style>

      {/* Backdrop — sirf content area cover karta hai (sidebar + header chhodkar) */}
      <div
        className="fixed bottom-0 left-[240px] right-0 top-[62px] z-40 bg-black/20 backdrop-blur-sm"
        style={{ animation: 'tuv-fade-in 200ms ease-out' }}
        onClick={onMinimize}
      />

      {/* Wrapper (overflow visible taaki Minimize tab clip na ho) */}
      <div
        className="fixed bottom-0 left-[240px] right-0 top-[136px] z-50"
        style={{ animation: 'tuv-slide-up 300ms cubic-bezier(0.16,1,0.3,1)' }}
      >
        {/* Minimize tab — top right */}
        <button
          type="button"
          onClick={onMinimize}
          className="absolute -top-[35px] right-0 flex h-[35px] items-center gap-2 rounded-t-[10px] bg-[#1C1C1C] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-black"
        >
          <Minimize2 className="size-4" />
          Minimize
        </button>

        {/* Sheet */}
        <div className="flex h-full flex-col overflow-hidden bg-white">
          {/* Header bar */}
          <div className="flex shrink-0 items-center gap-8 px-5 pb-3 pt-4">
            <div className="min-w-[250px] bg-[#1C1C1C] px-4 py-1 text-white">
              <p className="text-[12px] opacity-80">User ID</p>
              <p className="text-[16px] font-bold">{call.userId ?? '--'}</p>
            </div>

            <div className="flex flex-1 items-center">
              <HeaderInfo icon={<UserIcon className="size-5" />} label="User name" value={call.riderName ?? '--'} />
              <div className="mx-6 h-12 w-px shrink-0 bg-[#E5E5E5]" />
              <HeaderInfo icon={<Mail className="size-5" />} label="Email" value={call.email ?? '--'} onCopy={() => onCopy(call.email)} />
              <div className="mx-6 h-12 w-px shrink-0 bg-[#E5E5E5]" />
              <HeaderInfo icon={<Phone className="size-5" />} label="Phone no." value={call.phoneNumber} onCopy={() => onCopy(call.phoneNumber)} />
            </div>
          </div>

          {/* Body */}
          <div className="flex min-h-0 flex-1 gap-5 px-5 pb-5 pt-2">
            {/* Left — caller card */}
            <div className="relative w-[340px] shrink-0 overflow-hidden rounded-[31px] bg-[#B8DDE0] shadow-[5.58px_5.58px_22.34px_0px_rgba(0,0,0,0.20)]">
              {call.riderImage ? (
                <img
                  src={call.riderImage}
                  alt={call.riderName ?? ''}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#B8DDE0] to-[#7FB9BF] text-[96px] font-bold text-white">
                  {initials || '--'}
                </div>
              )}

              {/* Status / timer */}
              <div className="absolute inset-x-0 top-4 px-4 text-center text-[16px] font-medium text-white drop-shadow-md">
                {statusText}
              </div>

              {/* Floating glass pill */}
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 rounded-full bg-white/20 px-3 py-2.5 backdrop-blur-sm">
                <RoundBtn label="Speaker" onClick={onToggleSpeaker} active={speakerOn} disabled={!canControl}>
                  {speakerOn ? <Volume2 className="size-[20px]" /> : <VolumeX className="size-[20px]" />}
                </RoundBtn>
                <RoundBtn label="Mute" onClick={onToggleMic} active={!isMuted} disabled={!canControl}>
                  {isMuted ? <MicOff className="size-[20px]" /> : <Mic className="size-[20px]" />}
                </RoundBtn>
                {canControl ? (
                  <button
                    type="button"
                    aria-label="End call"
                    onClick={onEnd}
                    className="flex size-[46px] items-center justify-center rounded-full bg-[#DD4132] text-white transition-colors hover:bg-[#c93a2c]"
                  >
                    <Phone className="size-[20px] rotate-[135deg] fill-white" strokeWidth={0} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex h-[46px] items-center justify-center rounded-full bg-[#353535] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2E2E2E]"
                  >
                    Close
                  </button>
                )}
              </div>
            </div>

            {/* Right — tabs + history */}
            <div className="flex min-w-0 flex-1 flex-col rounded-[20px] border border-[#E5E5E5] bg-white p-3">
              {/* Tab toggle */}
              <div className="mb-3 flex shrink-0 rounded-full bg-[#F7F7F7] p-[3px]">
                <TabBtn active={tab === 'rides'} onClick={() => setTab('rides')}>Ride History</TabBtn>
                <TabBtn active={tab === 'wallet'} onClick={() => setTab('wallet')}>Wallet History</TabBtn>
              </div>

              {/* Scrollable list */}
              <div className="min-h-0 flex-1 overflow-y-auto pr-1">
                {!call.userId ? (
                  <EmptyState text="No data available" />
                ) : tab === 'rides' ? (
                  <RideHistoryMini userId={call.userId} initials={initials} />
                ) : (
                  <WalletHistoryMini userId={call.userId} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ────────────────────── Mini Ride History ────────────────────── */


const RIDE_TZ = 'America/Toronto';

const RIDE_STATUS_MAP: Record<string, string> = {
  completed: 'Complete',
  complete: 'Complete',
  cancelled: 'Cancelled',
  refunded: 'Refunded',
  no_show: 'No-show',
  upcoming: 'Upcoming',
};

const RIDE_STATUS_STYLES: Record<string, string> = {
  Complete: 'bg-[#E2FFEB] text-[#00A431]',
  Cancelled: 'bg-[#FFECEB] text-[#DD4132]',
  Refunded: 'bg-[#E3EFFF] text-[#3B82F6]',
  'No-show': 'bg-[#FFF4DD] text-[#F5A524]',
  Upcoming: 'bg-[#E3EFFF] text-[#3B82F6]',
};

const toNum = (v: any) => (v == null || v === '' ? 0 : Number(v));
const money = (n: number) => `$${n.toFixed(2)}`;
const firstPart = (s?: string) => s?.split(',')[0] ?? '';

// "13:30" -> "01:30 PM"
const to12 = (t?: string | null) => {
  if (!t) return '';
  const [h = 0, m = 0] = t.split(':').map(Number);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return '';
  return `${String(h % 12 || 12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
};

const rideDay = (r: any): string => {
  if (r.depart_date) {
    return new Date(`${r.depart_date}T00:00:00`).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric',
    });
  }
  if (r.created_at) {
    return new Date(r.created_at).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric', timeZone: RIDE_TZ,
    });
  }
  return '--';
};

function RideHistoryMini({ userId, initials }: { userId: string; initials: string }) {
  const { data, isLoading } = useQuery(
    riderRidesQuery(userId, { page: 1, limit: 10, tab: 'all', search: '' }),
  );

  const rides: any[] = (data as any)?.data ?? [];

  if (isLoading) return <EmptyState text="Loading rides..." />;
  if (rides.length === 0) return <EmptyState text="No ride history available." />;

  const grouped = rides.reduce<{ date: string; items: any[] }[]>((acc, r) => {
    const date = rideDay(r);
    const last = acc[acc.length - 1];
    if (last && last.date === date) last.items.push(r);
    else acc.push({ date, items: [r] });
    return acc;
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {grouped.map((group) => (
        <div key={group.date} className="flex flex-col gap-2">
          <p className="text-[12px] font-medium text-[#6B6B6B]">{group.date}</p>

          <div className="rounded-[15px] border border-[#E5E5E5] bg-[#F7F7F7] p-2.5">
            {group.items.map((r, idx) => {
              const status = RIDE_STATUS_MAP[String(r.status ?? '').toLowerCase()] ?? r.status ?? '';
              const fee = toNum(r.cancellation_fee);
              const fare = toNum(r.fare_total);
              const amount =
                status === 'Cancelled' || status === 'Refunded' ? Math.max(fare - fee, 0) : fare;
              const scheduled = r.depart_date
                ? `${rideDay(r)} • ${to12(r.depart_time)}`
                : 'ASAP';

              return (
                <div key={r.id ?? idx}>
                  <div className="flex items-center gap-3 rounded-[15px] px-2.5 py-1.5 transition-colors hover:bg-[#E5E5E5]">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#F3FFC4] text-[14px] font-bold text-[#1C1C1C]">
                      {initials || '--'}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-semibold text-[#1C1C1C]">
                        {firstPart(r.pickup_address)} → {firstPart(r.dropoff_address)}
                      </p>
                      <p className="text-[12px] text-[#6B6B6B]">
                        {r.reference} • {r.ride_name}
                      </p>
                      <p className="text-[12px] text-[#6B6B6B]">{scheduled}</p>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <div className="flex items-center gap-3">
                        <span className="text-[16px] font-bold text-[#1C1C1C]">{money(amount)}</span>
                        <span
                          className={cn(
                            'rounded-[5px] px-3.5 py-0.5 text-[12px] font-medium',
                            RIDE_STATUS_STYLES[status] ?? 'bg-[#F0F0F0] text-[#1C1C1C]',
                          )}
                        >
                          {status}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="flex items-center gap-1 text-[12px] font-medium text-[#1C1C1C] hover:underline"
                      >
                        View details <ArrowRight className="size-3" />
                      </button>
                    </div>
                  </div>
                  {idx < group.items.length - 1 && <div className="mx-4 border-b border-[#E5E5E5]" />}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ────────────────────── Mini Wallet History (same design as user-profile-modal) ────────────────────── */

function getTxnStyle(txn: WalletTransaction) {
  const kind = String(txn.kind ?? '').toLowerCase();
  const status = String(txn.status ?? '').toLowerCase();
  if (status.includes('pending') || status.includes('await'))
    return { Icon: Clock, color: 'text-[#FFB500]', bg: 'bg-yellow-50' };
  if (status.includes('fail') || status.includes('reject'))
    return { Icon: Clock, color: 'text-[#DD4132]', bg: 'bg-red-50' };
  if (kind.includes('refund')) return { Icon: RotateCcw, color: 'text-blue-600', bg: 'bg-blue-50' };
  if (kind.includes('bonus') || kind.includes('adjust')) return { Icon: Gift, color: 'text-purple-600', bg: 'bg-purple-50' };
  if (kind.includes('ride') || kind.includes('payment')) return { Icon: CreditCard, color: 'text-[#00A431]', bg: 'bg-green-50' };
  return { Icon: ShoppingBag, color: 'text-[#00A431]', bg: 'bg-green-50' };
}

function WalletHistoryMini({ userId }: { userId: string }) {
  const { data, isLoading } = useQuery(
    walletTransactionsQuery(userId, { page: 1, limit: 10, filter: 'all' }),
  );

  const items = data?.items ?? [];

  if (isLoading) return <EmptyState text="Loading wallet..." />;
  if (items.length === 0) return <EmptyState text="No wallet history available." />;

  const grouped = groupByDate<WalletTransaction>(items, (txn) => txn.occurred_at);

  return (
    <div className="flex flex-col gap-4">
      {grouped.map((group) => (
        <div key={group.date} className="flex flex-col gap-2">
          <p className="text-[12px]  text-[#6B6B6B]">{group.date}</p>
          <div className="rounded-[15px] border border-[#E5E5E5] bg-white">
            {group.items.map((txn, idx) => {
              const { Icon, color, bg } = getTxnStyle(txn);
              const isDebit = String(txn.amount ?? '').startsWith('-');
              return (
                <div key={txn.id}>
                  <div className="flex items-center gap-4 p-4">
                    <div className={cn('flex size-10 shrink-0 items-center justify-center rounded-[10px]', bg, color)}>
                      <Icon className="size-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-semibold text-[#1C1C1C]">{txn.title}</p>
                      <p className="text-[12px] text-[#6B6B6B]">
                        {[txn.method, (txn as any).booking_reference, formatTime(txn.occurred_at)]
                          .filter(Boolean)
                          .join(' • ')}
                      </p>
                      <p className="text-[12px] text-[#6B6B6B]">ID: {txn.id}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-[16px] font-bold text-[#1C1C1C]">
                        {isDebit ? '-' : '+'}${txn.display_amount}
                      </p>
                      <p className={cn('text-[12px] font-semibold', color)}>
                        {toSentence(String(txn.status ?? '').replace(/_/g, ' '))}
                      </p>
                    </div>
                  </div>
                  {idx < group.items.length - 1 && <div className="mx-4 border-b border-[#E5E5E5]" />}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ────────────────────── Small helpers ────────────────────── */

function EmptyState({ text }: { text: string }) {
  return (
    <div className="flex h-full min-h-[160px] items-center justify-center py-10 text-center text-[13px] text-[#6B6B6B]">
      {text}
    </div>
  );
}

function HeaderInfo({
  icon, label, value, onCopy,
}: { icon: React.ReactNode; label: string; value: string; onCopy?: () => void }) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <span className="shrink-0 text-[#1C1C1C]">{icon}</span>
      <div className="min-w-0">
        <p className="text-[12px] text-[#6B6B6B]">{label}</p>
        <div className="flex items-center gap-1.5">
          <p className="truncate text-[16px] font-bold text-[#1C1C1C]">{value}</p>
          {onCopy && (
            <button
              type="button"
              aria-label={`Copy ${label}`}
              onClick={onCopy}
              className="shrink-0 text-[#6B6B6B] hover:text-[#1C1C1C]"
            >
              {/* <Copy className="size-3.5" /> */}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function TabBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex-1 rounded-full py-[6px] text-[12px] font-semibold transition-colors',
        active ? 'bg-[#1C1C1C] text-white' : 'text-[#1C1C1C] bg-[#F7F7F7] hover:bg-white',
      )}
    >
      {children}
    </button>
  );
}

function IconBtn({
  onClick, disabled, active = true, label, children,
}: { onClick: () => void; disabled?: boolean; active?: boolean; label?: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex size-[32px] items-center justify-center rounded-full transition-colors',
        'bg-[#353535] text-white hover:bg-[#2E2E2E]',
        !active && 'bg-[#1C1C1C] ring-1 ring-[#353535]',
        disabled && 'cursor-not-allowed opacity-40',
      )}
    >
      {children}
    </button>
  );
}

function RoundBtn({
  onClick, disabled, active = true, label, children,
}: { onClick: () => void; disabled?: boolean; active?: boolean; label?: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex size-[50px] items-center justify-center rounded-full bg-white text-[#1C1C1C] transition-colors hover:bg-[#F2F2F2]',
        !active && 'bg-[#1C1C1C] text-white hover:bg-[#1C1C1C]',
        disabled && 'cursor-not-allowed opacity-40',
      )}
    >
      {children}
    </button>
  );
}

function groupByDate<T>(items: T[], getDate: (item: T) => string | undefined) {
  return items.reduce((acc: { date: string; items: T[] }[], item) => {
    const raw = getDate(item);
    const d = raw ? new Date(raw) : new Date();
    const dateStr = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const existing = acc.find((g) => g.date === dateStr);
    if (existing) existing.items.push(item);
    else acc.push({ date: dateStr, items: [item] });
    return acc;
  }, []);
}

function formatTime(value: string): string {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '--';
  return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

function toSentence(text: string): string {
  const t = text.trim().toLowerCase();
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : '';
}

function formatDuration(total: number): string {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}