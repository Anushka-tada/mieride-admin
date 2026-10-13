// // src/components/bookings/accepted/components/accepted-group-row.tsx

// import userBg from '@/assets/icons/user-bg.png';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
// import { Badge } from '@/components/common/ui/badge';
// import { Button } from '@/components/common/ui/button';
// import { cn } from '@/utils/cn';
// import { storageUrl } from '@/utils/storage-url';
// import type {
//   AcceptedBooking,
//   AcceptedGroup,
//   RideTypeBadgeVariant,
// } from '@/types/accepted.types';
// import location from '@/assets/icons/green_location.svg';
// import redLocation from '@/assets/icons/red_location.svg';
// import { AcceptedDriverCard } from './accepted-driver-card';

// const CELL =
//   'px-2 h-[60px] align-middle text-[10px] font-medium bg-surface border-t-[10px] border-t-background border-b-[1px] border-b-[#E5E5E5]';

// const BOOKING_BADGE_STYLES: Record<string, string> = {
//   'Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
//   'Sharing Saver': 'bg-[#FFF1CF] text-[#B45309]',
//   Premium: 'bg-[#F4EAFF] text-[#8B57ED]',
//   'Personal Express': 'bg-[#E8F1FF] text-[#3B82F6]',
//   'Personal Saver': 'bg-[#E2FFEB] text-[#00A431]',
// };
// const bookingBadgeClass = (ride_type: string) =>
//   BOOKING_BADGE_STYLES[ride_type] ?? 'bg-[#F7F7F7] text-[#1C1C1C]';

// interface Props {
//   group: AcceptedGroup;
//   expanded: boolean;
//   onToggle: () => void;
// }

// export function AcceptedGroupRow({ group, expanded, onToggle }: Props) {
//   return (
//     <>
//       <tr className="cursor-pointer transition-colors hover:bg-[#FAFAFA]" onClick={onToggle}>
//         {/* Group ID */}
//         <td className={cn(CELL, 'w-[100px] text-center')}>
//           <Badge className="h-[24px] w-[80px] rounded-[5px] bg-[#E5E5E5] text-center text-[10px] font-semibold text-[#1C1C1C]">
//             {group.group_id ?? '--'}
//           </Badge>
//         </td>

//         {/* Source */}
//         <td className={CELL}>
//           <div className="flex items-center gap-1.5 pl-3">
//             <img src={location} alt="" className="size-3.5 shrink-0" />
//             <span className="truncate text-[10px] font-medium text-[#1C1C1C]">{group.source_city}</span>
//           </div>
//         </td>

//         {/* Destination */}
//         <td className={CELL}>
//           <div className="flex items-center gap-1.5">
//             <img src={redLocation} alt="" className="size-3.5 shrink-0" />
//             <span className="truncate text-[10] font-medium text-[#1C1C1C]">{group.destination_city}</span>
//           </div>
//         </td>

//         {/* Category */}
//         <td className={cn(CELL, 'text-center')}>
//           <span className="font-medium text-[#1C1C1C]">{group.categories_label ?? '--'}</span>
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
//           <span className="font-medium tabular-nums text-[#1C1C1C]">{group.first_pickup_time}</span>
//         </td>

//         {/* Passengers */}
//         <td className={cn(CELL, 'text-center')}>
//           <span className="text-[10px] font-medium tabular-nums text-[#1C1C1C]">
//             {group.passengers !== null ? String(group.passengers).padStart(2, '0') : '--'}
//           </span>
//         </td>

//         {/* Total Route Time */}
//         <td className={cn(CELL, 'text-center')}>
//           <span className="text-[10px] font-medium text-[#1C1C1C]">{group.total_route_time}</span>
//         </td>

