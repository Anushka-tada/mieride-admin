// // src/components/bookings/utils/upcomming-group-params.ts
// import type { UpcomingGroupFilterChange, UpcomingGroupFilters, UserRegion } from '../bookings.types';
// import {
//   UPCOMING_GROUP_PAGE_SIZE,
//   UPCOMING_GROUP_PARAMS as PARAM,
//   USER_REGIONS,
// } from '../components/upcoming-group/upcoming-group.config';

// function isUserRegion(value: unknown): value is UserRegion {
//   return USER_REGIONS.some((region) => region.value === value);
// }

// /** The filters in a URL's query string. A missing or invalid value falls back to its default. */
// export function filtersFromParams(params: URLSearchParams): UpcomingGroupFilters {
//   const page = Number(params.get(PARAM.page));
//   const date = params.get(PARAM.date) ?? '';
//   const region = params.get(PARAM.region);
//   return {
//     page: Number.isInteger(page) && page > 0 ? page : 1,
//     perPage: UPCOMING_GROUP_PAGE_SIZE, // <-- Renamed
//     date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : '',
//     region: isUserRegion(region) ? region : '',
//   };
// }

// /**
//  * The query string after a change. Defaults stay out of the URL, and any change other than the page
//  * starts again from page 1.
//  */
// export function paramsWithChange(
//   current: URLSearchParams,
//   change: UpcomingGroupFilterChange, // <-- Renamed
// ): URLSearchParams {
//   const next = new URLSearchParams(current);
//   for (const key of Object.keys(change) as (keyof UpcomingGroupFilterChange)[]) {
//     // <-- Renamed
//     const value = change[key];
//     if (value === undefined || value === '' || (key === 'page' && value === 1)) next.delete(PARAM[key]);
//     else next.set(PARAM[key], String(value));
//   }
//   if (change.page === undefined) next.delete(PARAM.page);
//   return next;
// }

// export function hasActiveFilters({ date, region }: UpcomingGroupFilters): boolean {
//   // <-- Renamed
//   return date !== '' || region !== '';
// }

// src/components/bookings/utils/upcomming-group-params.ts
import type { UpcomingGroupFilterChange, UpcomingGroupFilters, UserRegion } from '../bookings.types';
import {
  UPCOMING_GROUP_PAGE_SIZE,
  UPCOMING_GROUP_PARAMS as PARAM,
  USER_REGIONS,
} from '../components/upcoming-group/upcoming-group.config';

function isUserRegion(value: unknown): value is UserRegion {
  return USER_REGIONS.some((region) => region.value === value);
}

/** The filters in a URL's query string. A missing or invalid value falls back to its default. */
export function filtersFromParams(params: URLSearchParams): UpcomingGroupFilters {
  const page = Number(params.get(PARAM.page));
  const date = params.get(PARAM.date) ?? '';
  const region = params.get(PARAM.region);
  const q = params.get(PARAM.q) ?? ''; // 👈 q extract kiya

  return {
    q, // 👈 return mein add kiya
    page: Number.isInteger(page) && page > 0 ? page : 1,
    perPage: UPCOMING_GROUP_PAGE_SIZE,
    date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : '',
    region: isUserRegion(region) ? region : '',
  };
}

/**
 * The query string after a change. Defaults stay out of the URL, and any change other than the page
 * starts again from page 1.
 */
export function paramsWithChange(
  current: URLSearchParams,
  change: UpcomingGroupFilterChange,
): URLSearchParams {
  const next = new URLSearchParams(current);
  
  // 👇 'perPage' check hata diya kyunki wo type mein hi nahi hai
  for (const key of Object.keys(change) as (keyof UpcomingGroupFilterChange)[]) {
    const value = change[key];
    if (value === undefined || value === '' || (key === 'page' && value === 1)) {
      next.delete(PARAM[key]);
    } else {
      next.set(PARAM[key], String(value));
    }
  }
  if (change.page === undefined) next.delete(PARAM.page);
  return next;
}

export function hasActiveFilters({ q, date, region }: UpcomingGroupFilters): boolean {
  // 👇 q ko check mein add kiya
  return q !== '' || date !== '' || region !== '';
}