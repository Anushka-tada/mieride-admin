

// import CarFill from '@/assets/icons/carFill.svg'
// import userBg from "@/assets/icons/user-bg.png"
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
// import { Badge } from '@/components/common/ui/badge';
// import { Button } from '@/components/common/ui/button';
// import { cn } from '@/utils/cn';
// import { storageUrl } from '@/utils/storage-url';
// import type {
//   AssignedBooking,
//   AssignedDriver,
//   AssignedGroup,
//   DriverAssignmentStatus,
//   RideTypeBadgeVariant,
// } from '@/types/assigned.types';

// import location from '@/assets/icons/green_location.svg';
// import redLocation from '@/assets/icons/red_location.svg';
// import Timer from '@/assets/icons/timer.svg';

// const CELL =
//   'px-2 h-[60px] align-middle text-[10px] font-medium bg-surface border-t-[10px] border-t-background border-b-[1px] border-b-[#E5E5E5]';


// interface Props {
//   group: AssignedGroup;
//   expanded: boolean;
//   onToggle: () => void;
// }

// export function AssignedGroupRow({ group, expanded, onToggle }: Props) {
//   return (
//     <>
//       <tr
//         className="cursor-pointer transition-colors hover:bg-[#FAFAFA]"
//         onClick={onToggle}
//       >
//         {/* Group ID */}
//         <td className={cn(CELL, 'text-center w-[100px]')}>
//           <Badge className="w-[80px] rounded-[5px] bg-[#E5E5E5] h-[24px] text-center text-[12px] font-semibold text-[#1C1C1C]">
//             {group.group_id ?? '--'}
//           </Badge>
//         </td>

//         {/* Source */}
//         <td className={CELL}>
//           <div className="flex items-center gap-1.5 pl-3">
//             <img src={location} alt="" className="size-3.5 shrink-0" />
//             <span className="truncate text-[12px] text-[#1C1C1C]">{group.source_city}</span>
//           </div>
//         </td>

//         {/* Destination */}
//         <td className={CELL}>
//           <div className="flex items-center gap-1.5">
//             <img src={redLocation} alt="" className="size-3.5 shrink-0" />
//             <span className="truncate text-[12px] text-[#1C1C1C]">{group.destination_city}</span>
//           </div>
//         </td>

//         {/* Category */}
//         <td className={cn(CELL, 'text-center')}>
//           <span className="text-[12px] text-[#1C1C1C]">{group.categories_label ?? '--'}</span>
//         </td>

//         {/* Ride Type */}
//         <td className={cn(CELL, 'text-center')}>
//           {group.ride_type_badge ? (
//             <RideTypeBadge
//               label={group.ride_type_badge}
//               sub={group.ride_type_badge_sub}
//               variant={group.ride_type_badge_variant ?? 'default'}
//             />
//           ) : (
//             <span className="inline-block rounded-[5px] bg-[#F7F7F7] px-2.5 py-1 text-[10px] leading-[14px] font-medium text-[#1C1C1C]">
//               {group.ride_types_label ?? '--'}
//             </span>
//           )}
//         </td>

//         {/* First Pickup Time */}
//         <td className={cn(CELL, 'text-center')}>
//           <span className="text-[12px] tabular-nums text-[#1C1C1C]">{group.first_pickup_time}</span>
//         </td>

//         {/* Passengers */}
//         <td className={cn(CELL, 'text-center')}>
//           <span className="text-[12px] tabular-nums text-[#1C1C1C]">
//             {group.passengers !== null ? String(group.passengers).padStart(2, '0') : '--'}
//           </span>
//         </td>

//         {/* Total Route Time */}
//         <td className={cn(CELL, 'text-center')}>
//           <span className="text-[12px] text-[#1C1C1C]">{group.total_route_time}</span>
//         </td>

//         {/* Schedule */}
//         <td className={cn(CELL, 'text-center')}>
//           <SchedulePill kind={group.schedule.kind} label={group.schedule.label} />
//         </td>

