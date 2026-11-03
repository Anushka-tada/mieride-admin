// // src/realtime/use-dispatch-events.ts
// import { useQueryClient } from '@tanstack/react-query';
// import { useEffect } from 'react';

// import { queryKeys } from '@/config/query-keys';

// import { getSocket } from './socket';
// import type {
//   //  DispatchEventName, 
//   DispatchEventPayload } from './types';

// // const DISPATCH_EVENTS: DispatchEventName[] = [
// //   'ROUTE_OFFERED',
// //   'ROUTE_ACCEPTED',
// //   'ROUTE_MISSED',
// //   'ROUTE_STOP_COMPLETED',
// //   'ROUTE_SETTLED',
// // ];

// const DISPATCH_EVENTS = [
//   'route.moved',        
//   'route.stop.completed',
//   'route.claimed',        
//   'route.claim.withdrawn',
//   'route.add_request.sent',
//   'route.add_request.answered',
// ] as const;

// /**
//  * Subscribes to the five dispatch events and invalidates the React Query caches
//  * that are affected. The route's `from` and `to` states tell us which tab lists
//  * to refresh; the queue and booking-groups list are always refreshed because a
//  * route changing state almost always changes what the desk can see there.
//  *
//  * Mount once, at the app root (see SocketProvider).
//  */
// export function useDispatchEvents(): void {
//   const queryClient = useQueryClient();

//   useEffect(() => {
//     const socket = getSocket();

//     const handle = (payload: DispatchEventPayload) => {
//       console.log('[socket] dispatch event', payload);

//       if (payload.from) {
//         void queryClient.invalidateQueries({
//           queryKey: queryKeys.dispatch.routes(payload.from, {}),
//            refetchType: 'all',
//         });
//       }
//       if (payload.to) {
//         void queryClient.invalidateQueries({
//           queryKey: queryKeys.dispatch.routes(payload.to, {}),
//            refetchType: 'all',
//         });
//       }

//       // Current / Upcoming Group: a route created or changed touches the queue.
//       void queryClient.invalidateQueries({
//         queryKey: queryKeys.dispatch.queue('current', {}),
//          refetchType: 'all',
//       });
//       void queryClient.invalidateQueries({
//         queryKey: queryKeys.dispatch.queue('upcoming', {}),
//          refetchType: 'all',
//       });

//       // Legacy booking-groups list (current-group tab's own query key).
//       void queryClient.invalidateQueries({
//         queryKey: queryKeys.bookingGroups.lists(),
//          refetchType: 'all',
//       });

//       // The specific route, if any page is currently showing its detail.
//       if (payload.route_id) {
//         void queryClient.invalidateQueries({
//           queryKey: queryKeys.dispatch.route(payload.route_id),
//            refetchType: 'all',
//         });
//       }
//     };

//     DISPATCH_EVENTS.forEach((event) => socket.on(event, handle));

//     return () => {
//       DISPATCH_EVENTS.forEach((event) => socket.off(event, handle));
//     };
//   }, [queryClient]);
// }

// src/realtime/use-dispatch-events.ts
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { queryKeys } from '@/config/query-keys';
import { getSocket } from './socket';
import type { DispatchEventPayload } from './types';

const DISPATCH_EVENTS = [
  'route.moved',        
  'route.stop.completed',
  'route.claimed',        
  'route.claim.withdrawn',
  'route.add_request.sent',
  'route.add_request.answered',
] as const;

export function useDispatchEvents(): void {
  const queryClient = useQueryClient();

  useEffect(() => {
    const socket = getSocket();

    const handle = (payload: DispatchEventPayload) => {
      console.log('[socket] dispatch event', payload);

      const { data: eventData } = payload;

      if (eventData.from) {
        void queryClient.invalidateQueries({
          queryKey: ['dispatch', 'routes', eventData.from], 
          refetchType: 'all',
        });
      }
      
      if (eventData.to) {
        void queryClient.invalidateQueries({
          queryKey: ['dispatch', 'routes', eventData.to], 
          refetchType: 'all',
        });
      }

      void queryClient.invalidateQueries({
        queryKey: ['dispatch', 'queue', 'current'],
        refetchType: 'all',
      });
      
      void queryClient.invalidateQueries({
        queryKey: ['dispatch', 'queue', 'upcoming'],
        refetchType: 'all',
      });

      void queryClient.invalidateQueries({
        queryKey: queryKeys.bookingGroups.lists(),
        refetchType: 'all',
      });

      if (eventData.route_id) {
        void queryClient.invalidateQueries({
          queryKey: queryKeys.dispatch.route(eventData.route_id),
          refetchType: 'all',
        });
      }
    };

    DISPATCH_EVENTS.forEach((event) => socket.on(event, handle));

    return () => {
      DISPATCH_EVENTS.forEach((event) => socket.off(event, handle));
    };
  }, [queryClient]);
}