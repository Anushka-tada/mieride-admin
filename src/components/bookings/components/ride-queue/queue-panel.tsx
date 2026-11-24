// src/components/bookings/components/ride-queue/queue-panel.tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { SearchX, Users } from 'lucide-react';
import { useState } from 'react';

import { getErrorMessage } from '@/apis/client';
import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Button } from '@/components/common/ui/button';
import { Pagination } from '@/components/common/ui/pagination';

import { BookingsSearch } from '../../bookings-search';
import { queryKeys } from '@/config/query-keys';
import type { QueueHorizon } from '@/types/ride-routes.types';

import { AddToRouteDialog } from '../../add-to-route-dialog';
import { buildRoute, queueQuery } from '../../apis/ride-routes.api';
import { BookingDetailDialog } from '../../booking-detail-dialog';
import { useRouteFilters } from '../../hooks/use-route-filters';
import { QueueTable, QueueTableSkeleton } from './queue-table';
import { RegionSelect } from '../../region-select'; 
import { CategorySelect } from '../../category-select';
import { RideTypeSelect } from '../../ridetype-select';



interface QueuePanelProps {
  horizon: QueueHorizon;
}

/**
 * Current Group and Upcoming Group — bookings with no route yet.
 *
 * ONE COMPONENT, TWO HORIZONS, because they are one endpoint with one parameter and the screens
 * are identical. `current` reaches the end of tomorrow and has NO LOWER BOUND, so a group whose
 * departure has passed without being routed stays at the top rather than vanishing — which is the
 * row the desk most needs to see.
 */
export function QueuePanel({ horizon }: QueuePanelProps) {
  const { filters, setFilters, resetFilters, hasActiveFilters } = useRouteFilters();
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [detailId, setDetailId] = useState<number | null>(null);
  const [addingToRoute, setAddingToRoute] = useState(false);
  const queryClient = useQueryClient();

  const queue = useQuery(queueQuery(horizon, filters));
  const rows = queue.data?.items ?? [];

  const build = useMutation({
    mutationFn: () => buildRoute([...selected]),
    onSuccess: async () => {
      setSelected(new Set());
      // The bookings have left the queue and a route now exists, so both lists are stale.
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
    },
  });

  function toggle(bookingId: number) {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(bookingId)) next.delete(bookingId);
      else next.add(bookingId);
      return next;
    });
  }

  function toggleAll(checked: boolean) {
    setSelected(checked ? new Set(rows.map((r) => r.booking_id)) : new Set());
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


        {selected.size > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{selected.size} selected</span>
            <Button size="sm" disabled={build.isPending} onClick={() => build.mutate()}>
              {build.isPending ? 'Building…' : 'Build Route'}
            </Button>
            {/* The same riders, onto a route that already exists rather than onto a new one. */}
            <Button variant="outline" size="sm" onClick={() => setAddingToRoute(true)}>
              Add to Route
            </Button>
          </div>
        )}
        {queue.data && (
          <div className="ml-auto">
            <Pagination
              page={queue.data.page}
              totalPages={queue.data.lastPage}
              disabled={queue.isPlaceholderData}
              onPageChange={(page) => setFilters({ page })}
            />
          </div>
        )}
      </div>

      {/* A booking claimed by another desk while this page was open is a 409, not a crash. */}
      {build.isError && (
        <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
          {getErrorMessage(build.error)}
        </p>
      )}

      {queue.isPending ? (
        <QueueTableSkeleton />
      ) : queue.isError ? (
        <ErrorState
          title="Couldn't load the queue"
          error={queue.error}
          onRetry={() => void queue.refetch()}
        />
      ) : rows.length === 0 ? (
        <EmptyState
          icon={hasActiveFilters ? SearchX : Users}
          title={hasActiveFilters ? 'Nothing matches those filters' : 'Nothing is waiting'}
          description={
            hasActiveFilters
              ? 'Try a different city or clear the filters.'
              : horizon === 'current'
                ? 'Every booking for today and tomorrow is already on a route.'
                : 'No bookings beyond tomorrow yet.'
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
        <QueueTable
          rows={rows}
          selected={selected}
          onToggle={toggle}
          onToggleAll={toggleAll}
          onViewDetails={setDetailId}
          isStale={queue.isPlaceholderData}
        />
      )}

      <AddToRouteDialog
        bookingIds={[...selected]}
        open={addingToRoute}
        onOpenChange={setAddingToRoute}
        onAdded={() => setSelected(new Set())}
      />

      <BookingDetailDialog
        bookingId={detailId}
        open={detailId !== null}
        onOpenChange={(open) => !open && setDetailId(null)}
      />
    </div>
  );
}