//         {/* Action */}
//         <td className={cn(CELL, 'text-center')} onClick={(e) => e.stopPropagation()}>
//           <div className="flex items-center justify-center gap-2">
//             <Button
//               type="button"
//               variant="outline"
//               className="h-[30px] w-[70px] rounded-[7px] border border-[#1C1C1E] bg-white px-3 text-[12px] font-medium text-[#1C1C1E] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-white "
//             >
//               Payment
//             </Button>
//             <Button
//               type="button"
//               variant="outline"
//               className="h-[30px] w-[75px] rounded-[7px] border border-[#1C1C1E] bg-white px-3 text-[12px] font-medium text-[#1C1C1E] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-white  "
//             >
//               Edit Route
//             </Button>
//             <Button
//               type="button"
//               className="h-[30px] w-[75px] rounded-[7px] border border-[#1C1C1E] bg-white px-3 text-[12px] font-medium text-[#1C1C1E] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-white "
//             >
//               Withdraw
//             </Button>
//           </div>
//         </td>
//       </tr>

//       {expanded && (
//         <tr>
//           <td colSpan={9} className="bg-background p-0">
//             <ExpandedPanel group={group} />
//           </td>
//         </tr>
//       )}
//     </>
//   );
// }

// /* ─────────────── Expanded panel ─────────────── */

// function ExpandedPanel({ group }: { group: AcceptedGroup }) {
//   const sourceBookings = group.bookings.filter((b) => b.source.length > 0);
//   const destBookings = group.bookings.filter(
//     (b) => b.source.length === 0 && b.destination.length > 0,
//   );
//   const hasBookings = group.bookings.length > 0;

//   return (
//     <div className="border-b border-[#E5E5E5] bg-[#F7F7F7] px-3 py-3">
//       <div className="flex items-stretch gap-3">
//         {/* Left — bookings */}
//         <div className="min-w-0 flex-1 space-y-2">
//           {sourceBookings.length > 0 && (
//             <div className="bg-white">
//               {sourceBookings.map((b) => (
//                 <BookingRow key={b.id} booking={b} />
//               ))}
//             </div>
//           )}
//           {destBookings.length > 0 && (
//             <div className="bg-white">
//               {destBookings.map((b) => (
//                 <BookingRow key={b.id} booking={b} />
//               ))}
//             </div>
//           )}
//           {!hasBookings && (
//             <div className="bg-white py-10 text-center">
//               <p className="text-[11px] text-[#6B6B6B]">No bookings in this group</p>
//             </div>
//           )}
//         </div>

//         {/* Right — driver card */}
//         <div className="w-[435px] shrink-0">
//           {group.driver ? (
//             <AcceptedDriverCard driver={group.driver} />
//           ) : (
//             <div className="bg-white py-10 text-center">
//               <p className="text-[11px] text-[#6B6B6B]">No driver assigned</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ─────────────── Booking row ─────────────── */

// export function BookingRow({ booking }: { booking: AcceptedBooking }) {
//   const initials = booking.rider.name
//     .split(/\s+/)
//     .slice(0, 2)
//     .map((w) => w[0]?.toUpperCase())
//     .join('');

//   const hasSource = booking.source.length > 0;

//   return (
//     <div className="flex items-center gap-4 px-4 py-[7px] last:border-b-0">
//       <span className="w-[100px] shrink-0 text-[10px] font-medium text-[#1C1C1C]">
//         {booking.booking_code}
//       </span>

//       <Avatar className="size-[35px] shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]">
//         <AvatarImage src={storageUrl(booking.rider.image)} alt={booking.rider.name} />
//         <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
//       </Avatar>

//       <div className="w-[86px] shrink-0">
//         <p className="truncate text-[10px] font-medium text-[#6B6B6B]">
//           {booking.rider.unique_id}
//         </p>
//         <p className="truncate text-[12px] font-semibold text-[#1C1C1C]">{booking.rider.name}</p>
//       </div>

