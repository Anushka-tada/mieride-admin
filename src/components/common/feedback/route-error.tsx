import { FileQuestion, ShieldX, TriangleAlert } from 'lucide-react';
import { isRouteErrorResponse, Link, useRouteError } from 'react-router';

import { getErrorMessage, isApiError } from '@/apis/client';
import { Button } from '@/components/common/ui/button';
import { paths } from '@/config/paths';

import { StatusScreen } from './status-screen';

/**
 * The route ErrorBoundary. React Router renders it when a route throws: a 403 from
 * `requirePermission`, a 404, or a bug in a component.
 */
export function RouteError() {
  const error = useRouteError();
  const home = (
    <Button asChild variant="outline">
      <Link to={paths.root}>Go to the start page</Link>
    </Button>
  );

  if (isRouteErrorResponse(error) && error.status === 403) {
    return (
      <StatusScreen
        icon={ShieldX}
        title="You don't have access to this page"
        description="Your role doesn't include the permission this page needs. Ask a superadmin if you need it."
        actions={home}
      />
    );
  }

  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <StatusScreen
        icon={FileQuestion}
        title="Page not found"
        description="The page may have moved, or the link is wrong."
        actions={home}
      />
    );
  }

  return (
    <StatusScreen
      icon={TriangleAlert}
      title="Something went wrong"
      description={
        isApiError(error)
          ? getErrorMessage(error)
          : 'This page hit an unexpected error. Reloading usually helps; if it keeps happening, tell the tech team.'
      }
      actions={
        <>
          <Button onClick={() => window.location.reload()}>Reload</Button>
          {home}
        </>
      }
      details={import.meta.env.DEV && error instanceof Error ? (error.stack ?? error.message) : undefined}
    />
  );
}
