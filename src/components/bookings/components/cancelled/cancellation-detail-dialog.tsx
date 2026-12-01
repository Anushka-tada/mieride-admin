
// // src/components/bookings/components/cancelled/cancellation-detail-dialog.tsx
// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import {
//   ArrowLeft,
//   // Car,
//   Download,
//   // Star,
// } from 'lucide-react';
// import { useState } from 'react';

// import { getErrorMessage } from '@/apis/client';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';
// import { Skeleton } from '@/components/common/ui/skeleton';
// import { queryKeys } from '@/config/query-keys';
// import type { Cancellation, RefundOutcome } from '@/types/ride-routes.types';
// import { cn } from '@/utils/cn';

// import { bookingDetailQuery, refundCancellation, restoreBooking } from '../../apis/ride-routes.api';
// import { ReceiptDialog } from '../../receipt-dialog';
// import { bookingLabel, twoDigits } from '../../utils/route-labels';
// import greenCheck from '@/assets/icons/greenCheck.svg';
// import twoxRefund from '@/assets/icons/2xrefund.svg';
// import partial from '@/assets/icons/partial.svg';
// import noRefund from '@/assets/icons/noRefund.svg';
// import { IssueRefundDialog } from './issue-refund-dialog';
// // import { storageUrl } from '@/utils/storage-url';


// /* ─────────────── Refund status map ─────────────── */

// type NoteKind = 'check' | 'ban' | 'warn' | 'sparkle';

// const REFUND_STATUS: Record<
//   RefundOutcome,
//   { label: string; tone: string; note: string; noteIcon: NoteKind; noteTone: string }
// > = {
//   full: {
//     label: 'Full Refund Issued',
//     tone: 'bg-[#1C1C1C] text-[#D0FF13]',
//     note: "The Full Eligible Amount Was Returned To The Rider's Payment Method.",
//     noteIcon: 'check',
//     noteTone: 'text-[#00A431]',
//   },
//   partial: {
//     label: 'Partial Refund Issued',
//     tone: 'bg-[#FFBF00] text-[#1C1C1C]',
//     note: 'A Partial Refund Was Issued After Applicable Cancellation Charges Were Deducted.',
//     noteIcon: 'warn',
//     noteTone: 'text-[#FFB500]',
//   },
//   none: {
//     label: 'Not Eligible For Refund',
//     tone: 'bg-[#FFEAE8] text-[#DD4132]',
//     note: 'No Refund Was Issued Because The Cancellation Did Not Meet The Refund Policy.',
//     noteIcon: 'ban',
//     noteTone: 'text-[#DD4132]',
//   },
//   double: {
//     label: '2X Refund Issued',
//     tone: 'bg-[#8B57ED] text-[#FFFFFF]',
//     note: 'A 2× Refund Was Issued Under The Mie Sharing Assured Policy Because The Ride Was Cancelled By Admin.',
//     noteIcon: 'sparkle',
//     noteTone: 'text-[#8B57ED]',
//   },
//   null:{
//     label: '',
//     tone: '',
//     note: '',
//     noteIcon: 'sparkle',
//     noteTone: '',
//   },
// };

// function NoteIcon({ kind, className }: { kind: NoteKind; className?: string }) {
//   const src =
//     kind === 'check'
//       ? greenCheck
//       : kind === 'warn'
//         ? partial
//         : kind === 'ban'
//           ? noRefund
//           : twoxRefund;

//   return <img src={src} alt="" className={className} />;
// }
// /* ─────────────── Stage helpers ─────────────── */

// function driverWasAssigned(stage: string): boolean {
//   return stage === 'offered' || stage === 'accepted' || stage === 'enroute';
// }

// const STAGE: Record<string, string> = {
//   pending: 'Current Group',
//   manual: 'Manual',
//   offered: 'Assigned',
//   accepted: 'Accepted',
//   enroute: 'Enroute',
// };

// /** Fields the endpoint may not carry yet — kept optional so `--` renders cleanly. */
// // type CancellationExtra = {
// //   refunded_at?: string | null;
// // };

// function formatRawDateTime(isoStr: string | null | undefined): string {
//   if (!isoStr) return '--';
  
//   const [datePart, timePart] = isoStr.split('T');
//   if (!datePart) return isoStr;
  
//   const [year, month, day] = datePart.split('-');
//   const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
//   const formattedDate = `${day} ${months[Number(month) - 1]} ${year}`;
  
//   if (!timePart) return formattedDate;
  

//   const cleanTime = timePart.substring(0, 5); 
//   const [hourStr, minuteStr] = cleanTime.split(':');
  
//   let hours = Number(hourStr);
//   const ampm = hours >= 12 ? 'PM' : 'AM';
//   hours = hours % 12 || 12;
  
