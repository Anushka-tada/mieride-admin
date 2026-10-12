// src/components/bookings/route-overview-sheet.tsx
import { MoveRight, Users } from 'lucide-react';

import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/common/ui/sheet';
import type { Route, RouteStop } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { formatInstant } from '@/utils/date-time';

import { bookingLabel, stopLabel, twoDigits } from './utils/route-labels';
import { Pin } from './route-cells';

interface Props {
  route: Route | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** View Route: the stop order, read-only. Edit Route is the same list with the figures editable. */
export function RouteOverviewSheet({ route, open, onOpenChange }: Props) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Route Overview</SheetTitle>
          <SheetDescription>Review stop order, addresses, distance, time, and passengers.</SheetDescription>
        </SheetHeader>
        {route && (
          <SheetBody>
            <RouteSummaryCard route={route} />
            <RouteStatsRow route={route} />
            <StopTimeline stops={route.stops} />
          </SheetBody>
        )}
      </SheetContent>
    </Sheet>
  );
}

/** The city pair with the ride type and the head count — shared by the three route sheets. */
export function RouteSummaryCard({ route }: { route: Route }) {
  return (
    <div className="rounded-xl bg-muted px-4 py-3">
      <div className="flex items-center justify-between gap-3">
        <span className="flex min-w-0 items-center gap-2 text-base font-semibold">
          <Pin kind="pickup" className="size-4" />
          <span className="truncate">{route.from_city}</span>
        </span>
        <MoveRight className="size-4 shrink-0 text-muted-foreground" />
        <span className="flex min-w-0 items-center gap-2 text-base font-semibold">
          <Pin kind="dropoff" className="size-4" />
          <span className="truncate">{route.to_city}</span>
        </span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[11px] font-semibold">
          <Users className="size-3" aria-hidden />
          {route.ride_type}
        </span>
        {route.passengers !== null && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[11px] font-semibold">
            {twoDigits(route.passengers)} Passengers
          </span>
        )}
      </div>
    </div>
  );
}

function RouteStatsRow({ route }: { route: Route }) {
  const cells: [string, string][] = [
    ['First Pickup Time', formatInstant(route.first_pickup_at) ?? '--'],
    ['Distance', route.distance_km === null ? '--' : `${route.distance_km} Km`],
    ['Route Time', route.route_minutes === null ? '--' : `${route.route_minutes} min`],
  ];
  return (
    <div className="grid grid-cols-3 divide-x divide-border rounded-xl border border-border">
      {cells.map(([label, value]) => (
        <div key={label} className="px-3 py-3 text-center">
          <div className="text-[11px] text-muted-foreground">{label}</div>
          <div className="text-sm font-semibold">{value}</div>
        </div>
      ))}
    </div>
  );
}

export function StopTimeline({ stops }: { stops: RouteStop[] }) {
  const pickups = stops.filter((s) => s.kind === 'pickup');
  const dropoffs = stops.filter((s) => s.kind === 'dropoff');

  if (stops.length === 0) {
    return <p className="py-8 text-center text-xs text-muted-foreground">This route has no stops.</p>;
  }

  return (
    <ol className="space-y-0">
      {[...pickups, ...dropoffs].map((stop, i, all) => {
        const within = stop.kind === 'pickup' ? pickups : dropoffs;
        const index = within.indexOf(stop);
        return (
          <li key={stop.id} className="grid grid-cols-[1.25rem_6.5rem_1fr] items-start gap-3">
            <span className="flex flex-col items-center">
              <Pin kind={stop.kind} />
              {i < all.length - 1 && <span className="h-7 w-px border-l border-dashed border-border" />}
            </span>
            <span className="text-[11px] text-muted-foreground">
              {stopLabel(within.length, index, stop.kind)}
            </span>
            <span
              className={cn('border-l border-border pl-3 text-[13px]', i < all.length - 1 && 'pb-3')}
              title={bookingLabel(stop.booking_id)}
            >
              {stop.address}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
