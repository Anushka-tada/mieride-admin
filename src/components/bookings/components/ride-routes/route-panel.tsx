// // src/components/bookings/components/ride-routes/route-panel.tsx
// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import {  Route as RouteIcon, SearchX } from 'lucide-react';
// import { useState } from 'react';
// import { generatePath, useNavigate } from 'react-router';

// import Expand from '@/assets/icons/expand.svg';
// import Collapse from '@/assets/icons/collapse.svg';
// import { getErrorMessage } from '@/apis/client';
// import { EmptyState } from '@/components/common/feedback/empty-state';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import { Button } from '@/components/common/ui/button';
// import { Pagination } from '@/components/common/ui/pagination';
// import { BookingsSearch } from '../../bookings-search';
// import { paths } from '@/config/paths';
// import { queryKeys } from '@/config/query-keys';
// import type { Route, RouteState } from '@/types/ride-routes.types';

// import { confirmMissed, reassignRoute, routesQuery, withdrawRoute } from '../../apis/ride-routes.api';
// import { EditRouteDialog } from '../../edit-route-dialog';
// import { useRouteFilters } from '../../hooks/use-route-filters';
// import { RegionSelect } from '../../region-select';
// import { RouteTable, type RouteAction } from './route-table';
// import { TableSkeleton } from '../../route-cells';
// import { PaymentDialog as OldPaymentDialog } from '../assigned/payment-dialog'; 

// import { PaymentDialog as NewPaymentDialog } from '../../payment-details-common';

// import { CategorySelect } from '../../category-select'; 
// import { RideTypeSelect } from '../../ridetype-select';
// import { ReassignRideDialog } from './reassign-ride-dialog';
// import { ConfirmBookingDialog } from './confirm-booking-dialog';


// const EMPTY: Record<string, { title: string; description: string }> = {
//   manual: {
//     title: 'No route is waiting for a driver',
//     description: 'Build one from Current or Upcoming Group.',
//   },
//   offered: {
//     title: 'Nothing is out with a driver',
//     description: 'Assign a route from Manual and it appears here while the offer is open.',
//   },
//   accepted: {
//     title: 'No driver has accepted yet',
//     description: 'Accepted routes wait here until the driver starts the trip.',
//   },
//   missed: {
//     title: 'Nothing has been missed',
//     description:
//       'A route lands here when every offer lapses. The expiry job is off by default, so this stays empty until it runs.',
//   },
// };

// interface RoutePanelProps {
//   state: RouteState;
// }

// /**
//  * Manual, Assigned, Accepted and Missed.
//  *
//  * ONE PANEL FOR FOUR TABS: `GET /admin/ride-routes?state=` is one endpoint, and the design draws
//  * one row with a different action column per state. Splitting it into four would be four copies of
//  * the same expand/collapse, filter and pagination code.
//  */
// export function RoutePanel({ state }: RoutePanelProps) {
//   const { filters, setFilters, resetFilters, hasActiveFilters } = useRouteFilters();
//   const [expanded, setExpanded] = useState<Set<number>>(new Set());
//   const [receiptId, setReceiptId] = useState<number | null>(null);
//   const [editing, setEditing] = useState<Route | null>(null);
//   const navigate = useNavigate();
//   const queryClient = useQueryClient();
//     const [routeToReassign, setRouteToReassign] = useState<Route | null>(null);
// const [confirmBookingRoute, setConfirmBookingRoute] = useState<Route | null>(null);
//   const routes = useQuery(routesQuery(state, filters));
//   const rows = routes.data?.items ?? [];
//   const allOpen = rows.length > 0 && rows.every((r) => expanded.has(r.id));

//   // Withdraw, Confirm and Re-Assign are one shape: act on a route, then reload every list, because
//   // each moves the route into a DIFFERENT tab from the one you are looking at.
//   const act = useMutation({
//     mutationFn: ({ action, id }: { action: RouteAction; id: number }) => {
//       if (action === 'withdraw') return withdrawRoute(id);
//       if (action === 'confirm') return confirmMissed(id);
//       return reassignRoute(id);
//     },
//     onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all }),
//   });

//    function onAction(action: RouteAction, route: Route) {
//     if (action === 'assign') {
//       void navigate(generatePath(paths.routeAssign, { routeId: String(route.id) }));
//       return;
//     }
//     if (action === 'payment') return setReceiptId(route.id);
//     if (action === 'edit') return setEditing(route);

