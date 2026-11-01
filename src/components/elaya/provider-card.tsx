/**
 * The provider, and the one button that talks to it.
 *
 * ============================================================================================
 * THE KEY IS NOT SET HERE, AND SAYING SO IS THE POINT OF THIS CARD
 * ============================================================================================
 *
 * `AI_PROVIDER_API_KEY` is an environment variable on the API and on the worker. This card
 * reports whether one is set and nothing more. Without it every agent answers with its
 * deterministic fallback, which for support is the desk's own quick reply — so "not set" is a
 * working deployment, not a broken one, and the card says that rather than drawing an alarm.
 *
 * SYNC IS THE ONLY WRITE. Capabilities are derived from what the provider returns, never typed
 * in, which is why there is no form here.
 */
import { useQuery } from '@tanstack/react-query';
import { RefreshCw } from 'lucide-react';

import { ErrorState } from '@/components/common/feedback/error-state';
import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import { Skeleton } from '@/components/common/ui/skeleton';

import { providerQuery } from './apis/ai.api';
import { useAiActions } from './hooks/use-ai-actions';
import { formatMoment } from './utils/cost';

export function ProviderCard() {
  const provider = useQuery(providerQuery());
  const { sync } = useAiActions();

  if (provider.isPending) return <Skeleton className="h-36 rounded-xl" />;
  if (provider.isError) {
    return (
      <div className="rounded-xl bg-surface">
        <ErrorState title="Couldn't read the provider" error={provider.error} onRetry={provider.refetch} />
      </div>
    );
  }

  const { configured, last_synced_at, model_count, available_count, enabled_count } = provider.data;

  return (
    <section className="rounded-xl bg-surface p-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h2 className="text-base font-bold">Model provider</h2>
            {configured ? <Badge tone="success">Key set</Badge> : <Badge tone="warning">No key set</Badge>}
          </div>
          <p className="max-w-xl text-sm text-muted-foreground">
            {configured
              ? 'Requests go to OpenRouter with the key set on this deployment.'
              : 'Set AI_PROVIDER_API_KEY on the API and the worker. Until it is set, every agent answers with its fallback and support is answered by a person.'}
          </p>
        </div>
        <Button
          size="sm"
          variant="outline"
          isLoading={sync.isPending}
          disabled={!configured}
          onClick={() => sync.mutate()}
        >
          <RefreshCw />
          Sync catalogue
        </Button>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-border pt-4 sm:grid-cols-4">
        <Fact label="Models known" value={String(model_count)} />
        <Fact label="Offered by the provider" value={String(available_count)} />
        <Fact label="Enabled here" value={String(enabled_count)} />
        <Fact label="Last synced" value={last_synced_at === null ? 'Never' : formatMoment(last_synced_at)} />
      </dl>

      {sync.isSuccess && (
        <p role="status" className="mt-3 text-xs text-muted-foreground">
          {sync.data.seen} models returned, {sync.data.retired} no longer offered.
        </p>
      )}
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-sm font-semibold tabular-nums">{value}</dd>
    </div>
  );
}
