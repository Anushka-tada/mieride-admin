// src/components/bookings/components/enroute-details/enroute-detail.tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, ChevronRight, Flag } from 'lucide-react';
import { useState } from 'react';
import { generatePath, useNavigate, useParams } from 'react-router';

import { getErrorMessage } from '@/apis/client';
import { ErrorState } from '@/components/common/feedback/error-state';
import { NotFound } from '@/components/common/feedback/not-found';
import { Button } from '@/components/common/ui/button';
import { Skeleton } from '@/components/common/ui/skeleton';
import { paths } from '@/config/paths';
import { queryKeys } from '@/config/query-keys';
import type { Route, RouteStop } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { formatInstantTime } from '@/utils/date-time';

import { moveStop, routeQuery, withdrawRoute } from '../../apis/ride-routes.api';
import { ReceiptDialog } from '../../receipt-dialog';
import { Pin } from '../../route-cells';
import { CELL, HEAD, bookingLabel } from '../../utils/route-labels';

import { DriverCard, RouteSummaryBar } from '../../route-summary-bar';

/** `near` reads differently at a pickup and at a drop-off — one state, two labels. */
function driverStatus(stop: RouteStop): { text: string; tone: string } {
  if (stop.driver_state === 'arrived') {
    return {
      text: `Arrived | ${formatInstantTime(stop.arrived_at) ?? '--'}`,
      tone: 'bg-sky-50 text-sky-700',
    };
  }
  if (stop.driver_state === 'near') {
    return {
      text: stop.kind === 'pickup' ? 'Near Pickup' : 'Heading to drop-off',
      tone: 'bg-sky-50 text-sky-700',
    };
  }
  return { text: 'Upcoming', tone: 'bg-muted text-muted-foreground' };
}

function riderStatus(stop: RouteStop): { text: string; tone: string } {
  switch (stop.rider_state) {
    case 'picked_up':
      return {
        text: `Picked up | ${formatInstantTime(stop.completed_at) ?? '--'}`,
        tone: 'bg-emerald-50 text-emerald-700',
      };
    case 'dropped':
      return {
        text: `Dropped | ${formatInstantTime(stop.completed_at) ?? '--'}`,
        tone: 'bg-rose-50 text-rose-700',
      };
    case 'onboard':
      return { text: 'Onboard', tone: 'bg-amber-50 text-amber-700' };
    default:
      return { text: 'Waiting', tone: 'bg-amber-50 text-amber-700' };
  }
}

/** The one transition this stop can still take, or null when it is finished. */
function nextMove(stop: RouteStop): { move: 'near' | 'arrived' | 'complete'; label: string } | null {
  if (stop.completed_at !== null) return null;
  if (stop.driver_state === 'upcoming') return { move: 'near', label: 'Mark near' };
  if (stop.driver_state === 'near') return { move: 'arrived', label: 'Mark arrived' };
  return { move: 'complete', label: stop.kind === 'pickup' ? 'Mark picked up' : 'Mark dropped' };
}

/**
 * Enroute Details: who is on the route, where the driver is, and what is left.
 *
 * The design tracks only. The stop controls are added here because nothing else can move a stop
 * until the driver app ships, and without them a route can never reach settlement.
 */
