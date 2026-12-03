/* eslint-disable @typescript-eslint/no-explicit-any */
// // src/components/bookings/assigned/api/assigned.api.ts
// //
// // The Assigned tab reads the SAME endpoint the unified dispatch uses for Offered
// // (`GET /admin/ride-routes?state=offered`), not the retired `/admin/groups/assigned`.
// // The panel and the row still consume the `AssignedGroup` shape they always have, so this
// // file ADAPTS a `Route` into that shape instead of teaching every component a second model.
// import { keepPreviousData, queryOptions } from '@tanstack/react-query';

// import { http, type Paginated } from '@/apis/client';
// import { queryKeys } from '@/config/query-keys';
// import type { Route } from '@/types/ride-routes.types';
// import type {
//   AssignedBooking,
//   AssignedDriver,
//   AssignedFilters,
//   AssignedGroup,
//   RideTypeBadgeVariant,
//   ScheduleKind,
//   DriverAssignmentStatus, 
// } from '@/types/assigned.types';
// import { formatCountdown,  secondsUntil } from '@/utils/date-time';

// import { routeTime } from '../../../utils/route-labels';

// /** The house collection envelope: `{data: [...], meta: {page, perPage, total}}`. */
// interface Collection<T> {
//   data: T[];
//   meta: { page: number; perPage: number; total: number };
// }

// const FALLBACK_PER_PAGE = 20;

// export async function searchAssignedGroups(
//   filters: AssignedFilters,
//   signal?: AbortSignal,
// ): Promise<Paginated<AssignedGroup>> {
//   const { data } = await http.get<Collection<Route>>('/admin/ride-routes', {
//     params: {
//       state: 'offered',
//       page: filters.page,
//         ...(filters.q ? { q: filters.q } : {}), 
//         ...(filters.region ? { region: filters.region } : {}),
//     },
//     signal,
//   });
//   const perPage = data.meta.perPage || FALLBACK_PER_PAGE;
//   return {
//     items: data.data.map(routeToGroup),
//     page: data.meta.page,
//     perPage,
//     total: data.meta.total,
//     lastPage: Math.max(1, Math.ceil(data.meta.total / perPage)),
//   };
// }

// export function assignedGroupsQuery(filters: AssignedFilters) {
//   return queryOptions({
//     // Use the dispatch key so actions like confirmMissed / withdrawRoute invalidate this list too.
//     queryKey: queryKeys.dispatch.routes('offered', filters),
//     queryFn: ({ signal }) => searchAssignedGroups(filters, signal),
//     placeholderData: keepPreviousData,
//     // refetchInterval: 30_000,
//   });
// }

// /* ────────────────────── Route → AssignedGroup adapter ────────────────────── */

// /** "2 Ride Types" is a COUNT the server collapsed. Only a real name gets a coloured badge. */
// const RIDE_TYPE_COUNT = /^\d+\s/;

// function variantFromName(name: string): RideTypeBadgeVariant {
//   if (name.includes('Premium')) return 'premium';
//   if (name.includes('Personal Express')) return 'express';
//   if (name.includes('Personal Saver')) return 'personalSaver';
//   if (name.includes('Assured')) return 'assured';
//   if (name.includes('Saver')) return 'saver';
//   return 'default';
// }

// function scheduleFromRoute(route: Route): {
//   kind: ScheduleKind;
//   label: string;
//   expiresAt: string | null;
// } {
//   if (route.offer_mode === 'board') {
//     return { kind: 'open', label: 'Open for Claim', expiresAt: null };
//   }
//   if (route.offer_expires_at !== null) {
//     const seconds = secondsUntil(route.offer_expires_at);
//     if (seconds !== null && seconds > 0) {
//       return {
//         kind: 'scheduled',
//         label: formatCountdown(seconds),
//         // The live clock lives in the row component; this seed value is only what the first
//         // paint shows before the ticker takes over.
//         expiresAt: route.offer_expires_at,
//       };
//     }
//     return { kind: 'attempt', label: `Attempt ${route.attempt} of 3`, expiresAt: null };
//   }
//   if (route.attempt > 0) {
//     return { kind: 'attempt', label: `Attempt ${route.attempt} of 3`, expiresAt: null };
//   }
//   return { kind: 'open', label: 'Open for Claim', expiresAt: null };
// }

