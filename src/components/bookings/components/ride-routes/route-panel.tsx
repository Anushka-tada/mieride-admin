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
import { SearchInput } from '@/components/common/ui/search-input';
import { paths } from '@/config/paths';
import { queryKeys } from '@/config/query-keys';
import type { Route, RouteState } from '@/types/ride-routes.types';

import { confirmMissed, reassignRoute, routesQuery, withdrawRoute } from '../../apis/ride-routes.api';
import { EditRouteDialog } from '../../edit-route-dialog';
import { useRouteFilters } from '../../hooks/use-route-filters';
import { RegionSelect } from '../../region-select';
import { RouteTable, type RouteAction } from './route-table';
import { TableSkeleton } from '../../route-cells';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { PaymentDialog as OldPaymentDialog } from '../assigned/payment-dialog'; 

import { PaymentDialog as NewPaymentDialog } from '../../payment-details-common';

import { CategorySelect } from '../../category-select'; 
import { RideTypeSelect } from '../../ridetype-select';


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

/**
 * Manual, Assigned, Accepted and Missed.
 *
 * ONE PANEL FOR FOUR TABS: `GET /admin/ride-routes?state=` is one endpoint, and the design draws
 * one row with a different action column per state. Splitting it into four would be four copies of
 * the same expand/collapse, filter and pagination code.
 */
export function RoutePanel({ state }: RoutePanelProps) {
  const { filters, setFilters, resetFilters, hasActiveFilters } = useRouteFilters();
  const [expanded, setExpanded] = useState<Set<number>>(new Set());
  const [receiptId, setReceiptId] = useState<number | null>(null);
  const [editing, setEditing] = useState<Route | null>(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
    const [confirmAction, setConfirmAction] = useState<{ type: RouteAction; route: Route } | null>(null);

  const routes = useQuery(routesQuery(state, filters));
  const rows = routes.data?.items ?? [];
  const allOpen = rows.length > 0 && rows.every((r) => expanded.has(r.id));

  // Withdraw, Confirm and Re-Assign are one shape: act on a route, then reload every list, because
  // each moves the route into a DIFFERENT tab from the one you are looking at.
  const act = useMutation({
    mutationFn: ({ action, id }: { action: RouteAction; id: number }) => {
      if (action === 'withdraw') return withdrawRoute(id);
      if (action === 'confirm') return confirmMissed(id);
      return reassignRoute(id);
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

    if (action === 'confirm' || action === 'reassign') {
      setConfirmAction({ type: action, route });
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
        <SearchInput
          value={filters.q}
          onChange={(q) => setFilters({ q })}
          placeholder="Search a city, a driver or a group id"
        />
      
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
     
      <Dialog open={confirmAction !== null} onOpenChange={(open) => !open && setConfirmAction(null)}>
        <DialogContent className="sm:max-w-[400px] p-8 border-none rounded-[16px] gap-8 flex flex-col items-center justify-center">
          <div className="flex flex-col items-center text-center space-y-2">
            <DialogTitle className="text-[20px] font-bold text-[#1C1C1C]">
              {confirmAction?.type === 'confirm' ? 'Confirm Booking?' : 'Re-assign Booking?'}
            </DialogTitle>
            <DialogDescription className="text-[14px] font-medium text-[#6B6B6B]">
              {confirmAction?.type === 'confirm'
                ? 'Are you sure you want to confirm this booking?'
                : 'Are you sure you want to re-assign this booking?'}
            </DialogDescription>
          </div>

          <div className="flex w-full items-center justify-center gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setConfirmAction(null)}
              className="h-[45px] w-full max-w-[160px] rounded-[8px] border border-[#E5E5E5] text-[14px] font-medium text-[#1C1C1C] hover:bg-gray-50"
              disabled={act.isPending}
            >
              Close
            </Button>
            
            <Button
              type="button"
              onClick={() => {
                if (confirmAction) {
                  act.mutate(
                    { action: confirmAction.type, id: confirmAction.route.id },
                    { onSettled: () => setConfirmAction(null) } 
                  );
                }
              }}
              className="h-[45px] w-full max-w-[160px] rounded-[8px] bg-[#1C1C1C] text-[14px] font-medium text-[#FFFFFF] hover:bg-[#1C1C1C]"
              disabled={act.isPending}
            >
              {act.isPending ? 'Processing...' : 'Confirm'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
