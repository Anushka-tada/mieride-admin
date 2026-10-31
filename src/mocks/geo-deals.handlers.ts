// src/mocks/geo-deals.handlers.ts
import { http, HttpResponse } from 'msw';
import { GEO_DEALS_FIXTURE } from './fixtures/geo-deals';

export const geoDealsHandlers = [
  // 1. GET All Geo Deals (List view ke liye)
  http.get('*/admin/geo-deals', ({ request }) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const perPage = parseInt(url.searchParams.get('per_page') || '10', 10);
    const status = url.searchParams.get('status');
    const query = url.searchParams.get('q')?.toLowerCase();

    const summary = {
      total: GEO_DEALS_FIXTURE.length,
      active: GEO_DEALS_FIXTURE.filter((d) => d.status === 'Active').length,
      paused: GEO_DEALS_FIXTURE.filter((d) => d.status === 'Paused').length,
      expired: GEO_DEALS_FIXTURE.filter((d) => d.status === 'Expired').length,
    };

    let filteredDeals = [...GEO_DEALS_FIXTURE];
    if (query) {
      filteredDeals = filteredDeals.filter(
        (deal) =>
          deal.name.toLowerCase().includes(query) ||
          deal.lockedAddress.toLowerCase().includes(query)
      );
    }
    if (status && status !== 'All') {
      filteredDeals = filteredDeals.filter((deal) => deal.status === status);
    }

    const total = filteredDeals.length;
    const startIndex = (page - 1) * perPage;
    const paginatedDeals = filteredDeals.slice(startIndex, startIndex + perPage);

    return HttpResponse.json({
      data: paginatedDeals,
      meta: { page, perPage, total, summary },
    });
  }),

  // 👇 2. GET Single Geo Deal by ID (View/Edit page ke liye)
  http.get('*/admin/geo-deals/:id', ({ params }) => {
    const { id } = params;
    const deal = GEO_DEALS_FIXTURE.find((d) => d.id === id);

    if (!deal) {
      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json({
      data: deal,
      status: 'success',
    });
  }),
];