//     // 👇 Yahan changes karein
//     if (action === 'confirm') {
//       setConfirmBookingRoute(route);
//       return;
//     }
//        if (action === 'reassign') {
//       setRouteToReassign(route);
//       return;
//     }
//     act.mutate({ action, id: route.id });
//   }

//   function toggle(routeId: number) {
//     setExpanded((current) => {
//       const next = new Set(current);
//       if (next.has(routeId)) next.delete(routeId);
//       else next.add(routeId);
//       return next;
//     });
//   }

//   return (
//     <div className="space-y-4 pt-4">
//       <div className="flex flex-wrap items-center gap-3">
//         <BookingsSearch value={filters.q} onChange={(q) => setFilters({ q })} />
      
//         <RegionSelect value={filters.region} onChange={(region) => setFilters({ region })} />

//            <CategorySelect
//     value={filters.category || ''}
//     onChange={(category) => setFilters({ category })}
//   />
//   <RideTypeSelect
//     value={filters.ride_type || ''}
//     onChange={(rideType) => setFilters({ ride_type: rideType })}
//   />

//         <div className="ml-auto flex items-center gap-3">
//           {routes.data && (
//             <Pagination
//               page={routes.data.page}
//               totalPages={routes.data.lastPage}
//               disabled={routes.isPlaceholderData}
//               onPageChange={(page) => setFilters({ page })}
//             />
//           )}
//             <Button
//               type="button"
//              onClick={() => setExpanded(allOpen ? new Set() : new Set(rows.map((r) => r.id)))}
           
//               className="flex h-[35px] w-[120px] items-center gap-2 rounded-[8px] bg-[#1C1C1C] px-4 text-[12px] font-semibold text-white hover:bg-[#333]"
//             >
//               {allOpen ? <img src={Expand} className='w-[12px]'></img> : <img  src={Collapse} className='w-[12px]' ></img>}
//               {allOpen ? 'Collapse All' : 'Expand All'}
//             </Button>
//         </div>
//       </div>
           

//       {act.isError && (
//         <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
//           {getErrorMessage(act.error)}
//         </p>
//       )}

//       {routes.isPending ? (
//         <TableSkeleton />
//       ) : routes.isError ? (
//         <ErrorState
//           title="Couldn't load these routes"
//           error={routes.error}
//           onRetry={() => void routes.refetch()}
//         />
//       ) : rows.length === 0 ? (
//         <EmptyState
//           icon={hasActiveFilters ? SearchX : RouteIcon}
//           title={hasActiveFilters ? 'Nothing matches those filters' : (EMPTY[state]?.title ?? 'Nothing here')}
//           description={
//             hasActiveFilters ? 'Try a different city or clear the filters.' : EMPTY[state]?.description
//           }
//           action={
//             hasActiveFilters ? (
//               <Button variant="outline" size="sm" onClick={resetFilters}>
//                 Clear filters
//               </Button>
//             ) : undefined
//           }
//         />
//       ) : (
//         <RouteTable
//           state={state}
//           rows={rows}
//           expanded={expanded}
//           onToggle={toggle}
//           onAction={onAction}
//           pendingId={act.isPending ? act.variables.id : null}
//           isStale={routes.isPlaceholderData}
//         />
//       )}

//       {state === 'missed' ? (
//         <NewPaymentDialog
//           routeId={receiptId}
//           open={receiptId !== null}
//           onOpenChange={(open) => !open && setReceiptId(null)}
//         />
//       ) : (
//         <OldPaymentDialog
//           routeId={receiptId}
//           open={receiptId !== null}
//           onOpenChange={(open) => !open && setReceiptId(null)}
//         />
//       )}
//       <EditRouteDialog
//         route={editing}
//         open={editing !== null}
//         onOpenChange={(open) => !open && setEditing(null)}
//       />
     
//            {/* Naye Components */}
//          <ReassignRideDialog
//         open={routeToReassign !== null}
//         onOpenChange={(open) => !open && setRouteToReassign(null)}
//         pending={act.isPending}
//         onConfirm={(mode) => {
//           if (!routeToReassign) return;
//           if (mode === 'manual') {
//             act.mutate({ action: 'confirm', id: routeToReassign.id }, { onSettled: () => setRouteToReassign(null) });
//           } else {
//             act.mutate({ action: 'reassign', id: routeToReassign.id }, { onSettled: () => setRouteToReassign(null) });
//           }
//         }}
//       />

