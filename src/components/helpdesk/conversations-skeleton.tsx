/**
 * H1-b — the loading state, in the shape of the thing it replaces: five tiles, a filter bar and
 * five rows at the real heights.
 *
 * A centred spinner tells an agent nothing about what is arriving. This says "a queue is coming,
 * and it will be about this big", which is the only useful thing a loading state can say.
 *
 * THE TABS ARE NOT SKELETONS. They come from the route, not from the call, so they render
 * immediately and the agent can already switch tab while this is on screen.
 */
import { Skeleton } from '@/components/common/ui/skeleton';

import { MetricStripSkeleton } from './metric-strip';

export function ConversationsSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-6" role="status" aria-label="Loading conversations">
      <MetricStripSkeleton />
      <div className="flex flex-wrap items-center gap-3">
        <Skeleton className="h-10 w-80 rounded-lg" />
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-10 w-[170px] rounded-lg" />
        ))}
        <Skeleton className="ml-auto h-10 w-40 rounded-lg" />
      </div>
      <div className="overflow-hidden rounded-xl bg-surface">
        <Skeleton className="h-11 rounded-none" />
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex h-16 items-center gap-4 border-b border-border px-4">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-3 flex-1" />
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-8 w-20 rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}
