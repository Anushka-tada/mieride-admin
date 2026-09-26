import { delay, http, HttpResponse } from 'msw';

import { authError } from './auth.handlers';
import { apiUrl } from './utils';

/** Mock of GET /admin/provinces (Laravel `list-province`): id, name, hst_percent as DECIMAL text. */
const PROVINCES = [
  { id: 6, name: 'British Columbia', hst_percent: '12.0000000' },
  { id: 5, name: 'Alberta', hst_percent: '5.0000000' },
  { id: 4, name: 'Ontario', hst_percent: '13.0000000' },
];

export const provinceHandlers = [
  http.get(apiUrl('/admin/provinces'), async ({ request }) => {
    await delay();
    return (
      authError(request) ??
      HttpResponse.json({
        message: 'Provinces retrieved successfully',
        status: 'success',
        statusCode: '200',
        data: PROVINCES,
      })
    );
  }),
];
