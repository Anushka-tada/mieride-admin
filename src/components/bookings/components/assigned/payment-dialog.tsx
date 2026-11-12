// // src/components/bookings/assigned/components/payment-dialog.tsx
// import { useQuery } from '@tanstack/react-query';
// import { Download, X } from 'lucide-react';
// import { useState } from 'react';
// import { toast } from 'sonner';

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

// import logoMark from '@/assets/brand/logo-mark.webp';
// import Mieride from '@/assets/brand/MieRide.svg'
// import html2canvas from 'html2canvas';
// import { jsPDF } from 'jspdf';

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
//       // html2canvas ko chahiye ki element visible ho — dialog khula hai to theek hai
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

//       // Multi-page support — agar content A4 se lamba ho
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
//             'fixed bottom-0 left-[240px] right-0 top-[136px] z-50',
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
//                   onAdminReceipt={() => setReceiptOpen(true)}
//  onDownload={handleDownload} 
//                 />
//               ) : null}
//             </div>
//           </div>
//         </DialogContent>
//       </Dialog>

//       {/* Existing receipt dialog — reused for the Admin Receipt button */}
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
//   onAdminReceipt,
//   onDownload,
// }: {
//   data: Settlement;
//   onAdminReceipt: () => void;
//   onDownload: () => void;
// }) {
//   const { route, bookings } = data;

//   const receiptId = `MIERD-${String(route.id).padStart(9, '0')}`;
//   const scheduled = formatInstant(route.first_pickup_at) ?? '--';
//   const totalPassengers = bookings.reduce((sum, b) => sum + b.passengers, 0);

//   return (
//     <div className="space-y-5">
//       {/* ─── Lime header ─── */}
//       <div className="flex h-[60px] items-center justify-between  bg-[#D0FF13] px-5">
//         <div className="flex items-center gap-4">
//          <img src={logoMark}/>
//          <img src={Mieride}/>
//         </div>
//         <div className="flex items-center gap-2">
//           <button
//             type="button"
//             onClick={onAdminReceipt}
//             className="h-[20px] w-[90px] rounded-[4px]  bg-[#F7F7F7] px-1.5 text-[10px] font-medium text-[#1C1C1C] hover:bg-[#F7F7F7]"
//           >
//             Admin Receipt
//           </button>
//          <button
//   type="button"
//   onClick={onDownload}
//   disabled={downloading}
//   className="flex h-[30px] items-center gap-2 rounded-[5px] bg-[#1C1C1C] px-3 text-[12px] font-semibold text-white hover:bg-[#333] disabled:cursor-not-allowed disabled:opacity-60"
// >
//   <Download className="size-[14px]" />
//   {downloading ? 'Downloading…' : 'Download'}
// </button>
//         </div>
//       </div>

//           {/* ─── Route info bar ─── */}
//       <div className="overflow-hidden">
//         {/* Row 1 — Receipt ID (stacked) | Group ID (dark stacked). Gray band, no rounding. */}
//         <div className="flex items-center justify-between h-[60px] bg-[#E5E5E5] px-4 py-2">
//           <div className="flex flex-col">
//             <span className="text-[12px] font-medium text-[#6B6B6B]">Receipt ID</span>
//             <span className="text-[14px] font-semibold text-[#1C1C1C]">{receiptId}</span>
//           </div>
//           <div className="flex flex-col items-start justify-center bg-[#1C1C1C] px-5 py-1">
//             <span className="text-[10px] text-[#E5E5E5]">Group ID</span>
//             <span className="text-[12px] font-semibold text-white">
//               {route.group_id ?? '--'}
//             </span>
//           </div>
//         </div>

//         {/* Row 2 — Route | Scheduled | Trip Estimate. Plain text, no borders. */}
//         <div className="grid grid-cols-3 gap-6 px-4 py-3">
//           <InfoPair label="Route" value={`${route.from_city} To ${route.to_city}`} />
//           <InfoPair label="Ride Scheduled For" value={`Pickup at ${scheduled}`} />
//           <InfoPair
//             label="Trip Estimate"
//             value={`${route.route_minutes ?? '--'} Min | ${route.distance_km ?? '--'} Km`}
//           />
//         </div>

//         {/* Row 3 — Category | Ride Type | Passenger. Plain text, no borders. */}
//         <div className="grid grid-cols-3 gap-6 px-4 pb-3">
//           <InfoPair label="Ride Category" value={route.category || '--'} />
//           <InfoPair label="Ride Type" value={route.ride_type || '--'} />
//           <InfoPair
//             label="Passenger"
//             value={String(route.passengers ?? 0).padStart(2, '0')}
//           />
//         </div>

