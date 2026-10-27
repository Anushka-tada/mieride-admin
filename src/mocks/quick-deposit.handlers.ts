import { http, HttpResponse } from 'msw';
import type { RawQuickDepositResponse } from '@/types/quick-deposit.types';
import { QUICK_DEPOSITS_FIXTURE } from './fixtures/quick-deposit';
import { apiUrl } from './utils';

export const quickDepositHandlers = [
  http.post(apiUrl('/admin/card-top-ups/search'), () => {
    return HttpResponse.json<RawQuickDepositResponse>(QUICK_DEPOSITS_FIXTURE);
  }),
];