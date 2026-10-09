// // src/components/bookings/hooks/use-current-group-filters.ts
// import { useCallback, useMemo } from 'react';
// import { useSearchParams } from 'react-router';

// import type { CurrentGroupFilterChange } from '../../../bookings.types';
// import { filtersFromParams, hasActiveFilters, paramsWithChange } from '../utils/current-group-params';

// /**
//  * The Current Group tab's filters and page, kept in the URL: they survive a reload, can be shared as
//  * a link, and Back returns to the previous page of results.
//  */
// export function useCurrentGroupFilters() {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const filters = useMemo(() => filtersFromParams(searchParams), [searchParams]);

//   const setFilters = useCallback(
//     (change: CurrentGroupFilterChange) =>
//       setSearchParams((current) => paramsWithChange(current, change), {
//         // A page change gets its own history entry, so Back goes to the previous page; filters replace.
//         replace: change.page === undefined,
//       }),
//     [setSearchParams],
//   );

//   const resetFilters = useCallback(() => setSearchParams({}, { replace: true }), [setSearchParams]);

//   return { filters, setFilters, resetFilters, hasActiveFilters: hasActiveFilters(filters) };
// }


// src/components/bookings/current-group/hooks/use-current-group-filters.ts
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';

import type { CurrentGroupFilterChange } from '@/types/current-group.types';

import { filtersFromParams, hasActiveFilters, paramsWithChange } from '../utils/current-group-params';

export function useCurrentGroupFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => filtersFromParams(searchParams), [searchParams]);

  const setFilters = useCallback(
    (change: CurrentGroupFilterChange) =>
      setSearchParams((current) => paramsWithChange(current, change), {
        replace: change.page === undefined,
      }),
    [setSearchParams],
  );

  const resetFilters = useCallback(() => setSearchParams({}, { replace: true }), [setSearchParams]);

  return { filters, setFilters, resetFilters, hasActiveFilters: hasActiveFilters(filters) };
}