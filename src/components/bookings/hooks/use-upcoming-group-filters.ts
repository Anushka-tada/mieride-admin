// src/components/bookings/upcoming-group/use-upcoming-group-filters.ts
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';

// Yahan type aur utils ka naam change karna padega (agli files me karenge)
import type { UpcomingGroupFilterChange } from '../bookings.types'; 
import { filtersFromParams, hasActiveFilters, paramsWithChange } from '../utils/upcomming-group-params';

/**
 * The Upcoming Group tab's filters and page, kept in the URL: they survive a reload, can be shared as
 * a link, and Back returns to the previous page of results.
 */
export function useUpcomingGroupFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => filtersFromParams(searchParams), [searchParams]);

  const setFilters = useCallback(
    (change: UpcomingGroupFilterChange) =>
      setSearchParams((current) => paramsWithChange(current, change), {
        // A page change gets its own history entry, so Back goes to the previous page; filters replace.
        replace: change.page === undefined,
      }),
    [setSearchParams],
  );

  const resetFilters = useCallback(() => setSearchParams({}, { replace: true }), [setSearchParams]);

  return { filters, setFilters, resetFilters, hasActiveFilters: hasActiveFilters(filters) };
}