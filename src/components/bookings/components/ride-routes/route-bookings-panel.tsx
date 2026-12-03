
// import { Copy, Eye, Mail } from 'lucide-react';

// import CarFill from '@/assets/icons/carFill.svg';
// import Call from '@/assets/icons/call.svg';
// import CallWhite from '@/assets/icons/callWhite.svg';
// import messageIcon from '@/assets/icons/messages.svg';
// import remind from '@/assets/icons/remind.svg';
// import userBg from '@/assets/icons/user_neon_bg-black.svg';
// import location from '@/assets/icons/green_location.svg';
// import redLocation from '@/assets/icons/red_location.svg';
// import locationBlack from '@/assets/icons/locationBlack.svg';

// import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
// import { cn } from '@/utils/cn';
// import { storageUrl } from '@/utils/storage-url';
// import type { Route, RouteBooking, RouteDriver } from '@/types/ride-routes.types';
// import { toast } from 'sonner';

// import { useCallStore } from '@/call';
// import { toE164 } from '@/utils/phone';
// import { CopyTooltip } from '@/components/common/ui/copy-tooltip';


// function formatStopTime(value: string | null | undefined) {
//   if (!value) return '--';
//   const [datePart = '', timePart = ''] = value.split('T');
//   if (!datePart || !timePart) return '--';
  
//   const [hour = '00', minute = '00'] = timePart.split(':');
//   const hours = Number(hour);
  
//   if (!Number.isFinite(hours)) return '--';
  
//   const displayHour = hours % 12 || 12;
//   const period = hours >= 12 ? 'PM' : 'AM';
  
//   return `${String(displayHour).padStart(2, '0')}:${minute} ${period}`;
// }

// function formatRiderId(id: number | string | null | undefined): string {
//   if (id == null || id === '') return '--';
//   const str = String(id).trim();
  
//   if (/[a-zA-Z]/.test(str)) return str;
  
//   return `MIEDR${str.padStart(4, '0')}`; 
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

// export function RouteBookingsPanel({ route }: { route: Route }) {
//   // 1. Derive bookings 1:1 from stops (same as Assigned/Accepted)
//   const bookings: RouteBooking[] = (route.stops ?? []).map((stop) => ({
//     id: stop.booking_id,
//     rider_id: stop.rider_id || null,
//     booking_code: `BID${String(stop.booking_id).padStart(5, '0')}`,
//     rider: {
//       id: stop.rider_id || 0,
//       unique_id: formatRiderId(stop.rider_id),
//       name: stop.rider_name || 'Unknown Rider',
//       rider_image: stop.rider_image ?? null,
//     },
//     // Pickup stop me source, Dropoff stop me destination
//     source: stop.kind === 'pickup' ? stop.address : '',
//     destination: stop.kind === 'dropoff' ? stop.address : '',
//     ride_type: route.ride_type || '--',
//     ride_sub_type: route.category || '--',
//     scheduled_time: stop.scheduled_at,
//     passengers: stop.passengers || null,
//   }));

//   const hasBookings = bookings.length > 0;

//   return (
//    <div className="px-4 py-[7px] border-b border-[#F2F2F2] last:border-b-0">
//       <div className="flex items-stretch gap-3">
//         {/* ── Bookings (left) ── */}
//         <div className="min-w-0 flex-1 space-y-2">
//           {hasBookings && (
//             <div className="bg-white">
//               {bookings.map((b, index) => (
//                 // 👇 Yahan seats pass kiya hai
//                 <BookingRow key={`${b.id}-${index}`} booking={b} seats={route.seats} />
//               ))}
//             </div>
//           )}
          
//           {!hasBookings && (
//             <div className="bg-white py-10 text-center">
//               <p className="text-[11px] text-[#6B6B6B]">No bookings on this route</p>
//             </div>
//           )}
//         </div>

//         {/* ── Driver card (right) ── */}
//         <div className="w-[435px] shrink-0 self-start">
//           {route.driver ? (
//             <RouteDriverCard driver={route.driver} />
//           ) : (
//             <div className="h-[210px] bg-white py-10 text-center">
//               <p className="text-[11px] text-[#6B6B6B]">No driver assigned</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ─────────────── Booking router ─────────────── */