// function bookingsFromRoute(route: Route): AssignedBooking[] {
//   // PDF: Expanded row renders `row.stops[]`. Each stop is its own row.
//   return (route.stops ?? []).map((stop) => ({
//     id: stop.booking_id,
//     booking_code: `BID${String(stop.booking_id).padStart(5, '0')}`,
//     rider: {
//       id: stop.rider_id || 0,
//       unique_id: '',
//       name: stop.rider_name || 'Unknown Rider',
//       image: null,
//     },
//     // Pickup stop me source aayega, Dropoff me destination
//     source: stop.kind === 'pickup' ? stop.address : '',
//     destination: stop.kind === 'dropoff' ? stop.address : '',
//     ride_type: route.ride_type || '--',
//     ride_sub_type: route.category || '--',
//     scheduled_time: stop.scheduled_at,
//     passengers: stop.passengers || null,
//   }));
// }

// /**
//  * The route carries ONE driver; the panel was written against a list. The row still draws a
//  * status pill (Sent/Failed/Rejected), which the route driver does not have — the route only
//  * knows a driver was offered it, so the pill reads "Sent". (The Missed panel already consumes
//  * the richer RouteDriver with avatar / email / phone / action buttons.)
//  */
// function driversFromRoute(route: Route): AssignedDriver[] {
//   if (!route.driver) return [];
//   return [
//     {
//       id: route.driver.id,
//       name: route.driver.name,
//       vehicle_number: route.driver.vehicle_no ?? '--',
//       status: 'sent',
//     },
//   ];
// }

// function routeToGroup(route: Route): AssignedGroup {
//   const isCount = RIDE_TYPE_COUNT.test(route.ride_type);
//   const badge = isCount ? null : route.ride_type;
//   const label = isCount ? route.ride_type : null;
//   const variant: RideTypeBadgeVariant | null = isCount ? null : variantFromName(route.ride_type);

//   return {
//     id: route.id,
//     group_id: route.group_id,
//     //  ride_group_id: route.ride_group_id,
//     source_city: route.from_city,
//     destination_city: route.to_city,
//     categories_label: route.category,
//     ride_types_label: label,
//     ride_type_badge: badge,
//     ride_type_badge_variant: variant,
//     ride_type_badge_sub: null,
//     first_pickup_time: route.first_pickup_at ?? '--',
//     passengers: route.passengers,
//     total_route_time: routeTime(route.route_minutes),
//     schedule: scheduleFromRoute(route),
//     bookings: bookingsFromRoute(route),
//     drivers: driversFromRoute(route),
//      seats: route.seats
//   };
// }

// src/components/bookings/assigned/api/assigned.api.ts
import { keepPreviousData, queryOptions } from '@tanstack/react-query';

import { http, type Paginated } from '@/apis/client';
import { queryKeys } from '@/config/query-keys';
import type { Route } from '@/types/ride-routes.types';
import type {
  AssignedBooking,
  AssignedDriver,
  AssignedFilters,
  AssignedGroup,
  RideTypeBadgeVariant,
  ScheduleKind,
  DriverAssignmentStatus,
} from '@/types/assigned.types';
import { formatCountdown, secondsUntil } from '@/utils/date-time';

import { routeTime } from '../../../utils/route-labels';

interface Collection<T> {
  data: T[];
  meta: { page: number; perPage: number; total: number };
}

const FALLBACK_PER_PAGE = 20;

export async function searchAssignedGroups(
  filters: AssignedFilters,
  signal?: AbortSignal,
): Promise<Paginated<AssignedGroup>> {
  const { data } = await http.get<Collection<Route>>('/admin/ride-routes', {
    params: {
      state: 'offered',
      page: filters.page,
      ...(filters.q ? { q: filters.q } : {}),
      ...(filters.region ? { region: filters.region } : {}),
        ...(filters.category ? { category: filters.category } : {}),     
      ...(filters.ride_type ? { ride_type: filters.ride_type } : {}),
    },
    signal,
  });
  const perPage = data.meta.perPage || FALLBACK_PER_PAGE;
  return {
    items: data.data.map(routeToGroup),
    page: data.meta.page,
    perPage,
    total: data.meta.total,
    lastPage: Math.max(1, Math.ceil(data.meta.total / perPage)),
  };
}

export function assignedGroupsQuery(filters: AssignedFilters) {
  return queryOptions({
    queryKey: queryKeys.dispatch.routes('offered', filters),
    queryFn: ({ signal }) => searchAssignedGroups(filters, signal),
    placeholderData: keepPreviousData,
  });
}

