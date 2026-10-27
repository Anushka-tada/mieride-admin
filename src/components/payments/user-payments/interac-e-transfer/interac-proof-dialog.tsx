import { Download, Image as X } from 'lucide-react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { cn } from '@/utils/cn';
import NoImage from '@/assets/images/noImage.png'

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  proofUrl: string | null;
}

export function InteracProofDialog({ open, onOpenChange, proofUrl }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn(
          'fixed left-[240px] right-0 top-[62px] bottom-0 z-40',
          'bg-black/10 backdrop-blur-xs',
        )}
        className={cn(
          'fixed right-0 top-[62px] bottom-0 left-auto z-50',
          'translate-x-0 translate-y-0',
          'w-[450px] max-w-full',
          'flex flex-col gap-0 p-0',
          'bg-transparent',
          'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Transaction Screenshot</DialogTitle>
        <DialogDescription className="sr-only">
          View the transaction proof screenshot.
        </DialogDescription>

        {/* Slide-in close button */}
        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -left-9 top-1/2 z-30 -translate-y-1/2',
              'flex h-[120px] w-[35px] flex-col items-center justify-center gap-2',
              'rounded-l-[10px] bg-[#1C1C1C] text-[12px] font-semibold text-white',
              'transition-colors hover:bg-[#333333]',
            )}
          >
            <span className="rotate-180 [writing-mode:vertical-rl] tracking-wide">
              Close
            </span>
            <X className="size-4" />
          </button>
        </DialogClose>

        {/* Panel Content */}
        <div className="flex h-full w-full flex-col overflow-y-auto rounded-tl-[30px] bg-white shadow-[0px_-10px_20px_0px_rgba(0,0,0,0.25)] p-5">
          <h2 className="text-[20px] font-bold text-[#000000] mb-4">
            Transaction Screenshot
          </h2>

          {/* Image Area */}
          <div className="flex flex-1 items-center justify-center rounded-[15px] bg-[#E5E5E5] overflow-hidden relative">
            {proofUrl ? (
              <img
                src={proofUrl}
                alt="Transaction Proof"
                className="h-full w-full object-contain"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-[#9B9B9B]">
                 <img src={NoImage}/>
              </div>
            )}
          </div>

          {/* Download Button */}
          <div className="mt-auto pt-6">
            <button
              type="button"
              disabled={!proofUrl}
              className="flex h-[50px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white transition-colors hover:bg-[#333333] disabled:opacity-50"
              onClick={() => {
                if (proofUrl) window.open(proofUrl, '_blank');
              }}
            >
              <Download className="size-4" /> Download
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}