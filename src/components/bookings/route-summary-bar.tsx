// src/components/bookings/route-summary-bar.tsx
import { Clock } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import type { Route } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { storageUrl } from '@/utils/storage-url';

import { CityPair } from './route-cells';
import { tripEstimate, twoDigits } from './utils/route-labels';

/** The bar both detail pages open with. Lime once the route is settled, white while it runs. */
export function RouteSummaryBar({ route, settled = false }: { route: Route; settled?: boolean }) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-6 rounded-xl px-4 py-3',
        settled ? 'bg-accent text-accent-foreground' : 'border border-border bg-surface',
      )}
    >
      <span className="rounded-lg bg-foreground px-4 py-2 text-background">
        <span className="block text-[10px] opacity-70">Group ID</span>
        <span className="block text-sm font-semibold">{route.group_id}</span>
      </span>

      <span className="min-w-56">
        <span className="block text-[10px] opacity-70">Route</span>
        <CityPair from={route.from_city} to={route.to_city} className="justify-start text-sm font-semibold" />
      </span>

      <span className="flex items-center gap-2 border-l border-current/20 pl-6">
        <Clock className="size-5 opacity-70" aria-hidden />
        <span>
          <span className="block text-[10px] opacity-70">Trip Estimate</span>
          <span className="block text-sm font-semibold">
            {tripEstimate(route.route_minutes, route.distance_km)}
          </span>
        </span>
      </span>

      <span className="ml-auto flex flex-wrap items-center gap-2">
        <Chip>{route.category}</Chip>
        <Chip>{route.ride_type}</Chip>
        {route.passengers !== null && <Chip>{twoDigits(route.passengers)} Passengers</Chip>}
      </span>
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-surface px-3 py-1.5 text-[11px] font-semibold text-foreground">
      {children}
    </span>
  );
}

/**
 * The driver card on both detail pages.
 *
 * "1st Ride" and the acceptance rate are over THIS flow only. A driver who has worked the retired
 * dispatch for a year still shows no routes here, which is the truth about these columns.
 */
export function DriverCard({ route }: { route: Route }) {
  const driver = route.driver;
  if (driver === null) {
    return (
      <div className="rounded-xl border border-border p-5 text-center text-xs text-muted-foreground">
        No driver on this route.
      </div>
    );
  }
  const facts = [
    driver.routes_completed === 0 ? 'New' : `${driver.routes_completed} routes`,
    driver.routes_completed === 0 ? '1st Ride' : null,
    driver.acceptance_rate === null ? null : `${driver.acceptance_rate}% AR`,
  ].filter(Boolean);

  return (
    <div className="rounded-xl border border-border p-5">
      <div className="flex items-start gap-4">
        <Avatar className="size-16 rounded-lg">
          <AvatarImage src={storageUrl(driver.image)} alt="" />
          <AvatarFallback>{driver.name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          {driver.unique_id && (
            <span className="inline-block rounded-md bg-foreground px-2 py-0.5 text-[10px] font-semibold text-background">
              ID: {driver.unique_id}
            </span>
          )}
          <div className="mt-1 text-lg font-semibold">{driver.name}</div>
          <div className="text-[11px] text-muted-foreground">{facts.join(' · ')}</div>
        </div>
      </div>
      {driver.vehicle_no && (
        <div className="mt-4 inline-block rounded-lg bg-foreground px-4 py-2 text-sm font-semibold text-background">
          {driver.vehicle_no}
        </div>
      )}
      {driver.vehicle_name && (
        <div className="mt-2 text-sm">
          {driver.vehicle_name}
          {driver.vehicle_colour ? ` (${driver.vehicle_colour})` : ''}
        </div>
      )}
      {/* The design puts Call, Message and Profile here. There is no admin calling or messaging
          endpoint, and the driver profile screen is not built — see BACKEND-NOTES.md. */}
      <dl className="mt-4 space-y-1 text-xs">
        {driver.phone && (
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Phone</dt>
            <dd>
              <a className="underline-offset-2 hover:underline" href={`tel:${driver.phone}`}>
                {driver.phone}
              </a>
            </dd>
          </div>
        )}
        {driver.email && (
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Email</dt>
            <dd className="truncate">
              <a className="underline-offset-2 hover:underline" href={`mailto:${driver.email}`}>
                {driver.email}
              </a>
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
}
