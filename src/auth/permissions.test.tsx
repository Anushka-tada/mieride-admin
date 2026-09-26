import { render, screen } from '@testing-library/react';
import {
  createMemoryRouter,
  isRouteErrorResponse,
  Outlet,
  RouterProvider,
  useRouteError,
} from 'react-router';
import { describe, expect, it } from 'vitest';

import type { AdminPermission, Session } from './auth.types';
import { hasPermission, requirePermission } from './permissions';
import { useSessionStore } from './session-store';

function sessionWith(permissionNames: string[], isSuperadmin = false): Session {
  const permissions = permissionNames.map((permission_name, index): AdminPermission => ({
    permission_id: index + 1,
    permission_name,
    display_name: null,
    group: null,
    level: 1,
    sort_order: index,
  }));
  return { token: 't', admin: {} as Session['admin'], isSuperadmin, permissions };
}

describe('hasPermission', () => {
  it('is true only for a permission the admin holds', () => {
    const session = sessionWith(['drivers.manage.view']);
    expect(hasPermission(session, 'drivers.manage.view')).toBe(true);
    expect(hasPermission(session, 'drivers.manage.delete')).toBe(false);
  });

  it('grants a superadmin everything and a signed-out visitor nothing', () => {
    expect(hasPermission(sessionWith([], true), 'anything.at.all')).toBe(true);
    expect(hasPermission(null, 'drivers.manage.view')).toBe(false);
  });
});

describe('requirePermission', () => {
  // The app's shape: root boundary → lazily loaded layout → boundary inside the layout → page.
  function renderGuardedRoute() {
    const router = createMemoryRouter(
      [
        {
          ErrorBoundary: () => <p>Root error screen</p>,
          HydrateFallback: () => null,
          children: [
            {
              lazy: {
                Component: async () =>
                  function Layout() {
                    return (
                      <main>
                        <nav>Sidebar</nav>
                        <Outlet />
                      </main>
                    );
                  },
              },
              children: [
                {
                  ErrorBoundary: () => {
                    const error = useRouteError();
                    return <p>{isRouteErrorResponse(error) ? `Error ${error.status}` : 'Other error'}</p>;
                  },
                  children: [
                    {
                      path: '/secret',
                      middleware: [requirePermission('drivers.manage.delete')],
                      Component: () => <p>Secret page</p>,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
      { initialEntries: ['/secret'] },
    );
    render(<RouterProvider router={router} />);
  }

  it('renders the page for an admin who holds the permission', async () => {
    useSessionStore.setState({ session: sessionWith(['drivers.manage.delete']) });
    renderGuardedRoute();
    expect(await screen.findByText('Secret page')).toBeInTheDocument();
  });

  it('shows a 403 inside the layout for an admin who does not', async () => {
    useSessionStore.setState({ session: sessionWith(['drivers.manage.view']) });
    renderGuardedRoute();
    expect(await screen.findByText('Error 403')).toBeInTheDocument();
    expect(screen.getByText('Sidebar')).toBeInTheDocument();
  });

  it('lets a signed-out visitor through, so the auth guard can redirect them', async () => {
    renderGuardedRoute();
    expect(await screen.findByText('Secret page')).toBeInTheDocument();
  });
});
