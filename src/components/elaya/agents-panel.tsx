/**
 * One switch per agent.
 *
 * ============================================================================================
 * OFF IS NOT A DEGRADED MODE
 * ============================================================================================
 *
 * Every agent has a deterministic fallback, and support has a better one — the desk's own
 * categorised quick reply, written by somebody who knows the answer. Switching an agent off
 * means a person answers, which is what happened before it existed. So the switch is a plain
 * switch, with no warning dialog in front of it.
 *
 * IT TAKES A MOMENT TO BE TRUE EVERYWHERE. The flag is read through a ten-second cache, so
 * another process picks the change up within ten seconds. The row says so once, where it
 * matters, instead of pretending the write was instant everywhere.
 *
 * WHAT AN AGENT MAY REACH IS NOT ON THIS SCREEN. Its tools are a list in code, reviewed and
 * diffed; a budget is in its definition. Both are shown here and neither is editable, which is
 * the honest shape — a console that could widen a surface would be the place where somebody
 * hands a model a write at four in the afternoon.
 */
import { useQuery } from '@tanstack/react-query';

import { ErrorState } from '@/components/common/feedback/error-state';
import { Badge } from '@/components/common/ui/badge';
import { Skeleton } from '@/components/common/ui/skeleton';
import { Switch } from '@/components/common/ui/switch';

import { agentsQuery } from './apis/ai.api';
import { useAiActions } from './hooks/use-ai-actions';
import { formatCount } from './utils/cost';

export function AgentsPanel() {
  const agents = useQuery(agentsQuery());
  const { enableAgent } = useAiActions();

  if (agents.isPending) return <Skeleton className="h-40 rounded-xl" />;
  if (agents.isError) {
    return (
      <div className="rounded-xl bg-surface">
        <ErrorState title="Couldn't load the agents" error={agents.error} onRetry={agents.refetch} />
      </div>
    );
  }

  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-base font-bold">Agents</h2>
        <p className="text-xs text-muted-foreground">
          Off means a person answers. A change reaches every process within ten seconds.
        </p>
      </div>

      <ul className="divide-y divide-border overflow-hidden rounded-xl bg-surface">
        {agents.data.map((agent) => {
          const pending = enableAgent.isPending && enableAgent.variables?.name === agent.name;
          return (
            <li key={agent.name} className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 id={`agent-${agent.name}`} className="text-sm font-bold">
                    {agent.name}
                  </h3>
                  <Badge tone="neutral">v{agent.version}</Badge>
                  <Badge tone="neutral">{agent.role}</Badge>
                  {agent.allow_destructive ? (
                    <Badge tone="warning">Can write</Badge>
                  ) : (
                    <Badge tone="success">Reads only</Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {agent.budget.toolCalls} tool calls ·{' '}
                  {agent.budget.tokens === null
                    ? 'no token limit'
                    : `${formatCount(agent.budget.tokens)} tokens`}{' '}
                  · {(agent.budget.wallMs / 1000).toFixed(0)}s per turn
                </p>
                <p className="font-mono text-[11px] text-muted-foreground">{agent.flag}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold">{agent.enabled ? 'On' : 'Off'}</span>
                <Switch
                  checked={agent.enabled}
                  disabled={pending}
                  aria-labelledby={`agent-${agent.name}`}
                  onCheckedChange={(enabled) => enableAgent.mutate({ name: agent.name, enabled })}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
