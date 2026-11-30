/* eslint-disable react-hooks/set-state-in-effect */
// // src/components/directory/user-directory/user-status-dialogs.tsx

// import { AlertCircle, ChevronDown, X } from 'lucide-react';
// import { cn } from '@/utils/cn';
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';

// // --- 1. Activate Dialog ---
// export function ActivateDialog({ open, onOpenChange, onConfirm }: { open: boolean; onOpenChange: (o: boolean) => void; onConfirm: () => void }) {
//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         overlayClassName="bg-black/50"
//         className={cn(
//           'fixed right-0 left-auto top-1/2 -translate-y-1/2 z-[100]',
//           'h-auto max-h-[90vh] w-[450px] max-w-none translate-x-0',
//           'flex flex-col p-6 gap-0 bg-white border-0',
//           'rounded-l-[20px] rounded-r-none shadow-[0_0_30px_rgba(0,0,0,0.25)]',
//           'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]',
//         )}
//       >
//         <DialogTitle className="sr-only">Activate User Account</DialogTitle>
//         <DialogDescription className="sr-only">Confirm activation.</DialogDescription>
        
//         <DialogClose asChild>
//           <button className="absolute -left-[35px] top-1/2 z-[60] h-[100px] w-[35px] -translate-y-1/2 flex flex-col items-center justify-center gap-2 rounded-l-[10px] bg-[#1C1C1C] text-white transition-colors hover:bg-[#333]">
//             <span className="rotate-180 text-[12px] font-medium [writing-mode:vertical-rl]">Close</span>
//             <X className="size-4" />
//           </button>
//         </DialogClose>

//         <h2 className="text-[20px] font-bold text-[#1C1C1C]">Activate User Account</h2>
        
//         <div className="flex flex-col items-center justify-center my-8">
//           <AlertCircle className="size-15 text-[#1C1C1C]" strokeWidth={1.5} />
//         </div>

//         <h3 className="text-[18px] font-semibold text-[#1C1C1C] leading-snug mb-2">
//           Are you sure you want to activate this user account?
//         </h3>
//         <p className="text-[14px] text-[#1C1C1C] leading-relaxed mb-8">
//           Once activated, the user will regain full access to the app and services.
//         </p>

//         <button
//           onClick={() => { onConfirm(); onOpenChange(false); }}
//           className="h-[50px] w-full rounded-[10px] bg-[#1C1C1C] text-white text-[16px] font-semibold hover:bg-black transition-colors"
//         >
//           Activate
//         </button>
//       </DialogContent>
//     </Dialog>
//   );
// }

// // --- 2. Hold Dialog ---
// export function HoldDialog({ open, onOpenChange, onConfirm }: { open: boolean; onOpenChange: (o: boolean) => void; onConfirm: () => void }) {
//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         overlayClassName="bg-black/50"
//         className={cn(
//           'fixed right-0 left-auto top-1/2 -translate-y-1/2 z-[100]',
//           'h-auto max-h-[90vh] w-[450px] max-w-none translate-x-0',
//           'flex flex-col p-6 gap-0 bg-white border-0',
//           'rounded-l-[20px] rounded-r-none shadow-[0_0_30px_rgba(0,0,0,0.25)]',
//           'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]',
//         )}
//       >
//         <DialogTitle className="sr-only">Put User Account on Hold</DialogTitle>
//         <DialogDescription className="sr-only">Confirm hold.</DialogDescription>
        
//         <DialogClose asChild>
//           <button className="absolute -left-[35px] top-1/2 z-[60] h-[100px] w-[35px] -translate-y-1/2 flex flex-col items-center justify-center gap-2 rounded-l-[10px] bg-[#1C1C1C] text-white transition-colors hover:bg-[#333]">
//             <span className="rotate-180 text-[12px] font-medium [writing-mode:vertical-rl]">Close</span>
//             <X className="size-4" />
//           </button>
//         </DialogClose>

