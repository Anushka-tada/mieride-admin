
// // src/components/bookings/components/ride-routes/manual-bookings-panel.tsx
// //
// // The Manual tab's expanded panel.
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
// import { cn } from '@/utils/cn';
// import { storageUrl } from '@/utils/storage-url';
// import type { Route, RouteBooking } from '@/types/ride-routes.types';

// import location from '@/assets/icons/green_location.svg';
// import redLocation from '@/assets/icons/red_location.svg';
// import locationBlack from '@/assets/icons/locationBlack.svg';
// import userBg from '@/assets/icons/user_neon_bg-black.svg';
// import { CopyTooltip } from '@/components/common/ui/copy-tooltip';

// function formatRiderId(id: number | string | null | undefined): string {
//   if (id == null || id === '') return '--';
//   const str = String(id).trim();
  
//   if (/[a-zA-Z]/.test(str)) return str;
  
//   const paddedId = str.padStart(4, '0');
  
//   return `MIEDR${paddedId}`; 
// }

// const BOOKING_BADGE_STYLES: Record<string, string> = {
//   'Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
//   'Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',
//   Premium: 'bg-[#F4EAFF] text-[#8B57ED]',
//   'Personal Express': 'bg-[#E8F1FF] text-[#3B82F6]',
//   'Personal Saver': 'bg-[#E2FFEB] text-[#00A431]',
//   'Mie Personal Saver': 'bg-[#E2FFEB] text-[#00A431]', 
//   'Mie Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
//   'Mie Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',
//   'Mie Personal Express': 'bg-[#E8F1FF] text-[#3B82F6]',
// };
// const bookingBadgeClass = (ride_type: string) =>
//   BOOKING_BADGE_STYLES[ride_type] ?? 'bg-[#F7F7F7] text-[#1C1C1C]';

// // function ManualTimeCell({ value }: { value: string | null }) {
// //   if (!value) return <span className="text-[10px] text-[#6B6B6B]">--</span>;
  
// //   const d = new Date(value);
// //   if (Number.isNaN(d.getTime())) return <span className="text-[10px] text-[#6B6B6B]">--</span>;

// //   const time = d.toLocaleTimeString('en-GB', { timeZone: 'America/Toronto', hour: '2-digit', minute: '2-digit', hour12: true });
// //   const date = d.toLocaleDateString('en-GB', { timeZone: 'America/Toronto', day: '2-digit', month: 'short', year: 'numeric' });

// //   return (
// //     <div className="flex flex-col items-center leading-tight">
// //       <span>{time}</span>
// //       <span className="text-[9px] text-[#6B6B6B] mt-0.5">{date}</span>
// //     </div>
// //   );
// // }

// function ManualTimeCell({ value }: { value: string | null }) {
//   if (!value) return <span className="text-[10px] text-[#6B6B6B]">--</span>;

//   const [datePart = '', timePart = ''] = value.split('T');
//   if (!datePart || !timePart) return <span className="text-[10px] text-[#6B6B6B]">--</span>;

//   const [year = '', month = '', day = ''] = datePart.split('-');
//   const [hour = '00', minute = '00'] = timePart.split(':');

//   const hours = Number(hour);
//   if (!year || !month || !day || !Number.isFinite(hours)) {
//     return <span className="text-[10px] text-[#6B6B6B]">--</span>;
//   }

//   const months = [
//     'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
//     'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
//   ];

//   const displayHour = hours % 12 || 12;
//   const period = hours >= 12 ? 'pm' : 'am';

//   const time = `${String(displayHour).padStart(2, '0')}:${minute} ${period}`;
//   const date = `${day} ${months[Number(month) - 1]} ${year}`;

//   return (
//     <div className="flex flex-col items-center leading-tight">
//       <span>{time}</span>
//       <span className="text-[9px] text-[#6B6B6B] mt-0.5">{date}</span>
//     </div>
//   );
// }

// /**
//  * Backend sends `route.stops[]` instead of `route.bookings[]`.
//  * This function groups stops by booking_id and builds the exact shape
//  * that ManualRegularRow / ManualMultiStopRow expect.
//  */
// // function mapStopsToBookings(route: Route): RouteBooking[] {
// //   const stops = route.stops ?? [];
// //   const grouped = new Map<number, RouteStop[]>();

