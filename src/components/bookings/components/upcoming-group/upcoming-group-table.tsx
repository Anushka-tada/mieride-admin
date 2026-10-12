import { MapPin, MoveRight } from 'lucide-react';
import { generatePath, Link } from 'react-router';
import { VisuallyHidden } from 'radix-ui';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import { Skeleton } from '@/components/common/ui/skeleton';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/common/ui/tooltip';
import { paths } from '@/config/paths';
import { cn } from '@/utils/cn';
import { formatWallClock } from '@/utils/date-time';
import type { BookingGroup, GroupBooking } from '@/types/booking-group.types';
import { storageUrl } from '@/utils/storage-url';

import { formatPassengers, isAssured, riderName } from '../../utils/booking-groups';

/** A group and its number in the full list (the page may hide some groups when filtering). */
export interface NumberedGroup {
  srNo: number;
  bookings: BookingGroup;
}

interface UpcomingGroupTableProps {
  groups: NumberedGroup[];
  /** Dims the rows while the next page loads in their place. */
  isStale?: boolean;
}

const HEAD = 'bg-muted px-2 py-3.5 font-semibold whitespace-nowrap';
const CELL = 'px-2 py-2.5 align-middle';

/**
 * The Upcoming groups table. A group spans several rows, one per booking; its number and group id sit once on
 * the left. Groups are separated by a strip of the page background.
 */
export function UpcomingGroupTable({ groups, isStale = false }: UpcomingGroupTableProps) {
  return (
    // `relative` keeps absolutely positioned content (visually hidden text) inside the scroll area.
    <div className="relative overflow-x-auto">
      <table
        className={cn(
          'w-full min-w-[1080px] table-fixed border-separate border-spacing-0 text-left text-xs transition-opacity',
          isStale && 'opacity-60',
        )}
      >
        {/* Fixed widths keep the columns steady from page to page; the addresses share what is left. */}
        <colgroup>
          <col className="w-14" />
          <col className="w-19" />
          <col className="w-22" />
          <col className="w-40" />
          <col />
          <col />
          <col className="w-20" />
          <col className="w-33" />
          <col className="w-29" />
          <col className="w-23" />
          <col className="w-22" />
        </colgroup>
        <thead className="text-sm">
          <tr>
            <th scope="col" className={cn(HEAD, 'rounded-l-xl text-center')}>
              Sr no.
            </th>
            <th scope="col" className={cn(HEAD, 'text-center')}>
              Group ID
            </th>
            <th scope="col" className={cn(HEAD, 'text-center')}>
              Booking ID
            </th>
            <th scope="col" className={cn(HEAD, 'text-center')}>
              Rider
            </th>
            <th scope="col" colSpan={2} className={cn(HEAD, 'text-center')}>
              <span className="inline-flex items-center gap-2">
                Source <MoveRight aria-label="to" className="size-5" /> Destination
              </span>
            </th>
            <th scope="col" className={HEAD}>
              Category
            </th>
            <th scope="col" className={HEAD}>
              Ride Type
            </th>
            <th scope="col" className={HEAD}>
              Ride Schedule
            </th>
            <th scope="col" className={cn(HEAD, 'text-center')}>
              Passengers
            </th>
            <th scope="col" className={cn(HEAD, 'rounded-r-xl text-center')}>
              Details
            </th>
          </tr>
        </thead>
        {groups.map(({ srNo, bookings }) => (
          <tbody key={bookings[0]?.group_id ?? srNo}>
            {bookings.map((booking, index) => (
              <BookingRow
                key={booking.id}
                booking={booking}
                group={index === 0 ? { srNo, size: bookings.length } : undefined}
              />
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

/** One booking. The group's first booking also carries the group's number and id, spanning the group. */
function BookingRow({ booking, group }: { booking: GroupBooking; group?: { srNo: number; size: number } }) {
  // The first row of a group starts with a strip of page background: the gap between groups.
  const cell = cn(CELL, 'bg-surface', group && 'border-t-[5px] border-background');
  const name = riderName(booking);
  const schedule = formatWallClock(booking.booking_date, booking.booking_time);

  return (
    <tr>
      {group && (
        <>
          <td rowSpan={group.size} className={cn(cell, 'text-center font-medium')}>
            {group.srNo}.
          </td>
          <td rowSpan={group.size} className={cn(cell, 'text-center')}>
            <Badge className="font-medium">{booking.group_id}</Badge>
          </td>
        </>
      )}
      <td className={cn(cell, 'font-medium whitespace-nowrap')}>
        {booking.custom_booking_id ?? `#${booking.id}`}
      </td>
      <td className={cell}>
        <div className="flex items-center gap-2.5">
          <Avatar>
            <AvatarImage src={storageUrl(booking.user_details?.image)} alt="" />
            <AvatarFallback>{initialsOf(name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="text-[11px] text-muted-foreground">{booking.unique_id ?? '--'}</p>
            <p className="max-w-28 truncate text-sm font-semibold">{name}</p>
          </div>
        </div>
      </td>
      <td className={cell}>
        <Place kind="pickup" address={booking.source} />
      </td>
      <td className={cell}>
        <Place kind="drop" address={booking.destination} />
      </td>
      <td className={cell}>{booking.category_details?.name ?? '--'}</td>
      <td className={cell}>
        {isAssured(booking) ? (
          <Badge tone="assured">Sharing Assured</Badge>
        ) : (
          <Badge tone="saver">Sharing Saver</Badge>
        )}
      </td>
      <td className={cn(cell, 'whitespace-nowrap')}>
        {schedule ? (
          <>
            <p>{booking.time_choice === 'dropoffat' ? 'Drop-off at' : 'Pickup at'}</p>
            <p>{schedule}</p>
          </>
        ) : (
          '--'
        )}
      </td>
      <td className={cn(cell, 'text-center tabular-nums')}>{formatPassengers(booking.number_of_people)}</td>
      <td className={cn(cell, 'text-center')}>
        <Button asChild size="sm" className="px-5">
          <Link
            to={generatePath(paths.bookingDetails, { bookingId: String(booking.id) })}
            aria-label={`View booking ${booking.custom_booking_id ?? booking.id}`}
          >
            View
          </Link>
        </Button>
      </td>
    </tr>
  );
}

/** An address with its pin; two lines at most, the full address in a Radix Tooltip. */
function Place({ kind, address }: { kind: 'pickup' | 'drop'; address: string | null }) {
  if (!address) return <span className="text-muted-foreground">--</span>;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <p className="flex items-start gap-1.5">
          <MapPin
            aria-hidden
            className={cn(
              'mt-px size-4 shrink-0 text-surface',
              kind === 'pickup' ? 'fill-pickup' : 'fill-drop',
            )}
          />
          <VisuallyHidden.Root>{kind === 'pickup' ? 'From' : 'To'}: </VisuallyHidden.Root>
          <span className="line-clamp-2">{address}</span>
        </p>
      </TooltipTrigger>
      <TooltipContent>{address}</TooltipContent>
    </Tooltip>
  );
}

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('');
}

/** The table's shape while the first page loads. */
export function UpcomingGroupTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Loading groups" className="space-y-2">
      <Skeleton className="h-12 rounded-xl" />
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className="flex items-center gap-6 bg-surface px-4 py-3">
          <Skeleton className="h-4 w-6" />
          <Skeleton className="h-6 w-14" />
          <Skeleton className="size-9 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-4 w-40" />
          </div>
          <Skeleton className="hidden h-8 w-40 md:block" />
          <Skeleton className="h-6 w-28" />
          <Skeleton className="h-8 w-20" />
        </div>
      ))}
    </div>
  );
}
