// src/mocks/driver-settings.handlers.ts
import { http, HttpResponse } from 'msw';

import type { ApiEnvelope } from '@/apis/client';
import type { DriverSettings } from '@/types/driver-settings.types';

import { DRIVER_SETTINGS_FIXTURE } from './fixtures/driver-settings';
import { apiUrl } from './utils';

let settings: DriverSettings = structuredClone(DRIVER_SETTINGS_FIXTURE);

export const driverSettingsHandlers = [
  http.get(apiUrl('/admin/driver-settings'), () => {
    return HttpResponse.json<ApiEnvelope<DriverSettings>>({ data: settings });
  }),

  http.put(apiUrl('/admin/driver-settings'), async ({ request }) => {
    const payload = (await request.json()) as DriverSettings;
    settings = { ...payload };
    return HttpResponse.json<ApiEnvelope<DriverSettings>>({ data: settings });
  }),
];

export function resetDriverSettingsMocks() {
  settings = structuredClone(DRIVER_SETTINGS_FIXTURE);
}