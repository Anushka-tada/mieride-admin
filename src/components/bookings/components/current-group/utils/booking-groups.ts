import type { BookingGroup, GroupBooking } from '@/types/booking-group.types';

import type { UserRegion } from '../../../bookings.types';

/**
 * Filters the endpoint doesn't do yet, run over the groups of the loaded page: POST /admin/groups/search
 * has no text search, and it validates `booking_city` without applying it.
 */

/** A group runs in Thunder Bay when any of its bookings starts or ends there (the rule the old admin used). */
export function isThunderBayGroup(group: BookingGroup): boolean {
  return group.some((booking) =>
    [booking.source_city, booking.destination_city].some((city) =>
      city?.toLowerCase().includes('thunder bay'),
    ),
  );
}

export function matchesRegion(group: BookingGroup, region: UserRegion | ''): boolean {
  if (region === '') return true;
  return region === 'thunder_bay' ? isThunderBayGroup(group) : !isThunderBayGroup(group);
}

/** Whether the group, or one of its bookings, contains `text`: ids, rider, addresses. */
export function matchesSearch(group: BookingGroup, text: string): boolean {
  const needle = text.trim().toLowerCase();
  if (needle === '') return true;
  return group.some((booking) =>
    [
      booking.group_id,
      booking.id,
      booking.custom_booking_id,
      booking.unique_id,
      riderName(booking),
      booking.source,
      booking.destination,
    ].some((value) => value !== null && String(value).toLowerCase().includes(needle)),
  );
}

export function riderName(booking: GroupBooking): string {
  const fromDetails = [booking.user_details?.first_name, booking.user_details?.last_name]
    .filter(Boolean)
    .join(' ');
  return booking.username.trim() || fromDetails || 'Unknown rider';
}

/** Sharing Assured is a guaranteed seat (`trip_guarantee` 1); anything else is Sharing Saver. */
export function isAssured(booking: GroupBooking): boolean {
  return Number(booking.trip_guarantee) === 1 || booking.trip_guarantee === true;
}

/** "02" for 2 people; "--" when unknown. */
export function formatPassengers(numberOfPeople: string | null): string {
  const count = Number(numberOfPeople);
  return numberOfPeople && Number.isInteger(count) && count > 0 ? String(count).padStart(2, '0') : '--';
}
