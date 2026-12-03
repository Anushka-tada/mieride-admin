
// src/components/bookings/accepted/components/accepted-group-row.tsx

import userBg from '@/assets/icons/user_neon_bg-black.svg';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { Button } from '@/components/common/ui/button';
import { cn } from '@/utils/cn';
import { storageUrl } from '@/utils/storage-url';

import location from '@/assets/icons/green_location.svg';
import redLocation from '@/assets/icons/red_location.svg';
import locationBlack from '@/assets/icons/locationBlack.svg';
import { AcceptedDriverCard } from './accepted-driver-card';
import type {
  AcceptedBooking,
  AcceptedGroup,
  RideTypeBadgeVariant,
} from '@/types/accepted.types';
import { CopyTooltip } from '@/components/common/ui/copy-tooltip';



function formatRiderId(id: number | string | null | undefined): string {
  if (id == null || id === '') return '--';
  const str = String(id).trim();
  
  if (/[a-zA-Z]/.test(str)) return str;
  
  return `MIEDR${str.padStart(4, '0')}`; 
}

// function AcceptedTimeCell({ value }: { value: string | null | undefined }) {
//   if (!value) return <span className="text-[#6B6B6B]">--</span>;

//   const d = new Date(value);
//   if (Number.isNaN(d.getTime())) return <span className="text-[10px] text-[#6B6B6B]">{value}</span>;

//   const time = d.toLocaleTimeString('en-GB', {
//     timeZone: 'America/Toronto',
//     hour: '2-digit',
//     minute: '2-digit',
//     hour12: true,
//   });

//   const date = d.toLocaleDateString('en-GB', {
//     timeZone: 'America/Toronto',
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//   });

//   return (
//     <div className="flex flex-col items-center justify-center leading-tight">
//       <span className="text-[10px] font-medium tabular-nums text-[#1C1C1C]">{time}</span>
//       <span className="text-[9px] font-medium text-[#6B6B6B] mt-0.5">{date}</span>
//     </div>
//   );
// }

function AcceptedTimeCell({ value }: { value: string | null | undefined }) {
  if (!value) return <span className="text-[#6B6B6B]">--</span>;

   const [datePart = '', timePart = ''] = value.split('T');
  if (!datePart || !timePart) return <span className="text-[10px] text-[#6B6B6B]">{value}</span>;

  const [year = '', month = '', day = ''] = datePart.split('-');
  const [hourStr = '00', minute = '00'] = timePart.split(':');

  const hours = Number(hourStr);
  if (!year || !month || !day || !Number.isFinite(hours)) {
    return <span className="text-[10px] text-[#6B6B6B]">{value}</span>;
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
    <div className="flex flex-col items-center justify-center leading-tight">
      <span className="text-[12px] font-medium tabular-nums text-[#1C1C1C]">{time}</span>
      <span className="text-[10px] font-medium text-[#6B6B6B] mt-0.5">{date}</span>
    </div>
  );
}

const CELL =
  'px-2 h-[60px] align-middle text-[12px] font-medium bg-surface border-t-[10px] border-t-background border-b-[1px] border-b-[#E5E5E5]';

const BOOKING_BADGE_STYLES: Record<string, string> = {
  'Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
  'Mie Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]', 
  
  'Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',
  'Mie Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',  
  
  Premium: 'bg-[#F4EAFF] text-[#8B57ED]',
  
  'Personal Express': 'bg-[#E8F1FF] text-[#3B82F6]',
  'Mie Personal Express': 'bg-[#E8F1FF] text-[#3B82F6]', 
  
  'Personal Saver': 'bg-[#E2FFEB] text-[#00A431]',
  'Mie Personal Saver': 'bg-[#E2FFEB] text-[#00A431]',  
};
const bookingBadgeClass = (ride_type: string) =>
  BOOKING_BADGE_STYLES[ride_type] ?? 'bg-[#F7F7F7] text-[#1C1C1C]';

interface Props {
  group: AcceptedGroup;
  expanded: boolean;
  onToggle: () => void;
  onPayment: (id: number) => void;
onEdit: (id: number) => void;
  onWithdraw: (id: number) => void;
  pendingId: number | null;
}

const formatRideType = (rideType: string) =>
  rideType.replace(/\bMie\s*/gi, '').trim();