export function EnrouteDetail() {
  const { routeId } = useParams();
  const id = Number(routeId);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [receiptOpen, setReceiptOpen] = useState(false);

  const route = useQuery({ ...routeQuery(id), enabled: Number.isInteger(id) && id > 0 });

  const advance = useMutation({
    mutationFn: ({ stopId, move }: { stopId: number; move: 'near' | 'arrived' | 'complete' }) =>
      moveStop(id, stopId, move),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all }),
  });

  const withdraw = useMutation({
    mutationFn: () => withdrawRoute(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      void navigate(generatePath(paths.bookingsTab, { tab: 'manual' }));
    },
  });

  if (!Number.isInteger(id) || id <= 0) return <NotFound />;
  if (route.isPending) return <Skeleton className="my-6 h-[34rem] w-full" />;
  if (route.isError) {
    return (
      <div className="py-10">
        <ErrorState
          title="Couldn't load this route"
          error={route.error}
          onRetry={() => void route.refetch()}
        />
      </div>
    );
  }

  const data: Route = route.data;
  const pickups = data.stops.filter((s) => s.kind === 'pickup');
  const dropoffs = data.stops.filter((s) => s.kind === 'dropoff');

  return (
    <div className="space-y-5 py-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Enroute Details</h1>
          <p className="text-sm text-muted-foreground">
            Track the driver, riders, pickups, and drop-offs for this group.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            onClick={() => void navigate(generatePath(paths.bookingsTab, { tab: 'enroute' }))}
          >
            <ArrowLeft /> Back
          </Button>
          <Button variant="outline" onClick={() => setReceiptOpen(true)}>
            Payment
          </Button>
          <Button disabled={withdraw.isPending} onClick={() => withdraw.mutate()}>
            {withdraw.isPending ? 'Withdrawing…' : 'Withdraw'}
          </Button>
        </div>
      </div>

      <RouteSummaryBar route={data} />

      {(advance.isError || withdraw.isError) && (
        <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
          {getErrorMessage(advance.error ?? withdraw.error)}
        </p>
      )}

      <div className="grid gap-5 xl:grid-cols-[1fr_20rem]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] table-fixed border-separate border-spacing-0 text-left text-xs">
            <colgroup>
              <col className="w-10" />
              <col className="w-28" />
              <col className="w-64" />
              <col className="w-32" />
              <col className="w-40" />
              <col className="w-40" />
              <col className="w-32" />
            </colgroup>
            <thead>
              <tr className="h-10">
                <th className={cn(HEAD, 'rounded-l-lg')}>
                  <span className="sr-only">Stop</span>
                </th>
                <th className={HEAD}>Booking</th>
                <th className={HEAD}>Address</th>
                <th className={HEAD}>Scheduled For</th>
                <th className={HEAD}>Driver Status</th>
                <th className={HEAD}>Rider Status</th>
                <th className={cn(HEAD, 'rounded-r-lg')}>Action</th>
              </tr>
            </thead>
            <tbody>
              {[pickups, dropoffs].map((group, g) =>
                group.map((stop, i) => {
                  const driver = driverStatus(stop);
                  const rider = riderStatus(stop);
                  const move = nextMove(stop);
                  return (
                    <tr
                      key={stop.id}
                      className={cn(
                        'border-b border-border/60',
                        g === 1 && i === 0 && 'border-t-4 border-t-muted',
                      )}
                    >
                      <td className={CELL}>
                        <Pin kind={stop.kind} />
                      </td>
                      <td className={CELL}>{bookingLabel(stop.booking_id)}</td>
                      <td className={cn(CELL, 'truncate text-left')} title={stop.address}>
                        {stop.address}
                      </td>
                      <td className={CELL}>
                        {/* Only pickups carry a scheduled time; a drop-off follows the driving. */}
                        {stop.kind === 'pickup' && stop.scheduled_at
                          ? `Pickup at | ${formatInstantTime(stop.scheduled_at)}`
                          : '--'}
                      </td>
                      <td className={CELL}>
                        <span className={cn('rounded-md px-2 py-1 font-semibold', driver.tone)}>
                          {driver.text}
                        </span>
                      </td>
                      <td className={CELL}>
                        <span className={cn('rounded-md px-2 py-1 font-semibold', rider.tone)}>
                          {rider.text}
                        </span>
                      </td>
                      <td className={CELL}>
                        {move === null ? (
                          <span className="text-muted-foreground">Done</span>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            disabled={advance.isPending}
                            onClick={() => advance.mutate({ stopId: stop.id, move: move.move })}
                          >
                            {move.label} <ChevronRight />
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                }),
              )}
            </tbody>
          </table>
          {/* The design also names the RIDER on each row. The route payload carries only the
              booking id — see BACKEND-NOTES.md. */}
        </div>

        <DriverCard route={data} />
      </div>

      <TripProgress route={data} />

      {data.all_delivered && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent bg-accent/10 px-4 py-3">
          <p className="text-sm font-medium">
            Every rider has been dropped. The route stays here until the money is settled.
          </p>
          <Button
            variant="accent"
            onClick={() => void navigate(generatePath(paths.routeSettlement, { routeId: String(data.id) }))}
          >
            Settle this ride
          </Button>
        </div>
      )}

      <ReceiptDialog scope="route" id={id} open={receiptOpen} onOpenChange={setReceiptOpen} />
    </div>
  );
}

/** The stepper under the table: one node per stop, in order, then the flag. */
function TripProgress({ route }: { route: Route }) {
  const ordered = [
    ...route.stops.filter((s) => s.kind === 'pickup'),
    ...route.stops.filter((s) => s.kind === 'dropoff'),
  ];
  return (
    <section className="rounded-xl border border-border px-5 py-4">
      <h2 className="mb-4 text-lg font-semibold">Trip Progress</h2>
      <ol className="flex items-center gap-0 overflow-x-auto pb-2">
        {ordered.map((stop, i) => {
          const done = stop.completed_at !== null;
          return (
            <li key={stop.id} className="flex min-w-24 flex-1 items-center">
              <span
                className={cn(
                  'grid size-8 shrink-0 place-items-center rounded-full border-2 text-[11px] font-semibold',
                  done
                    ? stop.kind === 'pickup'
                      ? 'border-accent bg-emerald-500 text-white'
                      : 'border-accent bg-rose-500 text-white'
                    : 'border-border bg-surface text-muted-foreground',
                )}
                title={`${stop.kind === 'pickup' ? 'Pickup' : 'Drop-off'} — ${stop.address}`}
              >
                {i + 1}
              </span>
              <span className={cn('h-1 flex-1', done ? 'bg-accent' : 'bg-border')} aria-hidden />
            </li>
          );
        })}
        <li>
          <span
            className={cn(
              'grid size-8 place-items-center rounded-full border-2',
              route.all_delivered ? 'border-accent bg-accent' : 'border-border bg-surface',
            )}
          >
            <Flag className="size-4" aria-hidden />
          </span>
        </li>
      </ol>
    </section>
  );
}