// // 👇 Props me seats add kiya
// function BookingRow({ booking, seats }: { booking: RouteBooking; seats: number | null }) {
//   if (booking.stops && booking.stops.length > 0) {
//     return <MultiStopBookingRow booking={booking} seats={seats} />;
//   }
//   return <RegularBookingRow booking={booking} seats={seats} />;
// }

// /* ─────────────── Regular booking ─────────────── */

// function RegularBookingRow({ booking, seats }: { booking: RouteBooking; seats: number | null }) {
//   const initials = booking.rider.name
//     .split(/\s+/)
//     .slice(0, 2)
//     .map((w) => w[0]?.toUpperCase())
//     .join('');

//   const hasSource = booking.source.length > 0;

//   return (
//     <div className="flex items-center gap-4 px-4 py-[7px] border-b border-[#F2F2F2] last:border-b-0">
//       <span className="w-[100px] shrink-0 text-[10px] font-medium text-[#1C1C1C]">
//           <CopyTooltip value={String(booking.booking_code ?? '')}>
//           <span className="cursor-pointer ">
//             {booking.booking_code}
//           </span>
//         </CopyTooltip>
//       </span>

//       <Avatar className="size-[35px] shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]">
//         <AvatarImage src={storageUrl(booking.rider.rider_image)} alt={booking.rider.name} />
//         <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
//       </Avatar>

//       <div className="w-[86px] shrink-0">
//         <p className=" font-medium text-[10px] text-[#6B6B6B]">{booking.rider.unique_id || '--'}</p>
//         <p className=" font-medium text-[12px] font-semibold text-[#1C1C1C]">
//           {booking.rider.name}
//         </p>
//       </div>

//       {/* Location — Green for pickup, Red for dropoff */}
//       <div className="flex min-w-[130px] flex-1 items-center gap-1.5">
//         {hasSource ? (
//           <>
//             <img src={location} alt="" className="size-3 shrink-0" />
//             <span className="text-[10px] font-medium leading-tight text-[#1C1C1C] max-w-[150px] " title={booking.source}>
//               {booking.source}
//             </span>
//           </>
//         ) : (
//           <>
//             <img src={redLocation} alt="" className="size-3 shrink-0" />
//             <span className="text-[10px] font-medium leading-tight text-[#1C1C1C] max-w-[150px] " title={booking.destination}>
//               {booking.destination}
//             </span>
//           </>
//         )}
//       </div>

//       {/* 👇 Ride type + seats condition yahan add ki hai */}
//       <div className="w-[120px] shrink-0 text-center">
//         <span
//           className={cn(
//             'inline-block min-w-[100px] h-[20px] rounded-[5px] px-2.5 py-1 text-[10px] leading-[13px] font-medium',
//             bookingBadgeClass(booking.ride_type),
//           )}
//         >
//           {booking.ride_type}
//         </span>
//         {seats != null && (
//           <p className="mt-0.5 font-medium text-[10px] text-[#1C1C1E]">
//             {seats}-Seater
//           </p>
//         )}
//       </div>

//      <span className="w-[100px] shrink-0 text-center font-medium text-[10px] tabular-nums text-[#1C1C1C]">
//   {formatStopTime(booking.scheduled_time)}
// </span>

//       {booking.passengers !== null ? (
//         <div className="w-[100px]">
//           <span className="h-[24px] w-[45px] flex items-center justify-center gap-[3px] rounded-[5px] bg-[#E5E5E5] px-[6px] text-[11px] font-medium text-[#1C1C1C]">
//             <img src={userBg} className="w-[16px]" alt="" />
//             {String(booking.passengers).padStart(2, '0')}
//           </span>
//         </div>
//       ) : (
//         <div className="w-[100px]">
//           <span className="w-[44px] shrink-0 text-center text-[11px] text-[#6B6B6B]">--</span>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ─────────────── Multi-stop booking ─────────────── */

// function MultiStopBookingRow({ booking, seats }: { booking: RouteBooking; seats: number | null }) {
//   const initials = booking.rider.name
//     .split(/\s+/)
//     .slice(0, 2)
//     .map((w) => w[0]?.toUpperCase())
//     .join('');

