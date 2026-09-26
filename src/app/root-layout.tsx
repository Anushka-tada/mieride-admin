import { Outlet, ScrollRestoration } from 'react-router';

/** The top of the route tree. Every page renders inside it. */
export function RootLayout() {
  return (
    <>
      <Outlet />
      {/* New pages start at the top; Back returns to where the admin had scrolled. */}
      <ScrollRestoration />
    </>
  );
}
