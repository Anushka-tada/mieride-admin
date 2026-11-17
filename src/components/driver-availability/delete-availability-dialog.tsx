//C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\components\driver-availability\delete-availability-dialog.tsx
import { X } from 'lucide-react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/common/ui/dialog';
import { cn } from '@/utils/cn';
import deleteIcon from '@/assets/icons/deleteIconBlack.svg'

interface DeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  isDeleting: boolean;
}



export function DeleteAvailabilityDialog({
  open,
  onOpenChange,
  onConfirm,
  isDeleting,
}: DeleteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName="bg-black/50 "
        className={cn(
          // position: right edge, vertically centered
          'fixed right-0 left-auto top-1/2 -mt-[175px] z-50',
          'h-[350px] w-[450px] max-w-none translate-x-0 translate-y-0',
          // look
          'flex flex-col p-0 gap-0 bg-white border-0',
          'rounded-l-[30px] rounded-r-none',
          'shadow-[0_0_30px_rgba(0,0,0,0.25)]',
          // slide from right
          'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]'
        )}
      >
        <DialogTitle className="sr-only">Delete Driver's Availability</DialogTitle>
        <DialogDescription className="sr-only">
          Confirm deletion of driver availability.
        </DialogDescription>

        {/* Vertical Close tab (attached to left edge of panel) */}
        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -left-[35px] top-[115px] z-[60] h-[120px] w-[35px]',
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

        <div className="flex h-full flex-col px-5 pt-6 pb-5">
          <h2 className="text-[20px] font-bold leading-tight text-[#1C1C1C]">
            Delete Driver’s Availability
          </h2>

          <div className="mt-[50px] flex justify-center">
          <img src={deleteIcon}/>
          </div>

          <p className="mt-7 text-[18px] font-semibold leading-[1.5] text-[#1C1C1C]">
            Are you sure you want to delete this driver’s availability? This action cannot be
            undone.
          </p>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className={cn(
              'mt-auto h-[50px] w-full rounded-[10px] border border-[#DD4132] bg-[#FFECEB]',
              'text-[16px] font-semibold text-[#DD4132] transition-colors',
              'hover:bg-[#FFDBD9] disabled:cursor-not-allowed disabled:opacity-60'
            )}
          >
            {isDeleting ? 'Deleting...' : 'Yes, Delete'}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}