//   const stops = booking.stops ?? [];

//   return (
//     <div className="flex items-center gap-3 px-4 py-3 border-b border-[#F2F2F2] last:border-b-0">
//       <span className="w-[100px] shrink-0 self-center text-[10px] font-medium text-[#1C1C1C]">
//          <CopyTooltip value={String(booking.booking_code ?? '')}>
//           <span className="cursor-pointer ">
//             {booking.booking_code}
//           </span>
//         </CopyTooltip>
//       </span>

//       <Avatar className="size-[35px] shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]">
//         <AvatarImage src={storageUrl(booking.rider.rider_image)} alt={booking.rider.name} />
//         <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
//       </Avatar>

//       <div className="w-[86px] shrink-0">
//         <p className=" font-medium text-[10px] text-[#6B6B6B]">{booking.rider.unique_id || '--'}</p>
//         <p className=" font-medium text-[12px] font-semibold text-[#1C1C1C]">
//           {booking.rider.name}
//         </p>
//       </div>

//       <div className="flex flex-1 flex-col divide-[#E5E5E5] w-[220px]">
//         {stops.map((stop, idx) => (
//           <div
//             key={idx}
//             className="flex items-center w-fit gap-1.5 py-[7px] border-b border-b-[#E5E5E5]"
//           >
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

//       {/* 👇 Ride type + seats condition yahan add ki hai */}
//       <div className="w-[120px] shrink-0 self-center text-center">
//         <span
//           className={cn(
//             'inline-block min-w-[100px] h-[20px] rounded-[5px] px-2.5 py-1 text-[10px] leading-[13px] font-medium',
//             bookingBadgeClass(booking.ride_type),
//           )}
//         >
//           {booking.ride_type}
//         </span>
//         {seats != null && (
//           <p className="mt-0.5 font-medium text-[10px] text-[#1C1C1E]">
//             {seats}-Seater
//           </p>
//         )}
//       </div>

//       <span className="w-[70px] shrink-0 self-center text-center font-medium text-[10px] tabular-nums text-[#1C1C1C]">
//        {formatStopTime(booking.scheduled_time)}
//       </span>

//       <span className="w-[44px] shrink-0 self-center text-center text-[11px] text-[#6B6B6B]">--</span>
//     </div>
//   );
// }

// /* ─────────────── Driver card (Missed tab) ─────────────── */

// function RouteDriverCard({ driver }: { driver: RouteDriver }) {
//   const initials = driver.name
//     .split(/\s+/)
//     .slice(0, 2)
//     .map((w) => w[0]?.toUpperCase())
//     .join('');

//   const metaParts: string[] = [];
//   if (driver.routes_completed === 0) metaParts.push('New', '1st Ride');
//   else metaParts.push(`${driver.routes_completed} Rides`);
//   if (driver.acceptance_rate !== null) metaParts.push(`${driver.acceptance_rate}% AR`);
//   const meta = metaParts.join(' · ');

//   const vehicle = driver.vehicle_name
//     ? `${driver.vehicle_name}${driver.vehicle_colour ? ` (${driver.vehicle_colour})` : ''}`
//     : '--';

//   const handleCopy = (text: string) => {
//     void navigator.clipboard.writeText(text).catch(() => undefined);
//   };

//   const handleCall = () => {
//     const phoneNumber = toE164(driver.phone);
//     if (!phoneNumber) {
//       toast.error('Driver has no phone number');
//       return;
//     }
//     useCallStore.getState().startCall({
//       phoneNumber,
//       riderName: driver.name,
//       riderImage: driver.image ? storageUrl(driver.image) : null,
//     });
//   };

//   return (
//     <div className="h-[210px] bg-white p-2.5 flex flex-col justify-between">
//       <div>
//         <div className="flex items-start gap-3">
//           <Avatar
//             className="!size-[65px] !shrink-0 !rounded-[11px] flex"
//             style={{ alignSelf: 'center' }}
//           >
//             <AvatarImage
//               src={storageUrl(driver.image)}
//               alt={driver.name}
//               className="!rounded-[10px] object-cover"
//             />
//             <AvatarFallback className="!rounded-[11px] !bg-[#E5E5E5] !text-[22px] !font-semibold !text-[#1C1C1C]">
//               {initials}
//             </AvatarFallback>
//           </Avatar>

