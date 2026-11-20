
// src/components/bookings/assigned/components/assigned-group-card.tsx

import CarFill from '@/assets/icons/carFill.svg';
import userBg from '@/assets/icons/user_neon_bg-black.svg';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { Button } from '@/components/common/ui/button';
import { cn } from '@/utils/cn';
import { storageUrl } from '@/utils/storage-url';
import type {
  AssignedBooking,
  AssignedDriver,
  AssignedGroup,
  DriverAssignmentStatus,
  RideTypeBadgeVariant
} from '@/types/assigned.types';
import locationBlack from '@/assets/icons/locationBlack.svg';
import location from '@/assets/icons/green_location.svg';
import redLocation from '@/assets/icons/red_location.svg';
import Timer from '@/assets/icons/timer.svg';
import { useEffect, useState } from 'react';
import { formatCountdown, secondsUntil } from '@/utils/date-time';
import { ReviewClaimsDialog } from './review-claims-dialog';
import { CopyTooltip } from '@/components/common/ui/copy-tooltip'; 



function formatRiderId(id: number | string | null | undefined): string {
  if (id == null || id === '') return '--';
  const str = String(id).trim();
  
  if (/[a-zA-Z]/.test(str)) return str;
  
  const paddedId = str.padStart(4, '0');
  
  return `MIEDR${paddedId}`; 
}

function AssignedTimeCell({ value }: { value: string | null | undefined }) {
  if (!value) return <span className="text-[#6B6B6B]">--</span>;

  const [datePart = '', timePart = ''] = value.split('T');

  const [year = '', month = '', day = ''] = datePart.split('-');
  const [hour = '00', minute = '00'] = timePart.split(':');

  const time = new Date(
    2000, 0, 1,
    Number(hour),
    Number(minute)
  ).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const date = new Date(
    Number(year),
    Number(month) - 1,
    Number(day)
  ).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="flex flex-col items-center justify-center leading-tight">
      <span className="text-[12px] font-medium tabular-nums text-[#1C1C1C]">
        {time}
      </span>
      <span className="text-[10px] font-medium text-[#6B6B6B] mt-0.5">
        {date}
      </span>
    </div>
  );
}

const CELL =
  'px-2 h-[60px] align-middle text-[12px] font-medium bg-surface border-t-[10px] border-t-background border-b-[1px] border-b-[#E5E5E5]';

/* Shared badge colors for expanded booking rows */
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

interface Props {
  group: AssignedGroup;
  expanded: boolean;
  onToggle: () => void;
  onPayment: (id: number) => void;
  onWithdraw: (id: number) => void;
  pendingId: number | null;
}

