// src/mocks/out-of-area.handlers.ts
import { http, HttpResponse } from 'msw';
import { OUT_OF_AREA_RECORDS, OUT_OF_AREA_SUMMARY } from './fixtures/out-of-area';

export const outOfAreaHandlers = [
  http.get('*/admin/out-of-area', ({ request }) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const perPage = parseInt(url.searchParams.get('per_page') || '10', 10);
  
    const filtered = [...OUT_OF_AREA_RECORDS];
    
    // (Optional) Filter by route if your backend does this
    // if (route) {
    //   filtered = filtered.filter(r => r.requestedRoute === route);
    // }

    const total = filtered.length;
    const startIndex = (page - 1) * perPage;
    const paginated = filtered.slice(startIndex, startIndex + perPage);

    return HttpResponse.json({
      data: paginated,
      summary: OUT_OF_AREA_SUMMARY,
      meta: { page, perPage, total },
    });
  }),
];