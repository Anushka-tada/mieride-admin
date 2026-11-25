

// // src/components/bookings/assigned/components/payment-dialog.tsx
// import { useQuery } from '@tanstack/react-query';
// import html2canvas from 'html2canvas-pro';
// import { jsPDF } from 'jspdf';
// import { Download, X, Shield, Award, Crown, Gem } from 'lucide-react';
// import { useState } from 'react';

// import { ErrorState } from '@/components/common/feedback/error-state';
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';
// import { Skeleton } from '@/components/common/ui/skeleton';
// import type { Settlement, SettlementBooking } from '@/types/ride-routes.types';
// import { cn } from '@/utils/cn';
// import { formatInstant } from '@/utils/date-time';

// import { settlementQuery } from '../../apis/ride-routes.api';
// import { ReceiptDialog } from '../../receipt-dialog';

// interface Props {
//   routeId: number | null;
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
// }

// const SCROLL_HIDDEN =
//   '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

// export function PaymentDialog({ routeId, open, onOpenChange }: Props) {
//   const [receiptOpen, setReceiptOpen] = useState(false);
//   const [downloading, setDownloading] = useState(false);

//   const settlement = useQuery({
//     ...settlementQuery(routeId ?? 0),
//     enabled: open && routeId !== null && routeId > 0,
//   });

//   const handleDownload = async () => {
//     const el = document.getElementById('payment-receipt-content');
//     if (!el || !settlement.data) return;

//     setDownloading(true);
//     try {
//       const canvas = await html2canvas(el, {
//         scale: 2,
//         useCORS: true,
//         backgroundColor: '#ffffff',
//         logging: false,
//       });

//       const imgData = canvas.toDataURL('image/png');
//       const pdf = new jsPDF('p', 'mm', 'a4');

//       const pdfWidth = pdf.internal.pageSize.getWidth();
//       const pdfHeight = pdf.internal.pageSize.getHeight();
//       const imgWidth = pdfWidth;
//       const imgHeight = (canvas.height * pdfWidth) / canvas.width;

//       let heightLeft = imgHeight;
//       let position = 0;

//       pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
//       heightLeft -= pdfHeight;

//       while (heightLeft > 0) {
//         position = heightLeft - imgHeight;
//         pdf.addPage();
//         pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
//         heightLeft -= pdfHeight;
//       }

//       const receiptId = `MIERD-${String(settlement.data.route.id).padStart(9, '0')}`;
//       pdf.save(`Receipt-${receiptId}.pdf`);
//     } catch (err) {
//       console.error('[PaymentDialog] PDF download failed', err);
//       alert('Failed to download the receipt. Please try again.');
//     } finally {
//       setDownloading(false);
//     }
//   };

//   return (
//     <>
//       <Dialog open={open} onOpenChange={onOpenChange}>
//         <DialogContent
//           overlayClassName={cn(
//             'fixed left-[240px] right-0 top-[60px] z-40 h-[75px]',
//             'bg-black/20 backdrop-blur-sm',
//             '!bottom-auto',
//           )}
//           className={cn(
//             'fixed bottom-0 left-[240px] right-0 top-[120px] z-50',
//             'w-auto max-w-none translate-x-0 translate-y-0',
//             'flex flex-col p-0',
//             'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
//             'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
//           )}
//         >
//           <DialogTitle className="sr-only">Payment Receipt</DialogTitle>
//           <DialogDescription className="sr-only">
//             Rider breakdown and settlement summary for this route.
//           </DialogDescription>

//           <div
//             className={cn(
//               'absolute -top-[35px] left-0 z-[60] h-[35px] w-[200px]',
//               'flex items-center justify-center gap-1.5 rounded-t-[10px]',
//               'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
//             )}
//           >
//             Payment Details
//           </div>

//           <DialogClose asChild>
//             <button
//               type="button"
//               aria-label="Close"
//               className={cn(
//                 'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
//                 'flex items-center justify-center gap-1.5 rounded-t-[10px]',
//                 'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
//               )}
//             >
//               <X className="size-5" />
//               Close
//             </button>
//           </DialogClose>

