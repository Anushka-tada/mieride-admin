// /* eslint-disable react-hooks/set-state-in-effect */
// // src/components/bookings/components/cancelled/issue-refund-dialog.tsx
// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import {  X } from 'lucide-react';
// import { useEffect, useMemo, useState } from 'react';

// import { getErrorMessage } from '@/apis/client';
// import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/common/ui/dialog';
// import { queryKeys } from '@/config/query-keys';
// import type { Cancellation } from '@/types/ride-routes.types';
// import { cn } from '@/utils/cn';

// import { bookingDetailQuery, refundCancellation } from '../../apis/ride-routes.api';
// import { bookingLabel } from '../../utils/route-labels';

// // const REFUND_REASONS = [
// //   'No driver was assigned',
// //   'Driver cancelled the ride',
// //   'Cancelled by admin',
// //   'Rider requested cancellation',
// //   'Other',
// // ];

// interface Props {
//   cancellation: Cancellation | null;
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   /** Refund success ke baad parent dialog band karne ke liye (optional) */
//   onDone?: () => void;
// }

// const money = (n: number) => `$${n.toFixed(2)}`;

// export function IssueRefundDialog({ cancellation, open, onOpenChange, onDone }: Props) {
//   const queryClient = useQueryClient();

//   const [amount, setAmount] = useState('');
//   const [destination, setDestination] = useState<'gateway' | 'wallet'>('wallet');
//   const [reason, setReason] = useState('');
//   const [note, setNote] = useState('');
//   const [notify, setNotify] = useState(true);

//   const booking = useQuery({
//     ...bookingDetailQuery(cancellation?.booking_id ?? 0),
//     enabled: open && cancellation !== null,
//   });

//   const ride = booking.data?.ride;
//   const rider = booking.data?.rider;

//   const paidVia = ride?.payment_method ?? '--';
//   const paidViaIsWallet = paidVia.toLowerCase().includes('wallet');

//   // ── Summary numbers ──
//   const charged = Number(cancellation?.fare_total ?? 0);
//   const fee = Number(cancellation?.cancellation_fee ?? 0);
//   const refunded = Number(cancellation?.refund_amount ?? 0);
//   const remaining = Math.max(charged - refunded, 0);

//   const amountNum = Number(amount);
//   const amountValid = amount !== '' && amountNum > 0 && amountNum <= remaining;
//  const canSubmit = amountValid && reason.trim() !== '';

//   // dialog khulte hi form reset
//   useEffect(() => {
//     if (!open || !cancellation) return;
//     setAmount(remaining > 0 ? String(remaining) : '');
//     setDestination(cancellation.refund_destination === 'gateway' ? 'gateway' : 'wallet');
//     setReason('');
//     setNote('');
//     setNotify(true);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [open, cancellation?.booking_id]);

//   // Wallet se pay hua ho to destination sirf Wallet
//   useEffect(() => {
//     if (paidViaIsWallet) setDestination('wallet');
//   }, [paidViaIsWallet]);

//   const destinations = useMemo(
//     () =>
//       paidViaIsWallet
//         ? ([{ key: 'wallet', label: 'Wallet' }] as const)
//         : ([
//             { key: 'gateway', label: paidVia },
//             { key: 'wallet', label: 'Wallet' },
//           ] as const),
//     [paidVia, paidViaIsWallet],
//   );

//   const refund = useMutation({
//     mutationFn: () =>
//       refundCancellation(cancellation!.booking_id, {
//         refund_destination: destination,
//         // 👇 backend in fields ko accept karta ho to ye chalenge, warna api file me type add karna
//         amount: amountNum,
//         reason,
//         admin_note: note.trim() || undefined,
//         notify_rider: notify,
//       } as Parameters<typeof refundCancellation>[1]),
//     onSuccess: async () => {
//       await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
//       onOpenChange(false);
//       onDone?.();
//     },
//   });

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         overlayClassName={cn('fixed inset-0 z-[60] bg-black/40')}
//         className={cn(
//           'fixed left-[240px] right-0 top-[80px] bottom-0 z-[70]',
//           'w-auto max-w-none translate-x-0 translate-y-0 rounded-none border-0 bg-white p-0',
//           'overflow-visible',
//           'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
//         )}
//       >
//         {/* Close tab (panel ke upar, right side) */}
//         <button
//           type="button"
//           onClick={() => onOpenChange(false)}
//           className="absolute -top-[35px] right-0 inline-flex h-[35px] items-center gap-2 rounded-t-[8px] bg-[#1C1C1C] px-6 text-[14px] font-semibold text-white"
//         >
//           <X className="size-4" />
//           Close
//         </button>