export function AcceptedGroupRow({
  group,
  expanded,
  onToggle,
  onPayment,
  onEdit,
  onWithdraw,
  pendingId,
}: Props) {
  const busy = pendingId === group.id;

    const rideTypeName = (group.ride_type_badge || group.ride_types_label || '').toLowerCase();
  const isPrivate = rideTypeName.includes('personal') || rideTypeName.includes('premium');

  const displayId = isPrivate
    ? (group.bookings?.[0]?.booking_code ?? '--')
    : (group.group_id ?? '--');

  const labelText = isPrivate ? 'Booking ID' : 'Group ID';

  
  return (
    <>
      <tr className="cursor-pointer transition-colors hover:bg-[#FAFAFA]" onClick={onToggle}>
        {/* Group ID */}
         <td className={cn(CELL, 'text-center w-[100px]')}>
          <div className="flex flex-col items-center justify-center ">
            <span className="text-[12px] font-medium text-[#1C1C1C]">
              {labelText}
            </span>
            <CopyTooltip value={String(displayId)}>
              <span className="mt-0.5 text-[12px] font-medium text-[#1C1C1C] cursor-pointer transition-colors">
                {displayId}
              </span>
            </CopyTooltip>
          </div>
        </td>

        {/* Source */}
        <td className={CELL}>
          <div className="flex items-center gap-1.5 pl-3">
            <img src={location} alt="" className="size-3.5 shrink-0" />
            <span className=" text-[12px] font-medium text-[#1C1C1C]">{group.source_city}</span>
          </div>
        </td>

        {/* Destination */}
        <td className={CELL}>
          <div className="flex items-center gap-1.5">
            <img src={redLocation} alt="" className="size-3.5 shrink-0" />
            <span className=" text-[12] font-medium text-[#1C1C1C]">{group.destination_city}</span>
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
    <span className="inline-flex flex-col items-center justify-center w-[80px] min-h-[22px] rounded-[5px] px-[5px]  text-center text-[12px] font-medium leading-tight bg-[#F7F7F7] text-[#1C1C1C]">
      {(() => {
        if (!group.ride_types_label) return '--';
        const words = group.ride_types_label.trim().split(/\s+/);
        if (words.length >= 3 && !/^\d+$/.test(words[0] || '')) {
          return (
            <>
              <span className="block">{words[0]}</span>
              <span className="block">{words.slice(1).join(' ')}</span>
            </>
          );
        }
        return group.ride_types_label;
      })()}
    </span>
  )}
</td>

        {/* First Pickup Time */}
        <td className={cn(CELL, 'text-center')}>
          <span className="font-medium tabular-nums text-[#1C1C1C]">
            <AcceptedTimeCell value={group.first_pickup_time} /> </span>
        </td>

        {/* Passengers */}
        <td className={cn(CELL, 'text-center')}>
          <span className="text-[12px] font-medium tabular-nums text-[#1C1C1C]">
            {group.passengers !== null ? `${String(group.passengers).padStart(2)} passengers` : '--'} 
          </span>
        </td>

        {/* Total Route Time */}
        <td className={cn(CELL, 'text-center')}>
          <span className="text-[12px] font-medium text-[#1C1C1C]">{group.total_route_time}</span>
        </td>

        {/* Action */}
     <td className={cn(CELL, 'text-center')} onClick={(e) => e.stopPropagation()}>
  <div className="flex items-center justify-center gap-2.5">
    <Button
      type="button"
      variant="outline"
     
      onClick={(e) => {
    e.stopPropagation();
    onPayment(group.id);
  }}
      className="h-[30px] w-[70px] rounded-[7px] border border-[#1C1C1E] bg-white px-3 text-[12px] font-medium text-[#1C1C1E] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-white"
    >
      Payment
    </Button>
    <Button
      type="button"
      variant="outline"
      disabled={busy}
     onClick={(e) => {
  e.stopPropagation();
  onEdit(group.id);     
}}
      className="h-[30px] w-[75px] rounded-[7px] border border-[#1C1C1E] bg-white px-3 text-[12px] font-medium text-[#1C1C1E] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-white"
    >
      Edit Route
    </Button>
    <Button
      type="button"
      disabled={busy}
      onClick={() => onWithdraw(group.id)}
      className="h-[30px] w-[75px] rounded-[7px] border border-[#1C1C1E] bg-white px-3 text-[12px] font-medium text-[#1C1C1E] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
    >
      {busy ? 'Withdrawing…' : 'Withdraw'}
    </Button>
  </div>
