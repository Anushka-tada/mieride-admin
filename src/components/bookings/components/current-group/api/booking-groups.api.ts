

// // src/components/bookings/components/current-group/api/booking-groups.api.ts
// import { keepPreviousData, queryOptions } from '@tanstack/react-query';

// import { http, type Paginated } from '@/apis/client';
// import { queryKeys } from '@/config/query-keys';
// import type { WaitingBooking } from '@/types/ride-routes.types';
// import type {
//   BookingGroup,
//   CurrentGroupFilters,
//   GroupBooking,
//   GroupDate,
// } from '@/types/current-group.types';

// import { CURRENT_GROUP_REFRESH_MS } from '../config/current-group.config';

// /** House collection envelope: `{ data: [...], meta: { page, perPage, total } }`. */
// interface Collection<T> {
//   data: T[];
//   meta: { page: number; perPage: number; total: number };
// }

// type GroupType = 'current' | 'upcoming';

// /** Only send a filter that has a value — an empty string would filter by nothing. */
// function filterParams(filters: CurrentGroupFilters): Record<string, string | number> {
//   return {
//     page: filters.page,
//     ...(filters.date ? { date: filters.date } : {}),
//     ...(filters.region ? { region: filters.region } : {}),
//       ...(filters.q ? { q: filters.q } : {}),
//   };
// }

// /* ─────────────── WaitingBooking → GroupBooking adapter ─────────────── */

// /**
//  * The queue endpoint returns a FLAT list of bookings. The Current Group design renders them
//  * NESTED by `group_id`. This adapter bridges the two — the design components keep consuming
//  * `BookingGroup`, they just get a different source shape behind the scenes.
//  *
//  * Fields the queue row does not carry (rider profile, unique_id) are set to null so the design
//  * renders its existing "--" fallbacks. The detail dialog fetches those separately when opened.
//  */
// function rowToBooking(row: WaitingBooking): GroupBooking {
//   const departAt = row.depart_at ?? null;
//   return {
//     id: row.booking_id,
//     custom_booking_id: `BID${String(row.booking_id).padStart(5, '0')}`,
//     group_id: row.group_id ?? null,
//     source: row.pickup_address ?? row.from_city,
//     destination: row.dropoff_address ?? row.to_city,
//     source_city: row.from_city,
//     destination_city: row.to_city,
//     booking_date: departAt ? departAt.slice(0, 10) : null,
//     booking_time: departAt ? departAt.slice(11, 19) : null,
//     time_choice: row.time_choice,
//     number_of_people: String(row.passengers ?? ''),
//     ride_type: row.ride_type,
//     accent: row.accent,
//      trip_guarantee: 0,    
//     unique_id: null,
//     username: '--',
//     user_details: null,
//     category_details: row.category ? { id: 0, name: row.category } : null,
//     ai_confidence:
//       row.ai_confidence === 'medium' ? 'moderate' : (row.ai_confidence ?? null),
//   };
// }

// /** Group flat rows by `group_id`, preserving page order. Ungrouped bookings each stand alone. */
// function groupRows(rows: WaitingBooking[]): BookingGroup[] {
//   const byKey = new Map<number, GroupBooking[]>();
//   const order: number[] = [];

//   for (const row of rows) {
//     const key = row.group_id ?? row.booking_id;
//     if (!byKey.has(key)) {
//       byKey.set(key, []);
//       order.push(key);
//     }
//     byKey.get(key)!.push(rowToBooking(row));
//   }

//   return order.map((key) => byKey.get(key)!);
// }

// /* ─────────────── Current / Upcoming Group ─────────────── */

// export async function searchBookingGroups(
//   groupType: GroupType,
//   filters: CurrentGroupFilters,
//   signal?: AbortSignal,
// ): Promise<Paginated<BookingGroup>> {
//   const { data: body } = await http.get<Collection<WaitingBooking>>(
//     '/admin/ride-routes/queue',
//     {
//       params: {
//         horizon: groupType,
//         ...filterParams(filters),
//       },
//       signal,
//       skipSuccessToast: true,
//        skipErrorToast: true, 
//     },
//   );

