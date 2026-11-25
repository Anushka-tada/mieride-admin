// // src/components/bookings/assigned/components/withdraw-confirm-dialog.tsx
// import { useState } from 'react';
// import {  X } from 'lucide-react';
// import withdraw from '@/assets/icons/withdraw.svg'
// import { Button } from '@/components/common/ui/button';
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogTitle,
//   DialogDescription,
// } from '@/components/common/ui/dialog';
// import { cn } from '@/utils/cn';

// interface Props {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   onConfirm: () => void;
//   pending: boolean;
// }

// export function WithdrawConfirmDialog({ open, onOpenChange, onConfirm, pending }: Props) {
//   const [notifyDriver, setNotifyDriver] = useState(true);

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         overlayClassName="bg-black/50"
//         className={cn(
//           // position: right edge, vertically centered
//           'fixed right-0 left-auto top-1/2 -mt-[225px] z-50',
//           'h-[450px] w-[450px] max-w-none translate-x-0 translate-y-0',
//           // look
//           'flex flex-col p-0 gap-0 bg-white border-0',
//           'rounded-l-[30px] rounded-r-none',
//           'shadow-[0_0_30px_rgba(0,0,0,0.25)]',
//           // slide from right
//           'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]'
//         )}
//       >
//         <DialogTitle className="sr-only">Withdraw Accepted Ride</DialogTitle>
//         <DialogDescription className="sr-only">
//           Confirm withdrawal of the accepted ride.
//         </DialogDescription>

//         {/* Vertical Close tab (attached to left edge of panel) */}
//         <DialogClose asChild>
//           <button
//             type="button"
//             aria-label="Close"
//             className={cn(
//               'absolute -left-[35px] top-[165px] z-[60] h-[120px] w-[35px]',
//               'flex flex-col items-center justify-center gap-2',
//               'rounded-l-[10px] bg-[#1C1C1C] text-white transition-colors hover:bg-[#333]'
//             )}
//           >
//             <span className="rotate-180 text-[12px] font-medium [writing-mode:vertical-rl]">
//               Close
//             </span>
//             <X className="size-4" />
//           </button>
//         </DialogClose>

//         <div className="flex h-full flex-col p-5">
//           <h2 className="text-[20px] font-bold leading-tight text-[#1C1C1C]">
//             Withdraw Accepted Ride?
//           </h2>

//           {/* Icon */}
//           <div className="mt-[50px] mb-7 flex justify-center">
//             <img src={withdraw} />
//           </div>

//           <p className="mb-22 text-[14px] leading-[1.6] text-[#1C1C1C]">
//             The driver will be unassigned, but the rider's booking will remain
//             active for reassignment.
//           </p>

//           {/* Checkbox */}
//           <label className=" flex cursor-pointer items-center gap-2.5 select-none">
//             <input
//               type="checkbox"
//               checked={notifyDriver}
//               onChange={(e) => setNotifyDriver(e.target.checked)}
//               className="size-4  border-[#1C1C1C] accent-[#1C1C1C]"
//             />
//             <span className="text-[14px] font-semibold text-[#1C1C1C]">
//               Notify driver about withdrawal
//             </span>
//           </label>

//           {/* Action Buttons */}
//           <div className="mt-auto grid grid-cols-2 gap-2.5">
//             <Button
//               type="button"
//               variant="outline"
//               disabled={pending}
//               onClick={onConfirm}
//               className="h-[50px] rounded-[10px] border border-[#1C1C1C] bg-white text-[16px] font-semibold text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)] hover:bg-gray-50"
//             >
//               {pending ? 'Withdrawing…' : 'Withdraw Ride'}
//             </Button>
//             <Button
//               type="button"
//               disabled={pending}
//               onClick={() => onOpenChange(false)}
//               className="h-[50px] rounded-[10px] bg-[#1C1C1E] text-[16px] font-semibold text-white hover:bg-[#333] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)]"
//             >
//               Keep Assigned
//             </Button>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }  


import { useState } from 'react';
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
  onConfirm: (notifyDriver?: boolean) => void;
  pending: boolean;
  tab: 'assigned' | 'accepted';
}

export function WithdrawConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  pending,
  tab,
}: Props) {
  const [notifyDriver, setNotifyDriver] = useState(true);

  const isAccepted = tab === 'accepted';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName="bg-black/50"
        className={cn(
          'fixed right-0 left-auto top-1/2 -mt-[225px] z-50',
          'h-[450px] w-[450px] max-w-none translate-x-0 translate-y-0',
          'flex flex-col p-0 gap-0 bg-white border-0',
          'rounded-l-[30px] rounded-r-none',
          'shadow-[0_0_30px_rgba(0,0,0,0.25)]',
          'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]'
        )}
      >
        <DialogTitle className="sr-only">
          Withdraw {isAccepted ? 'Accepted' : 'Assigned'} Ride
        </DialogTitle>

        <DialogDescription className="sr-only">
          Confirm withdrawal of the {tab} ride.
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
            Withdraw {isAccepted ? 'Accepted' : 'Assigned'} Ride?
          </h2>

          <div className="mt-[50px] mb-7 flex justify-center">
            <img src={withdraw} alt="Withdraw ride" />
          </div>

          <p className="mb-22 text-[14px] leading-[1.6] text-[#1C1C1C]">
            The driver will be unassigned, but the rider's booking will remain
            active for reassignment.
          </p>

          {/* Notify option only for Accepted tab */}
          {isAccepted && (
            <label className="flex cursor-pointer items-center gap-2.5 select-none">
              <input
                type="checkbox"
                checked={notifyDriver}
                onChange={(e) => setNotifyDriver(e.target.checked)}
                className="size-4 border-[#1C1C1C] accent-[#1C1C1C]"
              />
              <span className="text-[14px] font-semibold text-[#1C1C1C]">
                Notify driver about withdrawal
              </span>
            </label>
          )}

          <div className="mt-auto grid grid-cols-2 gap-2.5">
            <Button
              type="button"
              variant="outline"
              disabled={pending}
              onClick={() =>
                onConfirm(isAccepted ? notifyDriver : undefined)
              }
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
              Keep Assigned
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
