import { http, HttpResponse } from 'msw';
import type { RawInteracResponse, RawInteracRequest } from '@/types/interac-e-transfer.types';
import { apiUrl } from './utils';

const mockData: RawInteracRequest[] = Array.from({ length: 10 }).map((_, i) => ({
  id: 451 - i,
  rider_name: 'John Doe',
  rider_unique_id: 'MIEUR00001',
  requested_at: new Date(2026, 9, 24, 15, 40).toISOString(),
  amount: ['50.00', '100.00', '150.00'][i % 3] || '50.00',
  receipt_url: null,
  state: i % 3 === 0 ? 'rejected' : i % 3 === 1 ? 'approved' : 'pending',
  reviewed_at: i % 3 === 0 ? new Date(2026, 9, 24, 16, 0).toISOString() : null,
  reviewed_by_name: i % 3 === 0 ? 'Admin' : null,
  review_note: i % 3 === 0 ? 'Your payment.' : null,
}));

export const interacETransferHandlers = [
  http.get(apiUrl('/admin/wallet-top-ups'), ({ request }) => {
    const url = new URL(request.url);
    const state = url.searchParams.get('state') || 'pending';
    
    const filtered = mockData.filter(item => state === 'all' ? true : item.state === state);

    return HttpResponse.json<RawInteracResponse>({
      data: {
        items: filtered,
        total: filtered.length,
        page: 1,
        limit: 10,
      },
    });
  }),

  http.post(apiUrl('/admin/wallet-top-ups/:id/approve'), () => {
    return new HttpResponse(null, { status: 204 });
  }),

  http.post(apiUrl('/admin/wallet-top-ups/:id/reject'), () => {
    return new HttpResponse(null, { status: 204 });
  }),
];