//   const perPage = body.meta.perPage || filters.perPage;
//   return {
//     items: groupRows(body.data),
//     page: body.meta.page,
//     perPage,
//     total: body.meta.total,
//     lastPage: Math.max(1, Math.ceil(body.meta.total / perPage)),
//   };
// }

// /* ─────────────── Date filter (kept on its existing endpoint) ─────────────── */

// export async function listGroupDates(
//   groupType: GroupType,
//   signal?: AbortSignal,
// ): Promise<GroupDate[]> {
//   const { data: body } = await http.post<{ data: GroupDate[] }>(
//     '/admin/groups/upcoming-dates',
//     { group_type: groupType },
//     { signal, skipSuccessToast: true },
//   );
//   return body.data;
// }

// /* ─────────────── Queries ─────────────── */

// export function currentGroupsQuery(filters: CurrentGroupFilters) {
//   return queryOptions({
//     queryKey: queryKeys.bookingGroups.list({ groupType: 'current', ...filters }),
//     queryFn: ({ signal }: { signal: AbortSignal }) =>
//       searchBookingGroups('current', filters, signal),
//     placeholderData: keepPreviousData,
//     refetchInterval: CURRENT_GROUP_REFRESH_MS,
//   });
// }

// export function currentGroupDatesQuery() {
//   return queryOptions({
//     queryKey: queryKeys.bookingGroups.dates('current'),
//     queryFn: ({ signal }: { signal: AbortSignal }) => listGroupDates('current', signal),
//     staleTime: 5 * 60_000,
//   });
// }

// src/components/bookings/components/current-group/api/booking-groups.api.ts
import { keepPreviousData, queryOptions } from '@tanstack/react-query';

import { http, type Paginated } from '@/apis/client';
import { queryKeys } from '@/config/query-keys';
import type { WaitingBooking } from '@/types/ride-routes.types';
import type {
  BookingGroup,
  CurrentGroupFilters,
  GroupBooking,
  GroupDate,
} from '@/types/current-group.types';

// import { CURRENT_GROUP_REFRESH_MS } from '../config/current-group.config';

/** House collection envelope: `{ data: [...], meta: { page, perPage, total } }`. */
interface Collection<T> {
  data: T[];
  meta: { page: number; perPage: number; total: number };
}

type GroupType = 'current' | 'upcoming';

/** Only send a filter that has a value — an empty string would filter by nothing. */
function filterParams(filters: CurrentGroupFilters): Record<string, string | number> {
  return {
    page: filters.page,
    ...(filters.date ? { date: filters.date } : {}),
    ...(filters.region ? { region: filters.region } : {}),
     ...(filters.category ? { category: filters.category } : {}),  
    ...(filters.ride_type ? { ride_type: filters.ride_type } : {}),
    ...(filters.q ? { q: filters.q } : {}),
  };
}

/* ─────────────── WaitingBooking → GroupBooking adapter ─────────────── */

/**
 * The queue endpoint returns a FLAT list of bookings. The Current Group design renders them
 * NESTED by `group_id`. This adapter bridges the two — the design components keep consuming
 * `BookingGroup`, they just get a different source shape behind the scenes.
 *
 * Fields the queue row does not carry (rider profile, unique_id) are set to null so the design
 * renders its existing "--" fallbacks. The detail dialog fetches those separately when opened.
 */