//           <div className="min-w-0 flex-1 pt-1">
//             <span className="inline-block rounded-[5px] bg-[#353535] px-[17px] py-[6px] text-[10px] font-medium text-white">
//               ID: {driver.unique_id ?? '--'}
//             </span>
//             <p className="mt-[1px] text-[16px] font-semibold leading-tight text-[#1C1C1C]">
//               {driver.name}
//             </p>
//             <p className="text-[12px] font-semibold text-[#1C1C1C]">{meta}</p>
//           </div>

//           <div className="shrink-0 pt-1 text-right">
//             <span className="mb-2 inline-flex h-[30px] items-center gap-2 rounded-[6px] bg-[#E5E5E5] px-9.5">
//               <img src={CarFill} alt="" className="w-[20px]" />
//               <span className="text-[16px] font-bold text-[#1C1C1C]">
//                 {driver.vehicle_no ?? '--'}
//               </span>
//             </span>
//             <p className="text-[13.6px] font-semibold text-[#1C1C1C]">{vehicle}</p>
//           </div>
//         </div>

//         <div className="flex items-center gap-3 text-[12px] font-semibold text-[#1C1C1C] mt-[21px]">
//           <div className="flex min-w-0 flex-1 items-center gap-2">
//             <Mail className="size-[13px] shrink-0 text-[#1C1C1C]" strokeWidth={1.6} />
//             <span className=" text-[12px] font-semibold">{driver.email}</span>
//             <button
//               type="button"
//               aria-label="Copy email"
//               onClick={() => handleCopy(driver.email)}
//               className="ml-auto shrink-0 text-[#6B6B6B] transition-colors hover:text-[#1C1C1C]"
//             >
//               <Copy className="size-[13px]" strokeWidth={1.6} />
//             </button>
//           </div>

//           <span className="h-4.5 w-px shrink-0 bg-[#6B6B6B]" />

//           <div className="flex min-w-0 flex-1 items-center gap-2">
//             <img src={Call} className="w-[12px]" alt="" />
//             <span className="">{driver.phone}</span>
//             <button
//               type="button"
//               aria-label="Copy phone"
//               onClick={() => handleCopy(driver.phone)}
//               className="ml-auto shrink-0 text-[#6B6B6B] transition-colors hover:text-[#1C1C1C]"
//             >
//               <Copy className="size-[13px]" strokeWidth={1.6} />
//             </button>
//           </div>
//         </div>
//       </div>

//        <div className="mt-4 grid grid-cols-4 gap-2.5">
//         <DriverAction
//           label="Call"
//           icon={<img src={CallWhite} className="w-[12px]" alt="" />}
//           onClick={handleCall}
//           disabled={!driver.phone}
//         />
//         <DriverAction label="Message" icon={<img src={messageIcon} className="w-[12px]" alt="" />}  disabled/>
//         <DriverAction label="Remind" icon={<img src={remind} className="w-[12px]" alt="" />} disabled />
//         <DriverAction label="Profile" icon={<Eye className="size-[13px]" strokeWidth={1.8} />} disabled   />
//       </div>
//     </div>
//   );
// }

// function DriverAction({ label, icon, onClick, disabled }: { label: string; icon: React.ReactNode; onClick?: () => void; disabled?: boolean }) {
//   return (
//     <button
//       onClick={onClick}
//       disabled={disabled}
//       type="button"
//       className="flex h-[30px] items-center justify-center gap-[5px] rounded-[7px] bg-[#353535] text-[14px] font-medium text-white transition-colors hover:bg-[#333333] disabled:text-gray-400 disabled:opacity-80"
//     >
//       {icon}
//       {label}
//     </button>
//   );
// }

// src/components/bookings/components/ride-routes/route-bookings-panel.tsx
import { Copy, Eye, Mail } from 'lucide-react';

