// src/components/operation/ride-categories/apis/ride-categories.api.ts
import { http, type ApiEnvelope } from '@/apis/client';
import type { RideItem, StatusUpdatePayload } from '@/types/ride-categories.types';


export async function fetchRideCategories(signal?: AbortSignal): Promise<RideItem[]> {
  const { data: body } = await http.get<ApiEnvelope<RideItem[]>>(
    '/admin/services',
    { signal },
  );
  return body.data;
}


export async function fetchRideTypes(signal?: AbortSignal): Promise<RideItem[]> {
  const { data: body } = await http.get<ApiEnvelope<RideItem[]>>(
    '/admin/rides',
    { signal },
  );
  return body.data;
}


export async function updateServiceStatus(
  id: number,
  payload: StatusUpdatePayload,
  signal?: AbortSignal,
): Promise<RideItem> {
  const { data: body } = await http.patch<ApiEnvelope<RideItem>>(
    `/admin/services/${id}/status`,
    payload,
    { signal },
  );
  return body.data;
}


export async function updateRideStatus(
  id: number,
  payload: StatusUpdatePayload,
  signal?: AbortSignal,
): Promise<RideItem> {
  const { data: body } = await http.patch<ApiEnvelope<RideItem>>(
    `/admin/rides/${id}/status`,
    payload,
    { signal },
  );
  return body.data;
}