//         {cancellation && (
//           <div className="flex h-full flex-col overflow-y-auto p-5">
//             {/* Title */}
//             <DialogTitle className="text-[20px] font-bold text-[#000000]">Issue Refund</DialogTitle>
//             <DialogDescription className=" text-[14px] font-medium text-[#1C1C1C]">
//               Review the refund cancellation and payment destination before confirming
//             </DialogDescription>

//             {/* Info strip */}
//             <div className="mt-4 flex items-stretch">
//               <div className="flex w-[150px] shrink-0 flex-col justify-center bg-[#1C1C1C] px-3 py-1 text-white">
//                 <span className="text-[12px] text-white">Booking ID</span>
//                 <span className="text-[16px] font-bold">{bookingLabel(cancellation.booking_id)}</span>
//               </div>

//               <InfoCell label="Rider" className="border-r-0 min-w-[200px]">
//                 {rider ? `${rider.name} • ${rider.unique_id ?? '--'}` : '--'}
//               </InfoCell>
//               <InfoCell label="Requested Route" divider className='max-w-[200px]'>
//                 {ride ? `${ride.pickup_address ?? '--'} → ${ride.dropoff_address ?? '--'}` : '--'}
//               </InfoCell>
//               <InfoCell label="Paid Via" divider>
//                 {paidVia}
//               </InfoCell>
//               <InfoCell label="Cancellation" divider>
//                 <span className="text-[#DD4132]">{cancellation.reason ?? 'Not given'}</span>
//               </InfoCell>
//             </div>

//             {/* Body */}
//             <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
//               {/* LEFT */}
//               <div className="space-y-4">
//                 <div className="rounded-[15px] border border-[#E5E5E5] bg-white p-5">
//                   <h3 className="mb-3 text-[16px] font-bold text-[#1C1C1C]">Refund Summary</h3>

//                   <SummaryRow label="Amount Charged" value={money(charged)} />
//                   <SummaryRow label="Cancellation Fee" value={`-${money(fee)}`} valueClass="text-[#DD4132]" />
//                   <SummaryRow label="Amount Refunded" value={money(refunded)} last />

//                   <div className="mt-3 flex items-center justify-between rounded-[10px] bg-[#D0FF13] px-3 py-2 text-[#1C1C1C]">
//                     <span className="text-[14px] font-medium">Remaining Refundable</span>
//                     <span className="text-[16px] font-bold">{money(remaining)}</span>
//                   </div>
//                 </div>

//                 <label className="flex cursor-pointer items-center gap-3 rounded-[15px] bg-[#F7F7F7] px-5 py-[30.5px] text-[14px] text-[#000000]">
//                   <input
//                     type="checkbox"
//                     checked={notify}
//                     onChange={(e) => setNotify(e.target.checked)}
//                     className="size-4.5 accent-[#1C1C1C]"
//                   />
//                   Notify rider when refund is issued
//                 </label>
//               </div>

//               {/* RIGHT */}
//               <div className="rounded-[15px] bg-white p-5 shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)]">
//                 {/* Amount */}
//                 <FieldLabel>Refund Amount</FieldLabel>
//                 <div className="flex h-[50px] overflow-hidden rounded-[10px] border border-[#6B6B6B]/40">
//                   <span className="grid w-[50px] place-items-center bg-[#6B6B6B] text-[16px] font-bold text-[#D0FF13]">
//                     $
//                   </span>
//                   <input
//                     inputMode="decimal"
//                     value={amount}
//                     placeholder="Enter amount"
//                     onChange={(e) => {
//                       const v = e.target.value;
//                       if (v === '' || /^\d*\.?\d{0,2}$/.test(v)) setAmount(v);
//                     }}
//                     className="h-full flex-1 px-3 text-[14px] font-medium text-[#1C1C1C] outline-none placeholder:text-[#9B9B9B] placeholder:text-[#9B9B9B]"
//                   />
//                 </div>
//                 {amount !== '' && amountNum > remaining && (
//                   <p className="mt-1 text-[11px] text-[#DD4132]">
//                     Amount remaining refundable ({money(remaining)}) se zyada nahi ho sakta.
//                   </p>
//                 )}

