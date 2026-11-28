// src/components/directory/apis/directory.api.ts
import { http } from '@/apis/client';
import type { UserAnalytics, User, UserFilters } from '@/types/directory.types';
import { DIRECTORY_PAGE_SIZE } from '../config/directory.config';

export async function getAnalytics(signal?: AbortSignal) {
  const { data: body } = await http.get<{ data: UserAnalytics }>('/admin/users/analytics', { signal });
  return body.data;
}

export async function getUsers(filters: UserFilters, signal?: AbortSignal) {
  const params = new URLSearchParams({
    page: String(filters.page),
    per_page: String(DIRECTORY_PAGE_SIZE),
  });
  if (filters.search) params.set('q', filters.search);
  if (filters.device) params.set('device', filters.device);

  const { data: body } = await http.get<{
    data: User[];
    meta: { page: number; perPage: number; total: number; lastPage: number };
  }>(`/admin/users?${params.toString()}`, { signal });
  
  return body; 
}

export async function adjustUserFunds(
  userId: string | number,
  payload: { amount: string; reason?: string; notify?: boolean },
  signal?: AbortSignal
) {
  const { data: body } = await http.post<{ message: string }>(
    `/admin/users/${userId}/adjust-funds`,
    payload,
    { signal }
  );
  return body;
}

// 👇 Naya function Ride History fetch karne ke liye
export async function getUserRides(userId: string | number, signal?: AbortSignal) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: body } = await http.get<{ data: any[] }>( 
    `/admin/users/${userId}/rides`,
    { signal }
  );
  return body.data;
}