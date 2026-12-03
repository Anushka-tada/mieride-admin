// src/components/directory/driver-directory/hooks/use-driver-directory.ts
import { keepPreviousData, queryOptions } from '@tanstack/react-query';
import { getDrivers } from '../apis/driver-directory.api';
import { DRIVER_DIRECTORY_QUERY_KEYS } from '../config/driver-directory.config';
import type { DriverFilters } from '@/types/driver-directory.types';

export function driversQuery(filters: DriverFilters) {
  return queryOptions({
    queryKey: DRIVER_DIRECTORY_QUERY_KEYS.list({ ...filters }),
    queryFn: ({ signal }) => getDrivers(filters, signal),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
  });
}