//         <h2 className="text-[20px] font-bold text-[#1C1C1C]">Put User Account on Hold</h2>
        
//         <div className="flex flex-col items-center justify-center my-8">
//           <AlertCircle className="size-15 text-[#1C1C1C]" strokeWidth={1.5} />
//         </div>

//         <h3 className="text-[18px] font-semibold text-[#1C1C1C] leading-snug mb-2">
//           Are you sure you want to put this user's account on hold?
//         </h3>
//         <p className="text-[14px] text-[#1C1C1C] leading-relaxed mb-8">
//           Once on hold, the user will not be able to Book New Ride or use any services until the account is reactivated by admin.
//         </p>

//         <button
//           onClick={() => { onConfirm(); onOpenChange(false); }}
//           className="h-[50px] w-full rounded-[10px] bg-[#1C1C1C] text-white text-[16px] font-semibold hover:bg-black transition-colors"
//         >
//           Confirm Hold
//         </button>
//       </DialogContent>
//     </Dialog>
//   );
// }

// // --- 3. Temporary Block Dialog ---
// export function TemporaryBlockDialog({ open, onOpenChange, onConfirm }: { open: boolean; onOpenChange: (o: boolean) => void; onConfirm: () => void }) {
//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         overlayClassName="bg-black/50"
//         className={cn(
//           'fixed right-0 left-auto top-1/2 -translate-y-1/2 z-[100]',
//           'h-auto max-h-[90vh] w-[450px] max-w-none translate-x-0',
//           'flex flex-col p-6 gap-0 bg-white border-0',
//           'rounded-l-[20px] rounded-r-none shadow-[0_0_30px_rgba(0,0,0,0.25)]',
//           'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]',
//         )}
//       >
//         <DialogTitle className="sr-only">Temporarily Block User</DialogTitle>
//         <DialogDescription className="sr-only">Confirm temporary block.</DialogDescription>
        
//         <DialogClose asChild>
//           <button className="absolute -left-[35px] top-1/2 z-[60] h-[100px] w-[35px] -translate-y-1/2 flex flex-col items-center justify-center gap-2 rounded-l-[10px] bg-[#1C1C1C] text-white transition-colors hover:bg-[#333]">
//             <span className="rotate-180 text-[12px] font-medium [writing-mode:vertical-rl]">Close</span>
//             <X className="size-4" />
//           </button>
//         </DialogClose>

//         <h2 className="text-[20px] font-bold text-[#1C1C1C]">Temporarily Block User?</h2>
        
//         <div className="flex flex-col items-center justify-center my-8">
//           <AlertCircle className="size-15 text-[#1C1C1C]" strokeWidth={1.5} />
//         </div>

//         <h3 className="text-[18px] font-semibold text-[#1C1C1C] leading-snug mb-2">
//           Are you sure you want to put this user's account on Temporarily Block User?
//         </h3>
//         <p className="text-[14px] text-[#1C1C1C] leading-relaxed mb-6">
//           The user will be unable to log in, book rides, or access their account until the block is removed or expires.
//         </p>

//         <div className="flex flex-col gap-2 mb-8">
//           <label className="text-[14px]  text-[#1C1C1C]">Block Until Date & Time</label>
//           <div className="relative">
//             <input 
//               type="text" 
//               placeholder="Select Date & Time" 
//               className="h-[50px] w-full rounded-[10px] border border-[#6B6B6B] px-3 text-[14px] outline-none"
//             />
//             <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-5 text-[#6B6B6B]" />
//           </div>
//         </div>

//         <button
//           onClick={() => { onConfirm(); onOpenChange(false); }}
//           className="h-[50px] w-full rounded-[10px] bg-[#1C1C1C] text-white text-[16px] font-semibold hover:bg-black transition-colors"
//         >
//           Confirm Block
//         </button>
//       </DialogContent>
//     </Dialog>
//   );
// }

