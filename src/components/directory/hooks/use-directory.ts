// src/components/directory/hooks/use-directory.ts
import { queryOptions, keepPreviousData } from '@tanstack/react-query';
import { getAnalytics, getUsers, getUserRides } from '../apis/directory.api'; 
import { DIRECTORY_QUERY_KEYS } from '../config/directory.config';
import type { UserFilters } from '@/types/directory.types';

export function userAnalyticsQuery() {
  return queryOptions({
    queryKey: DIRECTORY_QUERY_KEYS.analytics(),
    queryFn: ({ signal }) => getAnalytics(signal),
    staleTime: 5 * 60 * 1000,
  });
}

export function usersQuery(filters: UserFilters) {
  return queryOptions({
    queryKey: DIRECTORY_QUERY_KEYS.users({ ...filters }),
    queryFn: ({ signal }) => getUsers(filters, signal),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
  });
}


export function userRidesQuery(userId: string | number) {
  return queryOptions({
    queryKey: [...DIRECTORY_QUERY_KEYS.users({ page: 1 }), 'rides', userId], 
    queryFn: ({ signal }) => getUserRides(userId, signal),
    staleTime: 5 * 60 * 1000,
  });
}