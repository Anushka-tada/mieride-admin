// src/mocks/accepted.handlers.ts
import { delay, http, HttpResponse } from 'msw';

import { authError } from './auth.handlers';
import { generateAcceptedGroups } from './fixtures/accepted';
import { apiUrl } from './utils';

let groups = generateAcceptedGroups();

export const acceptedHandlers = [
  http.post(apiUrl('/admin/groups/accepted'), async ({ request }) => {
    await delay();
    const authFailure = authError(request);
    if (authFailure) return authFailure;

    return HttpResponse.json({
      message: 'Accepted groups fetched successfully',
      status: 'success',
      statusCode: '200',
      data: {
        current_page: 1,
        per_page: 10,
        total: groups.length,
        last_page: 1,
        has_more_pages: false,
        data: groups,
      },
    });
  }),
];

export function resetAcceptedMocks() {
  groups = generateAcceptedGroups();
}