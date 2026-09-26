import { createBrowserRouter } from 'react-router';

import { createRoutes } from './routes';

/** The app's router. The route tree lives in routes.ts, so tests can mount it in a memory router. */
export const router = createBrowserRouter(createRoutes());
