import type { CurrentGroupFilterChange, CurrentGroupFilters } from '../../../bookings.types';
import {
  CURRENT_GROUP_PAGE_SIZE,
  CURRENT_GROUP_PARAMS as PARAM,
} from '../config/current-group.config';



/** The filters in a URL's query string. A missing or invalid value falls back to its default. */
export function filtersFromParams(params: URLSearchParams): CurrentGroupFilters {
  const page = Number(params.get(PARAM.page));
  const date = params.get(PARAM.date) ?? '';
  const region = params.get(PARAM.region);
  const q = params.get(PARAM.q) ?? ''; 
  return {
    page: Number.isInteger(page) && page > 0 ? page : 1,
    perPage: CURRENT_GROUP_PAGE_SIZE,
    date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : '',
 region: region ?? '',
  category: params.get('category') || '',    
    ride_type: params.get('ride_type') || '',   
    q,
  };
}

/**
 * The query string after a change. Defaults stay out of the URL, and any change other than the page
 * starts again from page 1.
 */
export function paramsWithChange(
  current: URLSearchParams,
  change: CurrentGroupFilterChange,
): URLSearchParams {
  const next = new URLSearchParams(current);
  for (const key of Object.keys(change) as (keyof CurrentGroupFilterChange)[]) {
    const value = change[key];
    if (value === undefined || value === '' || (key === 'page' && value === 1)) next.delete(PARAM[key]);
    else next.set(PARAM[key], String(value));
  }
  if (change.page === undefined) next.delete(PARAM.page);
  return next;
}

export function hasActiveFilters({ date, region, q, category, ride_type }: CurrentGroupFilters): boolean {
  return date !== '' || region !== '' || q !== '' || category !== '' || ride_type !== '';
}