//         {/* Single bottom border — ends the section */}
//         <div className="border-b border-[#E5E5E5]" />
//       </div>

//       {/* ─── Rider Booking Breakdown ─── */}
//       <section>
//         <h3 className="mb-2 text-[16px] font-semibold text-[#1C1C1C]">
//           Rider Booking Breakdown
//         </h3>
//         <div className="overflow-x-auto ">
//           <table className="w-full min-w-[1000px] table-fixed border-separate border-spacing-0 text-left text-[11px]">
//             <colgroup>
//               <col className="w-[10%]" />
//               <col className="w-[8%]" />
//               <col className="w-[14%]" />
//               <col className="w-[14%]" />
//               <col className="w-[8%]" />
//               <col className="w-[8%]" />
//               <col className="w-[9%]" />
//               <col className="w-[10%]" />
//               <col className="w-[6%]" />
//               <col className="w-[6%]" />
//               <col className="w-[6%]" />
//             </colgroup>
//             <thead >
//               <tr>
//                 <Th >Rider Details</Th>
//                 <Th>Booking ID</Th>
//                 <Th>Source</Th>
//                 <Th>Destination</Th>
//                 <Th>Base Fare</Th>
//                 <Th>Passengers</Th>
//                 <Th>Ride Category</Th>
//                 <Th>Ride Type</Th>
//                 <Th>HST</Th>
//                 <Th>Total</Th>
//                 <Th last>Paid Via</Th>
//               </tr>
//             </thead>
//             <tbody>
//               {bookings.map((b) => (
//                 <BookingRow key={b.booking_id} booking={b} />
//               ))}
//               {/* Total row — lime */}
//               <tr className="bg-[#D0FF13]">
//                 <td
//                   className="px-3 py-[11px] text-left text-[12px] font-semibold text-[#1C1C1C]"
//                   colSpan={4}
//                 >
//                   Total
//                 </td>
//                 <td className="px-3 py-[11px] text-center text-[12px] font-semibold text-[#1C1C1C]">
//                   ${data.rider_base}
//                 </td>
//                 <td className="px-3 py-[11px] text-center text-[12px] font-semibold text-[#1C1C1C]">
//                   {String(totalPassengers).padStart(2, '0')}
//                 </td>
//                 <td colSpan={2} />
//                 <td className="px-3 py-[11px] text-center text-[12px] font-semibold text-[#1C1C1C]">
//                   ${data.rider_hst}
//                 </td>
//                 <td className="px-3 py-[11px] text-center text-[12px] font-semibold text-[#1C1C1C]">
//                   ${data.rider_total}
//                 </td>
//                 <td />
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </section>

//       {/* ─── Settlement Summary ─── */}
//       <section>
//         <h3 className="mb-2 text-[16px] font-semibold text-[#1C1C1C]">
//           Settlement Summary
//         </h3>
//         <div className="grid grid-cols-7 gap-2.5 h-[80x] py-2.5 bg-[#F7F7F7]">
//           <SettleCard label="Total Amount Collected" value={`$${data.rider_total}`} />
//           <SettleCard
//             label="Driver Share"
//             value={route.driver_pay === null ? '--' : `$${route.driver_pay}`}
//           />
//           <SettleCard label="Waiting Charge" value={`$${route.waiting_charge}`} />
//           <SettleCard label="Bonus / Compensation" value={`$${route.driver_bonus}`} />
//           <SettleCard label="Driver HST" value={`$${route.driver_hst}`} />
//           <SettleCard
//             label="Final Paid to Driver"
//             value={`$${route.driver_pay ?? '0.00'}`}
//             tone="lime"
//           />
//           <SettleCard
//             label="Net Collection (Admin)"
//             value={`$${data.net_collection}`}
//             tone="dark"
//           />
//         </div>
//       </section>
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

// function Th({
//   children,
// }: {
//   children: React.ReactNode;
//   last?: boolean;
// }) {
//   return (
//     <th
//       className={cn(
//         'bg-[#E5E5E5] px-2 py-[7px] text-center text-[12px] font-semibold whitespace-nowrap text-[#1C1C1C]'
//       )}
//     >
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

