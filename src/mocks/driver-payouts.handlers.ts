// src/mocks/driver-payouts.handlers.ts
import { http, HttpResponse } from 'msw';
import { WEEKLY_PAYOUTS_FIXTURE } from './fixtures/driver-payouts';

export const driverPayoutsHandlers = [
  http.get('*/admin/driver-payouts/weekly', ({ request }) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const perPage = parseInt(url.searchParams.get('per_page') || '10', 10);

    const total = WEEKLY_PAYOUTS_FIXTURE.length;
    const startIndex = (page - 1) * perPage;
    const paginated = WEEKLY_PAYOUTS_FIXTURE.slice(startIndex, startIndex + perPage);

    return HttpResponse.json({
      data: paginated,
      total_payout_amount: '1460.00', // Mocked total
      meta: { 
        page, 
        per_page: perPage, 
        total, 
        last_page: Math.ceil(total / perPage) 
      },
    });
  }),
];