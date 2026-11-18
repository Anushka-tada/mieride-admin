// // src/components/bookings/accepted/api/accepted.api.ts
// //
// // The Accepted tab reads the SAME endpoint the unified dispatch uses for Accepted
// // (`GET /admin/ride-routes?state=accepted`), not the retired `/admin/groups/accepted`.
// // The panel and the row still consume `AcceptedGroup`, so this file ADAPTS a `Route` into
// // that shape instead of teaching every component a second model.
// import { keepPreviousData, queryOptions } from '@tanstack/react-query';

// import { http, type Paginated } from '@/apis/client';
// import { queryKeys } from '@/config/query-keys';
// import type { Route, RouteDriver } from '@/types/ride-routes.types';
// import type {
//   AcceptedBooking,
//   AcceptedDriver,
//   AcceptedFilters,
//   AcceptedGroup,
//   RideTypeBadgeVariant,
// } from '@/types/accepted.types';
// import { formatInstantTime } from '@/utils/date-time';

// import { routeTime } from '../../../utils/route-labels';

// interface Collection<T> {
//   data: T[];
//   meta: { page: number; perPage: number; total: number };
// }

// const FALLBACK_PER_PAGE = 20;

// export async function searchAcceptedGroups(
//   filters: AcceptedFilters,
//   signal?: AbortSignal,
// ): Promise<Paginated<AcceptedGroup>> {
//   const { data } = await http.get<Collection<Route>>('/admin/ride-routes', {
//     params: {
//       state: 'accepted',
//       page: filters.page,
//       ...(filters.region ? { region: filters.region } : {}),
//        ...(filters.q ? { q: filters.q } : {}),   
//     },
//     signal,
//   } , );
//   const perPage = data.meta.perPage || FALLBACK_PER_PAGE;
//   return {
//     items: data.data.map(routeToGroup),
//     page: data.meta.page,
//     perPage,
//     total: data.meta.total,
//     lastPage: Math.max(1, Math.ceil(data.meta.total / perPage)),
//   };
// }

// export function acceptedGroupsQuery(filters: AcceptedFilters) {
//   return queryOptions({
//     // Use the dispatch key so actions like withdraw / edit invalidate this list too.
//     queryKey: queryKeys.dispatch.routes('accepted', filters),
//     queryFn: ({ signal }) => searchAcceptedGroups(filters, signal),
//     placeholderData: keepPreviousData,
//     refetchInterval: 30_000,
//   });
// }

// /* ────────────────────── Route → AcceptedGroup adapter ────────────────────── */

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

// function bookingsFromRoute(route: Route): AcceptedBooking[] {
//   return (route.bookings ?? []).map((b) => ({
//     id: b.id,
//     booking_code: b.booking_code,
//     rider: {
//       id: b.rider.id,
//       unique_id: b.rider.unique_id ?? '',
//       name: b.rider.name,
//       image: b.rider.image,
//     },
//     source: b.source,
//     destination: b.destination,
//     ride_type: b.ride_type,
//     ride_sub_type: b.ride_sub_type,
//     scheduled_time: b.scheduled_time,
//     passengers: b.passengers,
//     stops: b.stops,
//   }));
// }

// /**
//  * The route carries a richer driver than the accepted row ever used: image, email, phone and
//  * two figures (routes completed, acceptance rate) that the card prints as one meta line.
//  * A driver who never answered an offer has a null rate — "never asked", not "never accepts".
//  */
// function driverFromRoute(driver: RouteDriver | null): AcceptedDriver | null {
//   if (!driver) return null;

//   const metaParts: string[] = [];
//   if (driver.routes_completed === 0) metaParts.push('New', '1st Ride');
//   else metaParts.push(`${driver.routes_completed} Rides`);
//   if (driver.acceptance_rate !== null) metaParts.push(`${driver.acceptance_rate}% AR`);
//   const meta = metaParts.join(' · ');

//   const vehicle = driver.vehicle_name
//     ? `${driver.vehicle_name}${driver.vehicle_colour ? ` (${driver.vehicle_colour})` : ''}`
//     : '--';

//   return {
//     id: driver.id,
//     driver_code: driver.unique_id ?? '--',
//     name: driver.name,
//     image: driver.image,
//     meta,
//     vehicle_number: driver.vehicle_no ?? '--',
//     vehicle_name: vehicle,
//     email: driver.email,
//     phone: driver.phone,
//   };
// }

// function routeToGroup(route: Route): AcceptedGroup {
//   const isCount = RIDE_TYPE_COUNT.test(route.ride_type);
//   const badge = isCount ? null : route.ride_type;
//   const label = isCount ? route.ride_type : null;
//   const variant: RideTypeBadgeVariant | null = isCount ? null : variantFromName(route.ride_type);

//   return {
//     id: route.id,
//     group_id: route.group_id,
//     source_city: route.from_city,
//     destination_city: route.to_city,
//     categories_label: route.category,
//     ride_types_label: label,
//     ride_type_badge: badge,
//     ride_type_badge_variant: variant,
//     ride_type_badge_sub: null,
//     first_pickup_time: formatInstantTime(route.first_pickup_at) ?? '--',
//     passengers: route.passengers,
//     total_route_time: routeTime(route.route_minutes),
//     bookings: bookingsFromRoute(route),
//     driver: driverFromRoute(route.driver),
//   };
// }