//       <div className="flex min-w-[130px] flex-1 items-center gap-1.5">
//         {hasSource ? (
//           <>
//             <img src={location} alt="" className="size-3 shrink-0" />
//             <span className="max-w-[90px] text-[10px] font-medium leading-tight text-[#1C1C1C]">
//               {booking.source}
//             </span>
//           </>
//         ) : (
//           <>
//             <img src={redLocation} alt="" className="size-3 shrink-0" />
//             <span className="max-w-[90px] text-[10px] font-medium leading-tight text-[#1C1C1C]">
//               {booking.destination}
//             </span>
//           </>
//         )}
//       </div>

//       <div className="w-[120px] shrink-0 text-center">
//         <span
//           className={cn(
//             'inline-block h-[20px] w-[100px] rounded-[5px] px-2.5 py-1 text-[10px] leading-[13px] font-medium',
//             bookingBadgeClass(booking.ride_type),
//           )}
//         >
//           {booking.ride_type}
//         </span>
//         <p className="mt-0.5 text-[10px] font-medium text-[#1C1C1E]">{booking.ride_sub_type}</p>
//       </div>

//       <span className="w-[100px] shrink-0 text-center text-[10px] font-medium tabular-nums text-[#1C1C1C]">
//         {booking.scheduled_time ?? '--'}
//       </span>

//       <div className="w-[100px]">
//         {booking.passengers !== null ? (
//           <span className="flex h-[24px] w-[45px] items-center justify-center gap-[3px] rounded-[5px] bg-[#E5E5E5] px-[6px] text-[11px] font-medium text-[#1C1C1C]">
//             <img src={userBg} className="w-[16px]" alt="" />
//             {String(booking.passengers).padStart(2, '0')}
//           </span>
//         ) : (
//           <span className="text-center text-[11px] text-[#6B6B6B]">--</span>
//         )}
//       </div>
//     </div>
//   );
// }

// /* ─────────────── Helpers ─────────────── */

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
//           'inline-block rounded-[5px] px-2.5 py-[3px] w-[100px] text-[10px] font-medium leading-[14px]',
//           styles[variant],
//         )}
//       >
//         {label}
//       </span>
//       {sub && <p className="mt-0.5 text-[10px] text-[#6B6B6B]">{sub}</p>}
//     </div>
//   );
// }

// src/components/bookings/accepted/components/accepted-group-row.tsx

import userBg from '@/assets/icons/user-bg.png';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import { cn } from '@/utils/cn';
import { storageUrl } from '@/utils/storage-url';
import type {
  AcceptedBooking,
  AcceptedGroup,
  RideTypeBadgeVariant,
} from '@/types/accepted.types';
import location from '@/assets/icons/green_location.svg';
import redLocation from '@/assets/icons/red_location.svg';
import locationBlack from '@/assets/icons/locationBlack.svg';
import { AcceptedDriverCard } from './accepted-driver-card';
import { EditRouteDialog } from './edit-route-dialog';
import { useState } from 'react';

const CELL =
  'px-2 h-[60px] align-middle text-[10px] font-medium bg-surface border-t-[10px] border-t-background border-b-[1px] border-b-[#E5E5E5]';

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
  group: AcceptedGroup;
  expanded: boolean;
  onToggle: () => void;
}