//         {/* Action */}
//         <td className={cn(CELL, 'text-center')} onClick={(e) => e.stopPropagation()}>
//           <div className="flex items-center justify-center gap-2">
//             <Button
//               type="button"
//               variant="outline"
//               className="h-[34px] w-[90px] rounded-[8px] border border-[#1C1C1C] bg-white px-3 text-[12px] font-medium text-[#1C1C1C] shadow-[1px_1px_4px_0px_rgba(0,0,0,0.12)] hover:bg-[#F5F5F5]"
//             >
//               Payment
//             </Button>
//             <Button
//               type="button"
//               className="h-[34px] w-[90px] rounded-[8px] bg-[#1C1C1C] px-3 text-[12px] font-medium text-white shadow-[1px_1px_4px_0px_rgba(0,0,0,0.12)] hover:bg-[#333]"
//             >
//               Withdraw
//             </Button>
//           </div>
//         </td>
//       </tr>

//       {expanded && (
//         <tr>
//           <td colSpan={10} className="p-0 bg-background">
//             <ExpandedGroupPanel group={group} />
//           </td>
//         </tr>
//       )}
//     </>
//   );
// }

// /* ────────────────────── Expanded panel ────────────────────── */

// function ExpandedGroupPanel({ group }: { group: AssignedGroup }) {
//   const sourceBookings = group.bookings.filter((b) => b.source.length > 0);
//   const destBookings = group.bookings.filter(
//     (b) => b.source.length === 0 && b.destination.length > 0,
//   );
//   const hasBookings = group.bookings.length > 0;
//   const hasDrivers = group.drivers.length > 0;

//   return (
//     <div className="border-b border-[#E5E5E5] bg-[#f9faf4] px-3 py-3">
//       <div className="flex items-stretch gap-3">
//         {/* ─── Bookings (left) ─── */}
//         <div className="min-w-0 flex-1 space-y-2">
//           {sourceBookings.length > 0 && (
//             <div className='bg-white'>
//               {sourceBookings.map((b, i) => (
//                 <BookingRow
//                   key={b.id}
//                   booking={b}
//                   isLast={i === sourceBookings.length - 1}
//                 />
//               ))}
//             </div>
//           )}

//           {destBookings.length > 0 && (
//             <div className='bg-white'>
//               {destBookings.map((b, i) => (
//                 <BookingRow
//                   key={b.id}
//                   booking={b}
//                   isLast={i === destBookings.length - 1}
//                 />
//               ))}
//             </div>
//           )}

//           {!hasBookings && (
//             <div className={cn( 'py-10 text-center bg-white')}>
//               <p className="text-[11px] text-[#6B6B6B]">No bookings in this group</p>
//             </div>
//           )}
//         </div>

//         {/* ─── Drivers (right) ─── */}
//         <div className={cn('w-[420px] shrink-0 overflow-hidden bg-white')}>
//           <div className="driver-scroll max-h-[210px] overflow-y-auto px-4 py-2">
//             {hasDrivers ? (
//               group.drivers.map((d) => <DriverRow key={d.id} driver={d} />)
//             ) : (
//               <p className="py-10 text-center text-[11px] text-[#6B6B6B]">
//                 No drivers assigned
//               </p>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Slim custom scrollbar for driver list */}
//       <style>{`
//         .driver-scroll::-webkit-scrollbar { width: 5px; }
//         .driver-scroll::-webkit-scrollbar-track { background: transparent; }
//         .driver-scroll::-webkit-scrollbar-thumb {
//           background: #C9C9C9; border-radius: 4px;
//         }
//         .driver-scroll::-webkit-scrollbar-thumb:hover { background: #AFAFAF; }
//       `}</style>
//     </div>
//   );
// }

// function DriverRow({ driver }: { driver: AssignedDriver }) {
//   return (
//     <div className="flex items-center gap-[30px] py-[5px]">
//       <span className="min-w-0 flex-1 truncate text-[12px]  text-[#6B6B6B]">
//         Driver : <span className='text-[14px] font-semibold text-[#353535]'>{driver.name}</span>
//       </span>
//       <span className="flex w-[110px] h-[24px] shrink-0 items-center justify-center gap-2.5 rounded-[5px] bg-[#F0F0F0] px-2 py-1">
//        <img src={CarFill}/>
//         <span className="text-[12px] font-semibold text-[#353535]">
//           {driver.vehicle_number}
//         </span>
//       </span>
//       <DriverStatusPill status={driver.status} />
//     </div>
//   );
// }

