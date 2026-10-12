// src/components/bookings/components/ride-routes/route-table.tsx
import { ChevronDown, ChevronRight, Timer } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import type { Route, RouteState, RouteStop } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { formatCountdown, formatInstant, formatInstantTime, secondsUntil } from '@/utils/date-time';

import { CityPair, Pin, RideTypeChip } from '../../route-cells';
import { CELL, HEAD, bookingLabel, routeTime, twoDigits } from '../../utils/route-labels';

/** What the action column offers, per tab. The design draws a different set in each. */
export type RouteAction = 'assign' | 'payment' | 'edit' | 'withdraw' | 'confirm' | 'reassign';

const ACTIONS: Record<string, readonly RouteAction[]> = {
  manual: ['assign', 'payment', 'edit'],
  offered: ['payment', 'withdraw'],
  accepted: ['payment', 'edit', 'withdraw'],
  missed: ['payment', 'confirm', 'reassign'],
};

const LABELS: Record<RouteAction, string> = {
  assign: 'Assign Dr.',
  payment: 'Payment',
  edit: 'Edit Route',
  withdraw: 'Withdraw',
  confirm: 'Confirm',
  reassign: 'Re-Assign',
};

interface RouteTableProps {
  state: RouteState;
  rows: Route[];
  expanded: Set<number>;
  onToggle: (routeId: number) => void;
  onAction: (action: RouteAction, route: Route) => void;
  pendingId?: number | null;
  isStale?: boolean;
}

/**
 * Manual, Assigned, Accepted and Missed — ONE TABLE, because they are one endpoint with one
 * parameter and the design draws the same row in all four. Only the action column and the
 * Assigned-only Schedule column change.
 */