//       <ConfirmBookingDialog
//         open={confirmBookingRoute !== null}
//         onOpenChange={(open) => !open && setConfirmBookingRoute(null)}
//         pending={act.isPending}
//         onConfirm={() => {
//           if (!confirmBookingRoute) return;
//           act.mutate(
//             { action: 'confirm', id: confirmBookingRoute.id },
//             { onSettled: () => setConfirmBookingRoute(null) }
//           );
//         }}
//       />
//     </div>
//   );
// }


// src/components/bookings/components/ride-routes/route-panel.tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {  Route as RouteIcon, SearchX } from 'lucide-react';
import { useState } from 'react';
import { generatePath, useNavigate } from 'react-router';

import Expand from '@/assets/icons/expand.svg';
import Collapse from '@/assets/icons/collapse.svg';
import { getErrorMessage } from '@/apis/client';
import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Button } from '@/components/common/ui/button';
import { Pagination } from '@/components/common/ui/pagination';
import { BookingsSearch } from '../../bookings-search';
import { paths } from '@/config/paths';
import { queryKeys } from '@/config/query-keys';
import type { Route, RouteState } from '@/types/ride-routes.types';

import { 
  confirmMissed, 
  reassignRoute, 
  routesQuery, 
  withdrawRoute,
  type ConfirmMissedBody,
  type ReassignRouteBody
} from '../../apis/ride-routes.api';
import { EditRouteDialog } from '../../edit-route-dialog';
import { useRouteFilters } from '../../hooks/use-route-filters';
import { RegionSelect } from '../../region-select';
import { RouteTable, type RouteAction } from './route-table';
import { TableSkeleton } from '../../route-cells';
import { PaymentDialog as OldPaymentDialog } from '../assigned/payment-dialog'; 

import { PaymentDialog as NewPaymentDialog } from '../../payment-details-common';

import { CategorySelect } from '../../category-select'; 
import { RideTypeSelect } from '../../ridetype-select';
import { ReassignRideDialog } from './reassign-ride-dialog';
import { ConfirmBookingDialog } from './confirm-booking-dialog';


const EMPTY: Record<string, { title: string; description: string }> = {
  manual: {
    title: 'No route is waiting for a driver',
    description: 'Build one from Current or Upcoming Group.',
  },
  offered: {
    title: 'Nothing is out with a driver',
    description: 'Assign a route from Manual and it appears here while the offer is open.',
  },
  accepted: {
    title: 'No driver has accepted yet',
    description: 'Accepted routes wait here until the driver starts the trip.',
  },
  missed: {
    title: 'Nothing has been missed',
    description:
      'A route lands here when every offer lapses. The expiry job is off by default, so this stays empty until it runs.',
  },
};

interface RoutePanelProps {
  state: RouteState;
}