// /* ────────────────────── Helpers ────────────────────── */

// function RideTypeBadge({
//   label,
//   sub,
//   variant,
// }: {
//   label: string;
//   sub: string | null;
//   variant: RideTypeBadgeVariant;
// }) {
//   const styles: Record<RideTypeBadgeVariant, string> = {
//     assured: 'bg-[#EFFF9F] text-[#1C1C1C]',
//     saver: 'bg-[#FFF1CF] text-[#B45309]',
//     express: 'bg-[#E8F1FF] text-[#3B82F6]',
//     premium: 'bg-[#F4EAFF] text-[#8B57ED]',
//     personalSaver: 'bg-[#E2FFEB] text-[#00A431]',
//     default: 'bg-[#F7F7F7] text-[#1C1C1C]',
//   };

//   return (
//     <div className="text-center">
//       <span
//         className={cn(
//           'inline-block rounded-[5px] px-2.5 py-1 text-[10px] leading-[14px] font-medium',
//           styles[variant],
//         )}
//       >
//         {label}
//       </span>
//       {sub && <p className="mt-0.5 text-[10px] text-[#6B6B6B]">{sub}</p>}
//     </div>
//   );
// }

// function SchedulePill({ kind, label }: { kind: 'scheduled' | 'open' | 'attempt'; label: string }) {
//   if (kind === 'open') {
//     return (
//       <span className="inline-block rounded-[5px] bg-[#E5E5E5] px-2.5 py-[5px] text-[10px] font-medium text-[#1C1C1C]">
//         {label}
//       </span>
//     );
//   }
//   if (kind === 'attempt') {
//     return (
//       <span className="inline-block rounded-[5px] bg-[#FFECEB] px-2.5 py-[5px] text-[10px] font-medium text-[#DD4132]">
//         {label}
//       </span>
//     );
//   }
//   return (
//     <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#E5E5E5] px-2.5 py-1">
//       <img src={Timer} className="w-[13px]" alt="" />
//       <span className="text-[10px] font-semibold tabular-nums text-[#1C1C1C]">{label}</span>
//     </span>
//   );
// }

// /* ─────────────── BookingRow ─────────────── */

// export function BookingRow({
//   booking,
// }: {
//   booking: AssignedBooking;
//   isLast?: boolean;
// }) {
//   const initials = booking.rider.name
//     .split(/\s+/)
//     .slice(0, 2)
//     .map((w) => w[0]?.toUpperCase())
//     .join('');

//   const hasSource = booking.source.length > 0;

//   return (
//     <div
//       className={cn(
//         'flex items-center gap-3 px-4 py-[7px]',
  
//       )}
//     >
//       {/* Booking code */}
//       <span className="w-[70px] shrink-0 text-[10px]  font-medium text-[#1C1C1C]">
//         {booking.booking_code}
//       </span>

//       {/* Avatar */}
//       <Avatar className="size-[35px] shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]">
//         <AvatarImage src={storageUrl(booking.rider.image)} alt={booking.rider.name} />
//         <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
//       </Avatar>

//       {/* Rider ID + name */}
//       <div className="w-[86px] shrink-0">
//         <p className="truncate font-medium text-[10px] text-[#6B6B6B]">{booking.rider.unique_id}</p>
//         <p className="truncate font-medium text-[12px] font-semibold text-[#1C1C1C]">
//           {booking.rider.name}
//         </p>
//       </div>

//       {/* Location */}
//       <div className="flex min-w-0 flex-1 items-start gap-1.5">
//         {hasSource ? (
//           <>
//             <img src={location} alt="" className="mt-0.5 size-3 shrink-0" />
//             <span className="text-[10px] font-medium leading-tight text-[#1C1C1C]">
//               {booking.source}
//             </span>
//           </>
//         ) : (
//           <>
//             <img src={redLocation} alt="" className="mt-0.5 size-3 shrink-0" />
//             <span className="text-[10px] font-medium leading-tight text-[#1C1C1C]">
//               {booking.destination}
//             </span>
//           </>
//         )}
//       </div>

