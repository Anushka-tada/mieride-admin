// src/components/bookings/components/complete-details/settlement-detail.tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Car, Check, Download, Flag, MapPin } from 'lucide-react';
import { useState } from 'react';
import { generatePath, useNavigate, useParams } from 'react-router';

import { getErrorMessage } from '@/apis/client';
import { ErrorState } from '@/components/common/feedback/error-state';
import { NotFound } from '@/components/common/feedback/not-found';
import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { Input } from '@/components/common/ui/input';
import { Label } from '@/components/common/ui/label';
import { Skeleton } from '@/components/common/ui/skeleton';
import { paths } from '@/config/paths';
import { queryKeys } from '@/config/query-keys';
import type { Route, Settlement } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { formatInstant, formatInstantTime } from '@/utils/date-time';

import { adjustRoute, completeRoute, settlementQuery, type SettleBody } from '../../apis/ride-routes.api';
import { ReceiptDialog } from '../../receipt-dialog';
import { RideTypeChip } from '../../route-cells';
import { CELL, HEAD, bookingLabel, twoDigits } from '../../utils/route-labels';

import { DriverCard, RouteSummaryBar } from '../../route-summary-bar';

const VERDICT: Record<string, { label: string; tone: string }> = {
  profit: { label: 'Profit Ride', tone: 'bg-emerald-100 text-emerald-700' },
  loss: { label: 'Loss Ride', tone: 'bg-rose-100 text-rose-700' },
  break_even: { label: 'Break-even Ride', tone: 'bg-amber-100 text-amber-700' },
};

/** "25.50" → 2550, so the column totals cannot drift the way adding decimals does. */
const cents = (amount: string): number => Math.round(Number(amount) * 100);
const money = (value: number): string => `$${(value / 100).toFixed(2)}`;

/**
 * Complete Ride Details: the rider charges, the driver's payout and the settlement.
 *
 * It serves TWO STATES. On a route still enroute the figures are a proposal and the page settles
 * it; on a settled route they are history and the page only reports. Which one it is comes from
 * the route's own state, never from how the desk arrived here.
 */
export function SettlementDetail() {
  const { routeId } = useParams();
  const id = Number(routeId);

  const settlement = useQuery({ ...settlementQuery(id), enabled: Number.isInteger(id) && id > 0 });

  if (!Number.isInteger(id) || id <= 0) return <NotFound />;
  if (settlement.isPending) return <Skeleton className="my-6 h-[40rem] w-full" />;
  if (settlement.isError) {
    return (
      <div className="py-10">
        <ErrorState
          title="Couldn't load this settlement"
          error={settlement.error}
          onRetry={() => void settlement.refetch()}
        />
      </div>
    );
  }

  // KEYED ON THE ROUTE AND ITS STATE: settling turns the editable figures into history, and the
  // form seeds itself from props rather than from an effect watching the query.
  return (
    <SettlementView
      key={`${settlement.data.route.id}-${settlement.data.route.state}`}
      id={id}
      data={settlement.data}
    />
  );
}

