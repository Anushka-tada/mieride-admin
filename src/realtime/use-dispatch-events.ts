// src/realtime/use-dispatch-events.ts
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { queryKeys } from '@/config/query-keys';

import { getSocket } from './socket';
import type {
  //  DispatchEventName, 
  DispatchEventPayload } from './types';

// const DISPATCH_EVENTS: DispatchEventName[] = [
//   'ROUTE_OFFERED',
//   'ROUTE_ACCEPTED',
//   'ROUTE_MISSED',
//   'ROUTE_STOP_COMPLETED',
//   'ROUTE_SETTLED',
// ];

const DISPATCH_EVENTS = [
  'route.moved',          // offered/accepted/missed/changed/started/settled, + first stop completed
  'route.stop.completed', // stop detail (stop_id, kind, all_delivered)
  'route.claimed',        // board ride claim — doc §3.3: "wrong outcome, not stale screen"
  'route.claim.withdrawn',
] as const;

/**
 * Subscribes to the five dispatch events and invalidates the React Query caches
 * that are affected. The route's `from` and `to` states tell us which tab lists
 * to refresh; the queue and booking-groups list are always refreshed because a
 * route changing state almost always changes what the desk can see there.
 *
 * Mount once, at the app root (see SocketProvider).
 */
export function useDispatchEvents(): void {
  const queryClient = useQueryClient();

  useEffect(() => {
    const socket = getSocket();

    const handle = (payload: DispatchEventPayload) => {
      console.log('[socket] dispatch event', payload);

      // Every route-list tab the route passed through needs a refresh.
      // Prefix match — invalidating ['dispatch','routes','offered'] refetches
      // every query with that state regardless of filters/page.
      if (payload.from) {
        void queryClient.invalidateQueries({
          queryKey: queryKeys.dispatch.routes(payload.from, {}),
        });
      }
      if (payload.to) {
        void queryClient.invalidateQueries({
          queryKey: queryKeys.dispatch.routes(payload.to, {}),
        });
      }

      // Current / Upcoming Group: a route created or changed touches the queue.
      void queryClient.invalidateQueries({
        queryKey: queryKeys.dispatch.queue('current', {}),
      });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.dispatch.queue('upcoming', {}),
      });

      // Legacy booking-groups list (current-group tab's own query key).
      void queryClient.invalidateQueries({
        queryKey: queryKeys.bookingGroups.lists(),
      });

      // The specific route, if any page is currently showing its detail.
      if (payload.route_id) {
        void queryClient.invalidateQueries({
          queryKey: queryKeys.dispatch.route(payload.route_id),
        });
      }
    };

    DISPATCH_EVENTS.forEach((event) => socket.on(event, handle));

    return () => {
      DISPATCH_EVENTS.forEach((event) => socket.off(event, handle));
    };
  }, [queryClient]);
}