// // --- 4. Suspend Dialog ---
// export function SuspendDialog({ open, onOpenChange, onConfirm }: { open: boolean; onOpenChange: (o: boolean) => void; onConfirm: () => void }) {
//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         overlayClassName="bg-black/50"
//         className={cn(
//           'fixed right-0 left-auto top-1/2 -translate-y-1/2 z-[100]',
//           'h-auto max-h-[90vh] w-[450px] max-w-none translate-x-0',
//           'flex flex-col p-6 gap-0 bg-white border-0',
//           'rounded-l-[20px] rounded-r-none shadow-[0_0_30px_rgba(0,0,0,0.25)]',
//           'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]',
//         )}
//       >
//         <DialogTitle className="sr-only">Permanently Suspend User</DialogTitle>
//         <DialogDescription className="sr-only">Confirm suspension.</DialogDescription>
        
//         <DialogClose asChild>
//           <button className="absolute -left-[35px] top-1/2 z-[60] h-[100px] w-[35px] -translate-y-1/2 flex flex-col items-center justify-center gap-2 rounded-l-[10px] bg-[#1C1C1C] text-white transition-colors hover:bg-[#333]">
//             <span className="rotate-180 text-[12px] font-medium [writing-mode:vertical-rl]">Close</span>
//             <X className="size-4" />
//           </button>
//         </DialogClose>

//         <h2 className="text-[20px] font-bold text-[#1C1C1C]">Permanently Suspend User?</h2>
        
//         <div className="flex flex-col items-center justify-center my-8">
//           <AlertCircle className="size-16 text-[#1C1C1C]" strokeWidth={1.5} />
//         </div>

//         <h3 className="text-[18px] font-semibold text-[#1C1C1C] leading-snug mb-2">
//           Are you sure you want to put this user's account on Permanently Suspend?
//         </h3>
//         <p className="text-[14px] text-[#1C1C1C] leading-relaxed mb-6">
//           This action will permanently disable the user's account. They will no longer be able to access Mie Ride or create bookings. This action should only be used for serious or repeated policy violations.
//         </p>

//         <div className="flex flex-col gap-2 mb-8">
//           <label className="text-[14px]  text-[#1C1C1C]">Suspension Reason (Required)</label>
//           <textarea 
//             placeholder="Enter reason..." 
//             className="h-[80px] w-full rounded-[10px] border border-[#6B6B6B] p-3 text-[14px] outline-none resize-none"
//           />
//         </div>

//         <button
//           onClick={() => { onConfirm(); onOpenChange(false); }}
//           className="h-[50px] w-full rounded-[10px] bg-[#1C1C1C] text-white text-[16px] font-semibold hover:bg-black transition-colors"
//         >
//           Confirm Suspension
//         </button>
//       </DialogContent>
//     </Dialog>
//   );
// }

// src/components/directory/user-directory/user-status-dialogs.tsx

import { useEffect, useState, type ReactNode } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';

interface BaseProps {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  isPending?: boolean;
  error?: string | null;
}

// datetime-local ("2026-12-05T10:00") -> "2026-12-05T10:00:00+05:30" (UTC offset ke saath)
const toOffsetISO = (local: string) => {
  const off = -new Date(local).getTimezoneOffset();
  const sign = off >= 0 ? '+' : '-';
  const hh = String(Math.floor(Math.abs(off) / 60)).padStart(2, '0');
  const mm = String(Math.abs(off) % 60).padStart(2, '0');
  return `${local}:00${sign}${hh}:${mm}`;
};

const nowLocalInput = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

