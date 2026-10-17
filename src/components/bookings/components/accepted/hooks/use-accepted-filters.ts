// src/components/bookings/accepted/hooks/use-accepted-filters.ts
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';

import type { AcceptedFilterChange, AcceptedFilters } from '@/types/accepted.types';
import { ACCEPTED_PAGE_SIZE } from '../config/accepted.config';

function filtersFromParams(params: URLSearchParams): AcceptedFilters {
  const page = Number(params.get('page') ?? 1);
  const region = (params.get('region') ?? '') as AcceptedFilters['region'];
   const q = params.get('q') ?? '';
  return {
    page: Number.isFinite(page) && page > 0 ? page : 1,
    perPage: ACCEPTED_PAGE_SIZE,
    region,
     q,
  };
}

function paramsWithChange(
  current: URLSearchParams,
  change: AcceptedFilterChange,
): URLSearchParams {
  const next = new URLSearchParams(current);
  if (change.page !== undefined) next.set('page', String(change.page));
  if (change.region !== undefined) {
    if (change.region) next.set('region', change.region);
    else next.delete('region');
    next.set('page', '1');
  }
   if (change.q !== undefined) {
    if (change.q) next.set('q', change.q);
    else next.delete('q');
    next.set('page', '1');
  }

  return next;
}

export function useAcceptedFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => filtersFromParams(searchParams), [searchParams]);

  const setFilters = useCallback(
    (change: AcceptedFilterChange) =>
      setSearchParams((current) => paramsWithChange(current, change), {
        replace: change.page === undefined,
      }),
    [setSearchParams],
  );

  const resetFilters = useCallback(() => setSearchParams({}, { replace: true }), [setSearchParams]);

  return {
    filters,
    setFilters,
    resetFilters,
      hasActiveFilters: filters.region !== '' || filters.q !== '',
  };
}