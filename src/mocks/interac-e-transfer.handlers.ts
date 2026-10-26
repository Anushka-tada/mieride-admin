import { http, HttpResponse } from 'msw';
import type { ApiEnvelope } from '@/apis/client';
import type { InteracRequest } from '@/types/interac-e-transfer.types';
import { INTERAC_REQUESTS_FIXTURE, INTERAC_HISTORY_FIXTURE } from './fixtures/interac-e-transfer';
import { apiUrl } from './utils';

export const interacETransferHandlers = [
  http.get(apiUrl('/admin/payments/interac/requests'), () => {
    return HttpResponse.json<ApiEnvelope<InteracRequest[]>>({ data: INTERAC_REQUESTS_FIXTURE });
  }),
  
  http.get(apiUrl('/admin/payments/interac/history'), () => {
    return HttpResponse.json<ApiEnvelope<InteracRequest[]>>({ data: INTERAC_HISTORY_FIXTURE });
  }),

  // Optional: Accept/Reject ke liye mock (agar UI me test karna ho)
  http.post(apiUrl('/admin/payments/interac/action'), async () => {
   
    return HttpResponse.json<ApiEnvelope<null>>({ data: null });
  }),
];