function DialogShell({
  open,
  onOpenChange,
  title,
  srDescription,
  children,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: string;
  srDescription: string;
  children: ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName="bg-black/50"
        className={cn(
          'fixed right-0 left-auto top-1/2 -translate-y-1/2 z-[100]',
          'h-auto max-h-[90vh] w-[450px] max-w-none translate-x-0',
          'flex flex-col p-6 gap-0 bg-white border-0',
          'rounded-l-[20px] rounded-r-none shadow-[0_0_30px_rgba(0,0,0,0.25)]',
          'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">{srDescription}</DialogDescription>

        <DialogClose asChild>
          <button className="absolute -left-[35px] top-1/2 z-[60] h-[100px] w-[35px] -translate-y-1/2 flex flex-col items-center justify-center gap-2 rounded-l-[10px] bg-[#1C1C1C] text-white transition-colors hover:bg-[#333]">
            <span className="rotate-180 text-[12px] font-medium [writing-mode:vertical-rl]">Close</span>
            <X className="size-4" />
          </button>
        </DialogClose>

        {children}
      </DialogContent>
    </Dialog>
  );
}

function ErrorText({ error }: { error?: string | null }) {
  if (!error) return null;
  return (
    <p className="mb-3 rounded-md bg-[#FFEAE8] px-3 py-2 text-[12px] font-medium text-[#DD4132]">{error}</p>
  );
}

function ConfirmButton({
  label,
  pending,
  disabled,
  onClick,
}: {
  label: string;
  pending?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || pending}
      className="h-[50px] w-full rounded-[10px] bg-[#1C1C1C] text-white text-[16px] font-semibold hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {pending ? 'Submitting…' : label}
    </button>
  );
}

// --- 1. Activate Dialog ---
export function ActivateDialog({
  open,
  onOpenChange,
  onConfirm,
  isPending,
  error,
}: BaseProps & { onConfirm: () => Promise<unknown> }) {
  const run = async () => {
    try {
      await onConfirm();
      onOpenChange(false);
    } catch {
      /* error prop se dikhega */
    }
  };

  return (
    <DialogShell open={open} onOpenChange={onOpenChange} title="Activate User Account" srDescription="Confirm activation.">
      <h2 className="text-[20px] font-bold text-[#1C1C1C]">Activate User Account</h2>

      <div className="flex flex-col items-center justify-center my-8">
        <AlertCircle className="size-15 text-[#1C1C1C]" strokeWidth={1.5} />
      </div>

      <h3 className="text-[18px] font-semibold text-[#1C1C1C] leading-snug mb-2">
        Are you sure you want to activate this user account?
      </h3>
      <p className="text-[14px] text-[#1C1C1C] leading-relaxed mb-8">
        Once activated, the user will regain full access to the app and services.
      </p>

      <ErrorText error={error} />
      <ConfirmButton label="Activate" pending={isPending} onClick={run} />
    </DialogShell>
  );
}

// --- 2. Hold Dialog ---
export function HoldDialog({
  open,
  onOpenChange,
  onConfirm,
  isPending,
  error,
}: BaseProps & { onConfirm: () => Promise<unknown> }) {
  const run = async () => {
    try {
      await onConfirm();
      onOpenChange(false);
    } catch {
      /* error prop se dikhega */
    }
  };

  return (
    <DialogShell open={open} onOpenChange={onOpenChange} title="Put User Account on Hold" srDescription="Confirm hold.">
      <h2 className="text-[20px] font-bold text-[#1C1C1C]">Put User Account on Hold</h2>

      <div className="flex flex-col items-center justify-center my-8">
        <AlertCircle className="size-15 text-[#1C1C1C]" strokeWidth={1.5} />
      </div>

      <h3 className="text-[18px] font-semibold text-[#1C1C1C] leading-snug mb-2">
        Are you sure you want to put this user's account on hold?
      </h3>
      <p className="text-[14px] text-[#1C1C1C] leading-relaxed mb-8">
        Once on hold, the user will not be able to Book New Ride or use any services until the account is reactivated by admin.
      </p>

      <ErrorText error={error} />
      <ConfirmButton label="Confirm Hold" pending={isPending} onClick={run} />
    </DialogShell>
  );
}

// --- 3. Temporary Block Dialog ---
export function TemporaryBlockDialog({
  open,
  onOpenChange,
  onConfirm,
  isPending,
  error,
}: BaseProps & { onConfirm: (blockedTill: string) => Promise<unknown> }) {

 const [until, setUntil] = useState('');
const [minDateTime, setMinDateTime] = useState('');

useEffect(() => {
  if (open) {
    setMinDateTime(nowLocalInput());
  }
}, [open]);

const isFuture =
  until !== '' &&
  minDateTime !== '' &&
  new Date(until).getTime() > new Date(minDateTime).getTime();

  const run = async () => {
    if (!isFuture) return;
    try {
      await onConfirm(toOffsetISO(until));
      setUntil('');
      onOpenChange(false);
    } catch {
      /* error prop se dikhega */
    }
  };

  return (
    <DialogShell open={open} onOpenChange={onOpenChange} title="Temporarily Block User" srDescription="Confirm temporary block.">
      <h2 className="text-[20px] font-bold text-[#1C1C1C]">Temporarily Block User?</h2>

      <div className="flex flex-col items-center justify-center my-8">
        <AlertCircle className="size-15 text-[#1C1C1C]" strokeWidth={1.5} />
      </div>

      <h3 className="text-[18px] font-semibold text-[#1C1C1C] leading-snug mb-2">
        Are you sure you want to put this user's account on Temporarily Block User?
      </h3>
      <p className="text-[14px] text-[#1C1C1C] leading-relaxed mb-6">
        The user will be unable to log in, book rides, or access their account until the block is removed or expires.
      </p>

      <div className="flex flex-col gap-2 mb-8">
        <label className="text-[14px]  text-[#1C1C1C]">Block Until Date & Time</label>
        <input
          type="datetime-local"
          value={until}
         min={minDateTime}
          onChange={(e) => setUntil(e.target.value)}
          className="h-[50px] w-full rounded-[10px] border border-[#6B6B6B] px-3 text-[14px] outline-none"
        />
      </div>

      <ErrorText error={error} />
      <ConfirmButton label="Confirm Block" pending={isPending} disabled={!isFuture} onClick={run} />
    </DialogShell>
  );
}

// --- 4. Suspend Dialog ---
export function SuspendDialog({
  open,
  onOpenChange,
  onConfirm,
  isPending,
  error,
}: BaseProps & { onConfirm: (reason: string) => Promise<unknown> }) {
  const [reason, setReason] = useState('');

  const run = async () => {
    if (!reason.trim()) return;
    try {
      await onConfirm(reason.trim());
      setReason('');
      onOpenChange(false);
    } catch {
      /* error prop se dikhega */
    }
  };

  return (
    <DialogShell open={open} onOpenChange={onOpenChange} title="Permanently Suspend User" srDescription="Confirm suspension.">
      <h2 className="text-[20px] font-bold text-[#1C1C1C]">Permanently Suspend User?</h2>

      <div className="flex flex-col items-center justify-center my-8">
        <AlertCircle className="size-16 text-[#1C1C1C]" strokeWidth={1.5} />
      </div>

      <h3 className="text-[18px] font-semibold text-[#1C1C1C] leading-snug mb-2">
        Are you sure you want to put this user's account on Permanently Suspend?
      </h3>
      <p className="text-[14px] text-[#1C1C1C] leading-relaxed mb-6">
        This action will permanently disable the user's account. They will no longer be able to access Mie Ride or create bookings. This action should only be used for serious or repeated policy violations.
      </p>

      <div className="flex flex-col gap-2 mb-8">
        <label className="text-[14px]  text-[#1C1C1C]">Suspension Reason (Required)</label>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Enter reason..."
          className="h-[80px] w-full rounded-[10px] border border-[#6B6B6B] p-3 text-[14px] outline-none resize-none"
        />
      </div>

      <ErrorText error={error} />
      <ConfirmButton label="Confirm Suspension" pending={isPending} disabled={!reason.trim()} onClick={run} />
    </DialogShell>
  );
}