</td>
      </tr>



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
    <div className="border border-[#E5E5E5] border-t-0 bg-[#F7F7F7] px-3 py-3">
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
       <span className=" flex flex-col items-center w-[100px] shrink-0 text-[12px] font-medium text-[#1C1C1C]">
        Booking ID
         <CopyTooltip value={booking.booking_code ?? ''}>
          <span className="cursor-pointer ">
            {booking.booking_code}
          </span>
        </CopyTooltip>
      </span>

      <Avatar className="size-[35px] shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]">
        <AvatarImage src={storageUrl(booking.rider.image)} alt={booking.rider.name} />
        <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
      </Avatar>

      <div className="w-[86px] shrink-0">
         <p className="truncate text-[10px] font-medium text-[#6B6B6B]">
          {formatRiderId(booking.rider.unique_id || booking.rider.id)} {/* 👈 Yahan fix kiya */}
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
            <span className="max-w-[1-0px] text-[12px] font-medium leading-tight text-[#1C1C1C]">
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
        <p className="mt-0.5 text-[12px] font-medium text-[#1C1C1E]">{booking.ride_sub_type}</p>
      </div>

      <span className="w-[100px] shrink-0 text-center text-[12px] font-medium tabular-nums text-[#1C1C1C]">
        {/* {booking.scheduled_time ?? '--'} */}
        <AcceptedTimeCell value={booking.scheduled_time} />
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
     <span className="flex flex-col items-center w-[100px] shrink-0 self-center text-[12px] font-medium text-[#1C1C1C]">
        Booking ID
         <CopyTooltip value={booking.booking_code ?? ''}>
          <span className="cursor-pointer ">
            {booking.booking_code}
          </span>
        </CopyTooltip>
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
        <p className=" text-[12px] font-semibold text-[#1C1C1C]">{booking.rider.name}</p>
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
            <span className="whitespace-nowrap text-[12px] font-medium leading-tight text-[#1C1C1C]">
              {stop.address}
            </span>
          </div>
        ))}
      </div>

      {/* Ride type + sub — fixed, no overlap */}
      <div className="min-w-[120px] shrink-0 self-center text-center">
        <span
          className={cn(
            'inline-block h-[20px]  min-w-[100px] rounded-[5px] px-2.5 py-1 text-[12px] leading-[13px] font-medium',
            bookingBadgeClass(booking.ride_type),
          )}
        >
         {formatRideType(booking.ride_type)}
        </span>
        <p className="mt-0.5 text-[12px] font-medium text-[#1C1C1E]">{booking.ride_sub_type}</p>
      </div>

      {/* Time */}
      <span className="w-[100px] shrink-0 self-center text-center text-[12px] font-medium tabular-nums text-[#1C1C1C]">
        {/* {booking.scheduled_time ?? '--'} */}
         <AcceptedTimeCell value={booking.scheduled_time} />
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
    saver: 'bg-[#FFF1CF] text-[#FFB500]',
    express: 'bg-[#E8F1FF] text-[#3B82F6]',
    premium: 'bg-[#F4EAFF] text-[#8B57ED]',
    personalSaver: 'bg-[#E2FFEB] text-[#00A431]',
    default: 'bg-[#F7F7F7] text-[#1C1C1C]',
  };

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <span
        className={cn(
          // 👇 Fixed width, min-height, aur flex-col add kiya for perfect centering
          'inline-flex flex-col items-center justify-center w-[100px] min-h-[40px] rounded-[5px] px-[5px] py-1 text-[12px] leading-[14px] font-medium',
          styles[variant],
        )}
      >
        {(() => {
          if (!label) return '--';
          const words = label.trim().split(/\s+/);
if (words.length >= 3 && !/^\d+$/.test(words[0] || '')) {
            return (
              <>
                <span className="block">{words[0]}</span>
                <span className="block">{words.slice(1).join(' ')}</span>
              </>
            );
          }
          return label;
        })()}
      </span>
      {sub && <p className="mt-1 text-[12px] text-[#1C1C1E]">{sub}</p>}
    </div>
  );
}