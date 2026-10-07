// src/mocks/ride-categories.handlers.ts
import { http, HttpResponse } from 'msw';

import type { ApiEnvelope } from '@/apis/client';
import type {
  DisplayStatus,
  MaintenanceWindow,
  RideItem,
  StatusUpdatePayload,
} from '@/types/ride-categories.types';

import { RIDE_CATEGORIES_FIXTURE, RIDE_TYPES_FIXTURE } from './fixtures/ride-categories';
import { apiUrl } from './utils';

let services: RideItem[] = structuredClone(RIDE_CATEGORIES_FIXTURE);
let rides: RideItem[] = structuredClone(RIDE_TYPES_FIXTURE);

function deriveDisplayStatus(item: RideItem): DisplayStatus {
  if (item.status === 'active') return 'active';

  const win = item.maintenance;
  if (!win) return 'maintenance';

  const now = Date.now();
  const startMs = win.start ? new Date(win.start).getTime() : null;
  const endMs = new Date(win.end).getTime();

  if (endMs < now) return 'active';
  if (startMs !== null && startMs > now) return 'scheduled';
  return 'maintenance';
}

function applyStatus(item: RideItem, payload: StatusUpdatePayload): RideItem {
  const next: RideItem = {
    ...item,
    status: payload.status,
    maintenance: payload.maintenance as MaintenanceWindow | undefined,
  };
  next.display_status = deriveDisplayStatus(next);
  return next;
}

export const rideCategoryHandlers = [
  http.get(apiUrl('/admin/services'), () => {
    return HttpResponse.json<ApiEnvelope<RideItem[]>>({ data: services });
  }),

  http.get(apiUrl('/admin/rides'), () => {
    return HttpResponse.json<ApiEnvelope<RideItem[]>>({ data: rides });
  }),

  http.patch(apiUrl('/admin/services/:id/status'), async ({ params, request }) => {
    const id = Number(params.id);
    const payload = (await request.json()) as StatusUpdatePayload;

    const idx = services.findIndex((s) => s.id === id);
    if (idx === -1) {
      return HttpResponse.json(
        { error: { code: 'NOT_FOUND', message: 'Service not found.' } },
        { status: 404 },
      );
    }

    const updated = applyStatus(services[idx]!, payload);
    services = services.map((s) => (s.id === id ? updated : s));
    return HttpResponse.json<ApiEnvelope<RideItem>>({ data: updated });
  }),

  http.patch(apiUrl('/admin/rides/:id/status'), async ({ params, request }) => {
    const id = Number(params.id);
    const payload = (await request.json()) as StatusUpdatePayload;

    const idx = rides.findIndex((r) => r.id === id);
    if (idx === -1) {
      return HttpResponse.json(
        { error: { code: 'NOT_FOUND', message: 'Ride not found.' } },
        { status: 404 },
      );
    }

    const updated = applyStatus(rides[idx]!, payload);
    rides = rides.map((r) => (r.id === id ? updated : r));
    return HttpResponse.json<ApiEnvelope<RideItem>>({ data: updated });
  }),
];

export function resetRideCategoryMocks() {
  services = structuredClone(RIDE_CATEGORIES_FIXTURE);
  rides = structuredClone(RIDE_TYPES_FIXTURE);
}