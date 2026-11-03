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
  route_id: number;
  /** The tab the route just LEFT. Null when the route is brand new. */
  from: RouteState | null;
  /** The tab the route just ARRIVED in. Null when the route is gone (deleted). */
  to: RouteState | null;
  /** Optional hints the backend may include — not required for correctness. */
  group_id?: string | null;
}