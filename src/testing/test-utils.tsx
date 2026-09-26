import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider, type RouteObject } from 'react-router';
import { Toaster } from 'sonner';

import type { Session } from '@/auth';
import { useSessionStore } from '@/auth/session-store';
import { TooltipProvider } from '@/components/common/ui/tooltip';
import { createQueryClient } from '@/config/query-client';

interface RenderRouteOptions {
  /** The URL the test starts on. Defaults to the first route's path. */
  initialEntry?: string;
  /** Sign an admin in before rendering. */
  session?: Session;
}

/**
 * Renders routes the way the app does — router, React Query (same defaults, no retries), tooltips and
 * toasts —
 * so a test can drive a whole page:
 *
 *   const { user } = renderRoutes([{ path: paths.drivers, Component: DriverListPage }]);
 *   await user.click(await screen.findByRole('button', { name: 'Next page' }));
 */
export function renderRoutes(routes: RouteObject[], { initialEntry, session }: RenderRouteOptions = {}) {
  if (session) useSessionStore.setState({ session });

  const queryClient = createQueryClient();
  queryClient.setDefaultOptions({
    ...queryClient.getDefaultOptions(),
    queries: { ...queryClient.getDefaultOptions().queries, retry: false },
  });

  const router = createMemoryRouter(routes, { initialEntries: [initialEntry ?? routes[0]?.path ?? '/'] });
  const user = userEvent.setup();

  const view = render(
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <RouterProvider router={router} />
      </TooltipProvider>
      <Toaster />
    </QueryClientProvider>,
  );

  return { ...view, user, router, queryClient };
}
