// src/types/booking-group.types.ts
// Booking groups as the API sends them (POST /admin/groups/search and /admin/groups/upcoming-dates).
// Shared: the Bookings page reads them and the mock API produces them.

/** The rider of a booking: `user_details` in the group endpoint. */
export interface BookingRider {
  id: number;
  unique_id: string | null;
  first_name: string | null;
  last_name: string | null;
  /** A path on the public disk; show it with storageUrl(). */
  image: string | null;
}

/**
 * One booking of a group, as POST /admin/groups/search sends it: every column of `bookings` (only the
 * ones this page reads are typed here), plus the rider and the category.
 */
export interface GroupBooking {
  id: number;
  /** "BID00001". */
  custom_booking_id: string | null;
  group_id: number | null;
  source: string | null;
  destination: string | null;
  source_city: string | null;
  destination_city: string | null;
  /** Wall-clock text: "2026-09-17". */
  booking_date: string | null;
  /** Wall-clock text: "14:45". */
  booking_time: string | null;
  /** "pickupat" or "dropoffat": whether booking_time is when the rider is picked up or dropped off. */
  time_choice: string | null;
  /** VARCHAR: "2". */
  number_of_people: string | null;
  /** TINYINT(1): 1 for a guaranteed seat (Sharing Assured), 0 for standard (Sharing Saver). */
  trip_guarantee: number | boolean | string;
  /** The rider's unique id and full name, added by the endpoint. */
  unique_id: string | null;
  username: string;
  user_details: BookingRider | null;
  /** The booking category: Standard, Corporate, MieWeek… */
  category_details: { id: number; name: string } | null;
}

/** A group: the bookings that share one ride. The endpoint sends each group as an array. */
export type BookingGroup = GroupBooking[];

/** A date that has groups (POST /admin/groups/upcoming-dates). */
export interface GroupDate {
  /** "17 Sep 2026" */
  viewDate: string;
  /** "2026-09-17", the value `booking_date` takes. */
  payloadDate: string;
}
