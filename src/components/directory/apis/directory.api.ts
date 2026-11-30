/* eslint-disable @typescript-eslint/no-explicit-any */
// src/components/directory/apis/directory.api.ts
import { http } from '@/apis/client';
import type { UserAnalytics, UserFilters } from '@/types/directory.types';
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
  
  // Array jaise hi jayega: ["active", "inactive"]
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

export interface UserDetailsResponse {
  id: number;
  unique_id: string;
  first_name: string;
  last_name: string;
  gender: string;
  dob: string;
  image: string;
  email: string;
  country_code: string;
  contact: string;
  referral_code: string;
  device_type: 'android' | 'ios';
  status: string;
  status_key: string;
  joined_at: string;
  wallet_balance: string;
  activity: {
    last_app_open_at: string;
    last_ride_booked_at: string;
    last_ride_completed_at: string;
    last_wallet_top_up_at: string;
    last_notification_opened_at: string;
    total_rides: number;
    completed_rides: number;
    cancelled_rides: number;
    monthly_ride_count: number;
  };
  blocked_till? : number | null | string;
  status_reason? : string | null;
}

export async function getUserDetails(riderId: string | number, signal?: AbortSignal) {
  const { data: body } = await http.get<{ data: UserDetailsResponse }>(
    `/admin/riders/${riderId}/personal-details`,
    { signal, skipSuccessToast: true }
  );
  return body.data;
}

// funds and transactions

export interface WalletSummary {
  balance: string;
  currency: string;
  pending_top_up: { id: string; amount: string; requested_at: string } | null;
}

export interface WalletTransaction {
  id: string;
  kind: string;
  title: string;
  status: string;
  amount: string;          // signed: "-35.00"
  display_amount: string;  // "35.00"
  method: string;
  booking_reference: string | null;
  occurred_at: string;
  memo: string | null;
}

export interface WalletTransactionsResponse {
  items: WalletTransaction[];
  page: number;
  limit: number;
  has_more: boolean;
  total: number;
}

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

export type RideTab = 'all' | 'completed' | 'cancelled' | 'refunded' | 'no_show';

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

export interface AccountStatusPayload {
  status: string;
  blocked_till?: string;
  reason?: string;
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