//           <div className="flex h-full min-h-0 flex-col overflow-hidden bg-white">
//             <div className={cn('min-h-0 flex-1 overflow-y-auto p-5', SCROLL_HIDDEN)}>
//               {settlement.isPending ? (
//                 <PaymentSkeleton />
//               ) : settlement.isError ? (
//                 <ErrorState
//                   title="Couldn't load this receipt"
//                   error={settlement.error}
//                   onRetry={() => void settlement.refetch()}
//                 />
//               ) : settlement.data ? (
//                 <PaymentContent
//                   data={settlement.data}
//                   downloading={downloading}
//                   onAdminReceipt={() => setReceiptOpen(true)}
//                   onDownload={handleDownload}
//                 />
//               ) : null}
//             </div>
//           </div>
//         </DialogContent>
//       </Dialog>

//       {routeId !== null && (
//         <ReceiptDialog
//           scope="route"
//           id={routeId}
//           open={receiptOpen}
//           onOpenChange={setReceiptOpen}
//         />
//       )}
//     </>
//   );
// }

// /* ─────────────── Content ─────────────── */

// function PaymentContent({
//   data,
//   downloading,
//   onDownload,
// }: {
//   data: Settlement;
//   downloading: boolean;
//   onAdminReceipt: () => void;
//   onDownload: () => void;
// }) {
//   const { route, bookings } = data;

//   const receiptId = `MIERD-${String(route.id).padStart(9, '0')}`;
//   const scheduled = formatInstant(route.first_pickup_at) ?? '--';

//   return (
//     <div className="space-y-5">
//       <div id="payment-receipt-content" className="space-y-5 bg-white">
        
//         {/* ─── Route info bar ─── */}
//         <div className="overflow-hidden">
//           <div className="flex h-[60px] items-center justify-between bg-[#E5E5E5] px-4 py-2">
//             <div className="flex flex-col">
//               <span className="text-[12px] font-medium text-[#1C1C1C]">Receipt ID</span>
//               <span className="text-[14px] font-semibold text-[#1C1C1C]">{receiptId}</span>
//             </div>
//             <div className="flex flex-col items-end justify-center bg-[#1C1C1C] px-5 py-[3.5px]">
//               <span className="text-[10px] text-[#E5E5E5]">Group ID</span>
//               <span className="text-[12px] font-semibold text-white">
//                 {route.group_id ?? '--'}
//               </span>
//             </div>
//           </div>

//           <div className="grid grid-cols-3 gap-6  py-3 mt-2">
//             <InfoPair label="Route" value={`${route.from_city} To ${route.to_city}`} />
//             <InfoPair label="Ride Scheduled For" value={`Pickup at ${scheduled}`} />
//             <InfoPair
//               label="Trip Estimate"
//               value={`${route.route_minutes ?? '--'} Min | ${route.distance_km ?? '--'} Km`}
//             />
//           </div>

//           <div className="grid grid-cols-3 gap-6  pb-3">
//             <InfoPair label="Ride Category" value={route.category || '--'} />
//             <InfoPair label="Ride Type" value={route.ride_type || '--'} />
//             <InfoPair
//               label="Passenger"
//               value={String(route.passengers ?? 0).padStart(2, '0')}
//             />
//           </div>

//           <div className="border-b border-[#E5E5E5]" />
//         </div>

