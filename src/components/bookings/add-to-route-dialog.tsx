// src/components/bookings/add-to-route-dialog.tsx
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { RefreshCw } from 'lucide-react';
import { useState } from 'react';

import { getErrorMessage } from '@/apis/client';
import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/common/ui/dialog';
import { Input } from '@/components/common/ui/input';
import { Label } from '@/components/common/ui/label';
import { queryKeys } from '@/config/query-keys';
import type { AddToRoutePreview, Route } from '@/types/ride-routes.types';
import { formatInstant } from '@/utils/date-time';

import { addToRoute, fetchRoute, previewAddition, type AddToRouteBody } from './apis/ride-routes.api';
import { StopTimeline } from './route-overview-sheet';
import { Pin } from './route-cells';
import { bookingLabel, tripEstimate, twoDigits } from './utils/route-labels';

interface Props {
  /** The bookings the desk ticked in the queue. */
  bookingIds: number[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdded?: () => void;
}

/** `GRP00012` or `12` — the desk types what it can see on the row. */
function parseGroupId(text: string): number | null {
  const digits = text.trim().replace(/^GRP/i, '');
  const id = Number(digits);
  return Number.isInteger(id) && id > 0 ? id : null;
}

/**
 * Add to Route: put already-booked riders onto a route that exists, rather than building another.
 *
 * TWO CALLS, NOT ONE. The preview writes nothing and returns the Impact Summary, so the desk sees
 * what the addition does to the pickup time, the route and the driver's pay BEFORE it happens.
 */
export function AddToRouteDialog({ bookingIds, open, onOpenChange, onAdded }: Props) {
  const queryClient = useQueryClient();
  const [groupText, setGroupText] = useState('');
  const [route, setRoute] = useState<Route | null>(null);
  const [preview, setPreview] = useState<AddToRoutePreview | null>(null);
  const [firstPickup, setFirstPickup] = useState('');
  const [minutes, setMinutes] = useState('');
  const [distance, setDistance] = useState('');
  const [pay, setPay] = useState('');

  const fetchOne = useMutation({
    mutationFn: (id: number) => fetchRoute(id),
    onSuccess: (found) => {
      setRoute(found);
      setPreview(null);
      setFirstPickup(found.first_pickup_at.slice(0, 16));
      setMinutes(found.route_minutes === null ? '' : String(found.route_minutes));
      setDistance(found.distance_km ?? '');
      setPay(found.driver_pay ?? '');
    },
  });

  function body(): AddToRouteBody {
    const proposal: AddToRouteBody = { booking_ids: bookingIds };
    if (!route) return proposal;
    const nextMinutes = minutes.trim() === '' ? null : Number(minutes);
    if (nextMinutes !== route.route_minutes) proposal.route_minutes = nextMinutes;
    const nextDistance = distance.trim() === '' ? null : distance.trim();
    if (nextDistance !== route.distance_km) proposal.distance_km = nextDistance;
    const nextPay = pay.trim() === '' ? null : pay.trim();
    if (nextPay !== route.driver_pay) proposal.driver_pay = nextPay;
    if (firstPickup && firstPickup !== route.first_pickup_at.slice(0, 16)) {
      proposal.first_pickup_at = new Date(firstPickup).toISOString();
    }
    return proposal;
  }

  const runPreview = useMutation({
    mutationFn: () => previewAddition(route!.id, body()),
    onSuccess: setPreview,
  });

  const send = useMutation({
    mutationFn: () => addToRoute(route!.id, body()),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      onAdded?.();
      onOpenChange(false);
    },
  });

