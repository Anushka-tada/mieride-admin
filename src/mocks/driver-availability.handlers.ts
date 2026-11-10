// src/mocks/driver-availability.handlers.ts
import { http, HttpResponse } from 'msw';
import { DRIVER_AVAILABILITY_FIXTURE } from './fixtures/driver-availability';

export const driverAvailabilityHandlers = [
  // 1. GET List (Filters & Pagination ke saath)
  http.get('*/admin/driver-availabilities', ({ request }) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const perPage = parseInt(url.searchParams.get('per_page') || '10', 10);
 

    const filtered = [...DRIVER_AVAILABILITY_FIXTURE];

    const total = filtered.length;
    const startIndex = (page - 1) * perPage;
    const paginated = filtered.slice(startIndex, startIndex + perPage);

    return HttpResponse.json({
      data: paginated,
      meta: { 
        page, 
        perPage, 
        total,
      },
    });
  }),

  // 2. DELETE Availability
  http.delete('*/admin/driver-availabilities/:id', () => {
    return HttpResponse.json({ 
      message: 'Driver availability deleted successfully' 
    });
  }),
];