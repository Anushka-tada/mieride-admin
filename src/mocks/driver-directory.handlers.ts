// src/mocks/driver-directory.handlers.ts
import { http, HttpResponse } from 'msw';
import { DRIVERS_FIXTURE } from './fixtures/driver-directory.fixtures';

export const driverDirectoryHandlers = [
  http.get('*/admin/drivers', ({ request }) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const perPage = parseInt(url.searchParams.get('per_page') || '10', 10);
    const query = url.searchParams.get('q')?.toLowerCase();

    let filtered = [...DRIVERS_FIXTURE];
    if (query) {
      filtered = filtered.filter(d => d.name.toLowerCase().includes(query) || d.email.toLowerCase().includes(query));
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