  const addedIds = new Set(preview?.added.map((a) => a.booking_id) ?? []);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        // Closing throws the draft away: the next booking selection starts from nothing.
        if (!next) {
          setGroupText('');
          setRoute(null);
          setPreview(null);
        }
        onOpenChange(next);
      }}
    >
      <DialogContent className="h-dvh w-screen max-w-none overflow-hidden p-0">
        <div className="grid h-full grid-cols-1 divide-x divide-border lg:grid-cols-[1.2fr_1fr]">
          {/* ---- left: pick the route and correct its figures ---- */}
          <section className="overflow-y-auto px-7 py-6">
            <DialogTitle className="text-xl font-semibold">Route Setup</DialogTitle>
            <DialogDescription>Find the group, adjust timing, and arrange the stop order.</DialogDescription>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <div className="min-w-60 flex-1 space-y-1">
                <Label htmlFor="group-id" className="text-[11px]">
                  Group ID
                </Label>
                <Input
                  id="group-id"
                  placeholder="Enter Group ID, e.g. GRP00012"
                  value={groupText}
                  onChange={(e) => setGroupText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key !== 'Enter') return;
                    const id = parseGroupId(groupText);
                    if (id !== null) fetchOne.mutate(id);
                  }}
                />
              </div>
              <Button
                disabled={parseGroupId(groupText) === null || fetchOne.isPending}
                onClick={() => fetchOne.mutate(parseGroupId(groupText) as number)}
              >
                <RefreshCw /> {fetchOne.isPending ? 'Fetching…' : 'Fetch Route'}
              </Button>
            </div>

            {fetchOne.isError && (
              <p className="bg-destructive/10 text-destructive mt-3 rounded-md px-3 py-2 text-xs">
                {getErrorMessage(fetchOne.error)}
              </p>
            )}

            {route && (
              <>
                <dl className="mt-5 grid grid-cols-2 gap-y-3 rounded-xl bg-foreground px-5 py-4 text-background sm:grid-cols-3 lg:grid-cols-6">
                  <Figure label="Group ID" value={route.group_id} />
                  <Figure label="Status" value={<Badge tone="assured">{route.state}</Badge>} />
                  <Figure
                    label="Passengers"
                    value={route.passengers === null ? '--' : twoDigits(route.passengers)}
                  />
                  <Figure
                    label="Driver Payout"
                    value={route.driver_pay === null ? '--' : `$${route.driver_pay}`}
                  />
                  <Figure label="First Pickup Time" value={formatInstant(route.first_pickup_at) ?? '--'} />
                  <Figure
                    label="Trip Estimate"
                    value={tripEstimate(route.route_minutes, route.distance_km)}
                  />
                </dl>

                <div className="mt-4 grid gap-3 sm:grid-cols-4">
                  <Field label="First Pickup Time">
                    <Input
                      type="datetime-local"
                      value={firstPickup}
                      onChange={(e) => setFirstPickup(e.target.value)}
                    />
                  </Field>
                  <Field label="Trip Estimate (Time)">
                    <Input
                      type="number"
                      min={0}
                      placeholder="Mins"
                      value={minutes}
                      onChange={(e) => setMinutes(e.target.value)}
                    />
                  </Field>
                  <Field label="Trip Estimate (Distance)">
                    <Input
                      inputMode="decimal"
                      placeholder="Km"
                      value={distance}
                      onChange={(e) => setDistance(e.target.value)}
                    />
                  </Field>
                  <Field label="Driver Payout">
                    <Input
                      inputMode="decimal"
                      placeholder="0.00"
                      value={pay}
                      onChange={(e) => setPay(e.target.value)}
                    />
                  </Field>
                </div>

                <ul className="mt-5 divide-y divide-border/60">
                  {(preview?.route.stops ?? route.stops).map((stop) => (
                    <li key={stop.id} className="flex items-center gap-3 py-2.5 text-[12px]">
                      <Pin kind={stop.kind} />
                      <span className="w-20 shrink-0 capitalize">{stop.kind}</span>
                      <span className="w-28 shrink-0 text-muted-foreground">
                        {bookingLabel(stop.booking_id)}
                      </span>
                      <span className="min-w-0 flex-1 truncate">{stop.address}</span>
                      <Badge tone={addedIds.has(stop.booking_id) ? 'assured' : 'neutral'}>
                        {addedIds.has(stop.booking_id) ? 'New' : 'Existing'}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          {/* ---- right: what the addition does ---- */}
          <section className="overflow-y-auto bg-muted/30 px-7 py-6">
            <h2 className="text-xl font-semibold">Route Preview</h2>
            <p className="text-sm text-muted-foreground">
              Review the updated route, trip impact, and driver request.
            </p>

            {!route ? (
              <p className="mt-10 text-center text-xs text-muted-foreground">
                Fetch a route to see what these {bookingIds.length} booking
                {bookingIds.length === 1 ? '' : 's'} would do to it.
              </p>
            ) : !preview ? (
              <Button
                className="mt-6 w-full"
                disabled={runPreview.isPending}
                onClick={() => runPreview.mutate()}
              >
                {runPreview.isPending ? 'Checking…' : 'Preview the impact'}
              </Button>
            ) : (
              <>
                <dl className="mt-5 grid grid-cols-2 gap-y-3 rounded-xl bg-emerald-600 px-5 py-4 text-white lg:grid-cols-4">
                  <Figure
                    label="New Pickup Time"
                    value={formatInstant(preview.route.first_pickup_at) ?? '--'}
                  />
                  <Figure
                    label="New Trip Estimate"
                    value={tripEstimate(preview.route.route_minutes, preview.route.distance_km)}
                  />
                  <Figure
                    label="Passenger"
                    value={preview.route.passengers === null ? '--' : twoDigits(preview.route.passengers)}
                  />
                  <Figure
                    label="Driver Payout"
                    value={preview.route.driver_pay === null ? '--' : `$${preview.route.driver_pay}`}
                  />
                </dl>

                <h3 className="mt-5 mb-2 text-sm font-semibold">Impact Summary</h3>
                <div className="grid grid-cols-2 divide-border rounded-xl border border-border bg-surface sm:grid-cols-4 sm:divide-x">
                  <Delta label="Pickup Shift" value={preview.impact.pickup_shift} />
                  <Delta label="Route Time" value={preview.impact.route_time} />
                  <Delta label="Distance" value={preview.impact.distance} />
                  <Delta label="Driver Payout" value={preview.impact.driver_payout} />
                </div>

                {/* The route-time hike is a POLICY breach, not a number — it gets its own line. */}
                {preview.impact.breaks_route_hike && (
                  <p className="bg-destructive/10 text-destructive mt-3 rounded-md px-3 py-2 text-xs">
                    This addition pushes the route past the allowed time increase.
                  </p>
                )}

                <div className="mt-5">
                  <StopTimeline stops={preview.route.stops} />
                </div>

                {send.isError && (
                  <p className="bg-destructive/10 text-destructive mt-3 rounded-md px-3 py-2 text-xs">
                    {getErrorMessage(send.error)}
                  </p>
                )}
                {/* The design's "Notify driver about route changes" checkbox has no flag behind it
                    — see BACKEND-NOTES.md. */}
                <Button
                  variant="accent"
                  className="mt-5 w-full"
                  disabled={send.isPending}
                  onClick={() => send.mutate()}
                >
                  {send.isPending ? 'Sending…' : 'Send Request'}
                </Button>
              </>
            )}
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Figure({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="px-1">
      <dt className="text-[11px] opacity-70">{label}</dt>
      <dd className="text-sm font-semibold">{value}</dd>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <Label className="text-[11px]">{label}</Label>
      {children}
    </div>
  );
}

/** `+10 min` / `-$4.00`. The sign arrives in the string; null means the figure is not known. */
function Delta({ label, value }: { label: string; value: string | null }) {
  const negative = value?.includes('-') ?? false;
  return (
    <div className="px-3 py-3 text-center">
      <div className="text-[11px] text-muted-foreground">{label}</div>
      <div
        className={
          negative ? 'text-sm font-semibold text-rose-600' : 'text-sm font-semibold text-emerald-600'
        }
      >
        {value ?? '--'}
      </div>
    </div>
  );
}