function rowToBooking(row: WaitingBooking): GroupBooking {
  const departAt = row.depart_at ?? null;
  
  let bookingDate: string | null = null;
  let bookingTime: string | null = null;

  // The workspace renders Toronto local. The API sends ISO-8601 UTC.
  // if (departAt) {
  //   const d = new Date(departAt);
  //   if (!Number.isNaN(d.getTime())) {
  //     bookingDate = d.toLocaleDateString('en-CA', { timeZone: 'America/Toronto' });
  //     bookingTime = d.toLocaleTimeString('en-GB', {
  //       timeZone: 'America/Toronto',
  //       hour12: false,
  //     });
  //   }
  // }

  
  if (departAt) {
    bookingDate = departAt.slice(0, 10); 
    bookingTime = departAt.slice(11, 19);
  }

  return {
    id: row.booking_id,
    custom_booking_id: `BID${String(row.booking_id).padStart(5, '0')}`,
    group_id: row.group_id ?? null,
    source: row.pickup_address ?? row.from_city,
    destination: row.dropoff_address ?? row.to_city,
    source_city: row.from_city,
    destination_city: row.to_city,
    booking_date: bookingDate,
    booking_time: bookingTime,
    time_choice: row.time_choice,
    number_of_people: String(row.passengers ?? ''),
    ride_type: row.ride_type,
    accent: row.accent,
   // trip_guarantee: 0, 
   // trip_guarantee: 0,    
     trip_guarantee: row.is_guaranteed ?? 0, 
    is_guaranteed: row.is_guaranteed,     
    unique_id: null,
    username: '--',
    user_details: null,
    category_details: row.category ? { id: 0, name: row.category } : null,
    ai_confidence:
      row.ai_confidence === 'medium' ? 'moderate' : (row.ai_confidence ?? null),
      seats: row.seats,
  };
}

/** Group flat rows by `group_id`, preserving page order. Ungrouped bookings each stand alone. */
function groupRows(rows: WaitingBooking[]): BookingGroup[] {
  const byKey = new Map<number, GroupBooking[]>();
  const order: number[] = [];

  for (const row of rows) {
    const key = row.group_id ?? row.booking_id;
    if (!byKey.has(key)) {
      byKey.set(key, []);
      order.push(key);
    }
    byKey.get(key)!.push(rowToBooking(row));
  }

  return order.map((key) => byKey.get(key)!);
}

/* ─────────────── Current / Upcoming Group ─────────────── */

export async function searchBookingGroups(
  groupType: GroupType,
  filters: CurrentGroupFilters,
  signal?: AbortSignal,
): Promise<Paginated<BookingGroup>> {
  const { data: body } = await http.get<Collection<WaitingBooking>>(
    '/admin/ride-routes/queue',
    {
      params: {
        horizon: groupType,
        ...filterParams(filters),
      },
      signal,
      skipSuccessToast: true,
      skipErrorToast: true, 
    },
  );

  const perPage = body.meta.perPage || filters.perPage;
  return {
    items: groupRows(body.data),
    page: body.meta.page,
    perPage,
    total: body.meta.total,
    lastPage: Math.max(1, Math.ceil(body.meta.total / perPage)),
  };
}

/* ─────────────── Date filter (kept on its existing endpoint) ─────────────── */

export async function listGroupDates(
  groupType: GroupType,
  signal?: AbortSignal,
): Promise<GroupDate[]> {
  const { data: body } = await http.post<{ data: GroupDate[] }>(
    '/admin/groups/upcoming-dates',
    { group_type: groupType },
    { signal, skipSuccessToast: true },
  );
  return body.data;
}

/* ─────────────── Queries ─────────────── */

export function currentGroupsQuery(filters: CurrentGroupFilters) {
  return queryOptions({
    queryKey: queryKeys.bookingGroups.list({ groupType: 'current', ...filters }),
    queryFn: ({ signal }: { signal: AbortSignal }) =>
      searchBookingGroups('current', filters, signal),
    placeholderData: keepPreviousData,
    // refetchInterval: CURRENT_GROUP_REFRESH_MS,
  });
}

export function currentGroupDatesQuery() {
  return queryOptions({
    queryKey: queryKeys.bookingGroups.dates('current'),
    queryFn: ({ signal }: { signal: AbortSignal }) => listGroupDates('current', signal),
    staleTime: 5 * 60_000,
  });
}

export interface CancelBookingPayload {
  // refund_outcome: 'null' | 'partial' | 'none' | 'double';
  // refund_destination: string;
  // cancellation_fee: string;
   refund_outcome?: 'full' | 'double';
  reason: string;
  cancelled_by: string;
   refund_destination?: 'wallet';
}

export async function cancelRideBooking(id: number, payload: CancelBookingPayload) {
  const { data } = await http.post(`/admin/ride-bookings/${id}/cancel`, payload);
  return data;
}

export async function confirmRideGroup(bookingId: number) {
 
  const { data } = await http.post(`/admin/ride-bookings/${bookingId}/move-to-new-group`);
  return data;
}