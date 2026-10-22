import { http } from '@/apis/client';
import type { CancellationSettings } from '@/types/cancellation.types';

interface ApiResponse {
  data: {
    allow_rider_cancel: boolean;
    allow_driver_cancel: boolean;
    cancellation_fee: string | number;
    free_cancellation_time_minutes: number;
    no_show_fee: string | number;
  };
}

function toNumber(value: string | number | null | undefined, fallback = 0): number {
  if (value === null || value === undefined || value === '') return fallback;
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function fromResponse(body: ApiResponse): CancellationSettings {
  return {
    allowRiderCancel: body.data.allow_rider_cancel,
    allowDriverCancel: body.data.allow_driver_cancel,
    cancellationFee: toNumber(body.data.cancellation_fee),
    freeCancellationTimeMinutes: body.data.free_cancellation_time_minutes,
    noShowFee: toNumber(body.data.no_show_fee),
  };
}

export async function fetchCancellationSettings(signal?: AbortSignal): Promise<CancellationSettings> {
  const { data: body } = await http.get<ApiResponse>('/admin/cancellation-settings', { signal });
  return fromResponse(body);
}

export async function updateCancellationSettings(
  payload: CancellationSettings,
  signal?: AbortSignal,
): Promise<CancellationSettings> {
  const body = {
    allow_rider_cancel: payload.allowRiderCancel,
    allow_driver_cancel: payload.allowDriverCancel,
    cancellation_fee: String(payload.cancellationFee),
    free_cancellation_time_minutes: payload.freeCancellationTimeMinutes,
    no_show_fee: String(payload.noShowFee),
  };

  const { data: response } = await http.patch<ApiResponse>(
    '/admin/cancellation-settings',
    body,
    { signal },
  );
  return fromResponse(response);
}