// //   // 1. Group stops by booking_id
// //   stops.forEach((stop) => {
// //     if (!grouped.has(stop.booking_id)) {
// //       grouped.set(stop.booking_id, []);
// //     }
// //     grouped.get(stop.booking_id)!.push(stop);
// //   });

// //   // 2. Convert groups into RouteBooking objects
// //   return Array.from(grouped.entries()).map(([bookingId, bStops]) => {
// //     const pickup = bStops.find((s) => s.kind === 'pickup');
// //     const dropoff = bStops.find((s) => s.kind === 'dropoff');
    
// //     // Sort stops by position for multi-stop display
// //     const sortedStops = [...bStops].sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
// //     const isMultiStop = bStops.length > 2;

// //        return {
// //       id: bookingId,
// //       booking_code: `BID${String(bookingId).padStart(5, '0')}`,
// //       source: pickup?.address ?? '',
// //       destination: dropoff?.address ?? '',
// //       rider: {
// //         id: pickup?.rider_id ?? dropoff?.rider_id ?? 0, // <-- ID add kiya
// //         name: pickup?.rider_name ?? dropoff?.rider_name ?? '--',
// //         unique_id: String(pickup?.rider_id ?? dropoff?.rider_id ?? '--'),
// //         image: null,
// //       },
// //       ride_type: route.ride_type ?? '--',
// //       ride_sub_type: '', // <-- null ki jagah empty string (kyunki type 'string' maang raha hai)
// //       scheduled_time: pickup?.scheduled_at ?? dropoff?.scheduled_at ?? null,

// //       passengers: pickup?.passengers ?? dropoff?.passengers ?? null,
// //       stops: isMultiStop
// //         ? sortedStops.map((s, i) => ({
// //             order: i, // Multi-stop row ke numbered circles ke liye
// //             address: s.address,
// //           }))
// //         : undefined,
// //     } as RouteBooking; 
// //   });
// // }

// function mapStopsToBookings(route: Route): RouteBooking[] {
//   const sortedStops = [...(route.stops ?? [])].sort((a, b) => {
//     if (a.kind !== b.kind) {
//       return a.kind === 'pickup' ? -1 : 1;
//     }
//     return (a.position ?? 0) - (b.position ?? 0);
//   });


//   return sortedStops.map((stop) => ({
//     id: stop.id, 
//     booking_code: `BID${String(stop.booking_id).padStart(5, '0')}`,
//     rider: {
//       id: stop.rider_id ?? 0,
//       name: stop.rider_name ?? '--',
//       unique_id: formatRiderId(stop.rider_id),
//       rider_image: stop.rider_image ?? null,
//     },
//     source: stop.kind === 'pickup' ? stop.address : '',
//     destination: stop.kind === 'dropoff' ? stop.address : '',
//     ride_type: route.ride_type ?? '--',
//     ride_sub_type: '',
//     scheduled_time: stop.scheduled_at ?? null,
//     passengers: stop.passengers ?? null,
//     stops: undefined, 
//   } as RouteBooking));
// }

// export function ManualBookingsPanel({ route }: { route: Route }) {
//   const bookings = mapStopsToBookings(route);

//   const sourceBookings = bookings.filter(
//     (b) => b.source.length > 0 && (b.stops?.length ?? 0) === 0,
//   );
//   const destBookings = bookings.filter(
//     (b) => b.source.length === 0 && b.destination.length > 0 && (b.stops?.length ?? 0) === 0,
//   );
//   const multiStopBookings = bookings.filter((b) => (b.stops?.length ?? 0) > 0);
//   const hasBookings = bookings.length > 0;