//   return (
//     <tr className="border-b border-[#E5E5E5] bg-white">
//       <td className="px-2 py-[10px] mb-[5px] text-center font-medium text-[12px] text-[#1C1C1C] border-b border-b-[0.5px] border-b-[#E5E5E5]">
//         {booking.rider}
//       </td>
//       <td className="px-2 py-[10px] mb-[5px] text-center font-medium text-[12px] text-[#1C1C1C] border-b border-b-[0.5px] border-b-[#E5E5E5]">
//         {booking.booking_id}
//       </td>
//       <td className="px-2 py-[10px] mb-[5px] text-left font-medium text-[12px] text-[#1C1C1C] border-b border-b-[0.5px] border-b-[#E5E5E5]" title={booking.source}>
//         <div className="line-clamp-2">{booking.source}</div>
//       </td>
//       <td
//         className="px-2 py-[10px] mb-[5px] text-left font-medium text-[12px] text-[#1C1C1C] border-b border-b-[0.5px] border-b-[#E5E5E5]"
//         title={booking.destination}
//       >
//         <div className="line-clamp-2">{booking.destination}</div>
//       </td>
//       <td className="px-2 py-[10px] mb-[5px] text-center font-medium text-[12px] text-[#1C1C1C] border-b border-b-[0.5px] border-b-[#E5E5E5]">
//         ${booking.base_fare}
//       </td>
//       <td className="px-2 py-[10px] mb-[5px] text-center font-medium text-[12px] text-[#1C1C1C] border-b border-b-[0.5px] border-b-[#E5E5E5]">
//         {String(booking.passengers).padStart(2, '0')}
//       </td>
//       <td className="px-2 py-[10px] mb-[5px] text-center font-medium text-[12px] text-[#1C1C1C] border-b border-b-[0.5px] border-b-[#E5E5E5]">
//         {booking.category}
//       </td>
//       <td className="px-2 py-[10px] mb-[5px] text-center border-b border-b-[0.5px] border-b-[#E5E5E5]">
//         <span
//           className={cn(
//             'inline-block rounded-[4px] px-2 py-[2px] text-[10px] font-medium ',
//             badgeCls,
//           )}
//         >
//           {booking.ride_type}
//         </span>
//       </td>
//       <td className="px-2 py-[10px] mb-[5px] text-center font-medium text-[12px] text-[#1C1C1C] border-b border-b-[0.5px] border-b-[#E5E5E5]">
//         ${booking.hst}
//       </td>
//       <td className="px-2 py-[10px] mb-[5px] text-center font-medium text-[12px] font-semibold text-[#1C1C1C] border-b border-b-[0.5px] border-b-[#E5E5E5]">
//         ${booking.total}
//       </td>
//       <td className="px-2 py-[10px] mb-[5px] text-center font-medium text-[12px] text-[#1C1C1C] border-b border-b-[0.5px] border-b-[#E5E5E5]">
//         {booking.paid_via ?? '--'}
//       </td>
//     </tr>
//   );
// }

// function SettleCard({
//   label,
//   value,
//   tone = 'plain',
// }: {
//   label: string;
//   value: string;
//   tone?: 'plain' | 'lime' | 'dark';
// }) {
//   const cls = {
//     plain: 'bg-[#F7F7F7] text-[#1C1C1C]',
//     lime: 'bg-[#D0FF13] text-[#1C1C1C]',
//     dark: 'bg-[#1C1C1C] text-white',
//   }[tone];

//   return (
//     <div
//       className={cn(
//         'flex h-[60px] flex-col items-center justify-center  px-2 text-center border-r border-r-[#E5E5E5]',
//         cls,
//       )}
//     >
//       <p
//         className={cn(
//           'text-[12px] font-light',
//           tone === 'dark' ? 'text-white/75' : 'text-[#000000]',
//         )}
//       >
//         {label}
//       </p>
//       <p className="mt-1 text-[14px] font-semibold">{value}</p>
//     </div>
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
import { Download, X } from 'lucide-react';
import { useState } from 'react';

