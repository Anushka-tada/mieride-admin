// src/components/bookings/components/assign-driver/assign-panel.tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { generatePath, useNavigate, useParams } from 'react-router';

import { getErrorMessage } from '@/apis/client';
import { ErrorState } from '@/components/common/feedback/error-state';
import { NotFound } from '@/components/common/feedback/not-found';
import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import { Input } from '@/components/common/ui/input';
import { Label } from '@/components/common/ui/label';
import { Skeleton } from '@/components/common/ui/skeleton';
import { paths } from '@/config/paths';
import { queryKeys } from '@/config/query-keys';
import type { PaySuggestion } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { formatInstant } from '@/utils/date-time';

import { assignRoute, assignmentPanelQuery, postToBoard } from '../../apis/ride-routes.api';
import { RouteOverviewSheet } from '../../route-overview-sheet';

import { DriverPicker } from './driver-picker';

const SUGGESTION_LABEL: Record<PaySuggestion['kind'], string> = {
  standard: 'Standard Pay',
  break_even: 'Break-Even Pay',
  priority: 'Priority Pay',
};

/**
 * Manual Ride Assignment: pick a driver, set the pay, assign or post to the board.
 *
 * The money is the point of the screen. Rider Total and Mie Reserve come from the ledger, and the
 * margin beside the pay box is computed from them — so the desk sees the consequence of the figure
 * it is typing before it commits, not after.
 */