//   return (
//     <div className="py-2 border-b border-[#F2F2F2] last:border-b-0">
//       <div className="space-y-2">
//         {sourceBookings.length > 0 && (
//           <div className="bg-white">
//             {sourceBookings.map((b) => (
//               <ManualBookingRow key={b.id} booking={b} seats={route.seats} />
//             ))}
//           </div>
//         )}
//         {destBookings.length > 0 && (
//           <div className="bg-white">
//             {destBookings.map((b) => (
//               <ManualBookingRow key={b.id} booking={b} seats={route.seats} />
//             ))}
//           </div>
//         )}
//         {multiStopBookings.length > 0 && (
//           <div className="bg-white">
//             {multiStopBookings.map((b) => (
//               <ManualBookingRow key={b.id} booking={b}  seats={route.seats} />
//             ))}
//           </div>
//         )}
//         {!hasBookings && (
//           <div className="bg-white py-10 text-center">
//             <p className="text-[11px] text-[#6B6B6B]">No bookings on this route</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// /* ─────────────── Row router ─────────────── */

// function ManualBookingRow({ booking , seats }: { booking: RouteBooking;  seats: number | null }) {
//   if (booking.stops && booking.stops.length > 0) {
//      return <ManualMultiStopRow booking={booking} seats={seats} />;
//   }
//  return <ManualRegularRow booking={booking} seats={seats} />;
// }

// /* ─────────────── ManualRegularRow ─────────────── */

// function ManualRegularRow({ booking, seats }: { booking: RouteBooking; seats: number | null}) {
//   const initials = booking.rider.name
//     .split(/\s+/)
//     .slice(0, 2)
//     .map((w) => w[0]?.toUpperCase())
//     .join('');

//   const hasSource = booking.source.length > 0;

//   return (
//     <div className="grid grid-cols-6 items-center gap-4 px-4 py-[7px] last:border-b-0">
//       {/* 1. Booking code — fixed 100px */}
//       <span className="min-w-0  text-[10px] font-medium text-[#1C1C1C] text-center">
//         <CopyTooltip value={String(booking.booking_code ?? '')}>
//           <span className="cursor-pointer ">
//             {booking.booking_code}
//           </span>
//         </CopyTooltip>
//       </span>

//       {/* 2. Avatar + name — fixed 170px, single grouped column */}
//       <div className="flex min-w-0 items-center gap-2.5">
//         <Avatar
//           className={cn(
//             'size-[35px] shrink-0  ring-offset-white',
//           )}
//         >
//           <AvatarImage src={storageUrl(booking.rider.rider_image)} alt={booking.rider.name} />
//           <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
//         </Avatar>
//         <div className="min-w-0">
//           <p className="truncate text-[10px] font-medium text-[#6B6B6B]">
//             {booking.rider.unique_id}
//           </p>
//           <p className="truncate text-[12px] font-semibold text-[#1C1C1C]">
//             {booking.rider.name}
//           </p>
//         </div>
//       </div>

//       {/* 3. Location — flex-1, fills the middle */}
//       <div className="flex min-w-0  items-start gap-1.5">
//         {hasSource ? (
//           <>
//             <img src={location} alt="" className="mt-[3px] size-3 shrink-0" />
//             <span className="text-[10px] font-medium leading-snug text-[#1C1C1C]">
//               {booking.source}
//             </span>
//           </>
//         ) : (
//           <>
//             <img src={redLocation} alt="" className="mt-[3px] size-3 shrink-0" />
//             <span className="text-[10px] font-medium leading-snug text-[#1C1C1C]">
//               {booking.destination}
//             </span>
//           </>
//         )}
//       </div>

//       {/* 4. Ride type — fixed 120px, centred */}
//       <div className="min-w-0 text-center">
//         <span
//           className={cn(
//             'inline-block h-[20px] min-w-[100px] rounded-[5px] px-2.5 py-1 text-[10px] font-medium leading-[13px]',
//             bookingBadgeClass(booking.ride_type),
//           )}
//         >
//           {booking.ride_type}
//         </span>
//         {/* {booking.ride_sub_type && (
//           <p className="mt-0.5 text-[10px] font-medium text-[#1C1C1E]">
//             {booking.ride_sub_type}
//           </p>
//         )} */}
//         {seats != null && (
//           <p className="mt-0.5 text-[10px] font-medium text-[#1C1C1E]">
//             {seats}-Seater
//           </p>
//         )}
//       </div>