export function AssignedGroupRow({
  group,
  expanded,
  onToggle,
  onPayment,
  onWithdraw,
  pendingId,
}: Props) {
  const busy = pendingId === group.id;

   const rideTypeName = (group.ride_type_badge || group.ride_types_label || '').toLowerCase();
  const isPrivate = rideTypeName.includes('personal') || rideTypeName.includes('premium');
  
  
  const displayId = isPrivate 
    ? (group.bookings[0]?.booking_code ?? '--') 
    : (group.group_id ?? '--');
    
  const labelText = isPrivate ? 'Booking ID' : 'Group ID';

const [claimsOpen, setClaimsOpen] = useState(false);


  return (
    <>
      <tr className="cursor-pointer transition-colors hover:bg-[#FAFAFA]" onClick={onToggle}>
          {/* Ride Reference (Group ID / Booking ID) */}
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
            <span className=" text-[12px] font-medium text-[#1C1C1C]">{group.destination_city}</span>
          </div>
        </td>

        {/* Category */}
        <td className={cn(CELL, 'text-center')}>
          <span className="text-[12px] font-medium text-[#1C1C1C]">{group.categories_label ?? '--'}</span>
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
           
            <span className="inline-flex flex-col items-center justify-center w-[100px] min-h-[22px] rounded-[5px] px-[5px]  py-1 text-center text-[12px] font-medium leading-tight bg-[#F7F7F7] text-[#1C1C1C]">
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
          <span className="text-[12px] font-medium tabular-nums text-[#1C1C1C]"> <AssignedTimeCell value={group.first_pickup_time} /></span>
        </td>

        {/* Passengers */}
        <td className={cn(CELL, 'text-center')}>
          <span className="text-[12px] font-medium tabular-nums text-[#1C1C1C]">
            {group.passengers !== null ? String(group.passengers).padStart(2, '0') : '--'}
          </span>
        </td>

        {/* Total Route Time */}
        <td className={cn(CELL, 'text-center')}>
          <span className="text-[12px] font-medium text-[#1C1C1C]">{group.total_route_time}</span>
        </td>

        {/* Schedule */}
     <td className={cn(CELL, 'text-center')}>
  <SchedulePill schedule={group.schedule} />
</td>

      {/* Action */}
{/* Action */}
<td className={cn(CELL, 'text-center')} onClick={(e) => e.stopPropagation()}>
  <div className="flex items-center justify-center gap-2.5">
    <Button
      type="button"
      variant="outline"
      onClick={() => onPayment(group.id)}
      className="h-[30px] w-[70px] rounded-[8px] border border-[#1C1C1C] bg-white px-3 text-[12px] font-medium text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.20)] hover:bg-[#F5F5F5]"
    >
      Payment
    </Button>
    <Button
      type="button"
      disabled={busy}
      onClick={() => onWithdraw(group.id)}
      className="h-[30px] w-[80px] rounded-[8px] bg-[#1C1C1C] px-3 text-[12px] font-medium text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.20)] hover:bg-[#333] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {busy ? 'Withdrawing…' : 'Withdraw'}
    </Button>
  {(group.schedule.kind === 'open' || group.schedule.kind === 'claimed') && (
  <Button
    type="button"
    onClick={() => setClaimsOpen(true)}
    className="h-[30px] w-[90px] rounded-[8px] bg-[#1C1C1C] px-3 text-[12px] font-medium text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.20)] hover:bg-[#333] disabled:cursor-not-allowed disabled:opacity-60"
  >
    Review Claims
  </Button>
)}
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

        <ReviewClaimsDialog
  open={claimsOpen}
  onOpenChange={setClaimsOpen}
  routeId={group.id} 
/>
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
    <div className="border border-t-0 border-[#E5E5E5] bg-[#F7F7F7] px-3 py-3">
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

// function DriverRow({ driver }: { driver: AssignedDriver }) {
//   return (
//     <div className="flex items-center gap-[30px] py-[5px]">
//       <span className="min-w-0 flex-1 truncate text-[12px] text-[#6B6B6B]">
//        <span className="text-[14px] font-semibold text-[#353535]">{driver.name}</span>
//       </span>
//       <span className="flex w-[110px] h-[24px] shrink-0 items-center justify-center gap-2.5 rounded-[5px] bg-[#F0F0F0] px-2 py-1">
//         <img src={CarFill} alt="" />
//         <span className="text-[12px] font-semibold text-[#353535]">
//           {driver.vehicle_number}
//         </span>
//       </span>
//       <DriverStatusPill status={driver.status} />
//     </div>
//   );
// }

function DriverRow({ driver }: { driver: AssignedDriver }) {
  // Helper to get the correct badge styling based on the tier name
  const getTierStyles = (tier: string | undefined) => {
    // Fallback if tier is missing
    if (!tier) return "bg-[#E5EDEF] text-[#1C1C1C]";

    const normalizedTier = tier.toLowerCase();
    switch (normalizedTier) {
      case "silver":
        // From Image 2 (Figma Inspect): Linear E5EDEF -> B3C4CC
        return "bg-gradient-to-r from-[#E5EDEF] to-[#B3C4CC] text-[#1C1C1C]";
      case "gold":
        // From Image 3 (Figma Inspect): Linear F1E8D9 -> EAC986
        return "bg-gradient-to-r from-[#F1E8D9] to-[#EAC986] text-[#1C1C1C]";
      case "platinum":
        // From Image 4 (Figma Inspect): Linear EDE7F3 -> D6CFF9
        return "bg-gradient-to-r from-[#EDE7F3] to-[#D6CFF9] text-[#1C1C1C]";
      case "diamond":
        // From Image 5 (Figma Inspect): Linear E4EDEB -> 9CE5EC
        return "bg-gradient-to-r from-[#E4EDEB] to-[#9CE5EC] text-[#1C1C1C]";
      default:
        return "bg-[#F0F0F0] text-[#1C1C1C]";
    }
  };

  return (
    <div className="flex items-center gap-[10px] py-[5px]">
      {/* 1. Driver Name Column */}
      <span className="min-w-0 flex-1  text-[12px] text-[#6B6B6B] mr-2">
       <span className="text-[14px] font-semibold text-[#353535]">{driver.name}</span>
      </span>

      {/* 2. NEW: Driver Tier/Category Column (Silver, Gold, etc.) */}
      <span 
        className={cn(
          "flex w-[70px] h-[22px] shrink-0 items-center justify-center rounded-[5px] text-[12px] font-medium",
          // getTierStyles(driver.tier) 
           getTierStyles('silver') 
        )}
      >
        {/* {driver.tier ?? '--'} */} silver
      </span>

      {/* 3. Vehicle Number Column */}
      <span className="flex w-[110px] h-[24px] shrink-0 items-center justify-center gap-2.5 rounded-[5px] bg-[#F0F0F0] px-2 py-1">
        <img src={CarFill} alt="" />
        <span className="text-[12px] font-semibold text-[#353535]">
          {driver.vehicle_number}
        </span>
      </span>

      {/* 4. Status Pill Column */}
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
      {sub && <p className="mt-1 text-[10px] text-[#6B6B6B]">{sub}</p>}
    </div>
  );
}

function SchedulePill({ schedule }: { schedule: AssignedGroup['schedule'] }) {
  if (schedule.kind === 'open' || schedule.kind === 'claimed') {
    return (
      <span className="inline-block rounded-[5px] bg-[#E5E5E5] px-[4px] py-[5px] text-[12px] font-medium text-[#1C1C1C]">
        {schedule.label}
      </span>
    );
  }
  if (schedule.kind === 'attempt') {
    return (
      <span className="inline-block rounded-[5px] bg-[#FFECEB] px-[4px] py-[5px] text-[12px] font-medium text-[#DD4132]">
        {schedule.label}
      </span>
    );
  }
  // kind === 'scheduled' — live countdown, ticks every second
  if (schedule.expiresAt) {
    return <Countdown expiresAt={schedule.expiresAt} />;
  }
  // Fallback if the adapter didn't supply a deadline (shouldn't happen for kind 'scheduled').
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#E5E5E5] px-[4px] py-1">
      <img src={Timer} className="w-[13px]" alt="" />
      <span className="text-[12px] font-semibold tabular-nums text-[#1C1C1C]">
        {schedule.label}
      </span>
    </span>
  );
}

/** Live countdown to the offer's deadline. The label the adapter seeds is only the first paint. */
function Countdown({ expiresAt }: { expiresAt: string }) {
  const [seconds, setSeconds] = useState(() => secondsUntil(expiresAt) ?? 0);

  useEffect(() => {
    const tick = () => setSeconds(secondsUntil(expiresAt) ?? 0);
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [expiresAt]);

  return (
    <span className="inline-flex items-center justify-center gap-1.5 rounded-[6px] bg-[#E5E5E5] w-[70px] py-1">
      <img src={Timer} className="w-[13px]" alt="" />
      <span className="text-[12px] font-semibold tabular-nums text-[#1C1C1C]">
        {formatCountdown(seconds)}
      </span>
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
       <p className="truncate font-medium text-[10px] text-[#6B6B6B]">{formatRiderId(booking.rider.id)}</p>
        <p className="truncate font-medium text-[12px] font-semibold text-[#1C1C1C]">
          {booking.rider.name}
        </p>
      </div>

      {/* Location — pin top-aligned, address flows downward */}
      <div className="flex min-w-[130px] flex-1 items-center gap-1.5">
        {hasSource ? (
          <>
            <img src={location} alt="" className="size-3 shrink-0" />
            <span className="text-[12px] font-medium leading-tight text-[#1C1C1C] max-w-[100px]">
              {booking.source}
            </span>
          </>
        ) : (
          <>
            <img src={redLocation} alt="" className="size-3 shrink-0" />
            <span className="text-[12px] font-medium leading-tight text-[#1C1C1C] max-w-[100px]">
              {booking.destination}
            </span>
          </>
        )}
      </div>

      {/* Ride type + sub — color per ride type */}
      <div className="w-[120px] shrink-0 text-center">
        <span
          className={cn(
            'inline-block min-w-[100px] h-[22px] rounded-[5px] px-2.5 py-1 text-[12px] leading-[13px] font-medium',
            bookingBadgeClass(booking.ride_type),
          )}
        >
          {booking.ride_type}
        </span>
        <p className="mt-0.5 font-medium text-[12px] text-[#1C1C1E]">{booking.ride_sub_type}</p>
      </div>

      <span className="w-[100px] shrink-0 text-center font-medium text-[10px] tabular-nums text-[#1C1C1C]">
        {/* {booking.scheduled_time ?? '--'} */}
         <AssignedTimeCell value={booking.scheduled_time} />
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
      <span className="flex flex-col items-center w-[100px] shrink-0 self-center text-[12px] font-medium text-[#1C1C1C]">
        Booking ID
         <CopyTooltip value={booking.booking_code ?? ''}>
          <span className="cursor-pointer ">
            {booking.booking_code}
          </span>
        </CopyTooltip>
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
            <span className="text-[12px] font-medium leading-tight text-[#1C1C1C]">
              {stop.address}
            </span>
          </div>
        ))}
      </div>

      {/* Ride type + sub — same color mapping */}
      <div className="w-[120px] shrink-0 self-center text-center">
        <span
          className={cn(
            'inline-block min-w-[100px] h-[22px] rounded-[5px] px-2.5 py-1 text-[12px] leading-[13px] font-medium',
            bookingBadgeClass(booking.ride_type),
          )}
        >
          {booking.ride_type}
        </span>
        <p className="mt-0.5 font-medium text-[12px] text-[#1C1C1E]">{booking.ride_sub_type}</p>
      </div>

      {/* Time */}
      <span className="w-[70px] shrink-0 self-center text-center font-medium text-[12px] tabular-nums text-[#1C1C1C]">
        {/* {booking.scheduled_time ?? '--'} */}
         <AssignedTimeCell value={booking.scheduled_time} />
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
        'w-[80px] h-[24px] ml-2 shrink-0 rounded-[5px] px-2 flex items-center justify-center text-center text-[12px]',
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
      <span className="text-[12px] font-medium text-[#1C1C1C]">Driver:  {name}</span>
      <span className="flex items-center gap-1.5 rounded-[6px] bg-[#F0F0F0] px-2.5 py-1">
        <span className="text-[11px] font-semibold text-[#1C1C1C]">{vehicle}</span>
      </span>
    </div>
  );
}