//                 {/* Destination */}
//                 <FieldLabel className="mt-4">Refund Destination</FieldLabel>
//                 <div
//                   className={cn(
//                     'flex h-[40px] overflow-hidden rounded-[25px]',
//                     destinations.length > 1 ? 'bg-[#F7F7F7]' : 'w-[200px]',
//                   )}
//                 >
//                   {destinations.map((d) => {
//                     const active = destination === d.key;
//                     return (
//                       <button
//                         key={d.key}
//                         type="button"
//                         onClick={() => setDestination(d.key)}
//                         className={cn(
//                           'flex-1 rounded-full text-[14px] font-semibold transition-colors',
//                           active ? 'bg-[#353535] text-white' : 'text-[#1C1C1C]',
//                         )}
//                       >
//                         {d.label}
//                       </button>
//                     );
//                   })}
//                 </div>

//                 {/* Reason */}
//                 <FieldLabel className="mt-4">Refund Reason</FieldLabel>
//                 {/* <div className="relative">
//                   <select
//                     value={reason}
//                     onChange={(e) => setReason(e.target.value)}
//                     className={cn(
//                       'h-[50px] w-full appearance-none rounded-[10px] border border-[#6B6B6B] bg-white px-3 pr-9 text-[14px] font-medium outline-none',
//                       reason ? 'text-[#1C1C1C]' : 'text-[#9B9B9B]',
//                     )}
//                   >
//                     <option value="" disabled>
//                       Select reason
//                     </option>
//                     {REFUND_REASONS.map((r) => (
//                       <option key={r} value={r} className="text-[#1C1C1C]">
//                         {r}
//                       </option>
//                     ))}
//                   </select>
//                   <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#1C1C1C]" />
//                 </div> */}
//                 <input
//   type="text"
//   value={reason}
//   onChange={(e) => setReason(e.target.value)}
//   placeholder="Enter reason"
//   className="h-[50px] w-full rounded-[10px] border border-[#6B6B6B] bg-white px-3 text-[14px] font-medium text-[#1C1C1C] outline-none placeholder:text-[#9B9B9B]"
// />

//                 {/* Note */}
//                 <FieldLabel className="mt-4">
//                   Admin Note <span className="font-normal text-[#6B6B6B]">(optional)</span>
//                 </FieldLabel>
//                 <textarea
//                   value={note}
//                   onChange={(e) => setNote(e.target.value)}
//                   placeholder="Add an optional internal note..."
//                   className="h-[100px] w-full resize-none rounded-[10px] border border-[#6B6B6B] px-3 py-2 text-[14px] text-[#1C1C1C] outline-none placeholder:font-normal"
//                 />
//               </div>
//             </div>

//             {refund.isError && (
//               <p className="mt-4 rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
//                 {getErrorMessage(refund.error)}
//               </p>
//             )}

//             {/* Footer button */}
//             <div className="mt-auto flex justify-end pt-6">
//               <button
//                 type="button"
//                 disabled={!canSubmit || refund.isPending}
//                 onClick={() => refund.mutate()}
//                 className={cn(
//                   'h-[50px] min-w-[200px] rounded-[10px] px-6 text-[16px] font-semibold transition-colors',
//                   canSubmit
//                     ? 'bg-[#1C1C1C] text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#333]'
//                     : 'cursor-not-allowed bg-[#E5E5E5] text-[#1C1C1C]',
//                   refund.isPending && 'opacity-60',
//                 )}
//               >
//                 {refund.isPending
//                   ? 'Issuing…'
//                   : amountValid
//                     ? `Issued $${amountNum} Refund`
//                     : 'Issued Refund'}
//               </button>
//             </div>
//           </div>
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// }

// /* ─────────────── Small helpers ─────────────── */

