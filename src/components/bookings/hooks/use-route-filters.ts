// src/components/bookings/hooks/use-route-filters.ts
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';

import type { RouteFilters } from '@/types/ride-routes.types';

export function useRouteFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo<RouteFilters>(
    () => ({
      page: Math.max(1, Number(searchParams.get('page')) || 1),
      q: searchParams.get('q') ?? '',
      region: searchParams.get('region') ?? '',

      category: searchParams.get('category') ?? '',
      ride_type: searchParams.get('ride_type') ?? '',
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
    hasActiveFilters:
      filters.q !== '' ||
      filters.region !== '' ||
      filters.category !== '' ||
      filters.ride_type !== '',
  };
}