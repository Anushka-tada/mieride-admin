/* eslint-disable @typescript-eslint/no-explicit-any */
// src/components/directory/apis/directory.api.ts
import { http } from '@/apis/client';
import type {
  UserDetailsResponse,
  WalletSummary,
  WalletTransactionsResponse,
  RideTab,
  AccountStatusPayload,
  UserAnalytics,
  UserFilters,
} from '@/types/directory.types';
import { DIRECTORY_PAGE_SIZE } from '../config/directory.config';

export async function getAnalytics(signal?: AbortSignal) {
  const { data: body } = await http.get<{ data: UserAnalytics }>('/admin/users/analytics', { signal });
  return body.data;
}

// src/components/directory/apis/directory.api.ts

export async function getUsers(filters: UserFilters, signal?: AbortSignal) {
  const payload: Record<string, unknown> = {
    page: filters.page,
    per_page: DIRECTORY_PAGE_SIZE,
  };

  if (filters.search) payload.search_key = filters.search;
  if (filters.device) payload.device_type = filters.device;
  
 
  if (filters.status && filters.status.length > 0) {
    payload.status = filters.status;
  }

  const { data: body } = await http.post<any>('/admin/riders/directory', payload, { signal, skipSuccessToast: true });
  return body;
}


export async function adjustUserFunds(
  riderId: string | number,
  payload: { amount: string; reason: string },
  signal?: AbortSignal
) {
  const { data: body } = await http.post<{ message: string }>(
    `/admin/wallet-adjustments/rider/${riderId}`,
    payload,
    { signal }
  );
  return body;
}

export async function getUserRides(userId: string | number, signal?: AbortSignal) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: body } = await http.get<{ data: any[] }>( 
    `/admin/users/${userId}/rides`,
    { signal}
  );
  return body.data;
}



export async function getUserDetails(riderId: string | number, signal?: AbortSignal) {
  const { data: body } = await http.get<{ data: UserDetailsResponse }>(
    `/admin/riders/${riderId}/personal-details`,
    { signal, skipSuccessToast: true }
  );
  return body.data;
}

// funds and transactions

export async function getWalletSummary(riderId: string | number, signal?: AbortSignal) {
  const { data: body } = await http.get<{ data: WalletSummary }>(
    `/admin/riders/${riderId}/wallet/summary`,
    { signal }
  );
  return body.data;
}

export async function getWalletTransactions(
  riderId: string | number,
  params: { page: number; limit: number; filter: string; search?: string },
  signal?: AbortSignal
) {
  const { data: body } = await http.get<{ data: WalletTransactionsResponse }>(
    `/admin/riders/${riderId}/wallet/transactions`,
    {
      params: {
        page: params.page,
        limit: params.limit,
        filter: params.filter,
        ...(params.search ? { search: params.search } : {}),
      },
      signal,
    }
  );
  return body.data;
}

export async function getRiderRides(
  riderId: string | number,
  params: { page: number; limit: number; tab: RideTab; search?: string },
  signal?: AbortSignal
) {
  const { data: body } = await http.get<any>(`/admin/riders/${riderId}/ride-bookings`, {
    params: {
      page: params.page,
      limit: params.limit,
      tab: params.tab,
      ...(params.search ? { search: params.search } : {}),
    },
    signal,
    skipSuccessToast: true,
  });
 return body;
}

export async function getRideDetails(riderId: string | number, rideId: string, signal?: AbortSignal) {
  const { data: body } = await http.get<any>(
    `/admin/riders/${riderId}/ride-bookings/${rideId}/details`,
    { signal, skipSuccessToast: true }
  );
  return body.data;
}

export async function getRideReceipt(riderId: string | number, rideId: string, signal?: AbortSignal) {
  const { data: body } = await http.get<any>(
    `/admin/riders/${riderId}/ride-bookings/${rideId}/receipt`,
    { signal, skipSuccessToast: true }
  );
  return body.data;
}



export async function updateRiderAccountStatus(
  riderId: string | number,
  payload: AccountStatusPayload,
  signal?: AbortSignal
) {
  
  const form = new FormData();
  form.append('status', payload.status);
  if (payload.blocked_till) form.append('blocked_till', payload.blocked_till);
  if (payload.reason) form.append('reason', payload.reason);

  const { data: body } = await http.patch<{ message: string }>(
    `/admin/riders/${riderId}/account-status`,
    form,
    { signal }
  );
  return body;
}