//       {/* 5. Time — fixed 80px */}
//       <span className="min-w-0 not-first:text-center text-[10px] font-medium tabular-nums text-[#1C1C1C]">
//         <ManualTimeCell value={booking.scheduled_time} />
//       </span>

//            {/* 6. Passengers + Cancel button */}
//       <div className="flex min-w-0 items-center justify-center gap-2">
//         {booking.passengers !== null ? (
//            <span className="h-[24px] w-[45px] flex items-center justify-center gap-[3px] rounded-[5px] bg-[#E5E5E5] px-[4px] text-[11px] font-medium text-[#1C1C1C]">
//             <img src={userBg} className="w-[16px]" alt="" />
//             {String(booking.passengers).padStart(2, '0')}
//           </span>
//         ) : (
//           <span className="text-[11px] text-[#6B6B6B]">--</span>
//         )}
//         {hasSource && (
//           <button
//             type="button"
//             className="h-6 shrink-0 rounded-md bg-white border border-[#1C1C1C] px-2.5 text-[10px] font-semibold text-[#1C1C1C] hover:bg-[#FFFFFF]"
//             // onClick={() => onCancelClick(booking)}  
//           >
//             Cancel
//           </button>
//         )}
//       </div>
      
//     </div>
//   );
// }

// /* ─────────────── Multi-stop row ─────────────── */

// function ManualMultiStopRow({ booking , seats }: { booking: RouteBooking; seats: number | null }) {
//   const initials = booking.rider.name
//     .split(/\s+/)
//     .slice(0, 2)
//     .map((w) => w[0]?.toUpperCase())
//     .join('');

//   const stops = booking.stops ?? [];

//   return (
//     <div className="flex items-start gap-4  px-4 py-3 last:border-b-0">
//       {/* 1. Booking code — fixed 100px, aligned top */}
//      <span className="min-w-0 flex-1 pt-[6px] text-center text-[10px] font-medium text-[#1C1C1C]">
//        <CopyTooltip value={String(booking.booking_code ?? '')}>
//           <span className="cursor-pointer">
//             {booking.booking_code}
//           </span>
//         </CopyTooltip>
//       </span>

//       {/* 2. Avatar + name — SAME 170px column, SAME structure as regular row */}
//      <div className="flex min-w-0 flex-1 items-center gap-2.5 pt-[4px]">
//         <Avatar className="size-[35px] shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]">
//           <AvatarImage src={storageUrl(booking.rider.rider_image)} alt={booking.rider.name} />
//           <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
//         </Avatar>
//         <div className="min-w-0">
//           <p className="truncate text-[10px] font-medium text-[#6B6B6B]">
//             {booking.rider.unique_id}
//           </p>
//           <p className="truncate text-[12px] font-semibold text-[#1C1C1C]">
//             {booking.rider.name}
//           </p>
//         </div>
//       </div>

//       {/* 3. Numbered stops — SAME flex-1 column */}
//      <div className="flex w-[180px] shrink-0 flex-col divide-y divide-[#E5E5E5]">
//         {stops.map((stop, idx) => (
//           <div key={idx} className="flex items-center gap-1.5 py-[7px]">
//             {stop.order === 0 ? (
//               <img src={locationBlack} alt="" className="size-[12px] shrink-0" />
//             ) : (
//               <span className="flex size-[14px] shrink-0 items-center justify-center rounded-full bg-[#E5E5E5] text-[8px] font-semibold leading-none text-[#1C1C1C]">
//                 {stop.order}
//               </span>
//             )}
//             <span className="text-[10px] font-medium leading-tight text-[#1C1C1C]">
//               {stop.address}
//             </span>
//           </div>
//         ))}
//       </div>

//       <div className='w-[160px]'></div>

