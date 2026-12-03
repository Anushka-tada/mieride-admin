// src/components/directory/driver-directory/apis/driver-directory.api.ts

import { http } from '@/apis/client';
import type { Driver, DriverFilters } from '@/types/driver-directory.types';
import { DRIVER_DIRECTORY_PAGE_SIZE } from '../config/driver-directory.config';

export async function getDrivers(filters: DriverFilters, signal?: AbortSignal) {
  const params = new URLSearchParams({
    page: String(filters.page),
    per_page: String(DRIVER_DIRECTORY_PAGE_SIZE),
  });
  if (filters.search) params.set('q', filters.search);

  const { data: body } = await http.get<{
    data: Driver[];
    meta: { page: number; perPage: number; total: number; lastPage: number };
  }>(`/admin/drivers?${params.toString()}`, { signal });
  
  return body;
}

// 👇 Naya API: Single Driver Details (Agar future me zarurat pade)
export async function getDriverById(driverId: string | number, signal?: AbortSignal) {
  const { data: body } = await http.get<{ data: Driver }>(
    `/admin/drivers/${driverId}`,
    { signal }
  );
  return body.data;
}

// 👇 Naya API: Adjust Driver Funds (Funds dialog ke liye)
export async function adjustDriverFunds(
  driverId: string | number,
  payload: { amount: string; reason?: string; notify?: boolean },
  signal?: AbortSignal
) {
  const { data: body } = await http.post<{ message: string }>(
    `/admin/drivers/${driverId}/adjust-funds`,
    payload,
    { signal }
  );
  return body;
}