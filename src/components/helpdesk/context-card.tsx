/**
 * One card of the context rail — page 13. A titled card of label/value rows with an optional
 * alert line.
 *
 * ============================================================================================
 * EACH CARD OWNS ITS OWN LOADING AND ITS OWN FAILURE
 * ============================================================================================
 *
 * A slow money query must not hold up the booking card, so a card renders its own three-row
 * skeleton and fails to its own one-line "could not load" without taking the rail with it. That
 * is why the state lives in the card rather than in the rail around it.
 *
 * NOTHING HERE IS EDITABLE. Every value that belongs to another module is a link to it — the
 * booking opens in Workspace, the person in Directory. Support reads; the owning module writes.
 * Same rule that keeps refunds in the money module.
 */
import type { ReactNode } from 'react';

import { Skeleton } from '@/components/common/ui/skeleton';

interface ContextCardProps {
  title: string;
  /** The card's rows. A row whose value is null is not drawn at all. */
  rows: readonly { label: string; value: ReactNode }[];
  /**
   * The one line under the rows. It states a POLICY, never a judgement: "Over the 15% Assured
   * limit" is a fact about the ride type; "this looks unfair" is not. Null inside the limit.
   */
  alert?: string | null;
  loading?: boolean;
  error?: boolean;
  children?: ReactNode;
}

export function ContextCard({ title, rows, alert, loading, error, children }: ContextCardProps) {
  return (
    <section className="rounded-xl bg-surface p-4">
      <h3 className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">{title}</h3>

      {loading ? (
        <div className="mt-3 space-y-2">
          {/* Three rows, the shape of what is coming. */}
          <Skeleton className="h-3.5 w-full" />
          <Skeleton className="h-3.5 w-4/5" />
          <Skeleton className="h-3.5 w-3/5" />
        </div>
      ) : error ? (
        <p className="mt-3 text-xs text-muted-foreground">Could not load this.</p>
      ) : (
        <>
          <dl className="mt-3 space-y-2">
            {rows
              .filter((row) => row.value !== null && row.value !== undefined && row.value !== '')
              .map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-3">
                  <dt className="shrink-0 text-xs text-muted-foreground">{row.label}</dt>
                  <dd className="min-w-0 text-right text-xs font-medium">{row.value}</dd>
                </div>
              ))}
          </dl>

          {alert && <p className="mt-3 border-t border-border pt-2 text-xs text-danger">{alert}</p>}
          {children}
        </>
      )}
    </section>
  );
}
