// src/pages/bookings/route-settlement.tsx
import { SettlementDetail } from '@/components/bookings/components/complete-details/settlement-detail';
import { env } from '@/config/env';

/** /workspace/bookings/routes/:routeId/complete — Complete Ride Details. */
export function RouteSettlementPage() {
  return (
    <>
      <title>{`Complete ride details · Bookings · ${env.VITE_APP_NAME}`}</title>
      <SettlementDetail />
    </>
  );
}
