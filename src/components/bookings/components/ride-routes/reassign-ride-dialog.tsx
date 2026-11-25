//C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\components\bookings\components\ride-routes\reassign-ride-dialog.tsx

import { useState } from 'react';
import { RefreshCw, X } from 'lucide-react';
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
  onConfirm: (mode: 'automatic' | 'manual') => void;
  pending: boolean;
}

export function ReassignRideDialog({ open, onOpenChange, onConfirm, pending }: Props) {
  const [mode, setMode] = useState<'automatic' | 'manual'>('automatic');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName="bg-black/50"
        className={cn(
          'fixed right-0 left-auto top-1/2 -translate-y-1/2 z-50',
          'h-[410px] w-[450px] max-w-none translate-x-0',
          'flex flex-col p-0 gap-0 bg-white border-0',
          'rounded-l-[30px] rounded-r-none',
          'shadow-[0_0_30px_rgba(0,0,0,0.25)]',
          'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]'
        )}
      >
        <DialogTitle className="sr-only">Confirm Reassignment</DialogTitle>
        <DialogDescription className="sr-only">
          Choose how to reassign this ride.
        </DialogDescription>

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

        <div className="flex h-full flex-col p-6">
          <h2 className="text-[20px] font-bold leading-tight text-[#1C1C1C]">
            Confirm Reassignment
          </h2>

          <div className="my-9 mb-6 flex justify-center">
         <RefreshCw className="size-[60px] text-[#1C1C1C]" strokeWidth={2} />
          </div>

          <p className="mb-6 text-[14px] font-semibold text-[#1C1C1C]">
            Choose how to continue this ride.
          </p>

          {/* Radio Options */}
          <div className="space-y-[15px]">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="radio"
                name="reassignMode"
                checked={mode === 'automatic'}
                onChange={() => setMode('automatic')}
                className="mt-1 size-5 accent-[#1C1C1C]"
              />
              <div>
                <p className="text-[14px] font-semibold text-[#1C1C1C]">Reassign Automatically</p>
                <p className="text-[14px] text-[#6B6B6B]">Offer the ride to the next suitable driver.</p>
              </div>
            </label>

            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="radio"
                name="reassignMode"
                checked={mode === 'manual'}
                onChange={() => setMode('manual')}
                className="mt-1 size-5 accent-[#1C1C1C]"
              />
              <div>
                <p className="text-[14px] font-semibold text-[#1C1C1C]">Move to Manual</p>
                <p className="text-[14px] text-[#6B6B6B]">Let an admin select and assign a driver.</p>
              </div>
            </label>
          </div>

          <div className="mt-auto">
            <Button
              type="button"
              disabled={pending}
              onClick={() => onConfirm(mode)}
              className="h-[50px] w-full rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white hover:bg-[#333]"
            >
              {pending ? 'Processing...' : 'Confirm'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}