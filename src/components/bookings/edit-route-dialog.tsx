// src/components/bookings/edit-route-dialog.tsx
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ChevronDown, ChevronUp, RefreshCw, X } from 'lucide-react';
import { useState } from 'react';

import { getErrorMessage } from '@/apis/client';
import { Button } from '@/components/common/ui/button';
import { Input } from '@/components/common/ui/input';
import { Label } from '@/components/common/ui/label';
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/common/ui/sheet';
import { queryKeys } from '@/config/query-keys';
import type { Route, RouteStop } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';

import { addToRoute, editRoute, fetchBookingDetail, type EditRouteBody } from './apis/ride-routes.api';
import { RouteSummaryCard } from './route-overview-sheet';
import { Pin } from './route-cells';
import { bookingLabel, stopLabel } from './utils/route-labels';

interface Props {
  route: Route | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** `BID00012` or `12` — the desk types what it can see on the row. */
function parseBookingId(text: string): number | null {
  const id = Number(text.trim().replace(/^BID/i, ''));
  return Number.isInteger(id) && id > 0 ? id : null;
}

/** `2026-09-29T14:45:00Z` → `2026-09-29T10:45`, which is what `datetime-local` takes. */
function toLocalInput(iso: string): string {
  const at = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${at.getFullYear()}-${pad(at.getMonth() + 1)}-${pad(at.getDate())}T${pad(at.getHours())}:${pad(at.getMinutes())}`;
}

/**
 * Edit Route: the stop order, the first pickup, the time, the distance and the driver's pay.
 *
 * Only what CHANGED is sent. The endpoint treats absent and null differently — absent leaves the
 * column alone, null clears it — so an untouched field must not be sent at all.
 */
export function EditRouteDialog({ route, open, onOpenChange }: Props) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit Route</SheetTitle>
          <SheetDescription>Update stop order, distance, and pickup times.</SheetDescription>
        </SheetHeader>
        {/* KEYED ON THE ROUTE, so opening a different one starts a fresh draft rather than
            leaving the previous route's edits in the fields. */}
        {route && <EditRouteForm key={route.id} route={route} onDone={() => onOpenChange(false)} />}
      </SheetContent>
    </Sheet>
  );
}

function EditRouteForm({ route, onDone }: { route: Route; onDone: () => void }) {
  const queryClient = useQueryClient();
  const [stops, setStops] = useState<RouteStop[]>(route.stops);
  const [firstPickup, setFirstPickup] = useState(() => toLocalInput(route.first_pickup_at));
  const [minutes, setMinutes] = useState(route.route_minutes === null ? '' : String(route.route_minutes));
  const [distance, setDistance] = useState(route.distance_km ?? '');
  const [pay, setPay] = useState(route.driver_pay ?? '');
  /** Bookings typed into the Fetch row and resolved, not yet written to the route. */
  const [pending, setPending] = useState<{ bookingId: number; pickup: string; dropoff: string }[]>([]);
  const [bookingText, setBookingText] = useState('');

  /**
   * `Fetch` resolves a typed booking id to its two addresses, so the row can show WHERE the
   * booking goes before it is committed. A desk that mistypes an id sees the wrong street rather
   * than discovering it after the route is saved.
   */
  const fetchBooking = useMutation({
    mutationFn: (bookingId: number) => fetchBookingDetail(bookingId),
    onSuccess: (detail) => {
      setPending((current) =>
        current.some((b) => b.bookingId === detail.ride.id)
          ? current
          : [
              ...current,
              {
                bookingId: detail.ride.id,
                pickup: detail.ride.pickup_address,
                dropoff: detail.ride.dropoff_address,
              },
            ],
      );
      setBookingText('');
    },
  });

  const save = useMutation({
    /**
     * REORDER FIRST, THEN ADD. The PATCH's `stops` may only name stops already on the route — a
     * booking that is not on it yet is rejected as "not on this route" — and adding first would
     * mean mapping ids that did not exist when the desk dragged the rows. Editing what is there
     * and appending afterwards needs no mapping at all.
     */
    mutationFn: async (body: EditRouteBody) => {
      if (Object.keys(body).length > 0) await editRoute(route.id, body);
      if (pending.length > 0) {
        await addToRoute(route.id, { booking_ids: pending.map((b) => b.bookingId) });
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      onDone();
    },
  });

  const pickups = stops.filter((s) => s.kind === 'pickup');
  const dropoffs = stops.filter((s) => s.kind === 'dropoff');

  /** Swap two stops WITHIN their own kind — the two sequences are numbered separately. */
  function move(stop: RouteStop, by: -1 | 1) {
    setStops((current) => {
      const within = current.filter((s) => s.kind === stop.kind);
      const at = within.indexOf(stop);
      const to = at + by;
      if (to < 0 || to >= within.length) return current;
      const reordered = [...within];
      const held = reordered[at]!;
      reordered[at] = reordered[to]!;
      reordered[to] = held;
      const other = current.filter((s) => s.kind !== stop.kind);
      return stop.kind === 'pickup' ? [...reordered, ...other] : [...other, ...reordered];
    });
  }

  /** The ✕ drops a BOOKING, so both of its stops go: half a booking is not a thing a route holds. */
  function remove(bookingId: number) {
    setStops((current) => current.filter((s) => s.booking_id !== bookingId));
  }

  function submit() {
    const body: EditRouteBody = {};

    // `stops` is all-or-nothing: whatever is sent IS the route, and a stop left out is removed and
    // its booking freed back to the queue. So it goes only when the order or the membership moved.
    const order = (['pickup', 'dropoff'] as const).flatMap((kind) =>
      stops.filter((s) => s.kind === kind).map((s, i) => ({ id: s.id, kind, position: i + 1 })),
    );
    const settled = (['pickup', 'dropoff'] as const).flatMap((kind) =>
      route.stops.filter((s) => s.kind === kind).map((s, i) => ({ id: s.id, kind, position: i + 1 })),
    );
    if (JSON.stringify(order) !== JSON.stringify(settled)) body.stops = order;

    if (firstPickup && toLocalInput(route.first_pickup_at) !== firstPickup) {
      body.first_pickup_at = new Date(firstPickup).toISOString();
    }
    const nextMinutes = minutes.trim() === '' ? null : Number(minutes);
    if (nextMinutes !== route.route_minutes) body.route_minutes = nextMinutes;

    const nextDistance = distance.trim() === '' ? null : distance.trim();
    if (nextDistance !== route.distance_km) body.distance_km = nextDistance;

    const nextPay = pay.trim() === '' ? null : pay.trim();
    if (nextPay !== route.driver_pay) body.driver_pay = nextPay;

    if (Object.keys(body).length === 0 && pending.length === 0) return onDone();
    save.mutate(body);
  }

  return (
    <>
      <SheetBody>
        <RouteSummaryCard route={route} />

        <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-3">
          <div className="space-y-1">
            <Label htmlFor="first-pickup" className="text-[11px]">
              First Pickup Time
            </Label>
            <Input
              id="first-pickup"
              type="datetime-local"
              value={firstPickup}
              onChange={(e) => setFirstPickup(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="route-minutes" className="text-[11px]">
              Route Time
            </Label>
            <Input
              id="route-minutes"
              type="number"
              min={0}
              placeholder="min"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="route-distance" className="text-[11px]">
              Distance
            </Label>
            <Input
              id="route-distance"
              inputMode="decimal"
              placeholder="Km"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-1">
          {[pickups, dropoffs].map((within, group) =>
            within.map((stop, i) => (
              <div
                key={stop.id}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-muted/60',
                  group === 1 && i === 0 && 'mt-3 border-t border-border pt-4',
                )}
              >
                <Pin kind={stop.kind} />
                <span className="w-24 shrink-0 text-[11px] text-muted-foreground">
                  {stopLabel(within.length, i, stop.kind)}
                </span>
                <span className="min-w-0 flex-1 truncate border-l border-border pl-3 text-[13px]">
                  {stop.address}
                </span>
                <span className="flex shrink-0 gap-0.5">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Move ${stop.address} earlier`}
                    disabled={i === 0}
                    onClick={() => move(stop, -1)}
                  >
                    <ChevronUp />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Move ${stop.address} later`}
                    disabled={i === within.length - 1}
                    onClick={() => move(stop, 1)}
                  >
                    <ChevronDown />
                  </Button>
                  {stop.kind === 'pickup' && (
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Remove ${bookingLabel(stop.booking_id)} from this route`}
                      disabled={pickups.length === 1}
                      onClick={() => remove(stop.booking_id)}
                    >
                      <X />
                    </Button>
                  )}
                </span>
              </div>
            )),
          )}
          {/* The ✕ is on the pickup only, as in the design: one control per booking. */}

          {/* Bookings fetched but not yet written. They sit at the end because that is where the
              route will put them: a new stop pair is appended, not inserted. */}
          {pending.map((booking) => (
            <div
              key={booking.bookingId}
              className="flex items-center gap-3 rounded-lg bg-accent/10 px-2 py-2"
            >
              <Pin kind="pickup" />
              <span className="w-24 shrink-0 text-[11px] text-muted-foreground">
                {bookingLabel(booking.bookingId)}
              </span>
              <span className="min-w-0 flex-1 truncate border-l border-border pl-3 text-[13px]">
                {booking.pickup}
              </span>
              <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
                New
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Do not add ${bookingLabel(booking.bookingId)}`}
                onClick={() =>
                  setPending((current) => current.filter((b) => b.bookingId !== booking.bookingId))
                }
              >
                <X />
              </Button>
            </div>
          ))}

          <div className="flex items-center gap-3 px-2 py-2">
            <Pin kind="pickup" className="opacity-40" />
            <span className="w-24 shrink-0 text-[11px] text-muted-foreground">
              Pickup-{pickups.length + pending.length + 1}
            </span>
            <Input
              className="h-8 flex-1"
              placeholder="Enter Booking ID"
              value={bookingText}
              onChange={(e) => setBookingText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter') return;
                const id = parseBookingId(bookingText);
                if (id !== null) fetchBooking.mutate(id);
              }}
            />
            <Button
              size="sm"
              variant="outline"
              disabled={parseBookingId(bookingText) === null || fetchBooking.isPending}
              onClick={() => fetchBooking.mutate(parseBookingId(bookingText) as number)}
            >
              <RefreshCw /> {fetchBooking.isPending ? 'Fetching…' : 'Fetch'}
            </Button>
          </div>
          {fetchBooking.isError && (
            <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
              {getErrorMessage(fetchBooking.error)}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 items-end gap-3 rounded-xl border border-border px-4 py-3">
          <div className="text-center">
            <div className="text-[11px] text-muted-foreground">Driver Payout</div>
            <div className="text-lg font-semibold">
              {route.driver_pay === null ? '--' : `$${route.driver_pay}`}
            </div>
          </div>
          <div className="space-y-1">
            <Label htmlFor="new-pay" className="text-[11px]">
              New Driver Payout
            </Label>
            <Input
              id="new-pay"
              inputMode="decimal"
              placeholder="0.00"
              value={pay}
              onChange={(e) => setPay(e.target.value)}
            />
          </div>
        </div>
      </SheetBody>

      <SheetFooter>
        {save.isError && (
          <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
            {getErrorMessage(save.error)}
          </p>
        )}
        {/* The design puts a "Notify driver about route changes" checkbox here. The edit
                  endpoint sends no notification and takes no such flag — see BACKEND-NOTES.md —
                  so an unwired checkbox would promise the desk something that does not happen. */}
        <Button variant="accent" className="w-full" disabled={save.isPending} onClick={submit}>
          {save.isPending ? 'Updating…' : 'Update Route'}
        </Button>
      </SheetFooter>
    </>
  );
}