import logoMark from '@/assets/brand/logo-mark.webp';
import Mieride from '@/assets/brand/MieRide.svg';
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
            'fixed bottom-0 left-[240px] right-0 top-[136px] z-50',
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
                  onAdminReceipt={() => setReceiptOpen(true)}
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
  onAdminReceipt,
  onDownload,
}: {
  data: Settlement;
  downloading: boolean;
  onAdminReceipt: () => void;
  onDownload: () => void;
}) {
  const { route, bookings } = data;

  const receiptId = `MIERD-${String(route.id).padStart(9, '0')}`;
  const scheduled = formatInstant(route.first_pickup_at) ?? '--';
  // const totalPassengers = bookings.reduce((sum, b) => sum + b.passengers, 0);

  return (
    // 🎯 This id is what handleDownload targets with html2canvas
    <div id="payment-receipt-content" className="space-y-5 bg-white">
      {/* ─── Lime header ─── */}
      <div className="flex h-[60px] items-center justify-between bg-[#D0FF13] px-5">
        <div className="flex items-center gap-4">
          <img src={logoMark} alt="" />
          <img src={Mieride} alt="MieRide" />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onAdminReceipt}
            className="h-[20px] w-[90px] rounded-[4px] bg-[#F7F7F7] px-1.5 text-[10px] font-medium text-[#1C1C1C] hover:bg-[#F7F7F7]"
          >
            Admin Receipt
          </button>
          <button
            type="button"
            onClick={onDownload}
            disabled={downloading}
            className="flex h-[30px] items-center gap-2 rounded-[5px] bg-[#1C1C1C] px-3 text-[12px] font-semibold text-white hover:bg-[#333] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Download className="size-[14px]" />
            {downloading ? 'Downloading…' : 'Download'}
          </button>
        </div>
      </div>

      {/* ─── Route info bar ─── */}
      <div className="overflow-hidden">
        <div className="flex h-[60px] items-center justify-between bg-[#E5E5E5] px-4 py-2">
          <div className="flex flex-col">
            <span className="text-[12px] font-medium text-[#6B6B6B]">Receipt ID</span>
            <span className="text-[14px] font-semibold text-[#1C1C1C]">{receiptId}</span>
          </div>
          <div className="flex flex-col items-start justify-center bg-[#1C1C1C] px-5 py-1">
            <span className="text-[10px] text-[#E5E5E5]">Group ID</span>
            <span className="text-[12px] font-semibold text-white">
              {route.group_id ?? '--'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 px-4 py-3">
          <InfoPair label="Route" value={`${route.from_city} To ${route.to_city}`} />
          <InfoPair label="Ride Scheduled For" value={`Pickup at ${scheduled}`} />
          <InfoPair
            label="Trip Estimate"
            value={`${route.route_minutes ?? '--'} Min | ${route.distance_km ?? '--'} Km`}
          />
        </div>

        <div className="grid grid-cols-3 gap-6 px-4 pb-3">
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
                  {/* {String(totalPassengers).padStart(2, '0')} */}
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

      {/* ─── Settlement Summary ─── */}
      <section>
        <h3 className="mb-2 text-[16px] font-semibold text-[#1C1C1C]">
          Settlement Summary
        </h3>
        <div className="grid h-[80px] grid-cols-7 gap-2.5 bg-[#F7F7F7] py-2.5">
          <SettleCard label="Total Amount Collected" value={`$${data.rider_total}`} />
          <SettleCard
            label="Driver Share"
            value={route.driver_pay === null ? '--' : `$${route.driver_pay}`}
          />
          <SettleCard label="Waiting Charge" value={`$${route.waiting_charge}`} />
          <SettleCard label="Bonus / Compensation" value={`$${route.driver_bonus}`} />
          <SettleCard label="Driver HST" value={`$${route.driver_hst}`} />
          <SettleCard
            label="Final Paid to Driver"
            value={`$${route.driver_pay ?? '0.00'}`}
            tone="lime"
          />
          <SettleCard
            label="Net Collection (Admin)"
            value={`$${data.net_collection}`}
            tone="dark"
          />
        </div>
      </section>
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
    <th className="bg-[#E5E5E5] px-2 py-[7px] text-center text-[12px] font-semibold whitespace-nowrap text-[#1C1C1C]">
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

function SettleCard({
  label,
  value,
  tone = 'plain',
}: {
  label: string;
  value: string;
  tone?: 'plain' | 'lime' | 'dark';
}) {
  const cls = {
    plain: 'bg-[#F7F7F7] text-[#1C1C1C]',
    lime: 'bg-[#D0FF13] text-[#1C1C1C]',
    dark: 'bg-[#1C1C1C] text-white',
  }[tone];

  return (
    <div
      className={cn(
        'flex h-[60px] flex-col items-center justify-center border-r border-r-[#E5E5E5] px-2 text-center',
        cls,
      )}
    >
      <p
        className={cn(
          'text-[12px] font-light',
          tone === 'dark' ? 'text-white/75' : 'text-[#000000]',
        )}
      >
        {label}
      </p>
      <p className="mt-1 text-[14px] font-semibold">{value}</p>
    </div>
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