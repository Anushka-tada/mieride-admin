// src/mocks/geo-deals.handlers.ts
import { http, HttpResponse } from 'msw';
import { GEO_DEALS_FIXTURE, GEO_DEAL_DETAIL_FIXTURE, CORRIDORS_FIXTURE, CITIES_FIXTURE } from './fixtures/geo-deals';

export const geoDealsHandlers = [
  // 1. GET All Geo Deals (List view)
  http.get('*/admin/geo-deals', ({ request }) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const perPage = parseInt(url.searchParams.get('per_page') || '10', 10);
    const status = url.searchParams.get('status');
    const query = url.searchParams.get('q')?.toLowerCase();

    const summary = {
      total: GEO_DEALS_FIXTURE.length,
      active: GEO_DEALS_FIXTURE.filter((d) => d.status === 'active').length,
      paused: GEO_DEALS_FIXTURE.filter((d) => d.status === 'paused').length,
      expired: GEO_DEALS_FIXTURE.filter((d) => d.status === 'expired').length,
    };

    let filteredDeals = [...GEO_DEALS_FIXTURE];
    
    if (query) {
      filteredDeals = filteredDeals.filter(
        (deal) =>
          deal.title.toLowerCase().includes(query) ||
          deal.location.toLowerCase().includes(query)
      );
    }
    if (status && status !== 'All') {
      filteredDeals = filteredDeals.filter((deal) => deal.status === status.toLowerCase());
    }

    const total = filteredDeals.length;
    const startIndex = (page - 1) * perPage;
    const paginatedDeals = filteredDeals.slice(startIndex, startIndex + perPage);

    return HttpResponse.json({
      data: paginatedDeals,
      meta: { page, perPage, total, summary },
    });
  }),

  // 2. GET Single Geo Deal by ID (View/Edit page)
  http.get('*/admin/geo-deals/:id', ({ params }) => {
    const { id } = params;
    
    // Agar mock ID match karta hai toh detail return karo
    if (String(GEO_DEAL_DETAIL_FIXTURE.id) === id) {
      return HttpResponse.json({
        data: GEO_DEAL_DETAIL_FIXTURE,
        status: 'success',
      });
    }

    // Fallback: Agar koi aur ID ho toh list se pick karke return karo
    const deal = GEO_DEALS_FIXTURE.find((d) => String(d.id) === id);
    if (deal) {
      return HttpResponse.json({
        data: { ...GEO_DEAL_DETAIL_FIXTURE, ...deal }, // Merge fallback
        status: 'success',
      });
    }

    return new HttpResponse(null, { status: 404 });
  }),

  // 3. GET Corridors (For Step 3 Dropdown)
  http.get('*/admin/corridors', () => {
    return HttpResponse.json({
      data: CORRIDORS_FIXTURE,
      meta: { page: 1, perPage: 10, total: CORRIDORS_FIXTURE.length },
    });
  }),

  // 4. GET Cities (For Step 2 Address Picker Search)
  http.get('*/admin/cities', ({ request }) => {
    const url = new URL(request.url);
    const q = url.searchParams.get('q')?.toLowerCase() || '';

    const filteredCities = CITIES_FIXTURE.filter(city => 
      city.name.toLowerCase().includes(q)
    );

    return HttpResponse.json({
      data: filteredCities,
      meta: { page: 1, perPage: 10, total: filteredCities.length },
    });
  }),

  // 5. POST Publish (Mock Success)
  http.post('*/admin/geo-deals/publish', async () => {
    // Real API ki tarah 201 Created return karega
    return HttpResponse.json({
      message: 'Success',
      status: 'success',
      statusCode: '200',
      data: GEO_DEALS_FIXTURE[0], // Mock response
    }, { status: 201 });
  }),

  // 6. PATCH Update (Mock Success)
  http.patch('*/admin/geo-deals/:id', async () => {
    return HttpResponse.json({
      message: 'Success',
      status: 'success',
      data: GEO_DEALS_FIXTURE[0], // Mock response
    });
  }),
];