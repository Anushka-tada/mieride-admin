// src/components/bookings/assigned/hooks/use-assigned-filters.ts
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';

import type { AssignedFilterChange, AssignedFilters } from '@/types/assigned.types';
import { ASSIGNED_PAGE_SIZE } from '../config/assigned.config';

function filtersFromParams(params: URLSearchParams): AssignedFilters {
  const page = Number(params.get('page') ?? 1);
  const region = (params.get('region') ?? '') as AssignedFilters['region'];
  const q = params.get('q') ?? '';
  
  // 👇 Naye params add kiye
  const category = params.get('category') ?? '';
  const ride_type = params.get('ride_type') ?? '';

  return {
    page: Number.isFinite(page) && page > 0 ? page : 1,
    perPage: ASSIGNED_PAGE_SIZE,
    region,
    q,
    category,    
    ride_type,    
  };
}

function paramsWithChange(
  current: URLSearchParams,
  change: AssignedFilterChange,
): URLSearchParams {
  const next = new URLSearchParams(current);

  if (change.page !== undefined) {
    next.set('page', String(change.page));
  }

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

 
  if (change.category !== undefined) {
    if (change.category) next.set('category', change.category);
    else next.delete('category');
    next.set('page', '1');
  }

  
  if (change.ride_type !== undefined) {
    if (change.ride_type) next.set('ride_type', change.ride_type);
    else next.delete('ride_type');
    next.set('page', '1');
  }

  return next;
}

export function useAssignedFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => filtersFromParams(searchParams), [searchParams]);

  const setFilters = useCallback(
    (change: AssignedFilterChange) =>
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
    hasActiveFilters: filters.region !== '' || filters.q !== '' || filters.category !== '' || filters.ride_type !== '',
  };
}