export function AcceptedGroupRow({ group, expanded, onToggle }: Props) {
  const [editRouteOpen, setEditRouteOpen] = useState(false);
  return (
    <>
      <tr className="cursor-pointer transition-colors hover:bg-[#FAFAFA]" onClick={onToggle}>
        {/* Group ID */}
        <td className={cn(CELL, 'w-[100px] text-center')}>
          <Badge className="h-[24px] w-[80px] rounded-[5px] bg-[#E5E5E5] text-center text-[10px] font-semibold text-[#1C1C1C]">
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
            <span className="truncate text-[10] font-medium text-[#1C1C1C]">{group.destination_city}</span>
          </div>
        </td>

        {/* Category */}
        <td className={cn(CELL, 'text-center')}>
          <span className="font-medium text-[#1C1C1C]">{group.categories_label ?? '--'}</span>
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
          <span className="font-medium tabular-nums text-[#1C1C1C]">{group.first_pickup_time}</span>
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

        {/* Action */}
        <td className={cn(CELL, 'text-center')} onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-center gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-[30px] w-[70px] rounded-[7px] border border-[#1C1C1E] bg-white px-3 text-[12px] font-medium text-[#1C1C1E] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-white "
            >
              Payment
            </Button>
         <Button
  type="button"
  variant="outline"
  onClick={(e) => {
    e.stopPropagation();
    setEditRouteOpen(true);
  }}
  className="h-[30px] w-[75px] rounded-[7px] border border-[#1C1C1E] bg-white px-3 text-[12px] font-medium text-[#1C1C1E] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-white"
>
  Edit Route
</Button>
            <Button
              type="button"
              className="h-[30px] w-[75px] rounded-[7px] border border-[#1C1C1E] bg-white px-3 text-[12px] font-medium text-[#1C1C1E] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-white "
            >
              Withdraw
            </Button>
          </div>
        </td>
      </tr>

      <EditRouteDialog open={editRouteOpen} onOpenChange={setEditRouteOpen} />

      {expanded && (
        <tr>
          <td colSpan={9} className="bg-background p-0">
            <ExpandedPanel group={group} />
          </td>
        </tr>
      )}
    </>
  );
}

/* ─────────────── Expanded panel ─────────────── */

function ExpandedPanel({ group }: { group: AcceptedGroup }) {
  const sourceBookings = group.bookings.filter((b) => b.source.length > 0);
  const destBookings = group.bookings.filter(
    (b) => b.source.length === 0 && b.destination.length > 0,
  );
  const multiStopBookings = group.bookings.filter((b) => (b.stops?.length ?? 0) > 0);
  const hasBookings = group.bookings.length > 0;

  return (
    <div className="border-b border-[#E5E5E5] bg-[#F7F7F7] px-3 py-3">
      <div className="flex items-stretch gap-3">
        {/* Left — bookings */}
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

        {/* Right — driver card */}
        <div className="w-[435px] shrink-0">
          {group.driver ? (
            <AcceptedDriverCard driver={group.driver} />
          ) : (
            <div className="bg-white py-10 text-center">
              <p className="text-[11px] text-[#6B6B6B]">No driver assigned</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────── Booking row (router) ─────────────── */

export function BookingRow({ booking }: { booking: AcceptedBooking }) {
  if (booking.stops && booking.stops.length > 0) {
    return <MultiStopBookingRow booking={booking} />;
  }
  return <RegularBookingRow booking={booking} />;
}

/* ─────────────── Regular booking row ─────────────── */

function RegularBookingRow({ booking }: { booking: AcceptedBooking }) {
  const initials = booking.rider.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const hasSource = booking.source.length > 0;

  return (
    <div className="flex items-center gap-4 px-4 py-[7px] last:border-b-0">
      <span className="w-[100px] shrink-0 text-[10px] font-medium text-[#1C1C1C]">
        {booking.booking_code}
      </span>

      <Avatar className="size-[35px] shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]">
        <AvatarImage src={storageUrl(booking.rider.image)} alt={booking.rider.name} />
        <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
      </Avatar>

      <div className="w-[86px] shrink-0">
        <p className="truncate text-[10px] font-medium text-[#6B6B6B]">
          {booking.rider.unique_id}
        </p>
        <p className="truncate text-[12px] font-semibold text-[#1C1C1C]">{booking.rider.name}</p>
      </div>

      <div className="flex min-w-[130px] flex-1 items-center gap-1.5">
        {hasSource ? (
          <>
            <img src={location} alt="" className="size-3 shrink-0" />
            <span className="max-w-[90px] text-[10px] font-medium leading-tight text-[#1C1C1C]">
              {booking.source}
            </span>
          </>
        ) : (
          <>
            <img src={redLocation} alt="" className="size-3 shrink-0" />
            <span className="max-w-[90px] text-[10px] font-medium leading-tight text-[#1C1C1C]">
              {booking.destination}
            </span>
          </>
        )}
      </div>

      <div className="w-[120px] shrink-0 text-center">
        <span
          className={cn(
            'inline-block h-[20px] w-[100px] rounded-[5px] px-2.5 py-1 text-[10px] leading-[13px] font-medium',
            bookingBadgeClass(booking.ride_type),
          )}
        >
          {booking.ride_type}
        </span>
        <p className="mt-0.5 text-[10px] font-medium text-[#1C1C1E]">{booking.ride_sub_type}</p>
      </div>

      <span className="w-[100px] shrink-0 text-center text-[10px] font-medium tabular-nums text-[#1C1C1C]">
        {booking.scheduled_time ?? '--'}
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

/* ─────────────── Multi-Stop booking row ─────────────── */

function MultiStopBookingRow({ booking }: { booking: AcceptedBooking }) {
  const initials = booking.rider.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const stops = booking.stops ?? [];

  return (
    <div className="flex items-center gap-4 px-4 py-[7px] last:border-b-0">
      {/* Booking code */}
      <span className="w-[100px] shrink-0 self-center text-[10px] font-medium text-[#1C1C1C]">
        {booking.booking_code}
      </span>

      {/* Spacer — smaller so stops get room */}
      <span className="w-[10px] shrink-0" />

      {/* Avatar */}
      <Avatar className="size-[35px] shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]">
        <AvatarImage src={storageUrl(booking.rider.image)} alt={booking.rider.name} />
        <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
      </Avatar>

      {/* Rider id + name */}
      <div className="w-[86px] shrink-0">
        <p className="truncate text-[10px] font-medium text-[#6B6B6B]">
          {booking.rider.unique_id}
        </p>
        <p className="truncate text-[12px] font-semibold text-[#1C1C1C]">{booking.rider.name}</p>
      </div>

      {/* Numbered stops — min-width so text never wraps, no-collapse */}
      <div className="flex min-w-[200px] flex-1 flex-col  divide-y divide-[#E5E5E5]">
        {stops.map((stop, idx) => (
          <div key={idx} className="flex items-center gap-1.5 py-[7px]">
            {stop.order === 0 ? (
              <img src={locationBlack} alt="" className="size-[12px] shrink-0" />
            ) : (
              <span className="flex size-[14px] shrink-0 items-center justify-center rounded-full bg-[#E5E5E5] text-[8px] font-semibold leading-none text-[#1C1C1C]">
                {stop.order}
              </span>
            )}
            <span className="whitespace-nowrap text-[10px] font-medium leading-tight text-[#1C1C1C]">
              {stop.address}
            </span>
          </div>
        ))}
      </div>

      {/* Ride type + sub — fixed, no overlap */}
      <div className="w-[120px] shrink-0 self-center text-center">
        <span
          className={cn(
            'inline-block h-[20px] w-[100px] rounded-[5px] px-2.5 py-1 text-[10px] leading-[13px] font-medium',
            bookingBadgeClass(booking.ride_type),
          )}
        >
          {booking.ride_type}
        </span>
        <p className="mt-0.5 text-[10px] font-medium text-[#1C1C1E]">{booking.ride_sub_type}</p>
      </div>

      {/* Time */}
      <span className="w-[100px] shrink-0 self-center text-center text-[10px] font-medium tabular-nums text-[#1C1C1C]">
        {booking.scheduled_time ?? '--'}
      </span>

      {/* Passengers placeholder */}
      <div className="w-[100px] shrink-0 self-center">
        <span className="text-center text-[11px] text-[#6B6B6B]">--</span>
      </div>
    </div>
  );
}
/* ─────────────── Helpers ─────────────── */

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
          'inline-block rounded-[5px] px-2.5 py-[3px] w-[100px] text-[10px] font-medium leading-[14px]',
          styles[variant],
        )}
      >
        {label}
      </span>
      {sub && <p className="mt-0.5 text-[10px] text-[#6B6B6B]">{sub}</p>}
    </div>
  );
}