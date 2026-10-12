// src/components/bookings/components/cancelled/cancelled-panel.tsx
import { useQuery } from '@tanstack/react-query';
import { CircleSlash } from 'lucide-react';
import { useState } from 'react';

import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import { Pagination } from '@/components/common/ui/pagination';
import type { Cancellation, RefundOutcome } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { formatInstant } from '@/utils/date-time';

import { CancellationDetailDialog } from './cancellation-detail-dialog';
import { cancellationsQuery } from '../../apis/ride-routes.api';
import { useRouteFilters } from '../../hooks/use-route-filters';
import { CityPair, RideTypeChip, TableSkeleton } from '../../route-cells';
import { CELL, HEAD, bookingLabel, twoDigits } from '../../utils/route-labels';

const STATUS: Record<RefundOutcome, { label: string; tone: string }> = {
  full: { label: 'Fully Refunded', tone: 'bg-foreground text-accent' },
  partial: { label: 'Partially Refunded', tone: 'bg-amber-100 text-amber-800' },
  none: { label: 'No Refund', tone: 'bg-rose-500 text-white' },
  double: { label: '2× Refunded', tone: 'bg-purple-100 text-purple-700' },
};

/**
 * Cancelled: one row per cancelled BOOKING, not per route.
 *
 * It reads `/admin/ride-bookings/cancellations`, which takes only a page — the search and region
 * controls the other tabs have would do nothing here, so they are not drawn.
 */
export function CancelledPanel() {
  const { filters, setFilters } = useRouteFilters();
  const [open, setOpen] = useState<Cancellation | null>(null);

  const cancellations = useQuery(cancellationsQuery(filters));
  const rows = cancellations.data?.items ?? [];
  const offset = ((cancellations.data?.page ?? 1) - 1) * 20;

  return (
    <div className="space-y-4 pt-4">
      {cancellations.data && (
        <div className="flex justify-end">
          <Pagination
            page={cancellations.data.page}
            totalPages={cancellations.data.lastPage}
            disabled={cancellations.isPlaceholderData}
            onPageChange={(page) => setFilters({ page })}
          />
        </div>
      )}

      {cancellations.isPending ? (
        <TableSkeleton />
      ) : cancellations.isError ? (
        <ErrorState
          title="Couldn't load cancellations"
          error={cancellations.error}
          onRetry={() => void cancellations.refetch()}
        />
      ) : rows.length === 0 ? (
        <EmptyState
          icon={CircleSlash}
          title="Nothing has been cancelled"
          description="Cancelled bookings and what was refunded on them appear here."
        />
      ) : (
        <div className="overflow-x-auto">
          <table
            className={cn(
              'w-full min-w-[1200px] table-fixed border-separate border-spacing-0 text-left text-xs transition-opacity',
              cancellations.isPlaceholderData && 'opacity-60',
            )}
          >
            <colgroup>
              <col className="w-14" />
              <col className="w-28" />
              <col className="w-48" />
              <col className="w-28" />
              <col className="w-32" />
              <col className="w-36" />
              <col className="w-20" />
              <col className="w-28" />
              <col className="w-36" />
              <col className="w-28" />
            </colgroup>
            <thead>
              <tr className="h-10">
                <th className={cn(HEAD, 'rounded-l-lg')}>Sr no.</th>
                <th className={HEAD}>Booking ID</th>
                <th className={HEAD}>Source → Destination</th>
                <th className={HEAD}>Fare</th>
                <th className={HEAD}>Ride Type</th>
                <th className={HEAD}>Cancelled On</th>
                <th className={HEAD}>Passengers</th>
                <th className={HEAD}>Cancelled by</th>
                <th className={HEAD}>Status</th>
                <th className={cn(HEAD, 'rounded-r-lg')}>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => {
                const status = STATUS[row.refund_outcome];
                return (
                  <tr key={row.id} className="border-b border-border/60">
                    <td className={CELL}>{offset + i + 1}.</td>
                    <td className={CELL}>
                      <Badge>{bookingLabel(row.booking_id)}</Badge>
                    </td>
                    <td className={CELL}>
                      <CityPair from={row.from_city} to={row.to_city} />
                    </td>
                    <td className={CELL}>${row.fare_total}</td>
                    <td className={CELL}>
                      <RideTypeChip name={row.ride_type} />
                    </td>
                    <td className={CELL}>{formatInstant(row.cancelled_at)}</td>
                    <td className={CELL}>{twoDigits(row.passengers)}</td>
                    <td className={CELL}>
                      <Badge tone="assured" className="capitalize">
                        {row.cancelled_by}
                      </Badge>
                    </td>
                    <td className={CELL}>
                      <span className={cn('rounded-md px-2 py-1 font-semibold', status.tone)}>
                        {status.label}
                      </span>
                    </td>
                    <td className={CELL}>
                      <Button size="sm" onClick={() => setOpen(row)}>
                        View Details →
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {/*
            The design's columns also include the rider's name and avatar, the ride CATEGORY and the
            scheduled pickup. The cancellations list carries none of them — see BACKEND-NOTES.md —
            so the row shows the fare and the cancellation time instead of four empty cells.
          */}
        </div>
      )}

      <CancellationDetailDialog
        cancellation={open}
        open={open !== null}
        onOpenChange={(next) => !next && setOpen(null)}
      />
    </div>
  );
}
