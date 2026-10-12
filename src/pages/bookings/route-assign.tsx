// src/pages/bookings/route-assign.tsx
import { AssignPanel } from '@/components/bookings/components/assign-driver/assign-panel';
import { env } from '@/config/env';

/** /workspace/bookings/routes/:routeId/assign — Manual Ride Assignment. */
export function RouteAssignPage() {
  return (
    <>
      <title>{`Assign a driver · Bookings · ${env.VITE_APP_NAME}`}</title>
      <AssignPanel />
    </>
  );
}
