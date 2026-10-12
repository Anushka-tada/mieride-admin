// src/components/bookings/hooks/use-route-filters.ts
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';

import type { RouteFilters } from '@/types/ride-routes.types';

/**
 * The search, the region and the page, kept in the URL.
 *
 * They survive a reload, can be shared as a link, and Back returns to the previous page of
 * results. One hook for every tab: the three controls are the same on all of them, and a tab
 * change resets the page because page 3 of Manual means nothing in Completed.
 */
export function useRouteFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo<RouteFilters>(
    () => ({
      page: Math.max(1, Number(searchParams.get('page')) || 1),
      q: searchParams.get('q') ?? '',
      region: searchParams.get('region') ?? '',
    }),
    [searchParams],
  );

  const setFilters = useCallback(
    (change: Partial<RouteFilters>) =>
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current);
          for (const [key, value] of Object.entries(change)) {
            if (value === '' || value === undefined) next.delete(key);
            else next.set(key, String(value));
          }
          // Changing a filter puts you back on page 1: page 7 of a narrower result set is usually
          // empty, and an empty screen reads as "nothing matched" rather than "wrong page".
          if (change.page === undefined) next.delete('page');
          return next;
        },
        { replace: change.page === undefined },
      ),
    [setSearchParams],
  );

  const resetFilters = useCallback(() => setSearchParams({}, { replace: true }), [setSearchParams]);

  return {
    filters,
    setFilters,
    resetFilters,
    hasActiveFilters: filters.q !== '' || filters.region !== '',
  };
}
