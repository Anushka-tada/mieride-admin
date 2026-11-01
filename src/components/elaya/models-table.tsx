/**
 * The synced catalogue, and the one column that is ours.
 *
 * ============================================================================================
 * `enabled` IS OURS. `available` IS THE PROVIDER'S
 * ============================================================================================
 *
 * A model we have enabled that the provider has stopped offering keeps its row and goes
 * unavailable — the row is kept so a role still points at something nameable and the failure can
 * say which model vanished. That is two different facts and the table prints both, because
 * folding them into one "active" column is how a role breaks for a reason nobody can see.
 *
 * THE PRICES ARE THE PROVIDER'S, PER MILLION TOKENS, and they are here so a choice of model can
 * be made against them rather than against a reputation.
 */
import { useQuery } from '@tanstack/react-query';

import { ErrorState } from '@/components/common/feedback/error-state';
import { EmptyState } from '@/components/common/feedback/empty-state';
import { Badge } from '@/components/common/ui/badge';
import { Skeleton } from '@/components/common/ui/skeleton';
import { Switch } from '@/components/common/ui/switch';

import { modelsQuery } from './apis/ai.api';
import { useAiActions } from './hooks/use-ai-actions';
import { formatCost, formatCount } from './utils/cost';

export function ModelsTable() {
  const models = useQuery(modelsQuery());
  const { enableModel } = useAiActions();

  if (models.isPending) return <Skeleton className="h-64 rounded-xl" />;
  if (models.isError) {
    return (
      <div className="rounded-xl bg-surface">
        <ErrorState title="Couldn't load the catalogue" error={models.error} onRetry={models.refetch} />
      </div>
    );
  }

  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-base font-bold">Models</h2>
        <p className="text-xs text-muted-foreground">
          Enabling a model makes it available to a role. Prices are per million tokens, as the provider
          reports them.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl bg-surface">
        {models.data.length === 0 ? (
          <EmptyState
            title="The catalogue is empty"
            description="Sync it from the provider card above. Nothing can hold a role until it has."
          />
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="h-11 bg-muted text-left">
                <th scope="col" className="px-4 text-xs font-semibold">
                  Model
                </th>
                <th scope="col" className="px-4 text-xs font-semibold">
                  Can do
                </th>
                <th scope="col" className="px-4 text-right text-xs font-semibold">
                  Context
                </th>
                <th scope="col" className="px-4 text-right text-xs font-semibold">
                  In
                </th>
                <th scope="col" className="px-4 text-right text-xs font-semibold">
                  Out
                </th>
                <th scope="col" className="px-4 text-right text-xs font-semibold">
                  Enabled
                </th>
              </tr>
            </thead>
            <tbody>
              {models.data.map((model) => (
                <tr key={model.id} className="border-b border-border last:border-0">
                  <th scope="row" className="px-4 py-3 text-left">
                    <span className="block text-sm font-semibold">{model.label}</span>
                    <span className="block font-mono text-[11px] text-muted-foreground">{model.slug}</span>
                    {!model.available && (
                      <Badge tone="danger" className="mt-1">
                        No longer offered
                      </Badge>
                    )}
                  </th>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {model.capabilities.length === 0 ? '—' : model.capabilities.join(', ')}
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums">
                    {model.context_length === null ? '—' : formatCount(model.context_length)}
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums">
                    {model.input_micro_per_million === null ? '—' : formatCost(model.input_micro_per_million)}
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums">
                    {model.output_micro_per_million === null
                      ? '—'
                      : formatCost(model.output_micro_per_million)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Switch
                      checked={model.enabled}
                      disabled={
                        (enableModel.isPending && enableModel.variables?.id === model.id) || !model.available
                      }
                      aria-label={`Enable ${model.label}`}
                      onCheckedChange={(enabled) => enableModel.mutate({ id: model.id, enabled })}
                    />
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