export function RoutePanel({ state }: RoutePanelProps) {
  const { filters, setFilters, resetFilters, hasActiveFilters } = useRouteFilters();
  const [expanded, setExpanded] = useState<Set<number>>(new Set());
  const [receiptId, setReceiptId] = useState<number | null>(null);
  const [editing, setEditing] = useState<Route | null>(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [routeToReassign, setRouteToReassign] = useState<Route | null>(null);
  const [confirmBookingRoute, setConfirmBookingRoute] = useState<Route | null>(null);
  
  const routes = useQuery(routesQuery(state, filters));
  const rows = routes.data?.items ?? [];
  const allOpen = rows.length > 0 && rows.every((r) => expanded.has(r.id));

  // ✅ Updated act mutation to accept payload
  const act = useMutation({
    mutationFn: ({ 
      action, 
      id, 
      payload 
    }: { 
      action: RouteAction; 
      id: number; 
      payload?: ConfirmMissedBody | ReassignRouteBody 
    }) => {
      if (action === 'withdraw') return withdrawRoute(id);
      if (action === 'confirm') return confirmMissed(id, payload as ConfirmMissedBody);
      if (action === 'reassign') return reassignRoute(id, payload as ReassignRouteBody);
      throw new Error('Unknown action');
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all }),
  });

  function onAction(action: RouteAction, route: Route) {
    if (action === 'assign') {
      void navigate(generatePath(paths.routeAssign, { routeId: String(route.id) }));
      return;
    }
    if (action === 'payment') return setReceiptId(route.id);
    if (action === 'edit') return setEditing(route);

    if (action === 'confirm') {
      setConfirmBookingRoute(route);
      return;
    }
    if (action === 'reassign') {
      setRouteToReassign(route);
      return;
    }
    act.mutate({ action, id: route.id });
  }

  function toggle(routeId: number) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(routeId)) next.delete(routeId);
      else next.add(routeId);
      return next;
    });
  }

  return (
    <div className="space-y-4 pt-4">
      <div className="flex flex-wrap items-center gap-3">
        <BookingsSearch value={filters.q} onChange={(q) => setFilters({ q })} />
      
        <RegionSelect value={filters.region} onChange={(region) => setFilters({ region })} />

        <CategorySelect
          value={filters.category || ''}
          onChange={(category) => setFilters({ category })}
        />
        <RideTypeSelect
          value={filters.ride_type || ''}
          onChange={(rideType) => setFilters({ ride_type: rideType })}
        />

        <div className="ml-auto flex items-center gap-3">
          {routes.data && (
            <Pagination
              page={routes.data.page}
              totalPages={routes.data.lastPage}
              disabled={routes.isPlaceholderData}
              onPageChange={(page) => setFilters({ page })}
            />
          )}
            <Button
              type="button"
             onClick={() => setExpanded(allOpen ? new Set() : new Set(rows.map((r) => r.id)))}
           
              className="flex h-[35px] w-[120px] items-center gap-2 rounded-[8px] bg-[#1C1C1C] px-4 text-[12px] font-semibold text-white hover:bg-[#333]"
            >
              {allOpen ? <img src={Expand} className='w-[12px]'></img> : <img  src={Collapse} className='w-[12px]' ></img>}
              {allOpen ? 'Collapse All' : 'Expand All'}
            </Button>
        </div>
      </div>
           

      {act.isError && (
        <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
          {getErrorMessage(act.error)}
        </p>
      )}

      {routes.isPending ? (
        <TableSkeleton />
      ) : routes.isError ? (
        <ErrorState
          title="Couldn't load these routes"
          error={routes.error}
          onRetry={() => void routes.refetch()}
        />
      ) : rows.length === 0 ? (
        <EmptyState
          icon={hasActiveFilters ? SearchX : RouteIcon}
          title={hasActiveFilters ? 'Nothing matches those filters' : (EMPTY[state]?.title ?? 'Nothing here')}
          description={
            hasActiveFilters ? 'Try a different city or clear the filters.' : EMPTY[state]?.description
          }
          action={
            hasActiveFilters ? (
              <Button variant="outline" size="sm" onClick={resetFilters}>
                Clear filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <RouteTable
          state={state}
          rows={rows}
          expanded={expanded}
          onToggle={toggle}
          onAction={onAction}
          pendingId={act.isPending ? act.variables.id : null}
          isStale={routes.isPlaceholderData}
        />
      )}

      {state === 'missed' ? (
        <NewPaymentDialog
          routeId={receiptId}
          open={receiptId !== null}
          onOpenChange={(open) => !open && setReceiptId(null)}
        />
      ) : (
        <OldPaymentDialog
          routeId={receiptId}
          open={receiptId !== null}
          onOpenChange={(open) => !open && setReceiptId(null)}
        />
      )}
      
      <EditRouteDialog
        route={editing}
        open={editing !== null}
        onOpenChange={(open) => !open && setEditing(null)}
      />
     
      {/* ✅ Fixed Reassign Dialog Payload */}
      <ReassignRideDialog
        open={routeToReassign !== null}
        onOpenChange={(open) => !open && setRouteToReassign(null)}
        pending={act.isPending}
        onConfirm={(mode) => {
          if (!routeToReassign) return;
          act.mutate(
            { 
              action: 'reassign', 
              id: routeToReassign.id,
              payload: { mode } 
            }, 
            { onSettled: () => setRouteToReassign(null) }
          );
        }}
      />

      {/* ✅ Fixed Confirm Dialog Payload & Added scheduledTime prop */}
      <ConfirmBookingDialog
        open={confirmBookingRoute !== null}
        onOpenChange={(open) => !open && setConfirmBookingRoute(null)}
        pending={act.isPending}
        scheduledTime={confirmBookingRoute?.first_pickup_at}
        onConfirm={(addedMinutes) => {
          if (!confirmBookingRoute) return;
          act.mutate(
            { 
              action: 'confirm', 
              id: confirmBookingRoute.id,
              payload: { added_minutes: addedMinutes } 
            },
            { onSettled: () => setConfirmBookingRoute(null) }
          );
        }}
      />
    </div>
  );
}