export function RouteTable({
  state,
  rows,
  expanded,
  onToggle,
  onAction,
  pendingId = null,
  isStale = false,
}: RouteTableProps) {
  const showSchedule = state === 'offered';
  const actions = ACTIONS[state] ?? ['payment'];

  return (
    <div className="relative overflow-x-auto">
      <table
        className={cn(
          'w-full min-w-[1150px] table-fixed border-separate border-spacing-0 text-left text-xs transition-opacity',
          isStale && 'opacity-60',
        )}
      >
        <colgroup>
          <col className="w-8" />
          <col className="w-24" />
          <col className="w-56" />
          <col className="w-28" />
          <col className="w-32" />
          <col className="w-28" />
          <col className="w-20" />
          <col className="w-28" />
          {showSchedule && <col className="w-28" />}
          <col className={showSchedule ? 'w-48' : 'w-64'} />
        </colgroup>
        <thead>
          <tr className="h-10">
            <th className={cn(HEAD, 'rounded-l-lg')}>
              <span className="sr-only">Expand</span>
            </th>
            <th className={HEAD}>Group ID</th>
            <th className={HEAD}>Source → Destination</th>
            <th className={HEAD}>Category</th>
            <th className={HEAD}>Ride Type</th>
            <th className={HEAD}>First Pickup Time</th>
            <th className={HEAD}>Passengers</th>
            <th className={HEAD}>Total Route Time</th>
            {showSchedule && <th className={HEAD}>Schedule</th>}
            <th className={cn(HEAD, 'rounded-r-lg')}>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((route) => {
            const open = expanded.has(route.id);
            const busy = pendingId === route.id;
            return (
              <RouteRows
                key={route.id}
                route={route}
                open={open}
                busy={busy}
                actions={actions}
                showSchedule={showSchedule}
                onToggle={onToggle}
                onAction={onAction}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function RouteRows({
  route,
  open,
  busy,
  actions,
  showSchedule,
  onToggle,
  onAction,
}: {
  route: Route;
  open: boolean;
  busy: boolean;
  actions: readonly RouteAction[];
  showSchedule: boolean;
  onToggle: (routeId: number) => void;
  onAction: (action: RouteAction, route: Route) => void;
}) {
  const pickups = route.stops.filter((s) => s.kind === 'pickup');
  const dropoffs = route.stops.filter((s) => s.kind === 'dropoff');
  const span = showSchedule ? 10 : 9;

  return (
    <>
      <tr className="border-b border-border/60">
        <td className={cn(CELL, 'px-0')}>
          <button
            type="button"
            onClick={() => onToggle(route.id)}
            aria-expanded={open}
            aria-label={open ? `Collapse ${route.group_id}` : `Expand ${route.group_id}`}
            className="grid size-6 place-items-center rounded-md text-muted-foreground hover:bg-muted"
          >
            {open ? <ChevronDown className="size-3.5" /> : <ChevronRight className="size-3.5" />}
          </button>
        </td>
        <td className={CELL}>
          <Badge>{route.group_id}</Badge>
        </td>
        <td className={CELL}>
          <CityPair from={route.from_city} to={route.to_city} />
        </td>
        <td className={CELL}>{route.category}</td>
        <td className={CELL}>
          <RouteRideType value={route.ride_type} />
        </td>
        <td className={CELL}>{formatInstantTime(route.first_pickup_at) ?? '--'}</td>
        <td className={CELL}>
          {/* Null on a private ride, where the seats belong to one booking. */}
          {route.passengers === null ? '--' : twoDigits(route.passengers)}
        </td>
        <td className={CELL}>{routeTime(route.route_minutes)}</td>
        {showSchedule && (
          <td className={CELL}>
            <ScheduleBadge route={route} />
          </td>
        )}
        <td className={CELL}>
          <div className="flex items-center justify-end gap-1.5">
            {actions.map((action) => (
              <Button
                key={action}
                size="sm"
                variant={action === 'confirm' ? 'primary' : action === 'withdraw' ? 'primary' : 'outline'}
                disabled={busy}
                onClick={() => onAction(action, route)}
              >
                {LABELS[action]}
              </Button>
            ))}
          </div>
        </td>
      </tr>
      {open && (
        <tr>
          <td colSpan={span} className="px-0 pb-3">
            <div className="rounded-lg border border-border bg-surface">
              <StopList stops={pickups} kind="pickup" />
              {pickups.length > 0 && dropoffs.length > 0 && <div className="border-t border-border" />}
              <StopList stops={dropoffs} kind="dropoff" />
              {route.stops.length === 0 && (
                <p className="px-4 py-6 text-center text-xs text-muted-foreground">
                  This route has no stops yet.
                </p>
              )}
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

/**
 * The stop block under an expanded route.
 *
 * The design also prints each stop's RIDER and RIDE TYPE here. The list endpoint does not send
 * them — see BACKEND-NOTES.md — so the row shows what the API actually knows rather than an empty
 * avatar beside a made-up name.
 */
function StopList({ stops, kind }: { stops: RouteStop[]; kind: 'pickup' | 'dropoff' }) {
  if (stops.length === 0) return null;
  const label = kind === 'pickup' ? 'Pickup' : 'Drop off';
  return (
    <ul className="divide-y divide-border/60">
      {stops.map((stop, i) => (
        <li key={stop.id} className="grid grid-cols-[7rem_5.5rem_1fr_7rem] items-center gap-3 px-4 py-2.5">
          <span className="text-[12px] font-medium">{bookingLabel(stop.booking_id)}</span>
          <span className="text-[11px] text-muted-foreground">
            {i === stops.length - 1 && kind === 'dropoff' ? 'Final Drop-off' : `${label}-${i + 1}`}
          </span>
          <span className="flex min-w-0 items-center gap-1.5 text-[12px]">
            <Pin kind={kind} />
            <span className="truncate" title={stop.address}>
              {stop.address}
            </span>
          </span>
          <span className="text-right text-[12px]">
            {formatInstantTime(stop.scheduled_at) ?? <span className="text-muted-foreground">--</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** "2 Ride Types" is a COUNT the server collapsed, not a type — only a real name gets a chip. */
function RouteRideType({ value }: { value: string }) {
  if (/^\d+\s/.test(value)) return <span>{value}</span>;
  return <RideTypeChip name={value} />;
}

/**
 * Assigned's Schedule cell: a live countdown to the offer's expiry, "Open for Claim" where the
 * route went to the board instead, and the attempt counter once one has lapsed.
 *
 * A null `offer_expires_at` is a BOARD POST, not an expired offer — the two must not collapse.
 */
function ScheduleBadge({ route }: { route: Route }) {
  // KEYED ON THE DEADLINE, so a new offer remounts the clock instead of an effect resetting it.
  return <Countdown key={route.offer_expires_at ?? 'board'} route={route} />;
}

function Countdown({ route }: { route: Route }) {
  const [left, setLeft] = useState(() => secondsUntil(route.offer_expires_at));

  useEffect(() => {
    if (route.offer_expires_at === null) return;
    const timer = setInterval(() => setLeft(secondsUntil(route.offer_expires_at)), 1000);
    return () => clearInterval(timer);
  }, [route.offer_expires_at]);

  if (route.offer_mode === 'board' || route.offer_expires_at === null) {
    return <Badge>Open for Claim</Badge>;
  }
  if (left !== null && left > 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 font-semibold">
        <Timer className="size-3" />
        {formatCountdown(left)}
      </span>
    );
  }
  return (
    <span
      className="inline-block rounded-md bg-rose-50 px-2 py-1 font-semibold text-rose-700"
      title={`Offer sent ${formatInstant(route.offer_expires_at) ?? ''} has lapsed`}
    >
      {/* The design prints "of 3". The attempt CEILING is policy the list does not send, and a
          hard-coded 3 would be believed — so the badge states only the attempt it knows. */}
      Attempt {route.attempt}
    </span>
  );
}