// function InfoCell({
//   label,
//   children,
//   divider,
//   className,
// }: {
//   label: string;
//   children: React.ReactNode;
//   divider?: boolean;
//   className?: string;
// }) {
//   return (
//     <div
//       className={cn(
//         'flex flex-1 flex-col justify-center px-5 ',
//         divider && 'border-l border-[#6B6B6B]',
//         className,
//       )}
//     >
//       <span className="text-[12px] text-[#1C1C1C]">{label}</span>
//       <span className="truncate text-[16px] font-bold text-[#1C1C1C]">{children}</span>
//     </div>
//   );
// }

// function SummaryRow({
//   label,
//   value,
//   valueClass,
//   last,
// }: {
//   label: string;
//   value: string;
//   valueClass?: string;
//   last?: boolean;
// }) {
//   return (
//     <div
//       className={cn(
//         'flex items-center justify-between py-3 text-[12px]',
//         !last && 'border-b border-[#E5E5E5]',
//       )}
//     >
//       <span className="text-[#1C1C1C] ">{label}</span>
//       <span className={cn('text-[14px] font-semibold text-[#1C1C1C]', valueClass)}>{value}</span>
//     </div>
//   );
// }

// function FieldLabel({ children, className }: { children: React.ReactNode; className?: string }) {
//   return <p className={cn('mb-1.5 text-[12px] font-semibold text-[#000000]', className)}>{children}</p>;
// }

/* eslint-disable react-hooks/set-state-in-effect */
// src/components/bookings/components/cancelled/issue-refund-dialog.tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

import { getErrorMessage } from '@/apis/client';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/common/ui/dialog';
import { queryKeys } from '@/config/query-keys';
import type { Cancellation } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';

import { bookingDetailQuery, refundCancellation } from '../../apis/ride-routes.api';
import { bookingLabel } from '../../utils/route-labels';

interface Props {
  cancellation: Cancellation | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Refund success ke baad parent dialog band karne ke liye (optional) */
  onDone?: () => void;
}

const money = (n: number) => `$${n.toFixed(2)}`;

