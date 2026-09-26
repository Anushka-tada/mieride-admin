import { data, type MiddlewareFunction } from 'react-router';

import type { Session } from './auth.types';
import { useSessionStore } from './session-store';

/**
 * Whether the admin holds a permission: a name from the `permissions` table, such as
 * "drivers.manage.edit". A superadmin holds every permission.
 *
 * This decides what the panel SHOWS. The API makes its own authorization decisions, so a hidden
 * button is never the protection.
 */
export function hasPermission(session: Session | null, permission: string): boolean {
  if (!session) return false;
  if (session.isSuperadmin) return true;
  return session.permissions.some((granted) => granted.permission_name === permission);
}

/** `hasPermission` for the signed-in admin. */
export function usePermission(permission: string): boolean {
  return useSessionStore((state) => hasPermission(state.session, permission));
}

/**
 * Route middleware for a page that needs a permission:
 *
 *   { path: paths.driverNew, middleware: [requirePermission('drivers.manage.create')], lazy: … }
 *
 * An admin without it gets the nearest route ErrorBoundary with a 403 (check it with
 * `isRouteErrorResponse(error) && error.status === 403`). A signed-out visitor passes, so that
 * `RequireAuth` can send them to the login page instead.
 *
 * The check runs after `next()`: React Router then shows the 403 at the ErrorBoundary nearest the
 * page, inside the app layout. Thrown earlier, it would skip to the root boundary while the layout's
 * code is still loading. (So a route `loader` would run before the check; pages here load their data
 * with React Query instead.)
 */
export function requirePermission(permission: string): MiddlewareFunction {
  return async (_args, next) => {
    await next();
    const { session } = useSessionStore.getState();
    if (session && !hasPermission(session, permission)) {
      throw data(`Missing permission: ${permission}`, { status: 403, statusText: 'Forbidden' });
    }
  };
}