//   return `${formattedDate}, ${hours}:${minuteStr} ${ampm}`;
// }


// interface Props {
//   cancellation: Cancellation | null;
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
// }

// /* ─────────────── Screen ─────────────── */

// export function CancellationDetailDialog({ cancellation, open, onOpenChange }: Props) {
//   const queryClient = useQueryClient();
//   const [receiptOpen, setReceiptOpen] = useState(false);
//   const [refundOpen, setRefundOpen] = useState(false);

//   const booking = useQuery({
//     ...bookingDetailQuery(cancellation?.booking_id ?? 0),
//     enabled: open && cancellation !== null,
//   });

//   const refund = useMutation({
//     mutationFn: () =>
//       refundCancellation(cancellation!.booking_id, {
//         refund_destination: cancellation!.refund_destination === 'gateway' ? 'gateway' : 'wallet',
//       }),
//     onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all }),
//   });

//   const restore = useMutation({
//     mutationFn: () => restoreBooking(cancellation!.booking_id),
//     onSuccess: async () => {
//       await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
//       onOpenChange(false);
//     },
//   });

//  // const status = cancellation ? REFUND_STATUS[cancellation.refund_outcome] : null;
//   const status = cancellation?.refund_outcome ? REFUND_STATUS[cancellation.refund_outcome] : null;
//   const ride = booking.data?.ride;
//   const rider = booking.data?.rider;
//    const driverWasOnRide = cancellation ? driverWasAssigned(cancellation.cancellation_stage) : false;
//   // const refundedAt = cancellation
//   //   ? (cancellation as Cancellation & CancellationExtra).refunded_at
//   //   : null;

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         overlayClassName={cn(
//           'fixed left-[240px] right-0 top-[60px] bottom-0 z-40 ',
//           'bg-black/20 backdrop-blur-sm',
//         )}
//         className={cn(
//           'fixed left-[240px] right-0 top-0 bottom-0 z-50 bg-[#F9FAF4]',
//           'w-auto max-w-none translate-x-0 translate-y-0',
//           'overflow-y-auto p-5',
//           'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
//         )}
//       >
//         {cancellation === null ? null : (
//           <div className="mx-auto w-full max-w-[1400px] space-y-5">
//             {/* Header */}
//             <div className="flex flex-wrap items-start justify-between gap-4">
//               <div>
//                 <DialogTitle className="text-[20px] font-bold text-[#000000]">
//                   Rider Cancellation Details
//                 </DialogTitle>
//                 <DialogDescription className=" text-[14px] text-[#000000] font-medium">
//                   Review who cancelled the ride, when it was cancelled, the reason provided, and any
//                   applicable refund or fee.
//                 </DialogDescription>
//               </div>
//               <span className="rounded-[7px] border border-[#DD4132] bg-[#FFECEB] text-center w-[130px] py-[6px] text-[12px] font-semibold text-[#DD4132]">
//                 Cancelled
//               </span>
//             </div>

//             {/* Split pills row */}
//             <div className="flex flex-wrap items-center justify-between gap-3">
//               <SplitPill left="Booking ID" right={bookingLabel(cancellation.booking_id)} />
//               {rider && <SplitPill left={rider.name} right={rider.unique_id ?? '--'} />}
//             </div>

//             {booking.isError ? (
//               <ErrorState
//                 title="Couldn't load the ride behind this cancellation"
//                 error={booking.error}
//                 onRetry={() => void booking.refetch()}
//               />
//             ) : (
//               <>
//                 {/* Ride Summary */}
//                 <section>
//                   <h2 className="mb-2 text-[16px] font-semibold text-[#1C1C1C]">Ride Summary</h2>
//                   {booking.isPending ? (
//                     <Skeleton className="h-32 w-full" />
//                   ) : (
//                     <div className="grid gap-x-12 gap-y-1  bg-white px-5 py-2.5 md:grid-cols-2">
//                       <Row label="Source" value={ride?.pickup_address ?? '--'} />
//                       <Row label="Destination" value={ride?.dropoff_address ?? '--'} />
//                       <Row label="Ride Category" value={ride?.category ?? '--'} />
//                       <Row label="Ride Type" value={cancellation.ride_type} />
//                      <Row label="Ride Booked At" value={formatRawDateTime(ride?.created_at)} />
//                      <Row
//   label="Ride Scheduled For"
//   value={
//     ride?.is_asap
//       ? 'ASAP'
//       : `${ride?.time_choice === 'dropoff_by' ? 'Drop-off' : 'Pickup at'} ${
//           ride?.depart_date ? formatRawDateTime(`${ride.depart_date}T${ride.depart_time}`) : '--'
//         }`
//   }
// />
//                       <Row label="Paid Via" value={ride?.payment_method ?? '--'} />
//                       <Row label="Passenger" value={twoDigits(cancellation.passengers)} />
//                     </div>
//                   )}
//                 </section>

//                 {/* Cancellation + Refund */}
//                 <div className="grid gap-6 lg:grid-cols-2">
//                   <section>
//                     <h2 className="mb-2 text-[16px] font-semibold text-[#1C1C1E]">
//                       Cancellation Summary
//                     </h2>
//                     <Facts
//                       rows={[
//                         [
//                           'Cancelled By',
//                           <span className="capitalize">{cancellation.cancelled_by}</span>,
//                         ],
//                         ['Cancellation Reason', cancellation.reason ?? 'Not given'],
//                        ['Cancelled On', formatRawDateTime(cancellation.cancelled_at)],
//                         [
//                           'Cancellation Stage',
//                           STAGE[cancellation.cancellation_stage] ?? cancellation.cancellation_stage,
//                         ],
//                         [
//                           'Driver Status At Cancellation',
//                           driverWasOnRide ? (
//                             <span className="text-[#00A431]">Assigned</span>
//                           ) : (
//                             <span className="text-[#DD4132]">Not Assigned</span>
//                           ),
//                         ],
//                         // ...(cancellation.is_guaranteed
//                         //   ? ([['Guaranteed Ride', <span className="text-[#00A431]">Yes</span>]] as [
//                         //       string,
//                         //       React.ReactNode,
//                         //     ][])
//                         //   : []),
//                       ]}
//                     />

//                     {/* {driverWasOnRide && (
//                       <DriverCard
//                         name={rider?.name ?? '--'}
//                         uniqueId={rider?.unique_id ?? '--'}
//                         image={rider?.image ?? null}
//                         vehicleNo="--"
//                         vehicleName="--"
//                       />
//                     )} */}
//                   </section>

//                   <section>
//                     <h2 className="mb-2 text-[16px] font-semibold text-[#1C1C1C]">Refund Summary</h2>
//                     <Facts
//                       rows={[
//                         [
//                           'Refund Status',
//                           <span
//                             className={cn(
//                               'inline-flex items-center rounded-[5px] px-3 py-[3x] text-[12px] font-medium',
//                               status?.tone,
//                             )}
//                           >
//                             {status?.label}
//                           </span>,
//                         ],
//                         ['Amount Paid', `$${cancellation.fare_total}`],
//                         ['Cancellation Fee', `$${cancellation.cancellation_fee}`],
//                         [
//                           'Refund Amount',
//                           <span
//                             className={cn(
//                               'inline-flex items-center w-full h-full font-semibold px-4',
//                               cancellation.refund_outcome === 'none'
//                                 ? 'bg-[#FFEAE8] text-[#DD4132]'
//                                 : 'bg-[#E2FFEB] text-[#00A431]',
//                             )}
//                           >
//                             ${cancellation.refund_amount}
//                           </span>,
//                         ],
//                          ['Refunded To', cancellation.refunded_to ?? 'Not Applicable'],
//                        [
//   'Refunded On',
//   formatRawDateTime(cancellation.cancelled_at),
// ],
//                       ]}
//                     />
//                     {status && (
//                       <p className="mt-5  flex items-center justify-center gap-[13px] text-[14px] italic text-[#6B6B6B]">
//                         <NoteIcon
//                           kind={status.noteIcon}
//                           className={cn('mt-0.5 size-4 shrink-0', status.noteTone)}
//                         />
//                         {status.note}
//                       </p>
//                     )}
//                   </section>
//                 </div>
//               </>
//             )}

//             {(refund.isError || restore.isError) && (
//               <p className="rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
//                 {getErrorMessage(refund.error ?? restore.error)}
//               </p>
//             )}
//             {refund.isSuccess && (
//               <p className="rounded-md bg-[#E2FFEB] px-3 py-2 text-[11px] font-medium text-[#00A431]">
//                 The refund was topped up to the full fare.
//               </p>
//             )}

//             {/* Footer */}
//             <div className="flex flex-wrap items-center justify-between gap-3 pt-2 mt-1-">
//               <div className="flex flex-wrap items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => onOpenChange(false)}
//                   className="inline-flex h-[50px] w-[120px] items-center justify-center gap-1.5 rounded-[10px] border border-[#1C1C1C] bg-white px-5 text-[16px] font-semibold text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] transition-colors hover:bg-[#F7F7F7]"
//                 >
//                   <ArrowLeft className="size-4" />
//                   Back
//                 </button>

//                 {cancellation.refund_outcome !== 'full' &&
//                   cancellation.refund_outcome !== 'double' && (
//                     <button
//                       type="button"
//                       disabled={refund.isPending}
//                       onClick={() => setRefundOpen(true)}
//                       className="inline-flex h-[50px] w-[120px] items-center justify-center gap-2 rounded-[8px] bg-[#1C1C1C] px-6 text-[16px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] transition-colors hover:bg-[#333] disabled:opacity-50"
//                     >
//                       {refund.isPending ? 'Refunding…' : 'Refund'}
//                     </button>
//                   )}

//                 {cancellation.refund_outcome === 'none' && (
//                   <button
//                     type="button"
//                     disabled={restore.isPending}
//                     onClick={() => restore.mutate()}
//                     className="inline-flex h-[44px] items-center gap-2 rounded-[8px] bg-[#1C1C1C] px-6 text-[14px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)] transition-colors hover:bg-[#333] disabled:opacity-50"
//                   >
//                     {restore.isPending ? 'Restoring…' : 'Restore to Current Group'}
//                   </button>
//                 )}
//               </div>

//             <div className="flex flex-wrap items-center gap-2">
//   <button
//     disabled
//     type="button"
//     onClick={() => setReceiptOpen(true)}
//     className="inline-flex h-[50px] w-[180px] items-center justify-center gap-[16px] rounded-[10px] bg-[#1C1C1C] px-5 text-[14px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#1C1C1C]"
//   >
//     <Download className="size-5" />
//     Admin Receipt
//   </button>
//   <button
//     disabled
//     type="button"
//     onClick={() => setReceiptOpen(true)}
//     className="inline-flex h-[50px] w-[180px] items-center justify-center gap-[16px] rounded-[10px] bg-[#1C1C1C] px-5 text-[14px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#1C1C1C]"
//   >
//     <Download className="size-5" />
//     User Receipt
//   </button>
// </div>
//             </div>

//             <ReceiptDialog
//               scope="booking"
//               id={cancellation.booking_id}
//               open={receiptOpen}
//               onOpenChange={setReceiptOpen}
//             />
//             <IssueRefundDialog
//   cancellation={cancellation}
//   open={refundOpen}
//   onOpenChange={setRefundOpen}
//   onDone={() => onOpenChange(false)}
// />
//           </div>
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// }

// /* ─────────────── Split pill ─────────────── */

// function SplitPill({ left, right }: { left: string; right: string }) {
//   return (
//     <span className="inline-flex overflow-hidden  border border-[#1C1C1C] text-[14px] font-semibold">
//       <span className="bg-[#1C1C1C] text-center px-2 min-w-[130px] py-[9px] text-white">{left}</span>
//       <span className="bg-white px-4 py-[9px] px-2 min-w-[130px] text-[#1C1C1C]">{right}</span>
//     </span>
//   );
// }

// /* ─────────────── Row inside Ride Summary ─────────────── */

// function Row({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="flex items-center justify-between gap-6 py-[3px] text-[12px]">
//       <span className="text-[#000000] ">{label}</span>
//       <span className="truncate font-[14px] font-semibold text-[#000000]" title={value}>
//         {value}
//       </span>
//     </div>
//   );
// }

// /* ─────────────── Facts table ─────────────── */

// function Facts({ rows }: { rows: [string, React.ReactNode][] }) {
//   return (
//    <dl className="overflow-hidden">
//   {rows.map(([label, value]) => {
//     const noPadding = label === 'Refund Amount';

//     return (
//       <div
//         key={label}
//         className="grid grid-cols-2 border-b border-[#E5E5E5] last:border-0"
//       >
//         <dt
//           className={cn(
//             'flex h-[30px] items-center border-b border-b-[#FFFFFF] bg-[#E5E5E5] text-[12px] text-[#1C1C1C]',
//             noPadding ? 'px-0' : 'px-4',
//           )}
//         >
//           {label}
//         </dt>
//         <dd
//           className={cn(
//             'flex h-[30px] items-center bg-white text-[14px] font-medium text-[#1C1C1C]',
//             noPadding ? 'px-0' : 'px-4',
//           )}
//         >
//           {value}
//         </dd>
//       </div>
//     );
//   })}
// </dl>
//   );
// }

// /* ─────────────── Driver card (Figma) ─────────────── */

// // function DriverCard({
// //   name,
// //   uniqueId,
// //   image,
// //   vehicleNo,
// //   vehicleName,
// // }: {
// //   name: string;
// //   uniqueId: string;
// //   image: string | null;
// //   vehicleNo: string;
// //   vehicleName: string;
// // }) {
// //   const initials = name
// //     .split(/\s+/)
// //     .slice(0, 2)
// //     .map((w) => w[0]?.toUpperCase())
// //     .join('');

// //   return (
// //     <div className="mt-3  bg-white p-[14px]">
// //       <div className="flex items-start gap-[10px]">
// //         {/* Avatar */}
// //         <div className="size-[86px] shrink-0 overflow-hidden rounded-[8px] bg-[#E5E5E5]">
// //           {image ? (
// //             // <img src={image} alt={name} className="h-full w-full object-cover" />
// //             <img  src={storageUrl(image)}/>
// //           ) : (
// //             <div className="grid h-full place-items-center text-[18px] font-bold text-[#6B6B6B]">
// //               {initials || '--'}
// //             </div>
// //           )}
// //         </div>

// //         <div className="min-w-0 flex-1">
// //           {/* ID badge */}
// //           <span className="h-[33px] w-[139px] flex items-center justify-center inline-block rounded-[7px] bg-[#353535] px-2 text-[13px] font-medium text-white">
// //             ID: {uniqueId}
// //           </span>
// //           {/* Name */}
// //           <p className="mt-[3px] truncate text-[21px] font-semibold leading-tight text-[#1C1C1C]">
// //             {name}
// //           </p>
// //           {/* Rating line */}
// //           <p className="mt-[2px] flex items-center gap-1 text-[15px] font-semibold text-[#6B6B6B]">
// //             <Star className="size-3 fill-[#FFB500] text-[#FFB500]" />
// //             <span>-- · -- Rides · --% AR</span>
// //           </p>
// //         </div>
// //       </div>

// //       {/* Vehicle pill + name */}
// //       <div className="mt-3 flex items-center gap-3">
// //         <span className="inline-flex items-center justify-center gap-2 h-[39px] rounded-[7px] bg-[#E5E5E5] px-4 py-[6px] text-[14px] font-bold text-[#1C1C1C]">
// //           <Car className="size-4" />
// //           {vehicleNo}
// //         </span>
// //         <span className="text-[18px] font-semibold text-[#1C1C1C]">{vehicleName}</span>
// //       </div>
// //     </div>

// //   );
// // }

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Download } from 'lucide-react';
import { useState } from 'react';

import { getErrorMessage } from '@/apis/client';
import { ErrorState } from '@/components/common/feedback/error-state';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { Skeleton } from '@/components/common/ui/skeleton';
import { queryKeys } from '@/config/query-keys';
import type { Cancellation, RefundOutcome } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';

import {
  cancellationDetailQuery, 
  refundCancellation,
  restoreBooking,
} from '../../apis/ride-routes.api';
import { ReceiptDialog } from '../../receipt-dialog';
import { bookingLabel, twoDigits } from '../../utils/route-labels';
import greenCheck from '@/assets/icons/greenCheck.svg';
import twoxRefund from '@/assets/icons/2xrefund.svg';
import partial from '@/assets/icons/partial.svg';
import noRefund from '@/assets/icons/noRefund.svg';
import { IssueRefundDialog } from './issue-refund-dialog';
import { storageUrl } from '@/utils/storage-url';

type NoteKind = 'check' | 'ban' | 'warn' | 'sparkle';

// ✅ Pending added
type RefundOutcomeExtended = RefundOutcome | 'pending' | 'null';

const REFUND_STATUS: Record<
  RefundOutcomeExtended,
  { label: string; tone: string; note: string; noteIcon: NoteKind; noteTone: string }
> = {
  full: {
    label: 'Full Refund Issued',
    tone: 'bg-[#1C1C1C] text-[#D0FF13]',
    note: "The Full Eligible Amount Was Returned To The Rider's Payment Method.",
    noteIcon: 'check',
    noteTone: 'text-[#00A431]',
  },
  partial: {
    label: 'Partial Refund Issued',
    tone: 'bg-[#FFBF00] text-[#1C1C1C]',
    note: 'A Partial Refund Was Issued After Applicable Cancellation Charges Were Deducted.',
    noteIcon: 'warn',
    noteTone: 'text-[#FFB500]',
  },
  none: {
    label: 'Not Eligible For Refund',
    tone: 'bg-[#FFEAE8] text-[#DD4132]',
    note: 'No Refund Was Issued Because The Cancellation Did Not Meet The Refund Policy.',
    noteIcon: 'ban',
    noteTone: 'text-[#DD4132]',
  },
  double: {
    label: '2X Refund Issued',
    tone: 'bg-[#8B57ED] text-[#FFFFFF]',
    note: 'A 2× Refund Was Issued Under The Mie Sharing Assured Policy Because The Ride Was Cancelled By Admin.',
    noteIcon: 'sparkle',
    noteTone: 'text-[#8B57ED]',
  },
  pending: { // ✅ New
    label: 'Pending Review',
    tone: 'bg-[#FFEAE8] text-[#DD4132]',
    note: 'This cancellation is pending review.',
    noteIcon: 'warn',
    noteTone: 'text-[#FFB500]',
  },
  null: {
    label: '',
    tone: '',
    note: '',
    noteIcon: 'sparkle',
    noteTone: '',
  },
};

function NoteIcon({ kind, className }: { kind: NoteKind; className?: string }) {
  const src =
    kind === 'check'
      ? greenCheck
      : kind === 'warn'
        ? partial
        : kind === 'ban'
          ? noRefund
          : twoxRefund;
  return <img src={src} alt="" className={className} />;
}

const STAGE: Record<string, string> = {
  pending: 'Current Group',
  manual: 'Manual',
  offered: 'Assigned',
  accepted: 'Accepted',
  enroute: 'Enroute',
};

function formatRawDateTime(isoStr: string | null | undefined): string {
  if (!isoStr) return '--';
  const [datePart, timePart] = isoStr.split('T');
  if (!datePart) return isoStr;
  const [year, month, day] = datePart.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const formattedDate = `${day} ${months[Number(month) - 1]} ${year}`;
  if (!timePart) return formattedDate;
  const cleanTime = timePart.substring(0, 5);
  const [hourStr, minuteStr] = cleanTime.split(':');
  let hours = Number(hourStr);
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${formattedDate}, ${hours}:${minuteStr} ${ampm}`;
}

interface Props {
  cancellation: Cancellation | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CancellationDetailDialog({ cancellation, open, onOpenChange }: Props) {
  const queryClient = useQueryClient();
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [refundOpen, setRefundOpen] = useState(false);

  // ✅ Use single source API
  const detail = useQuery({
    ...cancellationDetailQuery(cancellation?.booking_id ?? 0),
    enabled: open && cancellation !== null,
  });

  const refund = useMutation({
    mutationFn: () =>
      refundCancellation(cancellation!.booking_id, {
        refund_destination: cancellation!.refund_destination === 'gateway' ? 'gateway' : 'wallet',
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all }),
  });

  const restore = useMutation({
    mutationFn: () => restoreBooking(cancellation!.booking_id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      onOpenChange(false);
    },
  });

  const status = detail.data?.cancellation
    ? REFUND_STATUS[detail.data.cancellation.refund_outcome as RefundOutcomeExtended]
    : null;

  const c = detail.data?.cancellation;
  const driver = detail.data?.driver;
  const remainingRefundable = detail.data?.remaining_refundable ?? '0.00';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn(
          'fixed left-[240px] right-0 top-[60px] bottom-0 z-40',
          'bg-black/20 backdrop-blur-sm',
        )}
        className={cn(
          'fixed left-[240px] right-0 top-0 bottom-0 z-50 bg-[#F9FAF4]',
          'w-auto max-w-none translate-x-0 translate-y-0',
          'overflow-y-auto p-5',
          'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
        )}
      >
        {cancellation === null ? null : (
          <div className="mx-auto w-full max-w-[1400px] space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <DialogTitle className="text-[20px] font-bold text-[#000000]">
                  Rider Cancellation Details
                </DialogTitle>
                <DialogDescription className="text-[14px] text-[#000000] font-medium">
                  Review who cancelled the ride, when it was cancelled, the reason provided, and any
                  applicable refund or fee.
                </DialogDescription>
              </div>
              <span className="rounded-[7px] border border-[#DD4132] bg-[#FFECEB] text-center w-[130px] py-[6px] text-[12px] font-semibold text-[#DD4132]">
                Cancelled
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <SplitPill left="Booking ID" right={bookingLabel(cancellation.booking_id)} />
              {detail.data?.cancellation?.rider_name && (
                <SplitPill left={detail.data.cancellation.rider_name} right={detail.data.cancellation.rider_unique_id ?? '--'} />
              )}
            </div>

            {detail.isError ? (
              <ErrorState
                title="Couldn't load the ride behind this cancellation"
                error={detail.error}
                onRetry={() => void detail.refetch()}
              />
            ) : detail.isPending ? (
              <Skeleton className="h-64 w-full" />
            ) : (
              <>
                <section>
                  <h2 className="mb-2 text-[16px] font-semibold text-[#1C1C1C]">Ride Summary</h2>
                  <div className="grid gap-x-12 gap-y-1 bg-white px-5 py-2.5 md:grid-cols-2">
                    <Row label="Source" value={c?.pickup_address ?? '--'} />
                    <Row label="Destination" value={c?.dropoff_address ?? '--'} />
                    <Row label="Ride Category" value={c?.category ?? '--'} />
                    <Row label="Ride Type" value={c?.ride_type ?? '--'} />
                     <Row
                      label="Ride Booked At"
                      // value={
                      //   c?.created_at && c?.depart_time
                      //     ? formatRawDateTime(`${c.created_at}T${c.depart_time}`)
                      //     : '--'
                      // }
                      value="--"
                    />
                    <Row
                      label="Ride Scheduled For"
                      value={
                        c?.depart_date && c?.depart_time
                          ? formatRawDateTime(`${c.depart_date}T${c.depart_time}`)
                          : '--'
                      }
                    />
                    <Row label="Paid Via" value={c?.paid_via ?? '--'} />
                    <Row label="Passenger" value={twoDigits(c?.passengers ?? 0)} />
                  </div>
                </section>

                <div className="grid gap-6 lg:grid-cols-2">
                  <section>
                    <h2 className="mb-2 text-[16px] font-semibold text-[#1C1C1E]">
                      Cancellation Summary
                    </h2>
                    <Facts
                      rows={[
                        [
                          'Cancelled By',
                          <span className="capitalize">
                            {c?.cancelled_by === 'rider' ? 'User' : c?.cancelled_by}
                          </span>,
                        ],
                        ['Cancellation Reason', c?.reason ?? 'Not given'],
                        ['Cancelled On', formatRawDateTime(c?.cancelled_at)],
                        [
                          'Cancellation Stage',
                          STAGE[c?.cancellation_stage ?? ''] ?? c?.cancellation_stage ?? '--',
                        ],
                        [
                          'Driver Status At Cancellation',
                          c?.driver_status === 'assigned' ? (
                            <span className="text-[#00A431]">Assigned</span>
                          ) : (
                            <span className="text-[#DD4132]">Not Assigned</span>
                          ),
                        ],
                      ]}
                    />

                    {/* ✅ Driver card enabled */}
                    {c?.driver_status === 'assigned' && driver && (
                      <div className="mt-3 bg-white p-[14px]">
                        <div className="flex items-start gap-[10px]">
                          <div className="size-[86px] shrink-0 overflow-hidden rounded-[8px] bg-[#E5E5E5]">
                            {driver.image ? (
                              <img src={storageUrl(driver.image)} alt={driver.name} className="h-full w-full object-cover" />
                            ) : (
                              <div className="grid h-full place-items-center text-[18px] font-bold text-[#6B6B6B]">
                                {driver.name.slice(0, 2).toUpperCase()}
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <span className="h-[33px] w-[139px] flex items-center justify-center rounded-[7px] bg-[#353535] px-2 text-[13px] font-medium text-white">
                              ID: {driver.unique_id ?? '--'}
                            </span>
                            <p className="mt-[3px] truncate text-[21px] font-semibold leading-tight text-[#1C1C1C]">
                              {driver.name}
                            </p>
                            <p className="mt-[2px] flex items-center gap-1 text-[15px] font-semibold text-[#6B6B6B]">
                              {driver.rating ? `★ ${driver.rating}` : 'New'} ·{' '}
                              {driver.routes_completed === 0 ? '1st Ride' : `${driver.routes_completed} Rides`} ·{' '}
                              {driver.acceptance_rate !== null ? `${driver.acceptance_rate}% AR` : '--'}
                            </p>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center gap-3">
                          <span className="inline-flex items-center justify-center gap-2 h-[39px] rounded-[7px] bg-[#E5E5E5] px-4 py-[6px] text-[14px] font-bold text-[#1C1C1C]">
                            {driver.vehicle_no ?? '--'}
                          </span>
                          <span className="text-[18px] font-semibold text-[#1C1C1C]">
                            {driver.vehicle_name ?? '--'}
                          </span>
                        </div>
                      </div>
                    )}
                  </section>

                  <section>
                    <h2 className="mb-2 text-[16px] font-semibold text-[#1C1C1C]">Refund Summary</h2>
                    <Facts
                      rows={[
                        [
                          'Refund Status',
                          <span className={cn('inline-flex items-center rounded-[5px] px-3 py-[3px] text-[12px] font-medium', status?.tone)}>
                            {status?.label}
                          </span>,
                        ],
                        ['Amount Paid', `$${c?.fare_total ?? '0.00'}`],
                        ['Cancellation Fee', `$${c?.cancellation_fee ?? '0.00'}`],
                        [
                          'Refund Amount',
                          <span className={cn('inline-flex items-center w-full h-full font-semibold px-4', c?.refund_outcome === 'none' ? 'bg-[#FFEAE8] text-[#DD4132]' : 'bg-[#E2FFEB] text-[#00A431]')}>
                            ${c?.refund_amount ?? '0.00'}
                          </span>,
                        ],
                        ['Refunded To', c?.refunded_to ?? 'Not Applicable'],
                        // ✅ Use refunded_at
                        ['Refunded On', formatRawDateTime(c?.refunded_at)],
                      ]}
                    />
                    {status && (
                      <p className="mt-5 flex items-center justify-center gap-[13px] text-[14px] italic text-[#6B6B6B]">
                        <NoteIcon kind={status.noteIcon} className={cn('mt-0.5 size-4 shrink-0', status.noteTone)} />
                        {status.note}
                      </p>
                    )}
                  </section>
                </div>
              </>
            )}

            {(refund.isError || restore.isError) && (
              <p className="rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
                {getErrorMessage(refund.error ?? restore.error)}
              </p>
            )}
            {refund.isSuccess && (
              <p className="rounded-md bg-[#E2FFEB] px-3 py-2 text-[11px] font-medium text-[#00A431]">
                The refund was topped up to the full fare.
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="inline-flex h-[50px] w-[120px] items-center justify-center gap-1.5 rounded-[10px] border border-[#1C1C1C] bg-white px-5 text-[16px] font-semibold text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] transition-colors hover:bg-[#F7F7F7]"
                >
                  <ArrowLeft className="size-4" />
                  Back
                </button>

                {/* ✅ Fixed logic: remaining_refundable check */}
                {remainingRefundable !== '0.00' && (
                  <button
                    type="button"
                    disabled={refund.isPending}
                    onClick={() => setRefundOpen(true)}
                    className="inline-flex h-[50px] w-[120px] items-center justify-center gap-2 rounded-[8px] bg-[#1C1C1C] px-6 text-[16px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] transition-colors hover:bg-[#333] disabled:opacity-50"
                  >
                    {refund.isPending ? 'Refunding…' : 'Refund'}
                  </button>
                )}

                {/* ✅ Fixed logic: driver_status check */}
                {c?.driver_status === 'assigned' && (
                  <button
                    type="button"
                    disabled={restore.isPending}
                    onClick={() => restore.mutate()}
                    className="inline-flex h-[44px] items-center gap-2 rounded-[8px] bg-[#1C1C1C] px-6 text-[14px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)] transition-colors hover:bg-[#333] disabled:opacity-50"
                  >
                    {restore.isPending ? 'Restoring…' : 'Restore to Current Group'}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* ✅ Removed disabled */}
                <button
                  type="button"
                  onClick={() => setReceiptOpen(true)}
                  className="inline-flex h-[50px] w-[180px] items-center justify-center gap-[16px] rounded-[10px] bg-[#1C1C1C] px-5 text-[14px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)] transition-colors"
                >
                  <Download className="size-5" />
                  Admin Receipt
                </button>
                <button
                  type="button"
                  onClick={() => setReceiptOpen(true)}
                  className="inline-flex h-[50px] w-[180px] items-center justify-center gap-[16px] rounded-[10px] bg-[#1C1C1C] px-5 text-[14px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)] transition-colors"
                >
                  <Download className="size-5" />
                  User Receipt
                </button>
              </div>
            </div>

            <ReceiptDialog
              scope="booking"
              id={cancellation.booking_id}
              open={receiptOpen}
              onOpenChange={setReceiptOpen}
            />
            <IssueRefundDialog
              cancellation={c ?? null}
              open={refundOpen}
              onOpenChange={setRefundOpen}
              onDone={() => onOpenChange(false)}
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function SplitPill({ left, right }: { left: string; right: string }) {
  return (
    <span className="inline-flex overflow-hidden border border-[#1C1C1C] text-[14px] font-semibold">
      <span className="bg-[#1C1C1C] text-center px-2 min-w-[130px] py-[9px] text-white">{left}</span>
      <span className="bg-white px-4 py-[9px] px-2 min-w-[130px] text-[#1C1C1C]">{right}</span>
    </span>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-6 py-[3px] text-[12px]">
      <span className="text-[#000000]">{label}</span>
      <span className="truncate font-[14px] font-semibold text-[#000000]" title={value}>
        {value}
      </span>
    </div>
  );
}

function Facts({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="overflow-hidden">
      {rows.map(([label, value]) => {
        const noPadding = label === 'Refund Amount';
        return (
          <div key={label} className="grid grid-cols-2 border-b border-[#E5E5E5] last:border-0">
            <dt className={cn('flex h-[30px] items-center border-b border-b-[#FFFFFF] bg-[#E5E5E5] text-[12px] text-[#1C1C1C]', noPadding ? 'px-0' : 'px-4')}>
              {label}
            </dt>
            <dd className={cn('flex h-[30px] items-center bg-white text-[14px] font-medium text-[#1C1C1C]', noPadding ? 'px-0' : 'px-4')}>
              {value}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}