export function IssueRefundDialog({ cancellation, open, onOpenChange, onDone }: Props) {
  const queryClient = useQueryClient();

  const [amount, setAmount] = useState('');
  const [destination, setDestination] = useState<'gateway' | 'wallet'>('wallet');
  const [reason, setReason] = useState('');
  const [note, setNote] = useState('');
  const [notify, setNotify] = useState(true);

  const booking = useQuery({
    ...bookingDetailQuery(cancellation?.booking_id ?? 0),
    enabled: open && cancellation !== null,
  });

  const ride = booking.data?.ride;
  const rider = booking.data?.rider;

  const paidVia = ride?.payment_method ?? '--';
  const paidViaIsWallet = paidVia.toLowerCase().includes('wallet');

  // ── Summary numbers ──
  const charged = Number(cancellation?.fare_total ?? 0);
  const fee = Number(cancellation?.cancellation_fee ?? 0);
  const refunded = Number(cancellation?.refund_amount ?? 0);
  const remaining = Math.max(charged - refunded, 0);

  const amountNum = Number(amount);
  const amountValid = amount !== '' && amountNum > 0 && amountNum <= remaining;
  const canSubmit = amountValid && reason.trim() !== '';

  // dialog khulte hi form reset
  useEffect(() => {
    if (!open || !cancellation) return;
    setAmount(remaining > 0 ? String(remaining) : '');
    setDestination(cancellation.refund_destination === 'gateway' ? 'gateway' : 'wallet');
    setReason('');
    setNote('');
    setNotify(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, cancellation?.booking_id]);

  // Wallet se pay hua ho to destination sirf Wallet
  useEffect(() => {
    if (paidViaIsWallet) setDestination('wallet');
  }, [paidViaIsWallet]);

  const destinations = useMemo(
    () =>
      paidViaIsWallet
        ? ([{ key: 'wallet', label: 'Wallet' }] as const)
        : ([
            { key: 'gateway', label: paidVia },
            { key: 'wallet', label: 'Wallet' },
          ] as const),
    [paidVia, paidViaIsWallet],
  );

  const refund = useMutation({
    mutationFn: () =>
      refundCancellation(cancellation!.booking_id, {
        refund_destination: destination,
        // 👇 backend in fields ko accept karta ho to ye chalenge, warna api file me type add karna
        amount: amountNum,
        reason: reason.trim(),
        admin_note: note.trim() || undefined,
        notify_rider: notify,
      } as Parameters<typeof refundCancellation>[1]),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      onOpenChange(false);
      onDone?.();
    },
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn('fixed inset-0 z-[60] bg-black/40')}
        className={cn(
          'fixed left-[240px] right-0 top-[80px] bottom-0 z-[70]',
          'w-auto max-w-none translate-x-0 translate-y-0 rounded-none border-0 bg-white p-0',
          'overflow-visible',
          'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
        )}
      >
        {/* Close tab (panel ke upar, right side) */}
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          className="absolute -top-[35px] right-0 inline-flex h-[35px] items-center gap-2 rounded-t-[8px] bg-[#1C1C1C] px-6 text-[14px] font-semibold text-white"
        >
          <X className="size-4" />
          Close
        </button>

        {cancellation && (
          <div className="flex h-full flex-col overflow-y-auto overflow-x-hidden p-5">
            {/* Title */}
            <DialogTitle className="text-[20px] font-bold text-[#000000]">Issue Refund</DialogTitle>
            <DialogDescription className=" text-[14px] font-medium text-[#1C1C1C]">
              Review the refund cancellation and payment destination before confirming
            </DialogDescription>

            {/* Info strip */}
            <div className="mt-4 flex items-stretch">
              <div className="flex w-[150px] shrink-0 flex-col justify-center bg-[#1C1C1C] px-3 py-1 text-white">
                <span className="text-[12px] text-white">Booking ID</span>
                <span className="text-[16px] font-bold">{bookingLabel(cancellation.booking_id)}</span>
              </div>

           <InfoCell label="Rider" className="min-w-[260px] whitespace-nowrap">
  {rider ? (
    <>
      <span className="font-bold">{rider.name}</span>
      {' • '}
      <span className="font-medium">{rider.unique_id ?? '--'}</span>
    </>
  ) : (
    '--'
  )}
</InfoCell>
              <InfoCell label="Requested Route" divider className="flex-[2]">
                {ride ? `${ride.pickup_address ?? '--'} → ${ride.dropoff_address ?? '--'}` : '--'}
              </InfoCell>
              <InfoCell label="Paid Via" divider>
                {paidVia}
              </InfoCell>
              <InfoCell label="Cancellation" divider>
                <span className="text-[#DD4132]">{cancellation.reason ?? 'Not given'}</span>
              </InfoCell>
            </div>

            {/* Body */}
            <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
              {/* LEFT */}
              <div className="space-y-4">
                <div className="rounded-[15px] border border-[#E5E5E5] bg-white p-5">
                  <h3 className="mb-3 text-[16px] font-bold text-[#1C1C1C]">Refund Summary</h3>

                  <SummaryRow label="Amount Charged" value={money(charged)} />
                  <SummaryRow label="Cancellation Fee" value={`-${money(fee)}`} valueClass="text-[#DD4132]" />
                  <SummaryRow label="Amount Refunded" value={money(refunded)} last />

                  <div className="mt-3 flex items-center justify-between rounded-[10px] bg-[#D0FF13] px-3 py-2 text-[#1C1C1C]">
                    <span className="text-[14px] font-medium">Remaining Refundable</span>
                    <span className="text-[16px] font-bold">{money(remaining)}</span>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-3 rounded-[15px] bg-[#F7F7F7] px-5 py-[30.5px] text-[14px] text-[#000000]">
                  <input
                    type="checkbox"
                    checked={notify}
                    onChange={(e) => setNotify(e.target.checked)}
                    className="size-4.5 accent-[#1C1C1C]"
                  />
                  Notify rider when refund is issued
                </label>
              </div>

              {/* RIGHT */}
              <div className="rounded-[15px] bg-white p-5 shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)]">
                {/* Amount */}
                <FieldLabel>Refund Amount</FieldLabel>
                <div className="flex h-[50px] overflow-hidden rounded-[10px] border border-[#6B6B6B]/40">
                  <span className="grid w-[50px] place-items-center bg-[#6B6B6B] text-[16px] font-bold text-[#D0FF13]">
                    $
                  </span>
                  <input
                    inputMode="decimal"
                    value={amount}
                    placeholder="Enter amount"
                    onChange={(e) => {
                      const v = e.target.value;
                      if (v === '' || /^\d*\.?\d{0,2}$/.test(v)) setAmount(v);
                    }}
                    className="h-full flex-1 px-3 text-[14px] font-medium text-[#1C1C1C] outline-none placeholder:text-[#9B9B9B]"
                  />
                </div>
                {amount !== '' && amountNum > remaining && (
                  <p className="mt-1 text-[11px] text-[#DD4132]">
                    Amount remaining refundable ({money(remaining)}) se zyada nahi ho sakta.
                  </p>
                )}

                {/* Destination */}
                <FieldLabel className="mt-4">Refund Destination</FieldLabel>
                <div
                  className={cn(
                    'flex h-[40px] overflow-hidden rounded-[25px]',
                    destinations.length > 1 ? 'bg-[#F7F7F7]' : 'w-[200px]',
                  )}
                >
                  {destinations.map((d) => {
                    const active = destination === d.key;
                    return (
                      <button
                        key={d.key}
                        type="button"
                        onClick={() => setDestination(d.key)}
                        className={cn(
                          'flex-1 rounded-full text-[14px] font-semibold transition-colors',
                          active ? 'bg-[#353535] text-white' : 'text-[#1C1C1C]',
                        )}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </div>

                {/* Reason */}
                <FieldLabel className="mt-4">Refund Reason</FieldLabel>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Enter reason"
                  className="h-[50px] w-full rounded-[10px] border border-[#6B6B6B] bg-white px-3 text-[14px] font-medium text-[#1C1C1C] outline-none placeholder:text-[#9B9B9B]"
                />

                {/* Note */}
                <FieldLabel className="mt-4">
                  Admin Note <span className="font-normal text-[#6B6B6B]">(optional)</span>
                </FieldLabel>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add an optional internal note..."
                  className="h-[100px] w-full resize-none rounded-[10px] border border-[#6B6B6B] px-3 py-2 text-[14px] text-[#1C1C1C] outline-none placeholder:font-normal"
                />
              </div>
            </div>

            {refund.isError && (
              <p className="mt-4 rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
                {getErrorMessage(refund.error)}
              </p>
            )}

            {/* Footer button */}
            <div className="mt-auto flex justify-end pt-6">
              <button
                type="button"
                disabled={!canSubmit || refund.isPending}
                onClick={() => refund.mutate()}
                className={cn(
                  'h-[50px] min-w-[200px] rounded-[10px] px-6 text-[16px] font-semibold transition-colors',
                  canSubmit
                    ? 'bg-[#1C1C1C] text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#333]'
                    : 'cursor-not-allowed bg-[#E5E5E5] text-[#1C1C1C]',
                  refund.isPending && 'opacity-60',
                )}
              >
                {refund.isPending
                  ? 'Issuing…'
                  : amountValid
                    ? `Issued $${amountNum} Refund`
                    : 'Issued Refund'}
              </button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

/* ─────────────── Small helpers ─────────────── */

function InfoCell({
  label,
  children,
  divider,
  className,
}: {
  label: string;
  children: React.ReactNode;
  divider?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-1 flex-col justify-center px-5 py-1',
        divider && 'border-l border-[#6B6B6B]',
        className,
      )}
    >
      <span className="text-[12px] text-[#1C1C1C]">{label}</span>
      <span className="break-words text-[16px] font-bold leading-snug text-[#1C1C1C]">
        {children}
      </span>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  valueClass,
  last,
}: {
  label: string;
  value: string;
  valueClass?: string;
  last?: boolean;
}) {
  return (
    <div
      className={cn(
        'flex items-center justify-between py-3 text-[12px]',
        !last && 'border-b border-[#E5E5E5]',
      )}
    >
      <span className="text-[#1C1C1C] ">{label}</span>
      <span className={cn('text-[14px] font-semibold text-[#1C1C1C]', valueClass)}>{value}</span>
    </div>
  );
}

function FieldLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('mb-1.5 text-[12px] font-semibold text-[#000000]', className)}>{children}</p>;
}  