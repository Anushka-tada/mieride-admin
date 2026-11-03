// src/mocks/directory.handlers.ts
import { http, HttpResponse } from 'msw';
import { ANALYTICS_FIXTURE, USERS_FIXTURE } from './fixtures/directory.fixtures';

export const directoryHandlers = [
  // 1. Analytics
  http.get('*/admin/users/analytics', () => {
    return HttpResponse.json({ data: ANALYTICS_FIXTURE });
  }),

  // 2. Users List
  http.get('*/admin/users', ({ request }) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const perPage = parseInt(url.searchParams.get('per_page') || '10', 10);
    const query = url.searchParams.get('q')?.toLowerCase();
    const device = url.searchParams.get('device');

    let filtered = [...USERS_FIXTURE];
    if (query) {
      filtered = filtered.filter(u => u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query));
    }
    if (device) {
      filtered = filtered.filter(u => u.device === device);
    }

    const total = filtered.length;
    const startIndex = (page - 1) * perPage;
    const paginated = filtered.slice(startIndex, startIndex + perPage);

    return HttpResponse.json({
      data: paginated,
      meta: { page, perPage, total, lastPage: Math.ceil(total / perPage) },
    });
  }),
];