//         {/* ─── Rider Booking Breakdown ─── */}
//         <section>
//           <h3 className="mb-2 text-[16px] font-semibold text-[#1C1C1C]">
//             Rider Booking Breakdown
//           </h3>
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[1000px] table-fixed border-separate border-spacing-0 text-left text-[11px]">
//               <colgroup>
//                 <col className="w-[9%]" />
//                 <col className="w-[8%]" />
//                 <col className="w-[14%]" />
//                 <col className="w-[14%]" />
//                 <col className="w-[8%]" />
//                 <col className="w-[8%]" />
//                 <col className="w-[9%]" />
//                 <col className="w-[10%]" />
//                 <col className="w-[6%]" />
//                 <col className="w-[6%]" />
//                 <col className="w-[7%]" />
//               </colgroup>
//               <thead>
//                 <tr>
//                   <Th>Rider Details</Th>
//                   <Th>Booking ID</Th>
//                   <Th>Source</Th>
//                   <Th>Destination</Th>
//                   <Th>Base Fare</Th>
//                   <Th>Passengers</Th>
//                   <Th>Ride Category</Th>
//                   <Th>Ride Type</Th>
//                   <Th>HST</Th>
//                   <Th>Total</Th>
//                   <Th>Paid Via</Th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {bookings.map((b) => (
//                   <BookingRow key={b.booking_id} booking={b} />
//                 ))}
//                 <tr className="bg-[#D0FF13]">
//                   <td
//                     className="px-3 py-[11px] text-left text-[12px] font-semibold text-[#1C1C1C]"
//                     colSpan={4}
//                   >
//                     Total
//                   </td>
//                   <td className="px-3 py-[11px] text-center text-[12px] font-semibold text-[#1C1C1C]">
//                     ${data.rider_base}
//                   </td>
//                   <td className="px-3 py-[11px] text-center text-[12px] font-semibold text-[#1C1C1C]">
//                   </td>
//                   <td colSpan={2} />
//                   <td className="px-3 py-[11px] text-center text-[12px] font-semibold text-[#1C1C1C]">
//                     ${data.rider_hst}
//                   </td>
//                   <td className="px-3 py-[11px] text-center text-[12px] font-semibold text-[#1C1C1C]">
//                     ${data.rider_total}
//                   </td>
//                   <td />
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </section>

//         {/* ─── Settlement Summary (FIGMA DESIGN) ─── */}
//         <section>
//           <div className="mb-3 flex items-center justify-between">
//             <h3 className="text-[16px] font-semibold text-[#1C1C1C]">
//               Settlement Summary
//             </h3>
//             <span className="text-[14px] font-medium text-[#3B82F6]">
//               User Total : ${data.rider_total}
//             </span>
//           </div>
          
//           <div className="rounded-[15px] border border-[#E5E5E5] border-[0.5px] bg-white p-4 py-[10px] shadow-[0_6px_20px_0_rgba(0,0,0,0.05)]">
//   <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr_1fr] gap-x-4">
//     {/* Left labels column */}
//     <div className="flex flex-col">
//       <div className="flex h-[40px] items-center border-b border-[#EEEEEE] px-4 text-[14px] font-bold text-[#1C1C1C]">
//         Driver Levels
//       </div>
//       <div className="flex h-[40px] items-center border-b border-[#EEEEEE] px-4 text-[14px] font-bold text-[#1C1C1C]">
//         Current Driver Payout
//       </div>
//     </div>

//     {/* Level columns */}
//     {[
// { name: "Silver", icon: Shield, bg: "bg-gradient-to-r from-[#E5EDEF] to-[#B3C4CC]", payout: "$--", margin: "$-- Margin", color: "text-[#00A431]" },
// { name: "Gold", icon: Award, bg: "bg-gradient-to-r from-[#F1E8D9] to-[#EAC986]", payout: "$--", margin: "$-- Margin", color: "text-[#00A431]" },
// { name: "Platinum", icon: Crown, bg: "bg-gradient-to-r from-[#EDE7F3] to-[#D6CFF9]", payout: "$--", margin: "$-- Margin", color: "text-[#FFB500]" },
// { name: "Diamond", icon: Gem, bg: "bg-gradient-to-r from-[#E4EDEB] to-[#9CE5EC]", payout: "$--", margin: "$-- Margin", color: "text-[#DD4132]" },
//     ].map(({ name, icon: Icon, bg, payout, margin, color }, i, arr) => (
//       <div
//         key={name}
//         className={`flex flex-col gap- ${i !== arr.length - 1 ? "border-r border-[#E5E5E5] pr-4" : ""}`}
//       >
//         <div
//           className={`flex h-[40px] items-center gap-[15px]  rounded-[10px] px-4 text-[16px] font-semibold text-[#1C1C1C] shadow-[0_0.96px_3.2px_0_rgba(0,0,0,0.05)] ${bg}`}
//         >
//           <Icon className="size-5" strokeWidth={1.5} />
//           {name}
//         </div>
//         <div className="flex h-[30px] items-center justify-between px-2">
//           <span className="text-[16px] font-bold text-[#1C1C1C]">{payout}</span>
//           <span className={`text-[14px] font-semibold  ${color}`}>{margin}</span>
//         </div>
//       </div>
//     ))}
//   </div>
// </div>
//         </section>
//       </div>

