// src/pages/bookings/route-enroute.tsx
import { EnrouteDetail } from '@/components/bookings/components/enroute-details/enroute-detail';
import { env } from '@/config/env';

/** /workspace/bookings/routes/:routeId/enroute — Enroute Details. */
export function RouteEnroutePage() {
  return (
    <>
      <title>{`Enroute details · Bookings · ${env.VITE_APP_NAME}`}</title>
      <EnrouteDetail />
    </>
  );
}