function SettlementView({ id, data }: { id: number; data: Settlement }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { route } = data;

  const [pay, setPay] = useState(route.driver_pay ?? '');
  const [waiting, setWaiting] = useState(route.waiting_charge);
  const [bonus, setBonus] = useState(route.driver_bonus);
  const [hst, setHst] = useState(route.driver_hst);
  const [adjusting, setAdjusting] = useState(false);
  const [receipt, setReceipt] = useState(false);

  const settle = useMutation({
    mutationFn: (body: SettleBody) => completeRoute(id, body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all }),
  });

  const done = route.state === 'completed';
  const verdict = data.score.verdict === null ? null : VERDICT[data.score.verdict];

  const finalToDriver = cents(pay || '0') + cents(waiting || '0') + cents(bonus || '0') + cents(hst || '0');

  return (
    <div className="space-y-5 py-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Complete Ride Details</h1>
          <p className="text-sm text-muted-foreground">
            Review the trip, rider charges, driver payout and final settlement.
          </p>
        </div>
        {done && verdict && (
          <span className={cn('rounded-lg px-4 py-2 text-sm font-semibold', verdict.tone)}>
            {verdict.label}
          </span>
        )}
      </div>

      <RouteSummaryBar route={route} settled={done} />

      <section>
        <h2 className="mb-2 text-lg font-semibold">Rider Booking Breakdown</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1150px] table-fixed border-separate border-spacing-0 text-left text-xs">
            <colgroup>
              <col className="w-12" />
              <col className="w-32" />
              <col className="w-24" />
              <col className="w-44" />
              <col className="w-44" />
              <col className="w-20" />
              <col className="w-20" />
              <col className="w-28" />
              <col className="w-32" />
              <col className="w-20" />
              <col className="w-20" />
              <col className="w-24" />
              <col className="w-24" />
            </colgroup>
            <thead>
              <tr className="h-10">
                <th className={cn(HEAD, 'rounded-l-lg')}>Sr.No</th>
                <th className={HEAD}>Rider Details</th>
                <th className={HEAD}>Booking ID</th>
                <th className={HEAD}>Source</th>
                <th className={HEAD}>Destination</th>
                <th className={HEAD}>Base Fare</th>
                <th className={HEAD}>Passengers</th>
                <th className={HEAD}>Ride Category</th>
                <th className={HEAD}>Ride Type</th>
                <th className={HEAD}>HST</th>
                <th className={HEAD}>Total</th>
                <th className={HEAD}>Drop-off time</th>
                <th className={cn(HEAD, 'rounded-r-lg')}>Paid Via</th>
              </tr>
            </thead>
            <tbody>
              {data.bookings.map((booking, i) => (
                <tr key={booking.booking_id} className="border-b border-border/60">
                  <td className={CELL}>{i + 1}.</td>
                  <td className={CELL}>{booking.rider}</td>
                  <td className={CELL}>{bookingLabel(booking.booking_id)}</td>
                  <td className={cn(CELL, 'truncate text-left')} title={booking.source}>
                    {booking.source}
                  </td>
                  <td className={cn(CELL, 'truncate text-left')} title={booking.destination}>
                    {booking.destination}
                  </td>
                  <td className={CELL}>${booking.base_fare}</td>
                  <td className={CELL}>{twoDigits(booking.passengers)}</td>
                  <td className={CELL}>{booking.category}</td>
                  <td className={CELL}>
                    <RideTypeChip name={booking.ride_type} accent={booking.accent} />
                  </td>
                  <td className={CELL}>${booking.hst}</td>
                  <td className={CELL}>${booking.total}</td>
                  <td className={CELL}>{formatInstantTime(booking.dropoff_time) ?? '--'}</td>
                  <td className={CELL}>{booking.paid_via ?? '--'}</td>
                </tr>
              ))}
              <tr className="bg-foreground text-background">
                <td className={cn(CELL, 'rounded-l-lg text-left')} colSpan={5}>
                  Total
                </td>
                <td className={CELL}>${data.rider_base}</td>
                <td className={CELL}>{twoDigits(data.bookings.reduce((sum, b) => sum + b.passengers, 0))}</td>
                <td className={CELL} colSpan={2} />
                <td className={CELL}>${data.rider_hst}</td>
                <td className={CELL}>${data.rider_total}</td>
                <td className={cn(CELL, 'rounded-r-lg')} colSpan={2} />
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1fr_20rem_22rem]">
        <div className="grid gap-3 sm:grid-cols-2">
          <Stat value={`$${data.rider_total}`} label="Rider Total" />
          <Stat value={route.driver_pay === null ? '--' : `$${route.driver_pay}`} label="Driver Pay" />
          <Stat value={`$${data.net_collection}`} label="Net Collection (Admin)" />
          <Stat value={`$${route.adjustment}`} label="Adjustment" />
          <Stat value={formatInstant(route.first_pickup_at) ?? '--'} label="Scheduled Pickup" />
          <Stat
            value={
              formatInstant(
                data.bookings.reduce<string | null>(
                  (latest, b) =>
                    b.dropoff_time && (latest === null || b.dropoff_time > latest) ? b.dropoff_time : latest,
                  null,
                ),
              ) ?? '--'
            }
            label="Actual Completion"
          />
        </div>

        <DriverCard route={route} />

        <section>
          <h2 className="mb-2 text-lg font-semibold">Settlement Summary</h2>
          <table className="w-full border-separate border-spacing-0 text-left text-xs">
            <thead>
              <tr className="h-9">
                <th className={cn(HEAD, 'rounded-l-lg text-left')}>Description</th>
                <th className={cn(HEAD, 'rounded-r-lg')}>Amount</th>
              </tr>
            </thead>
            <tbody>
              <SummaryRow label="Total Amount Collected" value={`$${data.rider_total}`} />
              <SummaryRow
                label="Driver Share"
                value={done ? `$${route.driver_pay ?? '0.00'}` : undefined}
                editable={!done}
                input={pay}
                onInput={setPay}
              />
              <SummaryRow
                label="Waiting Charge"
                value={done ? `$${route.waiting_charge}` : undefined}
                editable={!done}
                input={waiting}
                onInput={setWaiting}
              />
              <SummaryRow
                label="Bonus / Compensation"
                value={done ? `$${route.driver_bonus}` : undefined}
                editable={!done}
                input={bonus}
                onInput={setBonus}
              />
              <SummaryRow
                label="Driver HST"
                value={done ? `$${route.driver_hst}` : undefined}
                editable={!done}
                input={hst}
                onInput={setHst}
              />
              <tr>
                <td className="bg-accent px-3 py-2 font-semibold text-accent-foreground">
                  Final Paid To Driver
                </td>
                <td className="bg-accent px-3 py-2 text-right font-semibold text-accent-foreground">
                  {money(finalToDriver)}
                </td>
              </tr>
              <tr>
                <td className="rounded-bl-lg bg-foreground px-3 py-2 font-semibold text-background">
                  Net Collection (Admin)
                </td>
                <td className="rounded-br-lg bg-foreground px-3 py-2 text-right font-semibold text-background">
                  ${data.net_collection}
                </td>
              </tr>
            </tbody>
          </table>
          {/* `net_collection` is BEFORE the fixed cost, so it is not the margin — the verdict is. */}
          <p className="mt-2 text-[11px] text-muted-foreground">{data.score.note}</p>
        </section>
      </div>

      <StopTimeline route={route} />

      {settle.isError && (
        <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
          {getErrorMessage(settle.error)}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            onClick={() =>
              void navigate(generatePath(paths.bookingsTab, { tab: done ? 'completed' : 'enroute' }))
            }
          >
            <ArrowLeft /> Back
          </Button>
          {done && <Button onClick={() => setAdjusting(true)}>Post-Ride Adjustment</Button>}
          {!done && (
            <Button
              variant="accent"
              disabled={settle.isPending || pay.trim() === ''}
              onClick={() =>
                settle.mutate({
                  driver_pay: pay.trim(),
                  waiting_charge: waiting.trim() || '0.00',
                  driver_bonus: bonus.trim() || '0.00',
                  driver_hst: hst.trim() || '0.00',
                })
              }
            >
              {settle.isPending ? 'Settling…' : 'Complete & Settle'}
            </Button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setReceipt(true)}>
            <Download /> Receipts
          </Button>
          {verdict && !done && <Badge>{verdict.label}</Badge>}
        </div>
      </div>

      <AdjustmentDialog
        routeId={id}
        open={adjusting}
        onOpenChange={setAdjusting}
        current={route.adjustment}
      />
      <ReceiptDialog scope="route" id={id} open={receipt} onOpenChange={setReceipt} />
    </div>
  );
}

/**
 * The band across the bottom of the design: one card per stop, in the order they were driven,
 * with the times the driver and the rider each recorded.
 *
 * A SETTLED ROUTE, SO EVERY TIME IS KNOWN — these are `arrived_at` and `completed_at` as they were
 * written at the stop, not estimates. A stop still missing one prints `--` rather than borrowing
 * the other, because the two answer different questions: when the car got there, and when the
 * rider got in or out.
 */
function StopTimeline({ route }: { route: Route }) {
  const ordered = [
    ...route.stops.filter((s) => s.kind === 'pickup'),
    ...route.stops.filter((s) => s.kind === 'dropoff'),
  ];
  if (ordered.length === 0) return null;

  const dropoffs = ordered.filter((s) => s.kind === 'dropoff');

  return (
    <section className="overflow-x-auto rounded-xl border border-border px-5 py-5">
      <ol className="flex min-w-max items-start gap-0">
        {ordered.map((stop) => {
          const done = stop.completed_at !== null;
          const last = stop.kind === 'dropoff' && stop === dropoffs[dropoffs.length - 1];
          return (
            <li key={stop.id} className="flex w-56 shrink-0 flex-col">
              <div className="flex items-center">
                <span
                  className={cn(
                    'grid size-8 shrink-0 place-items-center rounded-full border-2',
                    done
                      ? stop.kind === 'pickup'
                        ? 'border-accent bg-emerald-500 text-white'
                        : 'border-accent bg-rose-500 text-white'
                      : 'border-border bg-surface text-muted-foreground',
                  )}
                >
                  {done && stop.kind === 'pickup' ? (
                    <Check className="size-4" aria-hidden />
                  ) : (
                    <MapPin className="size-4" aria-hidden />
                  )}
                </span>
                <span className={cn('h-1 flex-1', done ? 'bg-accent' : 'bg-border')} aria-hidden />
              </div>

              <div className="mt-3 mr-3 rounded-lg border border-border px-3 py-2">
                <p className="text-[12px] leading-tight" title={stop.address}>
                  {stop.address}
                </p>
                <div className="mt-2 space-y-1">
                  {stop.kind === 'pickup' && (
                    <Chip tone="bg-sky-50 text-sky-700" label="Driver arrived" at={stop.arrived_at} />
                  )}
                  <Chip
                    tone={
                      stop.kind === 'pickup' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                    }
                    label={stop.kind === 'pickup' ? 'Picked up' : last ? 'Final Drop-off' : 'Drop-off'}
                    at={stop.completed_at}
                  />
                </div>
              </div>
            </li>
          );
        })}
        <li className="flex flex-col">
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
      {/* The design also puts a Trip Chat button under each pickup. There is no chat endpoint —
          see BACKEND-NOTES.md — so the card carries only what was actually recorded. */}
    </section>
  );
}

function Chip({ tone, label, at }: { tone: string; label: string; at: string | null }) {
  return (
    <div className={cn('flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] font-semibold', tone)}>
      <Car className="size-3 shrink-0" aria-hidden />
      <span>{label}</span>
      <span className="ml-auto">{formatInstantTime(at) ?? '--'}</span>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-border px-4 py-4">
      <div className="text-xl font-semibold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  editable = false,
  input,
  onInput,
}: {
  label: string;
  value?: string;
  editable?: boolean;
  input?: string;
  onInput?: (value: string) => void;
}) {
  return (
    <tr className="border-b border-border/60">
      <td className="px-3 py-2">{label}</td>
      <td className="px-3 py-2 text-right">
        {editable ? (
          <Input
            inputMode="decimal"
            className="ml-auto h-8 w-24 text-right"
            placeholder="0.00"
            value={input ?? ''}
            onChange={(e) => onInput?.(e.target.value)}
          />
        ) : (
          value
        )}
      </td>
    </tr>
  );
}

/** A delta BESIDE the settlement — it never rewrites it, and the route stays completed. */
function AdjustmentDialog({
  routeId,
  open,
  onOpenChange,
  current,
}: {
  routeId: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  current: string;
}) {
  const queryClient = useQueryClient();
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');

  const adjust = useMutation({
    mutationFn: () => adjustRoute(routeId, { amount: amount.trim(), ...(reason ? { reason } : {}) }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      setAmount('');
      setReason('');
      onOpenChange(false);
    },
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[min(94vw,440px)] p-6">
        <DialogHeader>
          <DialogTitle>Post-Ride Adjustment</DialogTitle>
          <DialogDescription>
            A signed correction beside the settlement. The ride stays completed and the original figures stay
            as they were. Current adjustment: ${current}.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 pt-2">
          <div className="space-y-1">
            <Label htmlFor="adjust-amount">Amount</Label>
            <Input
              id="adjust-amount"
              inputMode="decimal"
              placeholder="-5.00 to take back, 5.00 to pay more"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="adjust-reason">Reason</Label>
            <Input
              id="adjust-reason"
              placeholder="Why the figure moved"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>
          {adjust.isError && (
            <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
              {getErrorMessage(adjust.error)}
            </p>
          )}
          <Button
            variant="accent"
            className="w-full"
            disabled={adjust.isPending || amount.trim() === ''}
            onClick={() => adjust.mutate()}
          >
            {adjust.isPending ? 'Saving…' : 'Save adjustment'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
