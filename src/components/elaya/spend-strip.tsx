/**
 * What the agents have cost, in the three windows somebody actually asks about.
 *
 * ============================================================================================
 * EVERY TILE PRINTS BOTH TERMS
 * ============================================================================================
 *
 * A cost beside its run count, and answered beside attempted. A single number — "$1.42" — cannot
 * be checked against anything, and the first question anybody asks of it is "out of how many".
 *
 * NOTHING HERE IS A LIMIT. No request is refused because of a figure on this screen. It is a
 * record; a record that could stop a request would be a control wearing a record's name.
 */
import { Skeleton } from '@/components/common/ui/skeleton';

import { formatCost, formatCount } from './utils/cost';

import type { AiSpendWindow } from '@/types/ai.types';

interface SpendStripProps {
  today: AiSpendWindow;
  last7: AiSpendWindow;
  last30: AiSpendWindow;
}

export function SpendStrip({ today, last7, last30 }: SpendStripProps) {
  return (
    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <Tile label="Today" window={today} />
      <Tile label="Last 7 days" window={last7} />
      <Tile label="Last 30 days" window={last30} />
    </dl>
  );
}

function Tile({ label, window: w }: { label: string; window: AiSpendWindow }) {
  return (
    <div className="rounded-xl bg-surface px-4 py-3">
      <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
      <dd className="mt-1 flex items-baseline justify-between gap-2">
        <span className="text-[22px] leading-7 font-bold tabular-nums">{formatCost(w.cost_micro)}</span>
        <span className="text-[11px] text-muted-foreground tabular-nums">
          {formatCount(w.runs)} {w.runs === 1 ? 'run' : 'runs'}
        </span>
      </dd>
      <dd className="mt-2 flex items-center justify-between gap-2 border-t border-border pt-2 text-[11px] text-muted-foreground tabular-nums">
        <span>
          {formatCount(w.answered)} answered
          {w.failed > 0 && <span className="text-danger"> · {formatCount(w.failed)} failed</span>}
        </span>
        <span>
          {formatCount(w.tokens_in)} in · {formatCount(w.tokens_out)} out
        </span>
      </dd>
    </div>
  );
}

export function SpendStripSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {Array.from({ length: 3 }, (_, i) => (
        <Skeleton key={i} className="h-25 rounded-xl" />
      ))}
    </div>
  );
}
