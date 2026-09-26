import type { RequestHandler } from 'msw';

import { authHandlers } from './auth.handlers';
import { bookingHandlers } from './bookings.handlers';
import { provinceHandlers } from './provinces.handlers';

/**
 * Every mock API handler. They answer in the browser when VITE_API_MOCKING=enabled, and in tests.
 *
 * The mocks imitate the backend, so they are grouped like the backend's endpoints, one file per
 * resource (not per page). To mock an endpoint that isn't ready: add `<resource>.handlers.ts` here,
 * answer with exactly the body the real API will send, and list its handlers below.
 */
export const handlers: RequestHandler[] = [...authHandlers, ...bookingHandlers, ...provinceHandlers];
