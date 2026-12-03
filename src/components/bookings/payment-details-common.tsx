/* eslint-disable @typescript-eslint/no-explicit-any */
// C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\components\bookings\payment-details-common.tsx
import { useQuery } from '@tanstack/react-query';
import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';
import { Download, X,   } from 'lucide-react';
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

import { settlementQuery } from './apis/ride-routes.api';
import { ReceiptDialog } from './receipt-dialog';

// New imports for Driver Details & Avatar
import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { storageUrl } from '@/utils/storage-url';
import CarFill from '@/assets/icons/carFill.svg';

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
  const driver = route.driver;

  const initials = driver?.name
    ? driver.name.split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('')
    : '';

  return (
    <div className="flex flex-col h-full">
      <div id="payment-receipt-content" className="flex w-full gap-6 items-start bg-white">
        
        {/* ─── Left Column (Route Info & Table) ─── */}
        <div className="flex-1 min-w-0 space-y-5">
          
          <div className="overflow-hidden">
            <div className="flex h-[60px] items-center justify-between bg-[#E5E5E5] px-4 py-2 ">
              <div className="flex flex-col">
                <span className="text-[12px] font-medium text-[#1C1C1C]">Receipt ID</span>
                <span className="text-[14px] font-semibold text-[#1C1C1C]">{receiptId}</span>
              </div>
              <div className="flex flex-col items-end justify-center bg-[#1C1C1C] px-5 py-[3.5px] ">
                <span className="text-[10px] text-[#E5E5E5]">Group ID</span>
                <span className="text-[12px] font-semibold text-white">
                  {route.group_id ?? '--'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5 py-2 mt-2">
              <InfoPair label="Route" value={`${route.from_city} To ${route.to_city}`} />
              <InfoPair label="Ride Scheduled For" value={`Pickup at ${scheduled}`} />
              
            </div>

            <div className="grid grid-cols-2 gap-5 pb-2.5">
              <InfoPair label="Ride Category" value={route.category || '--'} />
              <InfoPair label="Ride Type" value={route.ride_type || '--'} />
             
            </div>

            <div className="grid grid-cols-2 gap-5 pb-2.5">
                
              <InfoPair label="Trip Estimate" value={`${route.route_minutes ?? '--'} Min | ${route.distance_km ?? '--'} Km`} />
               <InfoPair label="Passenger" value={String(route.passengers ?? 0).padStart(2, '0')} />
            </div>
              
               <div className="grid grid-cols-2 gap-5 pb-2.5">
              <InfoPair label="Earning Rate" value={(route as any).earning_rate_per_hour ? `$${(route as any).earning_rate_per_hour}/Hr` : '--'} />
              <InfoPair label="Distance Rate" value={(route as any).distance_rate_per_km ? `$${(route as any).distance_rate_per_km}/Km` : '--'} />
             </div>
            <div className="border-b border-[#E5E5E5]" />
          </div>

          {/* Rider Booking Breakdown */}
          <section>
            <h3 className="mb-2.5 text-[16px] font-semibold text-[#1C1C1C]">
              Rider Booking Breakdown
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] table-fixed border-separate border-spacing-0 text-left text-[11px]">
                <colgroup>
                  <col className="w-[10%]" />
                  <col className="w-[9%]" />
                  <col className="w-[15%]" />
                  <col className="w-[15%]" />
                  <col className="w-[9%]" />
                  <col className="w-[9%]" />
                  <col className="w-[10%]" />
                  <col className="w-[11%]" />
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
                    <td className="px-3 py-[6px] text-left text-[10px] font-bold text-[#1C1C1C]" colSpan={4}>
                      Total
                    </td>
                    <td className="px-3 py-[6px] text-center text-[10px] font-semibold text-[#1C1C1C]">
                      ${data.rider_base}
                    </td>
                    <td className="px-3 py-[6px] text-center text-[10px] font-semibold text-[#1C1C1C]" />
                    <td colSpan={2} />
                    <td className="px-3 py-[6px] text-center text-[10px] font-semibold text-[#1C1C1C]">
                      ${data.rider_hst}
                    </td>
                    <td className="px-3 py-[6px] text-center text-[10px] font-semibold text-[#1C1C1C]">
                      ${data.rider_total}
                    </td>
                    <td />
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* ─── Right Column (Driver Details & Settlement) ─── */}
        <div className="w-[350px] shrink-0 space-y-5">
          
          {/* Driver Details Card */}
          {driver && (
            <div className=" rounded-[15px] p-[19px] bg-[#F7F7F7]">
              <div className="flex items-center gap-[7px]">
                <div className="relative shrink-0">
                  <Avatar className="size-[65px] rounded-[11px]">
                    <AvatarImage src={storageUrl(driver.image)} className="object-cover" />
                    <AvatarFallback className="rounded-[11px] bg-[#E5E5E5] text-[22px] font-semibold">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-[5.45px] bg-[#353535] px-[9px] py-[5px] text-[10px] font-medium text-white mb-1">
                    ID: {driver.unique_id ?? '--'}
                  </span>
                  <p className="text-[16px] font-bold leading-tight text-[#1C1C1C] truncate">
                    {driver.name}
                  </p>
                  <p className="text-[12px] font-medium text-[#1C1C1C]">
                    {driver.routes_completed === 0 ? 'New · 1st Ride' : `${driver.routes_completed} Rides`} · {driver.acceptance_rate ?? 100}% AR
                  </p>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-[5px] w-[160px] h-[30px] text-center justify-center bg-[#1C1C1C]  rounded-[5.45px]">
              <img src={CarFill} className="brightness-0 invert" />
                <p className="text-[16px] font-bold text-[#FFFFFF]">{driver.vehicle_no ?? '--'}</p>
                 </div>
                <div>
                  
                  <p className="text-[14px] font-semibold text-[#1C1C1C] mt-[8.54px]">
                    {driver.vehicle_name ? `${driver.vehicle_name} ${driver.vehicle_colour ? `(${driver.vehicle_colour})` : ''}` : '--'}
                  </p>
               
              </div>
            </div>
          )}

          {/* Settlement Summary */}
          <div className="">
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-semibold text-[#1C1C1C] mb-[15px]">
                Settlement Summary
              </h3>
            </div>
            <div className="text-[13px]">
  <div className="flex justify-between items-center border-b border-dashed border-[#E5E5E5] pb-1.5">
    <span className="text-[#000000] font-light text-[12px]">Total Amount Collected</span>
    <span className="font-semibold text-[14px] text-[#1C1C1C]">${data.rider_total}</span>
  </div>
  <div className="flex justify-between items-center border-b border-dashed border-[#E5E5E5] py-1.5">
    <span className="text-[#000000] font-light text-[12px]">Driver Share</span>
    <span className="font-semibold text-[14px] text-[#1C1C1C]">${route.driver_pay ?? '0.00'}</span>
  </div>
  <div className="flex justify-between items-center border-b border-dashed border-[#E5E5E5] py-1.5">
    <span className="text-[#000000] font-light text-[12px]">Bonus / Compensation</span>
    <span className="font-semibold text-[14px] text-[#1C1C1C]">${route.driver_bonus ?? '0.00'}</span>
  </div>
  <div className="flex justify-between items-center border-b border-dashed border-[#E5E5E5] py-1.5">
    <span className="text-[#000000] font-light text-[12px]">Driver HST</span>
    <span className="font-semibold text-[14px] text-[#1C1C1C]">${route.driver_hst ?? '0.00'}</span>
  </div>
  <div className='space-y-[7px] pt-3'>
    <div className="flex justify-between items-center bg-[#D0FF13] px-3 py-[4.5px]  font-semibold text-[#1C1C1C]">
      <span className='text-[#000000] font-light text-[12px]'>Final Paid to Driver</span>
      <span className='font-semibold text-[14px]' >${route.driver_pay ?? '0.00'}</span>
    </div>
    <div className="flex justify-between items-center bg-[#1C1C1C] text-white px-3 py-[4.5px] font-semibold">
      <span className=' font-light text-[12px]'>Driver Net Collection (Admin)</span>
      <span className='font-semibold text-[14px]'>${data.net_collection}</span>
    </div>
  </div>
</div>
          </div>
        </div>
      </div>

      {/* Bottom Download Button */}
      <div className="flex justify-end pt-4 mt-4">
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
      <span className="truncate text-[14px] font-semibold text-[#000000]" title={value}>
        {value}
      </span>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="bg-[#E5E5E5] px-2 py-[7.5px] text-center text-[10px] font-semibold whitespace-nowrap text-[#1C1C1C]">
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
    'px-2 py-[10px] text-center font-medium text-[10px] text-[#1C1C1C] border-b border-b-[0.5px] border-b-[#E5E5E5]';

  return (
    <tr className="bg-white">
      <td className={cellBase}>{booking.rider}</td>
      <td className={cellBase}>{booking.booking_id}</td>
      <td className={cn(cellBase, 'text-center')} title={booking.source}>
        <div className="line-clamp-3">{booking.source}</div>
      </td>
      <td className={cn(cellBase, 'text-center')} title={booking.destination}>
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