//       {/* Bottom Download Button */}
//       <div className="flex justify-end pt-4">
//         <button
//           type="button"
//           onClick={onDownload}
//           disabled={downloading}
//           className="flex h-[50px] w-[200px] items-center justify-center gap-2 rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white hover:bg-[#333] disabled:cursor-not-allowed disabled:opacity-60"
//         >
//           <Download className="size-[20px]" />
//           {downloading ? 'Downloading…' : 'Download'}
//         </button>
//       </div>

//     </div>
//   );
// }

// /* ─────────────── Small pieces ─────────────── */

// function InfoPair({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="flex min-w-0 items-baseline justify-between gap-3">
//       <span className="shrink-0 text-[12px] font-light text-[#000000]">{label}</span>
//       <span
//         className="truncate text-[14px] font-semibold text-[#000000]"
//         title={value}
//       >
//         {value}
//       </span>
//     </div>
//   );
// }

// function Th({ children }: { children: React.ReactNode }) {
//   return (
//     <th className="bg-[#E5E5E5] px-2 py-[6px] text-center text-[12px] font-semibold whitespace-nowrap text-[#1C1C1C]">
//       {children}
//     </th>
//   );
// }

// function BookingRow({ booking }: { booking: SettlementBooking }) {
//   const rideTypeStyles: Record<string, string> = {
//     'Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
//     'Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',
//     'Mie Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
//     'Mie Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',
//   };
//   const badgeCls = rideTypeStyles[booking.ride_type] ?? 'bg-[#F7F7F7] text-[#1C1C1C]';

//   const cellBase =
//     'px-2 py-[10px] text-center font-medium text-[12px] text-[#1C1C1C] border-b border-b-[0.5px] border-b-[#E5E5E5]';

//   return (
//     <tr className="bg-white">
//       <td className={cellBase}>{booking.rider}</td>
//       <td className={cellBase}>{booking.booking_id}</td>
//       <td className={cn(cellBase, 'text-left')} title={booking.source}>
//         <div className="line-clamp-3">{booking.source}</div>
//       </td>
//       <td className={cn(cellBase, 'text-left')} title={booking.destination}>
//         <div className="line-clamp-3">{booking.destination}</div>
//       </td>
//       <td className={cellBase}>${booking.base_fare}</td>
//       <td className={cellBase}>
//         {String(booking.passengers).padStart(2, '0')}
//       </td>
//       <td className={cellBase}>{booking.category}</td>
//       <td className={cn(cellBase, 'pb-2')}>
//         <span
//           className={cn(
//             'inline-block rounded-[4px] px-2 py-[2px] text-[10px] font-medium',
//             badgeCls,
//           )}
//         >
//           {booking.ride_type}
//         </span>
//       </td>
//       <td className={cellBase}>${booking.hst}</td>
//       <td className={cn(cellBase, 'font-semibold')}>${booking.total}</td>
//       <td className={cellBase}>{booking.paid_via ?? '--'}</td>
//     </tr>
//   );
// }

// function PaymentSkeleton() {
//   return (
//     <div className="space-y-4">
//       <Skeleton className="h-[60px] rounded-[6px]" />
//       <Skeleton className="h-[100px] rounded-[6px]" />
//       <Skeleton className="h-[200px] rounded-[6px]" />
//       <Skeleton className="h-[70px] rounded-[6px]" />
//     </div>
//   );
// }

// src/components/bookings/assigned/components/payment-dialog.tsx
import { useQuery } from '@tanstack/react-query';
import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';
import { Download, X, Shield, Award, Crown, Gem } from 'lucide-react';
import { useState } from 'react';

import { ErrorState } from '@/components/common/feedback/error-state';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { Skeleton } from '@/components/common/ui/skeleton';
import type { Settlement, SettlementBooking } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { formatInstant } from '@/utils/date-time';

import { settlementQuery } from '../../apis/ride-routes.api';
import { ReceiptDialog } from '../../receipt-dialog';

