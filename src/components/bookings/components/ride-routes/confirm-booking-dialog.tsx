/* eslint-disable react-hooks/set-state-in-effect */
//src\components\bookings\components\ride-routes\confirm-booking-dialog.tsx
import { useState, useEffect } from 'react';
import {  X, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/common/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/common/ui/dialog';
import { cn } from '@/utils/cn';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (increaseMinutes: number) => void;
  pending: boolean;
  scheduledTime?: string | null; // ISO string (e.g. route.first_pickup_at)
}
import carWithMinus from '@/assets/icons/carWithMinus.svg';

export function ConfirmBookingDialog({ open, onOpenChange, onConfirm, pending, scheduledTime }: Props) {
  const [mode, setMode] = useState<'keep' | 'increase'>('keep');
  const [increaseMinutes, setIncreaseMinutes] = useState<number>(0);

  // Reset state when dialog opens
  useEffect(() => {
    if (open) {
      setMode('keep');
      setIncreaseMinutes(0);
    }
  }, [open]);

  // Format Time Helper
  const formatTime = (isoString: string | null | undefined, addMinutes = 0) => {
    if (!isoString) return '--:--';
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return '--:--';
    d.setMinutes(d.getMinutes() + addMinutes);
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const originalTime = formatTime(scheduledTime);
  const newTime = formatTime(scheduledTime, increaseMinutes);

  const handleIncrease = () => {
    setIncreaseMinutes((prev) => prev + 5);
    setMode('increase');
  };

  const handleDecrease = () => {
    setIncreaseMinutes((prev) => Math.max(0, prev - 5));
    setMode('increase');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName="bg-black/50"
        className={cn(
          'fixed right-0 left-auto top-1/2 -translate-y-1/2 z-50',
          'h-[440px] w-[460px] max-w-none translate-x-0',
          'flex flex-col p-0 gap-0 bg-white border-0',
          'rounded-l-[30px] rounded-r-none',
          'shadow-[0_0_30px_rgba(0,0,0,0.25)]',
          'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]'
        )}
      >
        <DialogTitle className="sr-only">Resolved Missed Ride</DialogTitle>
        <DialogDescription className="sr-only">
          Choose how to continue this ride.
        </DialogDescription>

        {/* Vertical Close Tab */}
        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -left-[35px] top-[175px] z-[60] h-[120px] w-[35px]',
              'flex flex-col items-center justify-center gap-2',
              'rounded-l-[10px] bg-[#1C1C1C] text-white transition-colors hover:bg-[#333]'
            )}
          >
            <span className="rotate-180 text-[12px] font-medium [writing-mode:vertical-rl]">
              Close
            </span>
            <X className="size-4" />
          </button>
        </DialogClose>

        <div className="flex h-full flex-col p-5">
          <h2 className="text-[20px] font-bold leading-tight text-[#1C1C1C]">
            Resolved Missed Ride?
          </h2>

          {/* Icon */}
          <div className="my-7 mt-8 flex justify-center">
            <img src={carWithMinus}/>
          </div>

          <p className="mb-5 text-[14px]  text-[#1C1C1C]">
            How would you like to continue this ride?
          </p>

          <div className="space-y-[15px]">
            {/* Option 1: Keep Same Time */}
            <label
              className={cn(
                'flex cursor-pointer items-center justify-between rounded-[10px] border p-[8.2px] transition-colors',
                mode === 'keep' ? 'border-[#6B6B6B]' : 'border-[#E5E5E5]'
              )}
              onClick={() => setMode('keep')}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "flex size-5 items-center justify-center rounded-full border outline-2 border-[#FFFFFF]",
                  mode === 'keep' && "border-[3px] bg-[#1C1C1C]"
                )} />
                <div>
                  <p className="text-[14px] font-semibold text-[#1C1C1C]">Keep Same Time</p>
                  <p className="text-[14px] text-[#6B6B6B]">Continue with the scheduled pickup.</p>
                </div>
              </div>
              <span className="text-[16px] font-bold text-[#1C1C1C]">{originalTime}</span>
            </label>

            {/* Option 2: Increase Pickup Time */}
            <label
              className={cn(
                'flex cursor-pointer flex-col rounded-[10px] border p-[6px] px-[8.4px]  transition-colors',
                mode === 'increase' ? 'border-[#6B6B6B]' : 'border-[#E5E5E5]'
              )}
              onClick={() => setMode('increase')}
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "flex size-5 items-center justify-center rounded-full border  outline-2 border-[#FFFFFF]",
                    mode === 'increase' && "border-[3px] bg-[#1C1C1C]"
                  )} />
                  <div>
                    <p className="text-[14px] font-semibold text-[#1C1C1C]">Increase Pickup Time</p>
                    <p className="text-[14px] text-[#6B6B6B]">Add time to the scheduled pickup</p>
                  </div>
                </div>

                {/* Stepper */}
                <div>
                <div className={cn(
                  "flex h-[30px] items-center rounded-[6px] px-1 border transition-colors",
                  mode === 'increase' ? "bg-[#F4FFD6] border-[#1C1C1C]" : "bg-[#E5E5E5] border-[#E5E5E5]"
                )}>
                  <button
                    type="button"
                    onClick={(e) => { e.preventDefault(); handleDecrease(); }}
                    className="flex size-6 items-center justify-center rounded hover:bg-black/5"
                  >
                    <Minus className={cn("size-[14px]", mode === 'increase' ? "text-[#1C1C1C]" : "text-[#6B6B6B]")} />
                  </button>
                  <div className={cn(
                    "flex items-center text-[14px] font-medium w-[50px] justify-center border-l border-r px-[2px]",
                    mode === 'increase' ? "border-[#1C1C1C] text-[#1C1C1C]" : "border-[#6B6B6B] text-[#6B6B6B]"
                  )}>
                    <span>{String(increaseMinutes).padStart(2, '0')}</span>
                    <span className={cn(
                      "ml-1 text-[12px]",
                      mode === 'increase' ? "text-[#1C1C1C]" : "text-[#6B6B6B]"
                    )}>min</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => { e.preventDefault(); handleIncrease(); }}
                    className="flex size-6 items-center justify-center rounded hover:bg-black/5"
                  >
                    <Plus className={cn("size-[14px]", mode === 'increase' ? "text-[#1C1C1C]" : "text-[#6B6B6B]")} />
                  </button>

            
                </div>

                                   {/* Show "New" time only if increase mode is selected */}
             
                <div className="mt-1.5 flex justify-end w-full">
                  <span className="text-[14px] text-[#6B6B6B]">
                    New: <span className="font-bold text-[#1C1C1C]">{newTime}</span>
                  </span>
                </div>
               </div>
                

              </div>

              
             
            </label>
          </div>

          {/* Action Button */}
          <div className="mt-auto pt-5">
            <Button
              type="button"
              disabled={pending}
              onClick={() => onConfirm(mode === 'increase' ? increaseMinutes : 0)}
              className="h-[50px] w-full rounded-[10px] bg-[#1C1C1E] text-[16px] font-semibold text-white hover:bg-[#333]"
            >
              {pending ? 'Processing...' : 'Confirm'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}