export function AssignPanel() {
  const { routeId } = useParams();
  const id = Number(routeId);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [drivers, setDrivers] = useState<Set<number>>(new Set());
  const [tab, setTab] = useState('all');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  // Null means "the desk has not typed": the box then SHOWS the standard suggestion rather than
  // an effect writing it into state, so there is no render where the field is briefly empty.
  const [typedPay, setTypedPay] = useState<string | null>(null);
  const [chosen, setChosen] = useState<string | undefined>();
  const [showRoute, setShowRoute] = useState(false);

  const panel = useQuery({ ...assignmentPanelQuery(id), enabled: Number.isInteger(id) && id > 0 });

  const standard = panel.data?.suggestions.find((s) => s.kind === 'standard');
  const pay = typedPay ?? standard?.amount ?? '';
  const picked = typedPay === null ? standard?.kind : chosen;

  function setPay(amount: string, suggestion?: string) {
    setTypedPay(amount);
    setChosen(suggestion);
  }

  const back = () => void navigate(generatePath(paths.bookingsTab, { tab: 'manual' }));

  const assign = useMutation({
    mutationFn: () =>
      assignRoute(id, { driver_ids: [...drivers], pay, ...(picked ? { suggestion: picked } : {}) }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      void navigate(generatePath(paths.bookingsTab, { tab: 'assigned' }));
    },
  });

  const board = useMutation({
    mutationFn: () => postToBoard(id, { pay, ...(picked ? { suggestion: picked } : {}) }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      void navigate(generatePath(paths.bookingsTab, { tab: 'assigned' }));
    },
  });

  if (!Number.isInteger(id) || id <= 0) return <NotFound />;

  if (panel.isPending) {
    return (
      <div className="grid gap-6 py-6 lg:grid-cols-[1.4fr_1fr]">
        <Skeleton className="h-[32rem] w-full" />
        <Skeleton className="h-[32rem] w-full" />
      </div>
    );
  }
  if (panel.isError) {
    return (
      <div className="py-10">
        <ErrorState
          title="Couldn't load this route"
          error={panel.error}
          onRetry={() => void panel.refetch()}
        />
      </div>
    );
  }

  const { route } = panel.data;
  const margin = marginOf(panel.data.rider_total, panel.data.mie_reserve, pay);
  const busy = assign.isPending || board.isPending;
  const payable = pay.trim() !== '' && Number(pay) > 0;

  return (
    <div className="py-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Manual Ride Assignment</h1>
          <p className="text-sm text-muted-foreground">
            Select a driver, set the payment, and assign or post the ride.
          </p>
        </div>
        <Button variant="outline" onClick={back}>
          <ArrowLeft /> Back to Manual
        </Button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <DriverPicker
          tab={tab}
          onTabChange={setTab}
          q={q}
          onQChange={(next) => {
            setQ(next);
            setPage(1);
          }}
          page={page}
          onPageChange={setPage}
          selected={drivers}
          onToggle={(driverId) =>
            setDrivers((current) => {
              const next = new Set(current);
              if (next.has(driverId)) next.delete(driverId);
              else next.add(driverId);
              return next;
            })
          }
        />

        <aside className="space-y-4">
          <div className="rounded-xl border border-border px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm">
                Group ID : <strong>{route.group_id}</strong>
              </span>
              <button
                type="button"
                className="text-sm font-semibold text-primary underline-offset-2 hover:underline"
                onClick={() => setShowRoute(true)}
              >
                View Route
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold uppercase">
                {route.from_city} → {route.to_city}
              </span>
              <Badge tone="assured">{route.ride_type}</Badge>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-foreground px-4 py-3 text-background">
            <span className="text-sm">
              First Pickup Time :{' '}
              <strong className="text-accent">{formatInstant(route.first_pickup_at)}</strong>
            </span>
            <span className="text-xs opacity-80">Pickup Extension {route.pickup_extension_minutes} min</span>
          </div>

          <dl className="divide-y divide-border rounded-xl border border-border">
            <Money
              label="Rider Total"
              hint="Total collected from riders"
              value={`$${panel.data.rider_total}`}
            />
            <Money
              label="Mie Reserve"
              hint={panel.data.mie_reserve_note ?? 'Fixed operating and expense cost'}
              value={panel.data.mie_reserve === null ? '--' : `$${panel.data.mie_reserve}`}
            />
          </dl>

          <div className="rounded-xl border border-border px-4 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Label htmlFor="driver-pay" className="text-sm">
                Enter Driver Pay
              </Label>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 rounded-lg border border-input px-2">
                  <span className="text-sm text-muted-foreground">$</span>
                  <Input
                    id="driver-pay"
                    inputMode="decimal"
                    className="w-24 border-0 px-1 focus-visible:ring-0"
                    value={pay}
                    onChange={(e) => setPay(e.target.value)}
                  />
                </div>
                {margin !== null && (
                  <span
                    className={cn(
                      'text-sm font-semibold',
                      margin.verdict === 'loss'
                        ? 'text-rose-600'
                        : margin.verdict === 'profit'
                          ? 'text-emerald-600'
                          : 'text-muted-foreground',
                    )}
                  >
                    {margin.text}
                  </span>
                )}
              </div>
            </div>

            <h3 className="mt-5 mb-2 text-sm font-semibold">ELAYA Pay Suggestions</h3>
            <ul className="space-y-2">
              {panel.data.suggestions.map((suggestion) => (
                <li key={suggestion.kind}>
                  <button
                    type="button"
                    disabled={suggestion.amount === null}
                    onClick={() => setPay(suggestion.amount as string, suggestion.kind)}
                    className={cn(
                      'grid w-full grid-cols-[1fr_1fr_1fr_1.2fr] items-center gap-2 rounded-lg border px-3 py-2 text-left text-[11px]',
                      picked === suggestion.kind ? 'border-accent bg-accent/10' : 'border-border',
                      suggestion.amount === null && 'opacity-60',
                    )}
                  >
                    <span>
                      <span className="block text-muted-foreground">{SUGGESTION_LABEL[suggestion.kind]}</span>
                      <strong className="text-[13px]">
                        {suggestion.amount === null ? '--' : `$${suggestion.amount}`}
                      </strong>
                    </span>
                    <span>
                      <span className="block text-muted-foreground">Acceptance</span>
                      {/* Null until a model predicts it: the panel shows nothing, not a guess. */}
                      <strong className="capitalize">{suggestion.acceptance ?? '--'}</strong>
                    </span>
                    <span>
                      <span className="block text-muted-foreground">Margin</span>
                      <strong className={marginTone(suggestion.margin)}>
                        {marginText(suggestion.margin)}
                      </strong>
                    </span>
                    <span className="text-muted-foreground">{suggestion.note}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {(assign.isError || board.isError) && (
            <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
              {getErrorMessage(assign.error ?? board.error)}
            </p>
          )}

          <div className="grid grid-cols-2 gap-3">
            <Button disabled={!payable || busy} onClick={() => board.mutate()}>
              {board.isPending ? 'Posting…' : 'Post to Ride Board'}
            </Button>
            <Button
              variant="accent"
              disabled={!payable || drivers.size === 0 || busy}
              onClick={() => assign.mutate()}
            >
              {assign.isPending ? 'Assigning…' : 'Assign Now'}
            </Button>
          </div>
          {drivers.size === 0 && (
            <p className="text-[11px] text-muted-foreground">
              Assign Now needs at least one driver ticked. Post to Ride Board offers it to everyone.
            </p>
          )}
        </aside>
      </div>

      <RouteOverviewSheet route={route} open={showRoute} onOpenChange={setShowRoute} />
    </div>
  );
}

function Money({ label, hint, value }: { label: string; hint: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3">
      <span>
        <span className="block text-sm font-medium">{label}</span>
        <span className="block text-[11px] text-muted-foreground">{hint}</span>
      </span>
      <strong className="text-lg">{value}</strong>
    </div>
  );
}

/** "25.50" → 2550. Money is counted in cents, so a sum of decimals cannot drift. */
const cents = (amount: string): number => Math.round(Number(amount) * 100);

/**
 * What is left after the driver and the reserve.
 *
 * THE SAME ARITHMETIC THE SUGGESTIONS USE, in cents as the server does it, so the live figure and
 * the three rows cannot disagree. Null while the reserve is unknown: a margin computed without it
 * reads high, and a desk that trusts it pays a driver more than the ride earns.
 */
function marginOf(
  riderTotal: string,
  reserve: string | null,
  pay: string,
): { text: string; verdict: 'profit' | 'loss' | 'break_even' } | null {
  if (reserve === null || pay.trim() === '' || !Number.isFinite(Number(pay))) return null;
  const left = cents(riderTotal) - cents(reserve) - cents(pay);
  if (left === 0) return { text: '$0.00 Break-Even', verdict: 'break_even' };
  const money = `$${(Math.abs(left) / 100).toFixed(2)}`;
  return left > 0
    ? { text: `+${money} Profit`, verdict: 'profit' }
    : { text: `-${money} Loss`, verdict: 'loss' };
}

/** The server sends a signed decimal ("7.00", "-7.00"); the design prints it as profit or loss. */
function marginText(margin: string | null): string {
  if (margin === null) return '--';
  const value = cents(margin);
  if (value === 0) return '$0.00';
  const money = `$${(Math.abs(value) / 100).toFixed(2)}`;
  return value > 0 ? `+${money} Profit` : `-${money} Loss`;
}

function marginTone(margin: string | null): string {
  if (margin === null) return '';
  const value = cents(margin);
  if (value === 0) return '';
  return value > 0 ? 'text-emerald-600' : 'text-rose-600';
}
