import { http } from '@/apis/client';
import type { DriverAvailability, DriverAvailabilityFilters } from '@/types/driver-availability.types';
import { DRIVER_AVAILABILITY_PAGE_SIZE } from '../config/driver-availability.config';

interface AvailabilityListResponse {
  data: DriverAvailability[];
  meta: { page: number; perPage: number; total: number; };
}

export async function getDriverAvailabilities(filters: DriverAvailabilityFilters, signal?: AbortSignal) {
  const params = new URLSearchParams({
    page: String(filters.page),
    per_page: String(DRIVER_AVAILABILITY_PAGE_SIZE),
  });
  if (filters.timeSlot !== 'all') params.set('time_slot', filters.timeSlot);

  const { data: body } = await http.get<AvailabilityListResponse>(
    `/admin/driver-availabilities?${params.toString()}`,
    { signal },
  );

  return {
    items: body.data,
    page: body.meta.page,
    perPage: body.meta.perPage,
    total: body.meta.total,
    lastPage: Math.max(Math.ceil(body.meta.total / body.meta.perPage), 1),
  };
}

export async function deleteDriverAvailability(id: string, signal?: AbortSignal) {
  await http.delete(`/admin/driver-availabilities/${id}`, { signal });
}