//       {/* Ride type + sub */}
//       <div className="w-[120px] shrink-0 text-center">
//         <span
//           className={cn(
//             'inline-block w-[100px] h-[20px] rounded-[5px] px-2.5 py-1 text-[10px] leading-[13px] font-medium',
//             booking.ride_type === 'Sharing Assured'
//               ? 'bg-[#EFFF9F] text-[#1C1C1C]'
//               : 'bg-[#FFF1CF] text-[#FFB500]',
//           )}
//         >
//           {booking.ride_type}
//         </span>
//         <p className="mt-0.5 font-medium text-[10px] text-[#1C1C1E]">{booking.ride_sub_type}</p>
//       </div>

//       {/* Scheduled time */}
//       <span className="w-[70px] shrink-0 text-center font-medium text-[10px] tabular-nums text-[#1C1C1C]">
//         {booking.scheduled_time ?? '--'}
//       </span>

//       {/* Passenger pill — black bg + green icon + green number */}
//       {booking.passengers !== null ? (
        
//          <span className="h-[24px] w-[45px] flex items-center justify-center gap-[3px] rounded-[5px] bg-[#E5E5E5] px-[6px]  text-[11px] font-medium text-[#1C1C1C]">
//          <img src={userBg} className='w-[16px]'></img>   {String(booking.passengers).padStart(2, '0')}
//         </span>
//       ) : (
//         <span className="w-[44px] shrink-0 text-center text-[11px] text-[#6B6B6B]">--</span>
//       )}
//     </div>
//   );
// }

// /* ─────────────── DriverStatusPill ─────────────── */

// export function DriverStatusPill({ status }: { status: DriverAssignmentStatus }) {
//   const styles: Record<DriverAssignmentStatus, string> = {
//     sent: 'bg-[#E1FFEA] text-[#00A431]',
//     failed: 'bg-[#FFEAE8] text-[#DD4132]',
//     rejected: 'bg-[#FFF6E6] text-[#E4A200]',
//   };
//   const labels: Record<DriverAssignmentStatus, string> = {
//     sent: 'Sent',
//     failed: 'Failed',
//     rejected: 'Rejected',
//   };

//   return (
//     <span
//       className={cn(
//         'w-[80px]  h-[24px] shrink-0 rounded-[5px] px-2 flex items-center justify-center  text-center text-[12px]',
//         styles[status],
//       )}
//     >
//       {labels[status]}
//     </span>
//   );
// }

// /* Kept for future use */
// export function DriverCard({ name, vehicle }: { name: string; vehicle: string }) {
//   return (
//     <div className="flex items-center justify-between gap-3">
//       <span className="text-[12px] font-medium text-[#1C1C1C]">Driver : {name}</span>
//       <span className="flex items-center gap-1.5 rounded-[6px] bg-[#F0F0F0] px-2.5 py-1">
//         <img src={CarFill} />
//         <span className="text-[11px] font-semibold text-[#1C1C1C]">{vehicle}</span>
//       </span>
//     </div>
//   );
// }

// src/components/bookings/assigned/components/assigned-group-card.tsx
// src/components/bookings/assigned/components/assigned-group-card.tsx

import CarFill from '@/assets/icons/carFill.svg';
import userBg from '@/assets/icons/user-bg.png';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import { cn } from '@/utils/cn';
import { storageUrl } from '@/utils/storage-url';
import type {
  AssignedBooking,
  AssignedDriver,
  AssignedGroup,
  DriverAssignmentStatus,
  RideTypeBadgeVariant,
} from '@/types/assigned.types';
import locationBlack from '@/assets/icons/locationBlack.svg';
import location from '@/assets/icons/green_location.svg';
import redLocation from '@/assets/icons/red_location.svg';
import Timer from '@/assets/icons/timer.svg';

const CELL =
  'px-2 h-[60px] align-middle text-[10px] font-medium bg-surface border-t-[10px] border-t-background border-b-[1px] border-b-[#E5E5E5]';

