// src/components/common/ui/call-dialog.tsx
import { useEffect, useState } from 'react';
import { MicOff, Phone, Video, Volume2, Mic } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { cn } from '@/utils/cn';

export type CallStatus = 'idle' | 'calling' | 'in-progress';

interface CallDialogProps {
  open: boolean;
  status: CallStatus;
  riderName: string;
  riderImage?: string | null;
  onEnd: () => void;
}

export function CallDialog({ open, status, riderName, riderImage, onEnd }: CallDialogProps) {
  const [seconds, setSeconds] = useState(0);
  const [micOn, setMicOn] = useState(false);
  const [speakerOn, setSpeakerOn] = useState(true);
  const [videoOn, setVideoOn] = useState(false);

  useEffect(() => {
    if (!open || status !== 'in-progress') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSeconds(0);
      return;
    }
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [open, status]);

  if (!open) return null;

 
  const timer = formatDuration(seconds);
  const statusText = status === 'calling' ? 'Calling...' : timer;

  return (
    <div
      className={cn(
        'fixed bottom-[15px] left-[15px] z-[100]',
        'w-[31%] rounded-[15px] bg-[#1C1C1C] p-[10px]',
        'shadow-[0_8px_24px_rgba(0,0,0,0.35)]',
      )}
    >
      <div className="flex items-center gap-2">
        <Avatar className="size-[40px] shrink-0 rounded-[10px]">
          <AvatarImage src={riderImage ?? undefined} alt={riderName} />
          <AvatarFallback className="rounded-[10px] bg-[#2E2E2E] text-[18px] font-semibold text-white">
            {/* {initials} */}
          </AvatarFallback>
        </Avatar>

        <div className="flex min-w-0 flex-1 items-center justify-between">
          <p className="truncate text-[16px] font-semibold text-white">{riderName}</p>
          <p className="ml-4 shrink-0 text-[14px] font-light tabular-nums text-[#E5E5E5]">{statusText}</p>
        </div>
      </div>

      <div className="mt-[10px] flex items-center justify-between">
        <div className="flex items-center gap-[10px]">
          <ControlButton
            active={videoOn}
            onClick={() => setVideoOn((v) => !v)}
            label="Toggle video"
            
          >
            <Video className="size-[18px]" strokeWidth={1.8} />
          </ControlButton>
          <ControlButton
            active={speakerOn}
            onClick={() => setSpeakerOn((v) => !v)}
            label="Toggle speaker"
          >
            <Volume2 className="size-[18px]" strokeWidth={1.8} />
          </ControlButton>
          <ControlButton
            active={!micOn}
            onClick={() => setMicOn((v) => !v)}
            label="Toggle microphone"
          >
            {micOn ? (
              <Mic className="size-[18px]" strokeWidth={1.8} />
            ) : (
              <MicOff className="size-[18px]" strokeWidth={1.8} />
            )}
          </ControlButton>
        </div>

       <button
  type="button"
  aria-label="End call"
  onClick={onEnd}
  className={cn(
    'flex h-[30px] w-[70px] items-center justify-center rounded-full',
    'bg-[#DD4132] text-white transition-colors hover:bg-[#DD4132]',
  )}
>
  <Phone className="size-[14px] rotate-[135deg] fill-white" strokeWidth={0} />
</button>
      </div>
    </div>
  );
}

function ControlButton({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'flex size-[30px] items-center justify-center rounded-full transition-colors',
        active
          ? 'bg-white text-[#1C1C1C] hover:bg-white'
          : 'bg-[#353535] text-white hover:bg-[#353535]',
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