import CarFill from '@/assets/icons/carFill.svg';
import Call from '@/assets/icons/call.svg';
import CallWhite from '@/assets/icons/callWhite.svg';
import remind from '@/assets/icons/remind.svg';
import userBg from '@/assets/icons/user_neon_bg-black.svg';
import location from '@/assets/icons/green_location.svg';
import redLocation from '@/assets/icons/red_location.svg';
import locationBlack from '@/assets/icons/locationBlack.svg';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { cn } from '@/utils/cn';
import { storageUrl } from '@/utils/storage-url';
import type { Route, RouteBooking, RouteDriver } from '@/types/ride-routes.types';
import { toast } from 'sonner';

import { useCallStore } from '@/call';
import { toE164 } from '@/utils/phone';
import { CopyTooltip } from '@/components/common/ui/copy-tooltip';
import { DriverLevelBadge } from '@/components/common/ui/driver-level-badge';
import { DriverMetaLine } from '@/components/common/ui/driver-meta-line';
import { useRemindDriver } from '../accepted/hooks/use-remind-driver'; 


function formatStopTime(value: string | null | undefined) {
  if (!value) return '--';
  const [datePart = '', timePart = ''] = value.split('T');
  if (!datePart || !timePart) return '--';
  
  const [year = '', month = '', day = ''] = datePart.split('-');
  const [hour = '00', minute = '00'] = timePart.split(':');
  
  const hours = Number(hour);
  if (!year || !month || !day || !Number.isFinite(hours)) return '--';

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const displayHour = hours % 12 || 12;
  const period = hours >= 12 ? 'pm' : 'am';
  
  const time = `${String(displayHour).padStart(2, '0')}:${minute} ${period}`;
  const date = `${day} ${months[Number(month) - 1]} ${year}`;

  return (
    <div className="flex flex-col items-center justify-center leading-tight">
      <span className="text-[12px] font-medium tabular-nums text-[#1C1C1C]">{time}</span>
      <span className="text-[10px] font-medium text-[#6B6B6B] mt-0.5">{date}</span>
    </div>
  );
}

