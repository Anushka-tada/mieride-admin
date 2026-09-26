import { setupServer } from 'msw/node';

import { handlers } from './handlers';

/**
 * The same handlers for tests (Node). Started in src/testing/setup-tests.ts. Override one endpoint
 * for a single test with `server.use(http.get(apiUrl('/…'), () => …))`.
 */
export const server = setupServer(...handlers);
