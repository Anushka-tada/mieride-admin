import { Navigate, Outlet, useLocation, useSearchParams } from 'react-router';

import { loginHref, REDIRECT_PARAM, safeRedirectTarget } from './redirect';
import { useSessionStore } from './session-store';

/**
 * Layout route for everything behind the login. A signed-out admin (also one whose token the API just
 * rejected) goes to the login page, which brings them back here afterwards.
 */
export function RequireAuth() {
  const isSignedIn = useSessionStore((state) => state.session !== null);
  const location = useLocation();

  if (!isSignedIn) {
    return <Navigate to={loginHref(`${location.pathname}${location.search}`)} replace />;
  }
  return <Outlet />;
}

/** Layout route for the login page. Once signed in, the admin continues to where they were going. */
export function RequireGuest() {
  const isSignedIn = useSessionStore((state) => state.session !== null);
  const [searchParams] = useSearchParams();

  if (isSignedIn) {
    return <Navigate to={safeRedirectTarget(searchParams.get(REDIRECT_PARAM))} replace />;
  }
  return <Outlet />;
}