// src/components/bookings/accepted/api/accepted.api.ts
//
// The Accepted tab reads the SAME endpoint the unified dispatch uses for Accepted
// (`GET /admin/ride-routes?state=accepted`), not the retired `/admin/groups/accepted`.
// The panel and the row still consume `AcceptedGroup`, so this file ADAPTS a `Route` into
// that shape instead of teaching every component a second model.
import { keepPreviousData, queryOptions } from '@tanstack/react-query';

import { http, type Paginated } from '@/apis/client';
import { queryKeys } from '@/config/query-keys';
import type { Route, RouteDriver } from '@/types/ride-routes.types';
import type {
  AcceptedBooking,
  AcceptedDriver,
  AcceptedFilters,
  AcceptedGroup,
  RideTypeBadgeVariant,
} from '@/types/accepted.types';

import { routeTime } from '../../../utils/route-labels';

interface Collection<T> {
  data: T[];
  meta: { page: number; perPage: number; total: number };
}

const FALLBACK_PER_PAGE = 20;

export async function searchAcceptedGroups(
  filters: AcceptedFilters,
  signal?: AbortSignal,
): Promise<Paginated<AcceptedGroup>> {
  const { data } = await http.get<Collection<Route>>('/admin/ride-routes', {
    params: {
      state: 'accepted',
      page: filters.page,
      ...(filters.region ? { region: filters.region } : {}),
       ...(filters.q ? { q: filters.q } : {}),   
        ...(filters.category ? { category: filters.category } : {}), 
    ...(filters.ride_type ? { ride_type: filters.ride_type } : {}),  
    },
    signal,
  } , );
  const perPage = data.meta.perPage || FALLBACK_PER_PAGE;
  return {
    items: data.data.map(routeToGroup),
    page: data.meta.page,
    perPage,
    total: data.meta.total,
    lastPage: Math.max(1, Math.ceil(data.meta.total / perPage)),
  };
}

export function acceptedGroupsQuery(filters: AcceptedFilters) {
  return queryOptions({
    // Use the dispatch key so actions like withdraw / edit invalidate this list too.
    queryKey: queryKeys.dispatch.routes('accepted', filters),
    queryFn: ({ signal }) => searchAcceptedGroups(filters, signal),
    placeholderData: keepPreviousData,
    // refetchInterval: 30_000,
  });
}

/* ────────────────────── Route → AcceptedGroup adapter ────────────────────── */

/** "2 Ride Types" is a COUNT the server collapsed. Only a real name gets a coloured badge. */
const RIDE_TYPE_COUNT = /^\d+\s/;

function variantFromName(name: string): RideTypeBadgeVariant {
  if (name.includes('Premium')) return 'premium';
  if (name.includes('Personal Express')) return 'express';
  if (name.includes('Personal Saver')) return 'personalSaver';
  if (name.includes('Assured')) return 'assured';
  if (name.includes('Saver')) return 'saver';
  return 'default';
}

function bookingsFromRoute(route: Route): AcceptedBooking[] {
  if (route.bookings && route.bookings.length > 0) {
    return route.bookings.map((b) => ({
      id: b.id,
      booking_code: b.booking_code,
      rider: {
        id: b.rider.id,
        unique_id: b.rider.unique_id ?? '',
        name: b.rider.name,
        image: b.rider.rider_image,
      },
      source: b.source,
      destination: b.destination,
      ride_type: b.ride_type,
      ride_sub_type: b.ride_sub_type,
      scheduled_time: b.scheduled_time,
      passengers: b.passengers,
      stops: b.stops,
    }));
  }

   const sortedStops = [...(route.stops ?? [])].sort((a, b) => {
    if (a.kind !== b.kind) {
      return a.kind === 'pickup' ? -1 : 1;
    }
    return (a.position ?? 0) - (b.position ?? 0);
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

/**
 * The route carries a richer driver than the accepted row ever used: image, email, phone and
 * two figures (routes completed, acceptance rate) that the card prints as one meta line.
 * A driver who never answered an offer has a null rate — "never asked", not "never accepts".
 */
function driverFromRoute(driver: RouteDriver | null): AcceptedDriver | null {
  if (!driver) return null;

  const metaParts: string[] = [];
  if (driver.routes_completed === 0) metaParts.push('New', '1st Ride');
  else metaParts.push(`${driver.routes_completed} Rides`);
  if (driver.acceptance_rate !== null) metaParts.push(`${driver.acceptance_rate}% AR`);
  const meta = metaParts.join(' · ');

  const vehicle = driver.vehicle_name
    ? `${driver.vehicle_name}${driver.vehicle_colour ? ` (${driver.vehicle_colour})` : ''}`
    : '--';

  return {
    id: driver.id,
    driver_code: driver.unique_id ?? '--',
    name: driver.name,
    image: driver.image,
    meta,
    vehicle_number: driver.vehicle_no ?? '--',
    vehicle_name: vehicle,
    email: driver.email,
    phone: driver.phone,
  };
}

function routeToGroup(route: Route): AcceptedGroup {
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
    bookings: bookingsFromRoute(route),
    driver: driverFromRoute(route.driver),
     seats: route.seats,
  };
}