interface Props {
  routeId: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SCROLL_HIDDEN =
  '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

// ✅ Style Map for the 4 levels
const LEVEL_STYLES = [
  { pos: 1, name: 'Silver', icon: Shield, bg: 'bg-gradient-to-r from-[#E5EDEF] to-[#B3C4CC]' },
  { pos: 2, name: 'Gold', icon: Award, bg: 'bg-gradient-to-r from-[#F1E8D9] to-[#EAC986]' },
  { pos: 3, name: 'Platinum', icon: Crown, bg: 'bg-gradient-to-r from-[#EDE7F3] to-[#D6CFF9]' },
  { pos: 4, name: 'Diamond', icon: Gem, bg: 'bg-gradient-to-r from-[#E4EDEB] to-[#9CE5EC]' },
];

// ✅ Helper for margin colors
function marginTone(m: number) {
  if (m > 0) return 'text-[#00A431]';
  if (m < 0) return 'text-[#DD4132]';
  return 'text-[#FFB500]';
}

export function PaymentDialog({ routeId, open, onOpenChange }: Props) {
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const settlement = useQuery({
    ...settlementQuery(routeId ?? 0),
    enabled: open && routeId !== null && routeId > 0,
  });

  const handleDownload = async () => {
    const el = document.getElementById('payment-receipt-content');
    if (!el || !settlement.data) return;

    setDownloading(true);
    try {
      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      const receiptId = `MIERD-${String(settlement.data.route.id).padStart(9, '0')}`;
      pdf.save(`Receipt-${receiptId}.pdf`);
    } catch (err) {
      console.error('[PaymentDialog] PDF download failed', err);
      alert('Failed to download the receipt. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          overlayClassName={cn(
            'fixed left-[240px] right-0 top-[60px] z-40 h-[75px]',
            'bg-black/20 backdrop-blur-sm',
            '!bottom-auto',
          )}
          className={cn(
            'fixed bottom-0 left-[240px] right-0 top-[120px] z-50',
            'w-auto max-w-none translate-x-0 translate-y-0',
            'flex flex-col p-0',
            'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
            'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
          )}
        >
          <DialogTitle className="sr-only">Payment Receipt</DialogTitle>
          <DialogDescription className="sr-only">
            Rider breakdown and settlement summary for this route.
          </DialogDescription>

          <div
            className={cn(
              'absolute -top-[35px] left-0 z-[60] h-[35px] w-[200px]',
              'flex items-center justify-center gap-1.5 rounded-t-[10px]',
              'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
            )}
          >
            Payment Details
          </div>

          <DialogClose asChild>
            <button
              type="button"
              aria-label="Close"
              className={cn(
                'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
                'flex items-center justify-center gap-1.5 rounded-t-[10px]',
                'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
              )}
            >
              <X className="size-5" />
              Close
            </button>
          </DialogClose>

          <div className="flex h-full min-h-0 flex-col overflow-hidden bg-white">
            <div className={cn('min-h-0 flex-1 overflow-y-auto p-5', SCROLL_HIDDEN)}>
              {settlement.isPending ? (
                <PaymentSkeleton />
              ) : settlement.isError ? (
                <ErrorState
                  title="Couldn't load this receipt"
                  error={settlement.error}
                  onRetry={() => void settlement.refetch()}
                />
              ) : settlement.data ? (
                <PaymentContent
                  data={settlement.data}
                  downloading={downloading}
                  onDownload={handleDownload}
                />
              ) : null}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {routeId !== null && (
        <ReceiptDialog
          scope="route"
          id={routeId}
          open={receiptOpen}
          onOpenChange={setReceiptOpen}
        />
      )}
    </>
  );
}

/* ─────────────── Content ─────────────── */

function PaymentContent({
  data,
  downloading,
  onDownload,
}: {
  data: Settlement;
  downloading: boolean;
  onDownload: () => void;
}) {
  const { route, bookings } = data;

  const receiptId = `MIERD-${String(route.id).padStart(9, '0')}`;
  const scheduled = formatInstant(route.first_pickup_at) ?? '--';

  return (
    <div className="space-y-5">
      <div id="payment-receipt-content" className="space-y-5 bg-white">
        
        {/* ─── Route info bar ─── */}
        <div className="overflow-hidden">
          <div className="flex h-[60px] items-center justify-between bg-[#E5E5E5] px-4 py-2">
            <div className="flex flex-col">
              <span className="text-[12px] font-medium text-[#1C1C1C]">Receipt ID</span>
              <span className="text-[14px] font-semibold text-[#1C1C1C]">{receiptId}</span>
            </div>
            <div className="flex flex-col items-end justify-center bg-[#1C1C1C] px-5 py-[3.5px]">
              <span className="text-[10px] text-[#E5E5E5]">Group ID</span>
              <span className="text-[12px] font-semibold text-white">
                {route.group_id ?? '--'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 py-3 mt-2">
            <InfoPair label="Route" value={`${route.from_city} To ${route.to_city}`} />
            <InfoPair label="Ride Scheduled For" value={`Pickup at ${scheduled}`} />
            <InfoPair
              label="Trip Estimate"
              value={`${route.route_minutes ?? '--'} Min | ${route.distance_km ?? '--'} Km`}
            />
          </div>

          <div className="grid grid-cols-3 gap-6 pb-3">
            <InfoPair label="Ride Category" value={route.category || '--'} />
            <InfoPair label="Ride Type" value={route.ride_type || '--'} />
            <InfoPair
              label="Passenger"
              value={String(route.passengers ?? 0).padStart(2, '0')}
            />
          </div>

          <div className="border-b border-[#E5E5E5]" />
        </div>

        {/* ─── Rider Booking Breakdown ─── */}
        <section>
          <h3 className="mb-2 text-[16px] font-semibold text-[#1C1C1C]">
            Rider Booking Breakdown
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] table-fixed border-separate border-spacing-0 text-left text-[11px]">
              <colgroup>
                <col className="w-[9%]" />
                <col className="w-[8%]" />
                <col className="w-[14%]" />
                <col className="w-[14%]" />
                <col className="w-[8%]" />
                <col className="w-[8%]" />
                <col className="w-[9%]" />
                <col className="w-[10%]" />
                <col className="w-[6%]" />
                <col className="w-[6%]" />
                <col className="w-[7%]" />
              </colgroup>
              <thead>
                <tr>
                  <Th>Rider Details</Th>
                  <Th>Booking ID</Th>
                  <Th>Source</Th>
                  <Th>Destination</Th>
                  <Th>Base Fare</Th>
                  <Th>Passengers</Th>
                  <Th>Ride Category</Th>
                  <Th>Ride Type</Th>
                  <Th>HST</Th>
                  <Th>Total</Th>
                  <Th>Paid Via</Th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <BookingRow key={b.booking_id} booking={b} />
                ))}
                <tr className="bg-[#D0FF13]">
                  <td
                    className="px-3 py-[11px] text-left text-[12px] font-semibold text-[#1C1C1C]"
                    colSpan={4}
                  >
                    Total
                  </td>
                  <td className="px-3 py-[11px] text-center text-[12px] font-semibold text-[#1C1C1C]">
                    ${data.rider_base}
                  </td>
                  <td className="px-3 py-[11px] text-center text-[12px] font-semibold text-[#1C1C1C]">
                  </td>
                  <td colSpan={2} />
                  <td className="px-3 py-[11px] text-center text-[12px] font-semibold text-[#1C1C1C]">
                    ${data.rider_hst}
                  </td>
                  <td className="px-3 py-[11px] text-center text-[12px] font-semibold text-[#1C1C1C]">
                    ${data.rider_total}
                  </td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ─── Settlement Summary (DYNAMIC) ─── */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[16px] font-semibold text-[#1C1C1C]">
              Settlement Summary
            </h3>
            <span className="text-[14px] font-medium text-[#3B82F6]">
              User Total : ${data.rider_total}
            </span>
          </div>
          
          <div className="rounded-[15px] border border-[#E5E5E5] border-[0.5px] bg-white p-4 py-[10px] shadow-[0_6px_20px_0_rgba(0,0,0,0.05)]">
            <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr_1fr] gap-x-4">
              {/* Left labels column */}
              <div className="flex flex-col">
                <div className="flex h-[40px] items-center border-b border-[#EEEEEE] px-4 text-[14px] font-bold text-[#1C1C1C]">
                  Driver Levels
                </div>
                <div className="flex h-[40px] items-center border-b border-[#EEEEEE] px-4 text-[14px] font-bold text-[#1C1C1C]">
                  Current Driver Payout
                </div>
              </div>

              {/* Dynamic Level columns from API */}
              {route.level_pay?.map((lp, i) => {
                const style = LEVEL_STYLES.find((s) => s.pos === lp.position) || LEVEL_STYLES[0]!;
                const Icon = style.icon;
                
                // API sends margin as string (e.g., "73.87")
                const marginNum = Number(lp.margin ?? 0);
                const tone = marginTone(marginNum);

                return (
                  <div
                    key={lp.driver_level_id}
                    className={cn(
                      "flex flex-col",
                      i !== route.level_pay.length - 1 && "border-r border-[#E5E5E5] pr-4"
                    )}
                  >
                    <div className={cn(
                      "relative flex h-[40px] items-center gap-[15px] rounded-[10px] px-4 text-[16px] font-semibold text-[#1C1C1C] shadow-[0_0.96px_3.2px_0_rgba(0,0,0,0.05)]",
                      style.bg
                    )}>
                      <Icon className="size-5" strokeWidth={1.5} />
                      {lp.driver_level_name}
                      
                      {/* Accepted Badge (if true) */}
                      {lp.accepted && (
                        <span className="absolute top-2.5 right-2 rounded-[5px] bg-[#3B82F6] px-[9px] py-[3.5px] text-[10px] font-semibold text-white">
                          Accepted
                        </span>
                      )}
                    </div>
                    
                    <div className="flex h-[30px] items-center justify-between px-2">
                      <span className="text-[16px] font-bold text-[#1C1C1C]">${lp.amount}</span>
                      <span className={cn("text-[14px] font-semibold", tone)}>
                        ${Math.abs(marginNum)} Margin
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Download Button */}
      <div className="flex justify-end pt-4">
        <button
          type="button"
          onClick={onDownload}
          disabled={downloading}
          className="flex h-[50px] w-[200px] items-center justify-center gap-2 rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white hover:bg-[#333] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Download className="size-[20px]" />
          {downloading ? 'Downloading…' : 'Download'}
        </button>
      </div>

    </div>
  );
}

/* ─────────────── Small pieces ─────────────── */

function InfoPair({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 items-baseline justify-between gap-3">
      <span className="shrink-0 text-[12px] font-light text-[#000000]">{label}</span>
      <span
        className="truncate text-[14px] font-semibold text-[#000000]"
        title={value}
      >
        {value}
      </span>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="bg-[#E5E5E5] px-2 py-[6px] text-center text-[12px] font-semibold whitespace-nowrap text-[#1C1C1C]">
      {children}
    </th>
  );
}

function BookingRow({ booking }: { booking: SettlementBooking }) {
  const rideTypeStyles: Record<string, string> = {
    'Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
    'Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',
    'Mie Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
    'Mie Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',
  };
  const badgeCls = rideTypeStyles[booking.ride_type] ?? 'bg-[#F7F7F7] text-[#1C1C1C]';

  const cellBase =
    'px-2 py-[10px] text-center font-medium text-[12px] text-[#1C1C1C] border-b border-b-[0.5px] border-b-[#E5E5E5]';

  return (
    <tr className="bg-white">
      <td className={cellBase}>{booking.rider}</td>
      <td className={cellBase}>{booking.booking_id}</td>
      <td className={cn(cellBase, 'text-left')} title={booking.source}>
        <div className="line-clamp-3">{booking.source}</div>
      </td>
      <td className={cn(cellBase, 'text-left')} title={booking.destination}>
        <div className="line-clamp-3">{booking.destination}</div>
      </td>
      <td className={cellBase}>${booking.base_fare}</td>
      <td className={cellBase}>
        {String(booking.passengers).padStart(2, '0')}
      </td>
      <td className={cellBase}>{booking.category}</td>
      <td className={cn(cellBase, 'pb-2')}>
        <span
          className={cn(
            'inline-block rounded-[4px] px-2 py-[2px] text-[10px] font-medium',
            badgeCls,
          )}
        >
          {booking.ride_type}
        </span>
      </td>
      <td className={cellBase}>${booking.hst}</td>
      <td className={cn(cellBase, 'font-semibold')}>${booking.total}</td>
      <td className={cellBase}>{booking.paid_via ?? '--'}</td>
    </tr>
  );
}

function PaymentSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-[60px] rounded-[6px]" />
      <Skeleton className="h-[100px] rounded-[6px]" />
      <Skeleton className="h-[200px] rounded-[6px]" />
      <Skeleton className="h-[70px] rounded-[6px]" />
    </div>
  );
}