const RIDE_TYPE_COUNT = /^\d+\s/;

function variantFromName(name: string): RideTypeBadgeVariant {
  if (name.includes('Premium')) return 'premium';
  if (name.includes('Personal Express')) return 'express';
  if (name.includes('Personal Saver')) return 'personalSaver';
  if (name.includes('Assured')) return 'assured';
  if (name.includes('Saver')) return 'saver';
  return 'default';
}

function scheduleFromRoute(route: Route): {
  kind: ScheduleKind;
  label: string;
  expiresAt: string | null;
} {
  if (route.offer_mode === 'board') {
    return { kind: 'open', label: 'Open for Claim', expiresAt: null };
  }
  if (route.offer_expires_at !== null) {
    const seconds = secondsUntil(route.offer_expires_at);
    if (seconds !== null && seconds > 0) {
      return {
        kind: 'scheduled',
        label: formatCountdown(seconds),
        expiresAt: route.offer_expires_at,
      };
    }
    return { kind: 'attempt', label: `Attempt ${route.attempt} of 3`, expiresAt: null };
  }
  if (route.attempt > 0) {
    return { kind: 'attempt', label: `Attempt ${route.attempt} of 3`, expiresAt: null };
  }
  return { kind: 'open', label: 'Open for Claim', expiresAt: null };
}

function bookingsFromRoute(route: Route): AssignedBooking[] {
 
  const sortedStops = [...(route.stops ?? [])].sort((a, b) => {
    if (a.kind !== b.kind) {
      return a.kind === 'pickup' ? -1 : 1;
    }
     return a.position - b.position;
  });

   return sortedStops.map((stop) => ({
    id: stop.booking_id,
    booking_code: `BID${String(stop.booking_id).padStart(5, '0')}`,
    rider: {
      id: stop.rider_id || 0,
      unique_id: '',
      name: stop.rider_name || 'Unknown Rider',
      image: stop.rider_image ?? null,
    },
    source: stop.kind === 'pickup' ? stop.address : '',
    destination: stop.kind === 'dropoff' ? stop.address : '',
    ride_type: route.ride_type || '--',
    ride_sub_type: route.category || '--',
    scheduled_time: stop.scheduled_at,
    passengers: stop.passengers || null,
  }));
}

function driversFromRoute(route: Route): AssignedDriver[] {
  const drivers: AssignedDriver[] = [];
  const offers = (route as any).offers || [];

  offers.forEach((offer: any) => {
    let status: DriverAssignmentStatus = 'sent';
    if (offer.status === 'failed') status = 'failed';
    else if (offer.status === 'rejected') status = 'rejected';
    else if (offer.status === 'claimed') status = 'sent';

    drivers.push({
      id: offer.driver_id,
      name: offer.name,
      vehicle_number: offer.vehicle_no ?? '--',
      status,
      level: offer.driver_level
        ? {
            id: offer.driver_level.id,
            name: offer.driver_level.name,
            position: offer.driver_level.position,
          }
        : null,
    });
  });

  if (route.driver) {
    const exists = drivers.some((d) => d.id === route.driver?.id);
    if (!exists) {
      drivers.push({
        id: route.driver.id,
        name: route.driver.name,
        vehicle_number: route.driver.vehicle_no ?? '--',
        status: 'sent',
        level: (route.driver as any).driver_level
          ? {
              id: (route.driver as any).driver_level.id,
              name: (route.driver as any).driver_level.name,
              position: (route.driver as any).driver_level.position,
            }
          : null,
      });
    }
  }

  return drivers;
}

function routeToGroup(route: Route): AssignedGroup {
  const isCount = RIDE_TYPE_COUNT.test(route.ride_type);
  const badge = isCount ? null : route.ride_type;
  const label = isCount ? route.ride_type : null;
  const variant: RideTypeBadgeVariant | null = isCount ? null : variantFromName(route.ride_type);

  return {
    id: route.id,
    group_id: route.group_id,
    source_city: route.from_city,
    destination_city: route.to_city,
    categories_label: route.category,
    ride_types_label: label,
    ride_type_badge: badge,
    ride_type_badge_variant: variant,
    ride_type_badge_sub: null,
    first_pickup_time: route.first_pickup_at ?? '--',
    passengers: route.passengers,
    total_route_time: routeTime(route.route_minutes),
    schedule: scheduleFromRoute(route),
    bookings: bookingsFromRoute(route),
    drivers: driversFromRoute(route),
    seats: route.seats
  };
}