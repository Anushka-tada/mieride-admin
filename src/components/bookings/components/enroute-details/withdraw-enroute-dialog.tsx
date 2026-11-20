// src/components/bookings/components/enroute-details/withdraw-enroute-dialog.tsx
import { X } from 'lucide-react';
import withdraw from '@/assets/icons/withdraw.svg';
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
  onConfirm: () => void;
  pending: boolean;
}

export function WithdrawEnrouteDialog({ open, onOpenChange, onConfirm, pending }: Props) {

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName="bg-black/50"
        className={cn(
          'fixed right-0 left-auto top-1/2 -mt-[225px] z-50',
          'h-[400px] w-[450px] max-w-none translate-x-0 translate-y-0',
          'flex flex-col p-0 gap-0 bg-white border-0',
          'rounded-l-[30px] rounded-r-none',
          'shadow-[0_0_30px_rgba(0,0,0,0.25)]',
          'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]'
        )}
      >
        <DialogTitle className="sr-only">Withdraw Accepted Ride</DialogTitle>
        <DialogDescription className="sr-only">
          Confirm withdrawal of the accepted ride.
        </DialogDescription>

        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -left-[35px] top-[165px] z-[60] h-[120px] w-[35px]',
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
            Withdraw En Route Ride?
          </h2>

          <div className="mt-[50px] mb-7 flex justify-center">
            <img src={withdraw} />
          </div>

          <p className="mb-10 text-[14px] leading-[1.6] text-[#1C1C1C]">
        This ride will be removed from the current driver and moved to Manual for reassignment.
          </p>

          <label className="  text-[14px] text-[#FFB500]">
           Warning: The rider and driver will be notified.
          </label>

          <div className="mt-auto grid grid-cols-2 gap-2.5">
            <Button
              type="button"
              variant="outline"
              disabled={pending}
              onClick={onConfirm}
              className="h-[50px] rounded-[10px] border border-[#1C1C1C] bg-white text-[16px] font-semibold text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)] hover:bg-gray-50"
            >
              {pending ? 'Withdrawing…' : 'Withdraw Ride'}
            </Button>
            <Button
              type="button"
              disabled={pending}
              onClick={() => onOpenChange(false)}
              className="h-[50px] rounded-[10px] bg-[#1C1C1E] text-[16px] font-semibold text-white hover:bg-[#333] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)]"
            >
              Keep Ride
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}