function formatRiderId(id: number | string | null | undefined): string {
  if (id == null || id === '') return '--';
  const str = String(id).trim();
  
  if (/[a-zA-Z]/.test(str)) return str;
  
  return `MIEDR${str.padStart(4, '0')}`; 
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

const formatRideType = (rideType: string) =>
  rideType.replace(/\bMie\s*/gi, '').trim();

export function RouteBookingsPanel({ route }: { route: Route }) {
  // 1. Sort stops exactly like the Assigned tab (kind first, then position)
  const sortedStops = [...(route.stops ?? [])].sort((a, b) => {
    if (a.kind !== b.kind) {
      return a.kind === 'pickup' ? -1 : 1;
    }
    return (a.position ?? 0) - (b.position ?? 0);
  });

  // 2. Map to RouteBooking objects 1:1
  const bookings: RouteBooking[] = sortedStops.map((stop) => ({
    id: stop.id, // Using stop.id to keep rows unique
    rider_id: stop.rider_id || null,
    booking_code: `BID${String(stop.booking_id).padStart(5, '0')}`,
    rider: {
      id: stop.rider_id || 0,
      unique_id: formatRiderId(stop.rider_id),
      name: stop.rider_name || 'Unknown Rider',
      rider_image: stop.rider_image ?? null,
    },
    source: stop.kind === 'pickup' ? stop.address : '',
    destination: stop.kind === 'dropoff' ? stop.address : '',
    ride_type: route.ride_type || '--',
    ride_sub_type: route.category || '--',
    scheduled_time: stop.scheduled_at,
    passengers: stop.passengers || null,
  }));

    const hasBookings = bookings.length > 0;
  
   const sourceBookings = bookings.filter((b) => b.source.length > 0);
  const destBookings = bookings.filter((b) => b.source.length === 0 && b.destination.length > 0);

  

  return (
     <div className=" bg-[#F7F7F7] px-0.5 py-3">
      <div className="flex items-stretch gap-5">
        {/* ── Bookings (left) ── */}
         <div className="min-w-0 flex-1 space-y-2">
          {sourceBookings.length > 0 && (
            <div className="bg-white">
              {sourceBookings.map((b, index) => (
                <BookingRow key={`src-${b.id}-${index}`} booking={b} seats={route.seats} />
              ))}
            </div>
          )}

          
          {destBookings.length > 0 && (
            <div className="bg-white">
              {destBookings.map((b, index) => (
                <BookingRow key={`dest-${b.id}-${index}`} booking={b} seats={route.seats} />
              ))}
            </div>
          )}
          
          {!hasBookings && (
            <div className="bg-white py-10 text-center">
              <p className="text-[11px] text-[#6B6B6B]">No bookings on this route</p>
            </div>
          )}
        </div>

        {/* ── Driver card (right) ── */}
        <div className="w-[435px] shrink-0 self-start">
          {route.driver ? (
          <RouteDriverCard driver={route.driver} routeId={route.id} /> 
          ) : (
            <div className="h-[210px] bg-white py-10 text-center">
              <p className="text-[11px] text-[#6B6B6B]">No driver assigned</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────── Booking router ─────────────── */

function BookingRow({ booking, seats }: { booking: RouteBooking; seats: number | null }) {
  if (booking.stops && booking.stops.length > 0) {
    return <MultiStopBookingRow booking={booking} seats={seats} />;
  }
  return <RegularBookingRow booking={booking} seats={seats} />;
}

/* ─────────────── Regular booking ─────────────── */

function RegularBookingRow({ booking }: { booking: RouteBooking; seats: number | null }) {
  const initials = booking.rider.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const hasSource = booking.source.length > 0;

  return (
    <div className="flex items-center gap-4 px-4 py-[7px] last:border-b-0">
      <span className="flex flex-col items-center w-[100px] shrink-0 text-[12px] font-medium text-[#1C1C1C]">
        Booking ID
        <CopyTooltip value={String(booking.booking_code ?? '')}>
          <span className="cursor-pointer hover:text-blue-600 transition-colors">
            {booking.booking_code}
          </span>
        </CopyTooltip>
      </span>

      <Avatar className="size-[35px] shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]">
        <AvatarImage src={storageUrl(booking.rider.rider_image)} alt={booking.rider.name} />
        <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
      </Avatar>

      <div className="w-[86px] shrink-0">
        <p className="truncate text-[10px] font-medium text-[#6B6B6B]">
          {formatRiderId(booking.rider.unique_id || booking.rider.id)}
        </p>
        <p className="truncate text-[12px] font-semibold text-[#1C1C1C]">{booking.rider.name}</p>
      </div>

      <div className="flex min-w-[130px] flex-1 items-center gap-1.5">
        {hasSource ? (
          <>
            <img src={location} alt="" className="size-3 shrink-0" />
            <span className="max-w-[100px] text-[12px] font-medium leading-tight text-[#1C1C1C]">
              {booking.source}
            </span>
          </>
        ) : (
          <>
            <img src={redLocation} alt="" className="size-3 shrink-0" />
            <span className="max-w-[100px] text-[12px] font-medium leading-tight text-[#1C1C1C]">
              {booking.destination}
            </span>
          </>
        )}
      </div>

      <div className="min-w-[120px] shrink-0 text-center">
        <span
          className={cn(
            'inline-block h-[20px] min-w-[100px] rounded-[5px] px-2.5 py-1 text-[12px] leading-[13px] font-medium',
            bookingBadgeClass(booking.ride_type),
          )}
        >
         {formatRideType(booking.ride_type)}
        </span>
        {/* {seats != null && ( */}
           <p className="mt-0.5 text-[12px] font-medium text-[#1C1C1E]">{booking.ride_sub_type}</p>
        {/* )} */}
      </div>

      <span className="w-[100px] shrink-0 text-center text-[12px] font-medium tabular-nums text-[#1C1C1C]">
        {formatStopTime(booking.scheduled_time)}
      </span>

      <div className="w-[100px]">
        {booking.passengers !== null ? (
          <span className="flex h-[24px] w-[45px] items-center justify-center gap-[3px] rounded-[5px] bg-[#E5E5E5] px-[6px] text-[11px] font-medium text-[#1C1C1C]">
            <img src={userBg} className="w-[16px]" alt="" />
            {String(booking.passengers).padStart(2, '0')}
          </span>
        ) : (
          <span className="text-center text-[11px] text-[#6B6B6B]">--</span>
        )}
      </div>
    </div>
  );
}

/* ─────────────── Multi-stop booking ─────────────── */

function MultiStopBookingRow({ booking, seats }: { booking: RouteBooking; seats: number | null }) {
  const initials = booking.rider.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const stops = booking.stops ?? [];

  return (
    <div className="flex items-center gap-4 px-4 py-[7px] last:border-b-0">
      {/* Booking code */}
      <span className="flex flex-col items-center w-[100px] shrink-0 self-center text-[12px] font-medium text-[#1C1C1C]">
        Booking ID
        <CopyTooltip value={String(booking.booking_code ?? '')}>
          <span className="cursor-pointer hover:text-blue-600 transition-colors">
            {booking.booking_code}
          </span>
        </CopyTooltip>
      </span>

      <span className="w-[10px] shrink-0" />

      <Avatar className="size-[35px] shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]">
        <AvatarImage src={storageUrl(booking.rider.rider_image)} alt={booking.rider.name} />
        <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
      </Avatar>

      <div className="w-[86px] shrink-0">
        <p className="truncate font-medium text-[10px] text-[#6B6B6B]">
          {formatRiderId(booking.rider.unique_id || booking.rider.id)}
        </p>
        <p className="truncate font-medium text-[12px] font-semibold text-[#1C1C1C]">
          {booking.rider.name}
        </p>
      </div>

      <div className="flex min-w-[200px] flex-1 flex-col divide-y divide-[#E5E5E5]">
        {stops.map((stop, idx) => (
          <div key={idx} className="flex items-center gap-1.5 py-[5px]">
            {stop.order === 0 ? (
              <img src={locationBlack} alt="" className="size-[12px] shrink-0" />
            ) : (
              <span className="flex size-[14px] shrink-0 items-center justify-center rounded-full bg-[#E5E5E5] text-[8px] font-semibold leading-none text-[#1C1C1C]">
                {stop.order}
              </span>
            )}
            <span className="whitespace-nowrap text-[12px] font-medium leading-tight text-[#1C1C1C]">
              {stop.address}
            </span>
          </div>
        ))}
      </div>

      <div className="min-w-[120px] shrink-0 self-center text-center">
        <span
          className={cn(
            'inline-block h-[20px] min-w-[100px] rounded-[5px] px-2.5 py-1 text-[12px] leading-[13px] font-medium',
            bookingBadgeClass(booking.ride_type),
          )}
        >
         {formatRideType(booking.ride_type)}
        </span>
        {seats != null && (
          <p className="mt-0.5 font-medium text-[10px] text-[#1C1C1E]">{seats}-Seater</p>
        )}
      </div>

      <span className="w-[100px] shrink-0 self-center text-center text-[12px] font-medium tabular-nums text-[#1C1C1C]">
        {formatStopTime(booking.scheduled_time)}
      </span>

      <div className="w-[100px] shrink-0 self-center">
        <span className="text-center text-[11px] text-[#6B6B6B]">--</span>
      </div>
    </div>
  );
}

/* ─────────────── Driver card (Missed tab) ─────────────── */

function RouteDriverCard({ driver, routeId }: { driver: RouteDriver; routeId: number }) {
  const remindMutation = useRemindDriver(); 

  const initials = driver.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');



  const metaParts: string[] = [];
  if (driver.routes_completed === 0) metaParts.push('New', '1st Ride');
  else metaParts.push(`${driver.routes_completed} Rides`);
  if (driver.acceptance_rate !== null) metaParts.push(`${driver.acceptance_rate}% AR`);
  const meta = metaParts.join(' · ');

  const vehicle = driver.vehicle_name
    ? `${driver.vehicle_name}${driver.vehicle_colour ? ` (${driver.vehicle_colour})` : ''}`
    : '--';

  const handleCopy = (text: string) => {
    void navigator.clipboard.writeText(text).catch(() => undefined);
  };

  const handleCall = () => {
    const phoneNumber = toE164(driver.phone);
    if (!phoneNumber) {
      toast.error('Driver has no phone number');
      return;
    }
    useCallStore.getState().startCall({
      phoneNumber,
      riderName: driver.name,
      riderImage: driver.image ? storageUrl(driver.image) : null,
    });
  };

    const handleRemind = () => {
    if (!routeId) {
      toast.error('Route id missing');
      return;
    }
    remindMutation.mutate(routeId); // 👈 API call
  };


  return (
    <div className="h-[210px] bg-white p-2.5 flex flex-col justify-between">
      <div>
        <div className="flex items-start gap-3">
          <Avatar
            className="!size-[65px] !shrink-0 !rounded-[11px] flex"
            style={{ alignSelf: 'center' }}
          >
            <AvatarImage
              src={storageUrl(driver.image)}
              alt={driver.name}
              className="!rounded-[10px] object-cover"
            />
            <AvatarFallback className="!rounded-[11px] !bg-[#E5E5E5] !text-[22px] !font-semibold !text-[#1C1C1C]">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1 pt-1">
             <div className="flex items-center gap-2">
              <span className="inline-block rounded-[5px] bg-[#353535] px-[17px] py-[6px] text-[10px] font-medium text-white">
                ID: {driver.unique_id ?? '--'}
              </span>
              <DriverLevelBadge level={driver.level} />
            </div>
            <p className="mt-[1px] text-[16px] font-semibold leading-tight text-[#1C1C1C]">
              {driver.name}
            </p>
            <p className="text-[12px] font-semibold text-[#1C1C1C]">{meta}</p>
          </div>

          <div className="shrink-0 pt-1 text-right">
            <span className="mb-2 inline-flex h-[30px] items-center gap-2 rounded-[6px] bg-[#E5E5E5] px-9.5">
              <img src={CarFill} alt="" className="w-[20px]" />
              <span className="text-[16px] font-bold text-[#1C1C1C]">
                {driver.vehicle_no ?? '--'}
              </span>
            </span>
            <p className="text-[13.6px] font-semibold text-[#1C1C1C]">{vehicle}</p>

             <DriverMetaLine
              rating={driver.rating}
              routes_completed={driver.routes_completed}
              acceptance_rate={driver.acceptance_rate}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 text-[12px] font-semibold text-[#1C1C1C] mt-[21px]">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <Mail className="size-[13px] shrink-0 text-[#1C1C1C]" strokeWidth={1.6} />
            <span className="text-[12px] font-semibold">{driver.email}</span>
            <button
              type="button"
              aria-label="Copy email"
              onClick={() => handleCopy(driver.email)}
              className="ml-auto shrink-0 text-[#6B6B6B] transition-colors hover:text-[#1C1C1C]"
            >
              <Copy className="size-[13px]" strokeWidth={1.6} />
            </button>
          </div>

          <span className="h-4.5 w-px shrink-0 bg-[#6B6B6B]" />

          <div className="flex min-w-0 flex-1 items-center gap-2">
            <img src={Call} className="w-[12px]" alt="" />
            <span className="">{driver.phone}</span>
            <button
              type="button"
              aria-label="Copy phone"
              onClick={() => handleCopy(driver.phone)}
              className="ml-auto shrink-0 text-[#6B6B6B] transition-colors hover:text-[#1C1C1C]"
            >
              <Copy className="size-[13px]" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>

       <div className="mt-4 grid grid-cols-3 gap-2.5">
        <DriverAction
          label="Call"
          icon={<img src={CallWhite} className="w-[13px]" alt="" />}
          onClick={handleCall}
          disabled={!driver.phone}
        />
       
       <DriverAction 
          label={remindMutation.isPending ? 'Sending…' : 'Remind'} 
          icon={<img src={remind} className="w-[15px]" alt="" />} 
          onClick={handleRemind}
          disabled={remindMutation.isPending} 
        />

        <DriverAction label="Profile" icon={<Eye className="size-[15px]" strokeWidth={1.8} />} disabled   />
      </div>
    </div>
  );
}

function DriverAction({ label, icon, onClick, disabled }: { label: string; icon: React.ReactNode; onClick?: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      type="button"
      className="flex h-[30px] items-center justify-center gap-[5px] rounded-[7px] bg-[#353535] text-[14px] font-medium text-white transition-colors hover:bg-[#333333] disabled:text-gray-400 disabled:opacity-80"
    >
      {icon}
      {label}
    </button>
  );
}