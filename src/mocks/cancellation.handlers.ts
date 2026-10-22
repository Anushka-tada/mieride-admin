// src/mocks/cancellation.handlers.ts
import { http, HttpResponse } from 'msw';
import type { ApiEnvelope } from '@/apis/client';
import type { CancellationSettings } from '@/types/cancellation.types';
import { CANCELLATION_SETTINGS_FIXTURE } from './fixtures/cancellation';
import { apiUrl } from './utils';

let settings: CancellationSettings = structuredClone(CANCELLATION_SETTINGS_FIXTURE);

// 1. Type define karein API ke response structure ke liye
export interface CancellationApiResponseData {
  allow_rider_cancel: boolean;
  allow_driver_cancel: boolean;
  cancellation_fee: string;
  free_cancellation_time_minutes: number;
  no_show_fee: string;
}

// Convert Frontend (camelCase) to Backend (snake_case)
function toApiResponse(data: CancellationSettings): CancellationApiResponseData {
  return {
    allow_rider_cancel: data.allowRiderCancel,
    allow_driver_cancel: data.allowDriverCancel,
    cancellation_fee: String(data.cancellationFee),
    free_cancellation_time_minutes: data.freeCancellationTimeMinutes,
    no_show_fee: String(data.noShowFee),
  };
}

// Convert Backend (snake_case) to Frontend (camelCase) for saving in mock state
function fromApiPayload(payload: CancellationApiResponseData): CancellationSettings {
  return {
    allowRiderCancel: payload.allow_rider_cancel,
    allowDriverCancel: payload.allow_driver_cancel,
    cancellationFee: Number(payload.cancellation_fee),
    freeCancellationTimeMinutes: payload.free_cancellation_time_minutes,
    noShowFee: Number(payload.no_show_fee),
  };
}

export const cancellationHandlers = [
  http.get(apiUrl('/admin/cancellation-settings'), () => {
    // Yahan <any> hata kar apna interface use kiya
    return HttpResponse.json<ApiEnvelope<CancellationApiResponseData>>({ 
      data: toApiResponse(settings) 
    });
  }),

  http.patch(apiUrl('/admin/cancellation-settings'), async ({ request }) => {
    // Yahan bhi `as any` hata diya
    const payload = (await request.json()) as CancellationApiResponseData;
    
    // Mock state ko update karein taaki refresh par naya data dikhe
    settings = fromApiPayload(payload);

    return HttpResponse.json<ApiEnvelope<CancellationApiResponseData>>({ 
      data: toApiResponse(settings) 
    });
  }),
];

export function resetCancellationMocks() {
  settings = structuredClone(CANCELLATION_SETTINGS_FIXTURE);
}