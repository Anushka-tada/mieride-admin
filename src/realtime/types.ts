// src/realtime/types.ts
import type { RouteState } from '@/types/ride-routes.types';

/**
 * The five events the new dispatch publishes to the desk:dispatch room.
 * See Admin Workspace Wiring Guide §11.
 */

// export type DispatchEventName =
//   | 'ROUTE_OFFERED'
//   | 'ROUTE_ACCEPTED'
//   | 'ROUTE_MISSED'
//   | 'ROUTE_STOP_COMPLETED'
//   | 'ROUTE_SETTLED';

export type DispatchEventName =
  | 'route.moved'
  | 'route.stop.completed'
  | 'route.claimed'
  | 'route.claim.withdrawn'
  | 'route.add_request.sent'
  |'route.add_request.answered'


/**
 * Every dispatch event carries `from` AND `to`, because a route leaving Manual
 * and arriving in Assigned is one fact the desk must apply to two tabs.
 */
export interface DispatchEventPayload {
  event: string;
  at: string;
  data: {
    route_id: number;
    from: RouteState | null;
    to: RouteState | null;
    group_id?: string | null;
  };
}