/* Shared badge colors for expanded booking rows */
const BOOKING_BADGE_STYLES: Record<string, string> = {
  'Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
  'Sharing Saver': 'bg-[#FFF1CF] text-[#B45309]',
  Premium: 'bg-[#F4EAFF] text-[#8B57ED]',
  'Personal Express': 'bg-[#E8F1FF] text-[#3B82F6]',
  'Personal Saver': 'bg-[#E2FFEB] text-[#00A431]',
};
const bookingBadgeClass = (ride_type: string) =>
  BOOKING_BADGE_STYLES[ride_type] ?? 'bg-[#F7F7F7] text-[#1C1C1C]';

interface Props {
  group: AssignedGroup;
  expanded: boolean;
  onToggle: () => void;
}

export function AssignedGroupRow({ group, expanded, onToggle }: Props) {
  return (
    <>
      <tr className="cursor-pointer transition-colors hover:bg-[#FAFAFA]" onClick={onToggle}>
        {/* Group ID */}
        <td className={cn(CELL, 'text-center w-[100px]')}>
          <Badge className="w-[80px] rounded-[5px] bg-[#E5E5E5] h-[24px] text-center text-[10px] font-medium text-[#1C1C1C]">
            {group.group_id ?? '--'}
          </Badge>
        </td>

        {/* Source */}
        <td className={CELL}>
          <div className="flex items-center gap-1.5 pl-3">
            <img src={location} alt="" className="size-3.5 shrink-0" />
            <span className="truncate text-[10px] font-medium text-[#1C1C1C]">{group.source_city}</span>
          </div>
        </td>

        {/* Destination */}
        <td className={CELL}>
          <div className="flex items-center gap-1.5">
            <img src={redLocation} alt="" className="size-3.5 shrink-0" />
            <span className="truncate text-[10px] font-medium text-[#1C1C1C]">{group.destination_city}</span>
          </div>
        </td>

        {/* Category */}
        <td className={cn(CELL, 'text-center')}>
          <span className="text-[10px] font-medium text-[#1C1C1C]">{group.categories_label ?? '--'}</span>
        </td>

        {/* Ride Type */}
        <td className={cn(CELL, 'text-center')}>
          {group.ride_type_badge ? (
            <RideTypeBadge
              label={group.ride_type_badge}
              sub={group.ride_type_badge_sub}
              variant={group.ride_type_badge_variant ?? 'default'}
            />
          ) : (
            <span className="inline-block rounded-[5px] bg-[#F7F7F7] px-2.5 py-1 text-[10px] leading-[14px] font-medium text-[#1C1C1C]">
              {group.ride_types_label ?? '--'}
            </span>
          )}
        </td>

        {/* First Pickup Time */}
        <td className={cn(CELL, 'text-center')}>
          <span className="text-[10px] font-medium tabular-nums text-[#1C1C1C]">{group.first_pickup_time}</span>
        </td>

        {/* Passengers */}
        <td className={cn(CELL, 'text-center')}>
          <span className="text-[10px] font-medium tabular-nums text-[#1C1C1C]">
            {group.passengers !== null ? String(group.passengers).padStart(2, '0') : '--'}
          </span>
        </td>

        {/* Total Route Time */}
        <td className={cn(CELL, 'text-center')}>
          <span className="text-[10px] font-medium text-[#1C1C1C]">{group.total_route_time}</span>
        </td>

        {/* Schedule */}
        <td className={cn(CELL, 'text-center')}>
          <SchedulePill kind={group.schedule.kind} label={group.schedule.label} />
        </td>

        {/* Action */}
        <td className={cn(CELL, 'text-center')} onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-center gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-[34px] w-[90px] rounded-[8px] border border-[#1C1C1C] bg-white px-3 text-[12px] font-medium text-[#1C1C1C] shadow-[1px_1px_4px_0px_rgba(0,0,0,0.12)] hover:bg-[#F5F5F5]"
            >
              Payment
            </Button>
            <Button
              type="button"
              className="h-[34px] w-[90px] rounded-[8px] bg-[#1C1C1C] px-3 text-[12px] font-medium text-white shadow-[1px_1px_4px_0px_rgba(0,0,0,0.12)] hover:bg-[#333]"
            >
              Withdraw
            </Button>
          </div>
        </td>
      </tr>

      {expanded && (
        <tr>
          <td colSpan={10} className="p-0 bg-background">
            <ExpandedGroupPanel group={group} />
          </td>
        </tr>
      )}
    </>
  );
}

/* ────────────────────── Expanded panel ────────────────────── */

function ExpandedGroupPanel({ group }: { group: AssignedGroup }) {
  const sourceBookings = group.bookings.filter((b) => b.source.length > 0);
  const destBookings = group.bookings.filter(
    (b) => b.source.length === 0 && b.destination.length > 0,
  );
  const multiStopBookings = group.bookings.filter((b) => (b.stops?.length ?? 0) > 0);
  const hasBookings = group.bookings.length > 0;
  const hasDrivers = group.drivers.length > 0;

  return (
    <div className="border-b border-[#E5E5E5] bg-[#f9faf4] px-3 py-3">
      <div className="flex items-stretch gap-3">
        {/* ─── Bookings (left) ─── */}
        <div className="min-w-0 flex-1 space-y-2">
          {sourceBookings.length > 0 && (
            <div className="bg-white">
              {sourceBookings.map((b) => (
                <BookingRow key={b.id} booking={b} />
              ))}
            </div>
          )}

          {destBookings.length > 0 && (
            <div className="bg-white">
              {destBookings.map((b) => (
                <BookingRow key={b.id} booking={b} />
              ))}
            </div>
          )}

          {multiStopBookings.length > 0 && (
            <div className="bg-white">
              {multiStopBookings.map((b) => (
                <BookingRow key={b.id} booking={b} />
              ))}
            </div>
          )}

          {!hasBookings && (
            <div className="bg-white py-10 text-center">
              <p className="text-[11px] text-[#6B6B6B]">No bookings in this group</p>
            </div>
          )}
        </div>

        {/* ─── Drivers (right, matches booking column height) ─── */}
        <div className="relative w-[435px] shrink-0">
          <div className="absolute inset-0 overflow-hidden bg-white">
            <div className="driver-scroll h-full overflow-y-auto px-4 py-2">
              {hasDrivers ? (
                group.drivers.map((d) => <DriverRow key={d.id} driver={d} />)
              ) : (
                <p className="py-10 text-center text-[11px] text-[#6B6B6B]">
                  No drivers assigned
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .driver-scroll::-webkit-scrollbar { width: 5px; }
        .driver-scroll::-webkit-scrollbar-track { background: transparent; }
        .driver-scroll::-webkit-scrollbar-thumb {
          background: #C9C9C9; border-radius: 4px;
        }
        .driver-scroll::-webkit-scrollbar-thumb:hover { background: #AFAFAF; }
      `}</style>
    </div>
  );
}

function DriverRow({ driver }: { driver: AssignedDriver }) {
  return (
    <div className="flex items-center gap-[30px] py-[5px]">
      <span className="min-w-0 flex-1 truncate text-[12px] text-[#6B6B6B]">
        Driver : <span className="text-[14px] font-semibold text-[#353535]">{driver.name}</span>
      </span>
      <span className="flex w-[110px] h-[24px] shrink-0 items-center justify-center gap-2.5 rounded-[5px] bg-[#F0F0F0] px-2 py-1">
        <img src={CarFill} alt="" />
        <span className="text-[12px] font-semibold text-[#353535]">
          {driver.vehicle_number}
        </span>
      </span>
      <DriverStatusPill status={driver.status} />
    </div>
  );
}

/* ────────────────────── Helpers ────────────────────── */

function RideTypeBadge({
  label,
  sub,
  variant,
}: {
  label: string;
  sub: string | null;
  variant: RideTypeBadgeVariant;
}) {
  const styles: Record<RideTypeBadgeVariant, string> = {
    assured: 'bg-[#EFFF9F] text-[#1C1C1C]',
    saver: 'bg-[#FFF1CF] text-[#B45309]',
    express: 'bg-[#E8F1FF] text-[#3B82F6]',
    premium: 'bg-[#F4EAFF] text-[#8B57ED]',
    personalSaver: 'bg-[#E2FFEB] text-[#00A431]',
    default: 'bg-[#F7F7F7] text-[#1C1C1C]',
  };

  return (
    <div className="text-center">
      <span
        className={cn(
          'inline-block rounded-[5px] px-2.5 py-1 text-[10px] leading-[14px] font-medium',
          styles[variant],
        )}
      >
        {label}
      </span>
      {sub && <p className="mt-0.5 text-[10px] text-[#6B6B6B]">{sub}</p>}
    </div>
  );
}

function SchedulePill({ kind, label }: { kind: 'scheduled' | 'open' | 'attempt'; label: string }) {
  if (kind === 'open') {
    return (
      <span className="inline-block rounded-[5px] bg-[#E5E5E5] px-2.5 py-[5px] text-[10px] font-medium text-[#1C1C1C]">
        {label}
      </span>
    );
  }
  if (kind === 'attempt') {
    return (
      <span className="inline-block rounded-[5px] bg-[#FFECEB] px-2.5 py-[5px] text-[10px] font-medium text-[#DD4132]">
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#E5E5E5] px-2.5 py-1">
      <img src={Timer} className="w-[13px]" alt="" />
      <span className="text-[10px] font-semibold tabular-nums text-[#1C1C1C]">{label}</span>
    </span>
  );
}

/* ─────────────── BookingRow (router) ─────────────── */

export function BookingRow({ booking }: { booking: AssignedBooking }) {
  if (booking.stops && booking.stops.length > 0) {
    return <MultiStopBookingRow booking={booking} />;
  }
  return <RegularBookingRow booking={booking} />;
}

/* ─────────────── Regular booking row ─────────────── */

function RegularBookingRow({ booking }: { booking: AssignedBooking }) {
  const initials = booking.rider.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const hasSource = booking.source.length > 0;

  return (
    <div className="flex items-center gap-4 px-4 py-[7px] border-b border-[#F2F2F2] last:border-b-0">
      <span className="w-[100px] shrink-0 text-[10px] font-medium text-[#1C1C1C]">
        {booking.booking_code}
      </span>

      <Avatar className="size-[35px] shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]">
        <AvatarImage src={storageUrl(booking.rider.image)} alt={booking.rider.name} />
        <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
      </Avatar>

      <div className="w-[86px] shrink-0">
        <p className="truncate font-medium text-[10px] text-[#6B6B6B]">{booking.rider.unique_id}</p>
        <p className="truncate font-medium text-[12px] font-semibold text-[#1C1C1C]">
          {booking.rider.name}
        </p>
      </div>

      {/* Location — pin top-aligned, address flows downward */}
      <div className="flex min-w-[130px] flex-1 items-center gap-1.5">
        {hasSource ? (
          <>
            <img src={location} alt="" className="size-3 shrink-0" />
            <span className="text-[10px] font-medium leading-tight text-[#1C1C1C] max-w-[90px]">
              {booking.source}
            </span>
          </>
        ) : (
          <>
            <img src={redLocation} alt="" className="size-3 shrink-0" />
            <span className="text-[10px] font-medium leading-tight text-[#1C1C1C] max-w-[90px]">
              {booking.destination}
            </span>
          </>
        )}
      </div>

      {/* Ride type + sub — color per ride type */}
      <div className="w-[120px] shrink-0 text-center">
        <span
          className={cn(
            'inline-block w-[100px] h-[20px] rounded-[5px] px-2.5 py-1 text-[10px] leading-[13px] font-medium',
            bookingBadgeClass(booking.ride_type),
          )}
        >
          {booking.ride_type}
        </span>
        <p className="mt-0.5 font-medium text-[10px] text-[#1C1C1E]">{booking.ride_sub_type}</p>
      </div>

      <span className="w-[100px] shrink-0 text-center font-medium text-[10px] tabular-nums text-[#1C1C1C]">
        {booking.scheduled_time ?? '--'}
      </span>

     
         {booking.passengers !== null ? (
           <div className='w-[100px]' >
        <span className="h-[24px] w-[45px] flex items-center justify-center gap-[3px] rounded-[5px] bg-[#E5E5E5] px-[6px] text-[11px] font-medium text-[#1C1C1C]">
          <img src={userBg} className="w-[16px]" alt="" />
          {String(booking.passengers).padStart(2, '0')}
        </span>
         </div>
      ) : (
            <div className='w-[100px]' >
        <span className="w-[44px] shrink-0 text-center text-[11px] text-[#6B6B6B]">--</span>
          </div>
      )}
     
    </div>
  );
}

/* ─────────────── Multi-Stop booking row ─────────────── */

function MultiStopBookingRow({ booking }: { booking: AssignedBooking }) {
  const initials = booking.rider.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const stops = booking.stops ?? [];

  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-[#F2F2F2] last:border-b-0">
      {/* Booking code */}
      <span className="w-[100px] shrink-0 self-center text-[10px] font-medium text-[#1C1C1C]">
        {booking.booking_code}
      </span>

     

      {/* Avatar */}
      <Avatar className="size-[35px] shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]">
        <AvatarImage src={storageUrl(booking.rider.image)} alt={booking.rider.name} />
        <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
      </Avatar>

      {/* Rider id + name */}
      <div className="w-[86px] shrink-0">
        <p className="truncate font-medium text-[10px] text-[#6B6B6B]">{booking.rider.unique_id}</p>
        <p className="truncate font-medium text-[12px] font-semibold text-[#1C1C1C]">
          {booking.rider.name}
        </p>
      </div>

      {/* Numbered stops — clean dividers between, none after last */}
      <div className="flex  flex-1 flex-col  divide-[#E5E5E5] w-[220px]">
        {stops.map((stop, idx) => (
          <div key={idx} className="flex items-center w-fit gap-1.5 py-[5px] border-b border-b-[#E5E5E5]">
            {stop.order === 0 ? (
              <img src={locationBlack} alt="" className="size-[12px] shrink-0" />
            ) : (
              <span className="flex size-[14px] shrink-0 items-center justify-center rounded-full bg-[#E5E5E5] text-[8px] font-semibold leading-none text-[#1C1C1C]">
                {stop.order}
              </span>
            )}
            <span className="text-[10px] font-medium leading-tight text-[#1C1C1C]">
              {stop.address}
            </span>
          </div>
        ))}
      </div>

      {/* Ride type + sub — same color mapping */}
      <div className="w-[120px] shrink-0 self-center text-center">
        <span
          className={cn(
            'inline-block w-[100px] h-[20px] rounded-[5px] px-2.5 py-1 text-[10px] leading-[13px] font-medium',
            bookingBadgeClass(booking.ride_type),
          )}
        >
          {booking.ride_type}
        </span>
        <p className="mt-0.5 font-medium text-[10px] text-[#1C1C1E]">{booking.ride_sub_type}</p>
      </div>

      {/* Time */}
      <span className="w-[70px] shrink-0 self-center text-center font-medium text-[10px] tabular-nums text-[#1C1C1C]">
        {booking.scheduled_time ?? '--'}
      </span>

      <span className="w-[44px] shrink-0 self-center text-center text-[11px] text-[#6B6B6B]">--</span>
    </div>
  );
}

/* ─────────────── DriverStatusPill ─────────────── */

export function DriverStatusPill({ status }: { status: DriverAssignmentStatus }) {
  const styles: Record<DriverAssignmentStatus, string> = {
    sent: 'bg-[#E1FFEA] text-[#00A431]',
    failed: 'bg-[#FFEAE8] text-[#DD4132]',
    rejected: 'bg-[#FFF6E6] text-[#E4A200]',
  };
  const labels: Record<DriverAssignmentStatus, string> = {
    sent: 'Sent',
    failed: 'Failed',
    rejected: 'Rejected',
  };

  return (
    <span
      className={cn(
        'w-[80px] h-[24px] shrink-0 rounded-[5px] px-2 flex items-center justify-center text-center text-[12px]',
        styles[status],
      )}
    >
      {labels[status]}
    </span>
  );
}

/* Kept for future use */
export function DriverCard({ name, vehicle }: { name: string; vehicle: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[12px] font-medium text-[#1C1C1C]">Driver : {name}</span>
      <span className="flex items-center gap-1.5 rounded-[6px] bg-[#F0F0F0] px-2.5 py-1">
        <span className="text-[11px] font-semibold text-[#1C1C1C]">{vehicle}</span>
      </span>
    </div>
  );
}