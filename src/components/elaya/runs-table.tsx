/**
 * The last fifty runs: what each one cost, and whether it answered anybody.
 *
 * ============================================================================================
 * `complete` IS THE ONLY OUTCOME THAT ANSWERED
 * ============================================================================================
 *
 * The other five are not errors and are not all equal: `stopped` is the person asking it to
 * stop, `budget_spent` is the ceiling doing its job, `failed` is the only one worth chasing. So
 * the column prints the word and tones only the one that needs somebody — a table of five red
 * rows teaches nobody which one to open.
 *
 * A FAILED RUN STILL COST MONEY, which is why cost is on every row rather than on the answers.
 */
import type { ReactNode } from 'react';

import { Badge } from '@/components/common/ui/badge';

import { formatCost, formatLatency, formatMoment } from './utils/cost';

import type { AiRun } from '@/types/ai.types';

/** The words the desk reads, from the runtime's own outcomes. A new one prints as it arrives. */
const OUTCOMES: Readonly<Record<string, string>> = {
  complete: 'Answered',
  stopped: 'Stopped by the person',
  expired: 'Expired',
  budget_spent: 'Budget spent',
  awaiting_confirmation: 'Waiting on approval',
  failed: 'Failed',
};

export function RunsTable({ runs }: { runs: AiRun[] }) {
  return (
    <div className="overflow-x-auto rounded-xl bg-surface">
      <table className="w-full border-collapse">
        <thead>
          <tr className="h-11 bg-muted text-left">
            <Th>When</Th>
            <Th>Agent</Th>
            <Th>Model</Th>
            <Th>Outcome</Th>
            <Th align="right">Rounds</Th>
            <Th align="right">Tools</Th>
            <Th align="right">Latency</Th>
            <Th align="right">Cost</Th>
          </tr>
        </thead>
        <tbody>
          {runs.map((run) => (
            <tr key={run.id} className="border-b border-border last:border-0">
              <Td className="whitespace-nowrap text-muted-foreground">{formatMoment(run.created_at)}</Td>
              <Td className="font-semibold">{run.agent}</Td>
              <Td className="font-mono text-xs text-muted-foreground">{run.model_slug}</Td>
              <Td>
                {run.outcome === null ? (
                  <span className="text-muted-foreground">Still running</span>
                ) : run.outcome === 'failed' ? (
                  <Badge tone="danger">{run.failure_code ?? OUTCOMES[run.outcome]}</Badge>
                ) : (
                  <span>{OUTCOMES[run.outcome] ?? run.outcome}</span>
                )}
              </Td>
              <Td align="right" className="tabular-nums">
                {run.rounds}
              </Td>
              <Td align="right" className="tabular-nums">
                {run.tool_calls}
              </Td>
              <Td align="right" className="text-muted-foreground tabular-nums">
                {formatLatency(run.latency_ms)}
              </Td>
              <Td align="right" className="font-semibold tabular-nums">
                {formatCost(run.cost_micro)}
              </Td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Th({ children, align = 'left' }: { children: string; align?: 'left' | 'right' }) {
  return (
    <th scope="col" className={`px-4 text-xs font-semibold ${align === 'right' ? 'text-right' : ''}`}>
      {children}
    </th>
  );
}

function Td({
  children,
  className = '',
  align = 'left',
}: {
  children: ReactNode;
  className?: string;
  align?: 'left' | 'right';
}) {
  return (
    <td className={`px-4 py-3 text-sm ${align === 'right' ? 'text-right' : ''} ${className}`}>{children}</td>
  );
}