//       {/* 4. Ride type — SAME 120px column, vertically centred against stops block */}
//      <div className="min-w-0 flex-1 self-center text-center">
//         <span
//           className={cn(
//             'inline-block h-[20px] w-[100px] rounded-[5px] px-2.5 py-1 text-[10px] font-medium leading-[13px]',
//             bookingBadgeClass(booking.ride_type),
//           )}
//         >
//           {booking.ride_type}
//         </span>
//         {/* {booking.ride_sub_type && (
//           <p className="mt-0.5 text-[10px] font-medium text-[#1C1C1E]">
//             {booking.ride_sub_type}
//           </p>
//         )} */}
//          {seats != null && (
//           <p className="mt-0.5 text-[10px] font-medium text-[#1C1C1E]">
//             {seats}-Seater
//           </p>
//         )}
//       </div>

//       {/* 5. Time — SAME 80px column */}
//     <span className="min-w-0 flex-1 self-center text-center text-[10px] font-medium tabular-nums text-[#1C1C1C]">
//  <ManualTimeCell value={booking.scheduled_time} />
//       </span>

    
//     </div>
//   );
// }

// src/components/bookings/components/ride-routes/manual-bookings-panel.tsx
//
// The Manual tab's expanded panel.
import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { cn } from '@/utils/cn';
import { storageUrl } from '@/utils/storage-url';
import type { Route, RouteBooking } from '@/types/ride-routes.types';

import location from '@/assets/icons/green_location.svg';
import redLocation from '@/assets/icons/red_location.svg';
import locationBlack from '@/assets/icons/locationBlack.svg';
import userBg from '@/assets/icons/user_neon_bg-black.svg';
import { CopyTooltip } from '@/components/common/ui/copy-tooltip';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Button } from '@/components/common/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { cancelBooking } from '../../apis/ride-routes.api';
import { queryKeys } from '@/config/query-keys';

type ManualRouteBooking = RouteBooking & { booking_id: number };

function formatRiderId(id: number | string | null | undefined): string {
  if (id == null || id === '') return '--';
  const str = String(id).trim();
  
  if (/[a-zA-Z]/.test(str)) return str;
  
  const paddedId = str.padStart(4, '0');
  
  return `MIEDR${paddedId}`; 
}

const BOOKING_BADGE_STYLES: Record<string, string> = {
  'Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
  'Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',
  Premium: 'bg-[#F4EAFF] text-[#8B57ED]',
  'Personal Express': 'bg-[#E8F1FF] text-[#3B82F6]',
  'Personal Saver': 'bg-[#E2FFEB] text-[#00A431]',
  'Mie Personal Saver': 'bg-[#E2FFEB] text-[#00A431]', 
  'Mie Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
  'Mie Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',
  'Mie Personal Express': 'bg-[#E8F1FF] text-[#3B82F6]',
};
const bookingBadgeClass = (ride_type: string) =>
  BOOKING_BADGE_STYLES[ride_type] ?? 'bg-[#F7F7F7] text-[#1C1C1C]';

function ManualTimeCell({ value }: { value: string | null }) {
  if (!value) return <span className="text-[10px] text-[#6B6B6B]">--</span>;

  const [datePart = '', timePart = ''] = value.split('T');
  if (!datePart || !timePart) return <span className="text-[10px] text-[#6B6B6B]">--</span>;

  const [year = '', month = '', day = ''] = datePart.split('-');
  const [hour = '00', minute = '00'] = timePart.split(':');

  const hours = Number(hour);
  if (!year || !month || !day || !Number.isFinite(hours)) {
    return <span className="text-[10px] text-[#6B6B6B]">--</span>;
  }

  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];

  const displayHour = hours % 12 || 12;
  const period = hours >= 12 ? 'pm' : 'am';

  const time = `${String(displayHour).padStart(2, '0')}:${minute} ${period}`;
  const date = `${day} ${months[Number(month) - 1]} ${year}`;

  return (
    <div className="flex flex-col items-center leading-tight">
      <span>{time}</span>
      <span className="text-[9px] text-[#6B6B6B] mt-0.5">{date}</span>
    </div>
  );
}

