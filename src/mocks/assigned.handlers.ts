// src/mocks/assigned.handlers.ts
import { delay, http, HttpResponse } from 'msw';

import { authError } from './auth.handlers';
import { generateAssignedGroups } from './fixtures/assigned';
import { apiUrl } from './utils';

let groups = generateAssignedGroups();

export const assignedHandlers = [
  http.post(apiUrl('/admin/groups/assigned'), async ({ request }) => {
    await delay();
    const authFailure = authError(request);
    if (authFailure) return authFailure;

    return HttpResponse.json({
      message: 'Assigned groups fetched successfully',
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

export function resetAssignedMocks() {
  groups = generateAssignedGroups();
}