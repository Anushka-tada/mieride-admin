// src/components/directory/hooks/use-directory.ts
import { queryOptions,  } from '@tanstack/react-query';
import {
  getAnalytics,
  getUsers,
  getUserRides,
  getUserDetails,
  getWalletSummary,
  getWalletTransactions,
  getRideDetails,
  getRiderRides,
 
} from '../apis/directory.api';
import { type RideTab} from '@/types/directory.types';
import { DIRECTORY_QUERY_KEYS } from '../config/directory.config';
import type { UserFilters } from '@/types/directory.types';

export function userAnalyticsQuery() {
  return queryOptions({
    queryKey: DIRECTORY_QUERY_KEYS.analytics(),
    queryFn: ({ signal }) => getAnalytics(signal),
    staleTime: 5 * 60 * 1000,
  });
}

export const usersQuery = (filters: UserFilters) => ({
  queryKey: ['directory-users', filters],
  queryFn: ({ signal }: { signal?: AbortSignal }) => getUsers(filters, signal),
  
});


export function userRidesQuery(userId: string | number) {
  return queryOptions({
    queryKey: [...DIRECTORY_QUERY_KEYS.users({ page: 1 }), 'rides', userId], 
    queryFn: ({ signal }) => getUserRides(userId, signal),
    staleTime: 5 * 60 * 1000,
  });
}

export function userDetailsQuery(riderId: string | number) {
  return queryOptions({
    queryKey: ['user-details', riderId],
    queryFn: ({ signal }) => getUserDetails(riderId, signal),
    enabled: !!riderId,
  });
}

export function walletSummaryQuery(riderId: string | number) {
  return queryOptions({
    queryKey: ['wallet-summary', riderId],
    queryFn: ({ signal }) => getWalletSummary(riderId, signal),
    enabled: !!riderId,
  });
}

export function walletTransactionsQuery(
  riderId: string | number,
  params: { page: number; limit: number; filter: string; search?: string }
) {
  return queryOptions({
    queryKey: ['wallet-transactions', riderId, params],
    queryFn: ({ signal }) => getWalletTransactions(riderId, params, signal),
    // placeholderData: keepPreviousData, 
    enabled: !!riderId,
  });
}

export function riderRidesQuery(
  riderId: string | number,
  params: { page: number; limit: number; tab: RideTab; search?: string }
) {
  return queryOptions({
    queryKey: ['rider-rides', riderId, params],
    queryFn: ({ signal }) => getRiderRides(riderId, params, signal),
    // placeholderData: keepPreviousData,
    enabled: !!riderId,
  });
}

export function rideDetailsQuery(riderId: string | number, rideId: string | null) {
  return queryOptions({
    queryKey: ['ride-details', riderId, rideId],
    queryFn: ({ signal }) => getRideDetails(riderId, rideId as string, signal),
    enabled: !!riderId && !!rideId,
  });
}