function mapStopsToBookings(route: Route): ManualRouteBooking[] {
  const sortedStops = [...(route.stops ?? [])].sort((a, b) => {
    if (a.kind !== b.kind) {
      return a.kind === 'pickup' ? -1 : 1;
    }
    return (a.position ?? 0) - (b.position ?? 0);
  });


  return sortedStops.map((stop) => ({
    id: stop.id, 
    booking_id: stop.booking_id,
    booking_code: `BID${String(stop.booking_id).padStart(5, '0')}`,
    rider: {
      id: stop.rider_id ?? 0,
      name: stop.rider_name ?? '--',
      unique_id: formatRiderId(stop.rider_id),
      rider_image: stop.rider_image ?? null,
    },
    source: stop.kind === 'pickup' ? stop.address : '',
    destination: stop.kind === 'dropoff' ? stop.address : '',
    ride_type: route.ride_type ?? '--',
    ride_sub_type: '',
    scheduled_time: stop.scheduled_at ?? null,
    passengers: stop.passengers ?? null,
    stops: undefined, 
  } as ManualRouteBooking));
}

export function ManualBookingsPanel({ route }: { route: Route }) {
  const bookings = mapStopsToBookings(route);

  const sourceBookings = bookings.filter(
    (b) => b.source.length > 0 && (b.stops?.length ?? 0) === 0,
  );
  const destBookings = bookings.filter(
    (b) => b.source.length === 0 && b.destination.length > 0 && (b.stops?.length ?? 0) === 0,
  );
  const multiStopBookings = bookings.filter((b) => (b.stops?.length ?? 0) > 0);
  const hasBookings = bookings.length > 0;

  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [bookingToCancel, setBookingToCancel] = useState<ManualRouteBooking | null>(null);
  const queryClient = useQueryClient();

  const cancelMutation = useMutation({
    mutationFn: (id: number) =>
      cancelBooking(id, {
        // refund_outcome: 'null',
        // refund_destination: 'wallet',
        // cancellation_fee: '0.00',
        reason: 'Admin cancelled booking',
        cancelled_by: 'admin',
      }),
    onSuccess: () => {
      toast.success('Booking cancelled successfully');
      queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all }); 
      setCancelDialogOpen(false);
      setBookingToCancel(null);
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      toast.error(error?.response?.data?.error?.message || 'Failed to cancel booking');
    },
  });

  const handleCancelClick = (booking: ManualRouteBooking) => {
    setBookingToCancel(booking);
    setCancelDialogOpen(true);
  };

  return (
    <div className="py-2 border-b border-[#F2F2F2] last:border-b-0">
      <div className="space-y-2">
        {sourceBookings.length > 0 && (
          <div className="bg-white ">
            {sourceBookings.map((b) => (
              <ManualBookingRow key={b.id} booking={b} seats={route.seats} onCancelClick={handleCancelClick}/>
            ))}
          </div>
        )}
        {destBookings.length > 0 && (
          <div className="bg-white">
            {destBookings.map((b) => (
              <ManualBookingRow key={b.id} booking={b} seats={route.seats} onCancelClick={handleCancelClick} />
            ))}
          </div>
        )}
        {multiStopBookings.length > 0 && (
          <div className="bg-white">
            {multiStopBookings.map((b) => (
              <ManualBookingRow key={b.id} booking={b}  seats={route.seats}  onCancelClick={handleCancelClick}/>
            ))}
          </div>
        )}
        {!hasBookings && (
          <div className="bg-white py-10 text-center">
            <p className="text-[11px] text-[#6B6B6B]">No bookings on this route</p>
          </div>
        )}
      </div>

      <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <DialogContent className="sm:max-w-[400px] p-8 border-none rounded-[16px] gap-8 flex flex-col items-center justify-center">
          <div className="flex flex-col items-center text-center space-y-2">
            <DialogTitle className="text-[20px] font-bold text-[#1C1C1C]">
              Cancel Booking?
            </DialogTitle>
            <DialogDescription className="text-[14px] font-medium text-[#6B6B6B]">
              This action cannot be undone. The booking will be permanently cancelled.
            </DialogDescription>
          </div>

          <div className="flex w-full items-center justify-center gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setCancelDialogOpen(false)}
              className="h-[45px] w-full max-w-[160px] rounded-[8px] border border-[#E5E5E5] text-[14px] font-medium text-[#1C1C1C] hover:bg-gray-50"
              disabled={cancelMutation.isPending}
            >
              Close
            </Button>
            
            <Button
              type="button"
              onClick={() => {
                if (bookingToCancel) cancelMutation.mutate(bookingToCancel.booking_id);
              }}
              className="h-[45px] w-full max-w-[160px] rounded-[8px] bg-[#1C1C1C] text-[14px] font-medium text-[#FFFFFF] hover:bg-[#1C1C1C]"
              disabled={cancelMutation.isPending}
            >
              {cancelMutation.isPending ? 'Cancelling...' : 'Cancel'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ─────────────── Row router ─────────────── */

function ManualBookingRow({ booking , seats, onCancelClick }: { booking: ManualRouteBooking; seats: number | null; onCancelClick: (b: ManualRouteBooking) => void }) {
  if (booking.stops && booking.stops.length > 0) {
     return <ManualMultiStopRow booking={booking} seats={seats} onCancelClick={onCancelClick} />;
  }
 return <ManualRegularRow booking={booking} seats={seats} onCancelClick={onCancelClick} />;
}

/* ─────────────── ManualRegularRow ─────────────── */

function ManualRegularRow({ booking, seats, onCancelClick }: { booking: ManualRouteBooking; seats: number | null; onCancelClick: (b: ManualRouteBooking) => void; }) {
  const initials = booking.rider.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const hasSource = booking.source.length > 0;

  return (
    <div className="grid grid-cols-6 items-center gap-4 px-4 py-[7px] last:border-b-0">
      {/* 1. Booking code — fixed 100px */}
     <span className=" flex flex-col items-center w-[100px] shrink-0 text-[12px] font-medium text-[#1C1C1C]">
        Booking ID
         <CopyTooltip value={booking.booking_code ?? ''}>
          <span className="cursor-pointer ">
            {booking.booking_code}
          </span>
        </CopyTooltip>
      </span>

      {/* 2. Avatar + name — fixed 170px, single grouped column */}
      <div className="flex min-w-0 items-center gap-2.5">
        <Avatar
          className={cn(
            'size-[35px] shrink-0  ring-offset-white',
          )}
        >
          <AvatarImage src={storageUrl(booking.rider.rider_image)} alt={booking.rider.name} />
          <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-[10px] font-medium text-[#6B6B6B]">
            {booking.rider.unique_id}
          </p>
          <p className=" text-[12px] font-semibold text-[#1C1C1C]">
            {booking.rider.name}
          </p>
        </div>
      </div>

      {/* 3. Location — flex-1, fills the middle */}
      <div className="flex min-w-0  items-start gap-1.5">
        {hasSource ? (
          <>
            <img src={location} alt="" className="mt-[3px] size-3 shrink-0" />
            <span className="text-[12px] font-medium leading-snug text-[#1C1C1C]">
              {booking.source}
            </span>
          </>
        ) : (
          <>
            <img src={redLocation} alt="" className="mt-[3px] size-3 shrink-0" />
            <span className="text-[12px] font-medium leading-snug text-[#1C1C1C]">
              {booking.destination}
            </span>
          </>
        )}
      </div>

      {/* 4. Ride type — fixed 120px, centred */}
      <div className="min-w-0 text-center">
        <span
          className={cn(
            'inline-block h-[20px] min-w-[100px] rounded-[5px] px-2.5 py-1 text-[12px] font-medium leading-[13px]',
            bookingBadgeClass(booking.ride_type),
          )}
        >
          {booking.ride_type}
        </span>
        {seats != null && (
          <p className="mt-0.5 text-[12px] font-medium text-[#1C1C1E]">
            {/* {booking.category} */}
          </p>
        )}
      </div>

      {/* 5. Time — fixed 80px */}
      <span className="min-w-0 not-first:text-center text-[12px] font-medium tabular-nums text-[#1C1C1C]">
        <ManualTimeCell value={booking.scheduled_time} />
      </span>

           {/* 6. Passengers + Cancel button */}
      <div className="flex min-w-0 items-center justify-center gap-2">
        {booking.passengers !== null ? (
           <span className="h-[24px] w-[45px] flex items-center justify-center gap-[3px] rounded-[5px] bg-[#E5E5E5] px-[4px] text-[11px] font-medium text-[#1C1C1C]">
            <img src={userBg} className="w-[16px]" alt="" />
            {String(booking.passengers).padStart(2, '0')}
          </span>
        ) : (
          <span className="text-[11px] text-[#6B6B6B]">--</span>
        )}
        {hasSource && (
          <button
            type="button"
            className="h-6 shrink-0 rounded-md bg-white border border-[#1C1C1C] px-2.5 text-[12px] font-semibold text-[#1C1C1C] hover:bg-[#FFFFFF]"
            onClick={() => onCancelClick(booking)}  
          >
            Cancel
          </button>
        )}
      </div>
      
    </div>
  );
}

/* ─────────────── Multi-stop row ─────────────── */

function ManualMultiStopRow({ booking , seats, onCancelClick }: { booking: ManualRouteBooking; seats: number | null; onCancelClick: (b: ManualRouteBooking) => void; }) {
  const initials = booking.rider.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const stops = booking.stops ?? [];

  return (
    <div className="flex items-start gap-4  px-4 py-3 last:border-b-0">
      {/* 1. Booking code — fixed 100px, aligned top */}
     <span className="flex flex-col items-center w-[100px] shrink-0 self-center text-[12px] font-medium text-[#1C1C1C]">
        Booking ID
         <CopyTooltip value={booking.booking_code ?? ''}>
          <span className="cursor-pointer ">
            {booking.booking_code}
          </span>
        </CopyTooltip>
      </span>

      {/* 2. Avatar + name — SAME 170px column, SAME structure as regular row */}
     <div className="flex min-w-0 flex-1 items-center gap-2.5 pt-[4px]">
        <Avatar className="size-[35px] shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]">
          <AvatarImage src={storageUrl(booking.rider.rider_image)} alt={booking.rider.name} />
          <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-[10px] font-medium text-[#6B6B6B]">
            {booking.rider.unique_id}
          </p>
          <p className="truncate text-[12px] font-semibold text-[#1C1C1C]">
            {booking.rider.name}
          </p>
        </div>
      </div>

      {/* 3. Numbered stops — SAME flex-1 column */}
     <div className="flex w-[180px] shrink-0 flex-col divide-y divide-[#E5E5E5]">
        {stops.map((stop, idx) => (
          <div key={idx} className="flex items-center gap-1.5 py-[7px]">
            {stop.order === 0 ? (
              <img src={locationBlack} alt="" className="size-[12px] shrink-0" />
            ) : (
              <span className="flex size-[14px] shrink-0 items-center justify-center rounded-full bg-[#E5E5E5] text-[8px] font-semibold leading-none text-[#1C1C1C]">
                {stop.order}
              </span>
            )}
            <span className="text-[12px] font-medium leading-tight text-[#1C1C1C]">
              {stop.address}
            </span>
          </div>
        ))}
      </div>

      <div className='w-[160px]'></div>

      {/* 4. Ride type — SAME 120px column, vertically centred against stops block */}
     <div className="min-w-0 flex-1 self-center text-center">
        <span
          className={cn(
            'inline-block h-[20px] w-[100px] rounded-[5px] px-2.5 py-1 text-[12px] font-medium leading-[13px]',
            bookingBadgeClass(booking.ride_type),
          )}
        >
          {booking.ride_type}
        </span>
         {seats != null && (
          <p className="mt-0.5 text-[12px] font-medium text-[#1C1C1E]">
            {seats}-Seater
          </p>
        )}
      </div>

      {/* 5. Time — SAME 80px column */}
    <span className="min-w-0 flex-1 self-center text-center text-[12px] font-medium tabular-nums text-[#1C1C1C]">
      <ManualTimeCell value={booking.scheduled_time} />
    </span>

    {/* 6. Cancel button */}
    <button
      type="button"
      className="ml-2 h-6 shrink-0 self-center rounded-md bg-white border border-[#1C1C1C] px-2.5 text-[12px] font-semibold text-[#1C1C1C] hover:bg-[#FFFFFF]"
      onClick={() => onCancelClick(booking)}
    >
      Cancel
    </button>
    
    </div>
  );
}