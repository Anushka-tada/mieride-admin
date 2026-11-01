/**
 * The five tiles above the list — page 6.
 *
 * ============================================================================================
 * FIVE COUNTS, ONE CALL
 * ============================================================================================
 *
 * They are rendered together and have to agree with each other: "23 need a person" beside
 * "9 unassigned" is nonsense if the two were counted a second apart on a moving queue.
 *
 * A tile is a label and a count. Nothing is clickable here — the number a desk lead can act on
 * is acted on through the filter bar below, and a tile that silently applied a filter would
 * leave the bar saying something different from the list.
 */
import { Skeleton } from '@/components/common/ui/skeleton';
import { cn } from '@/utils/cn';

import type { DeskMetrics } from '@/types/support.types';

interface MetricStripProps {
  metrics: DeskMetrics | undefined;
}

export function MetricStrip({ metrics }: MetricStripProps) {
  if (metrics === undefined) return <MetricStripSkeleton />;

  return (
    <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      <Tile label="Needs a person" value={metrics.needs_person} />
      <Tile label="Unassigned" value={metrics.unassigned} />
      {/* Already-breached is NOT folded in. A breach is not a warning, and averaging the two
          into one number is how a desk stops being able to tell them apart. */}
      <Tile label="Breaching in 15m" value={metrics.breaching_soon} alarming={metrics.breaching_soon > 0} />
      {/* Not a subset of the list below. Without it the desk cannot tell a quiet afternoon from
          an agent that has silently absorbed everything. */}
      <Tile label="ELAYA handling now" value={metrics.elaya_handling} />
      <Tile
        label="Deflected today"
        value={metrics.deflection_rate === null ? '—' : `${metrics.deflection_rate}%`}
        // Both terms are printed, so the percentage can be checked rather than trusted.
        foot={`${metrics.deflected_today} / ${metrics.closed_today}`}
      />
    </dl>
  );
}

function Tile({
  label,
  value,
  foot,
  alarming = false,
}: {
  label: string;
  value: number | string;
  foot?: string;
  alarming?: boolean;
}) {
  return (
    <div className="flex h-19 flex-col justify-between rounded-xl bg-surface px-4 py-3">
      <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
      <dd className="flex items-baseline justify-between gap-2">
        <span className={cn('text-[22px] leading-7 font-bold tabular-nums', alarming && 'text-danger')}>
          {value}
        </span>
        {foot && <span className="text-[11px] text-muted-foreground tabular-nums">{foot}</span>}
      </dd>
    </div>
  );
}

/** The strip's own skeleton: five tiles at the real height, not a spinner. */
export function MetricStripSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {Array.from({ length: 5 }, (_, i) => (
        <Skeleton key={i} className="h-19 rounded-xl" />
      ))}
    </div>
  );
}
