/**
 * ELAYA → Usage. What the agents did, and what it cost.
 *
 * ============================================================================================
 * TWO READS, AND THEY ANSWER DIFFERENT QUESTIONS
 * ============================================================================================
 *
 * The rollup answers "what has this cost us"; the runs list answers "what happened on this one".
 * They are separate calls because the rollup is thirty days of arithmetic and the list is the
 * last fifty rows — refreshing one must not pay for the other.
 *
 * NOTHING ON THIS SCREEN IS LIVE. A cost figure that moved while somebody was reading it would
 * be unquotable. Refresh re-reads both, and says when it last did.
 */
import { useQuery } from '@tanstack/react-query';
import { RotateCcw } from 'lucide-react';

import { ErrorState } from '@/components/common/feedback/error-state';
import { EmptyState } from '@/components/common/feedback/empty-state';
import { Button } from '@/components/common/ui/button';
import { Skeleton } from '@/components/common/ui/skeleton';

import { runsQuery, spendQuery } from './apis/ai.api';
import { RunsTable } from './runs-table';
import { SpendStrip, SpendStripSkeleton } from './spend-strip';
import { formatCost, formatCount, formatDay } from './utils/cost';

export function UsagePanel() {
  const spend = useQuery(spendQuery());
  const runs = useQuery(runsQuery());

  const refreshing = spend.isFetching || runs.isFetching;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-base font-bold">Usage &amp; cost</h2>
        <Button
          variant="outline"
          size="sm"
          isLoading={refreshing}
          onClick={() => {
            void spend.refetch();
            void runs.refetch();
          }}
        >
          <RotateCcw />
          Refresh
        </Button>
      </div>

      {spend.isPending ? (
        <SpendStripSkeleton />
      ) : spend.isError ? (
        <div className="rounded-xl bg-surface">
          <ErrorState title="Couldn't load the cost figures" error={spend.error} onRetry={spend.refetch} />
        </div>
      ) : (
        <>
          <SpendStrip
            today={spend.data.today}
            last7={spend.data.last_7_days}
            last30={spend.data.last_30_days}
          />
          {spend.data.truncated && (
            <p role="status" className="text-xs text-warning">
              This window holds more runs than one read returns. Every figure above is a floor.
            </p>
          )}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ByAgent rows={spend.data.by_agent} />
            <ByDay rows={spend.data.by_day} />
          </div>
        </>
      )}

      <section className="space-y-3">
        <div>
          <h2 className="text-base font-bold">Recent runs</h2>
          {/* The ceiling is the server's, and it is worth printing: a desk reading "50" as "all"
              would conclude the agent had been quiet. */}
          <p className="text-xs text-muted-foreground">The last 50, newest first.</p>
        </div>
        {runs.isPending ? (
          <Skeleton className="h-64 rounded-xl" />
        ) : runs.isError ? (
          <div className="rounded-xl bg-surface">
            <ErrorState title="Couldn't load the runs" error={runs.error} onRetry={runs.refetch} />
          </div>
        ) : runs.data.length === 0 ? (
          <div className="rounded-xl bg-surface">
            <EmptyState
              title="No runs yet"
              description="A run is recorded every time an agent is asked something, whether it answered or not."
            />
          </div>
        ) : (
          <RunsTable runs={runs.data} />
        )}
      </section>
    </div>
  );
}

/** Dearest first. The question a cost screen answers is which agent is spending the money. */
function ByAgent({
  rows,
}: {
  rows: { agent: string; runs: number; answered: number; cost_micro: number }[];
}) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-base font-bold">By agent</h2>
        <p className="text-xs text-muted-foreground">Last 30 days, dearest first.</p>
      </div>
      <div className="overflow-hidden rounded-xl bg-surface">
        {rows.length === 0 ? (
          <EmptyState title="Nothing to split yet" />
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="h-11 bg-muted text-left">
                <th scope="col" className="px-4 text-xs font-semibold">
                  Agent
                </th>
                <th scope="col" className="px-4 text-right text-xs font-semibold">
                  Runs
                </th>
                <th scope="col" className="px-4 text-right text-xs font-semibold">
                  Answered
                </th>
                <th scope="col" className="px-4 text-right text-xs font-semibold">
                  Cost
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.agent} className="border-b border-border last:border-0">
                  <th scope="row" className="px-4 py-3 text-left text-sm font-semibold">
                    {row.agent}
                  </th>
                  <td className="px-4 py-3 text-right text-sm tabular-nums">{formatCount(row.runs)}</td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums">{formatCount(row.answered)}</td>
                  <td className="px-4 py-3 text-right text-sm font-semibold tabular-nums">
                    {formatCost(row.cost_micro)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

/**
 * The last fourteen Toronto days, newest at the top, INCLUDING THE QUIET ONES.
 *
 * A day with no runs is a row reading zero. Skipping it would hide the shape somebody opening
 * this screen is looking for: the day the agent was switched off.
 */
function ByDay({ rows }: { rows: { day: string; runs: number; cost_micro: number }[] }) {
  const busiest = Math.max(...rows.map((row) => row.cost_micro), 1);

  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-base font-bold">By day</h2>
        <p className="text-xs text-muted-foreground">Last 14 days, Toronto time.</p>
      </div>
      <div className="overflow-hidden rounded-xl bg-surface">
        <table className="w-full border-collapse">
          <thead>
            <tr className="h-11 bg-muted text-left">
              <th scope="col" className="px-4 text-xs font-semibold">
                Day
              </th>
              <th scope="col" className="px-4 text-right text-xs font-semibold">
                Runs
              </th>
              <th scope="col" className="px-4 text-right text-xs font-semibold">
                Cost
              </th>
              <th scope="col" className="w-2/5 px-4 text-xs font-semibold">
                <span className="sr-only">Share of the dearest day</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {[...rows].reverse().map((row) => (
              <tr key={row.day} className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-2 text-left text-sm font-semibold whitespace-nowrap">
                  {formatDay(row.day)}
                </th>
                <td className="px-4 py-2 text-right text-sm tabular-nums">{formatCount(row.runs)}</td>
                <td className="px-4 py-2 text-right text-sm tabular-nums">{formatCost(row.cost_micro)}</td>
                <td className="px-4 py-2">
                  {/* A bar, not a chart: one row against the dearest day, which is the only
                      comparison this table is for. Its own figure is in the column beside it. */}
                  <div aria-hidden className="h-2 w-full rounded-full bg-muted">
                    <div
                      className="h-2 rounded-full bg-accent"
                      style={{ width: `${Math.round((row.cost_micro / busiest) * 100)}%` }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
