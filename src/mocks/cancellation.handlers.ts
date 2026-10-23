import { http, HttpResponse } from 'msw';
import type { ApiEnvelope } from '@/apis/client';
import type { CancellationSettings } from '@/types/cancellation.types';
import { CANCELLATION_SETTINGS_FIXTURE } from './fixtures/cancellation';
import { apiUrl } from './utils';

let settings: CancellationSettings = structuredClone(CANCELLATION_SETTINGS_FIXTURE);

export const cancellationHandlers = [
  http.get(apiUrl('/admin/cancellation-settings'), () => {
    return HttpResponse.json<ApiEnvelope<CancellationSettings>>({ data: settings });
  }),

  http.patch(apiUrl('/admin/cancellation-settings'), async ({ request }) => {
    const payload = (await request.json()) as CancellationSettings;
    settings = { ...payload };
    return HttpResponse.json<ApiEnvelope<CancellationSettings>>({ data: settings });
  }),
];

export function resetCancellationMocks() {
  settings = structuredClone(CANCELLATION_SETTINGS_FIXTURE);
}