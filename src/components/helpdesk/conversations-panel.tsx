/**
 * Helpdesk → Conversations — pages 4, 7, 8 and 9.
 *
 * ============================================================================================
 * FOUR TABS, ONE TABLE, ONE ENDPOINT
 * ============================================================================================
 *
 * Each tab is a preset on the same list call, so a column added here appears in all four and a
 * bug fixed here is fixed four times. The tab is a path segment and the filters ride on top of
 * it, so `/helpdesk/conversations/assigned?sla=breached` is a valid, linkable state.
 *
 * ============================================================================================
 * EIGHT STATES, AND FIVE OF THEM ARE EMPTY
 * ============================================================================================
 *
 * list · filtered-empty · truly-empty · loading · error · ELAYA-live · paginated, plus the
 * forbidden screen the route's own middleware answers with before any call is made.
 *
 * "23 need a person" under a filtered-empty list is the difference between a quiet desk and a
 * filter nobody noticed. A genuinely empty queue gets no second line and no button: it is the
 * only one of the five that is good news.
 */
import { useQuery } from '@tanstack/react-query';
import { Inbox, SearchX } from 'lucide-react';
import { useState } from 'react';
import { generatePath, useNavigate } from 'react-router';

import { useCurrentAdmin } from '@/auth';
import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Button } from '@/components/common/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/common/ui/tabs';
import { paths } from '@/config/paths';

import { conversationsQuery, metricsQuery, reasonsQuery } from './apis/conversations.api';
import { teamsQuery } from './apis/teams.api';
import { CONVERSATION_TABS } from './config/conversation-tabs';
import { ConversationFiltersBar } from './conversation-filters';
import { ConversationsSkeleton } from './conversations-skeleton';
import { ConversationsTable } from './conversations-table';
import type { ConversationRow, ConversationTab } from '@/types/support.types';
import { MetricStrip } from './metric-strip';
import { useConversationActions } from './hooks/use-conversation-actions';
import { useConversationFilters } from './hooks/use-conversation-filters';

export function ConversationsPanel({ tab }: { tab: ConversationTab }) {
  const navigate = useNavigate();
  const meId = useCurrentAdmin()?.id ?? null;
  const { filters, setFilters, clearFilters, hasActiveFilters } = useConversationFilters(tab);

  const list = useQuery(conversationsQuery(filters));
  const metrics = useQuery(metricsQuery());
  const reasons = useQuery(reasonsQuery());
  const teams = useQuery(teamsQuery());

  const { claim } = useConversationActions(null);
  const [claimingId, setClaimingId] = useState<number | null>(null);

  /** Claim, then navigate. The row's button is a shortcut for doing both. */
  const onClaim = (row: ConversationRow) => {
    setClaimingId(row.id);
    claim.mutate(row.id, {
      onSuccess: () => void navigate(generatePath(paths.helpdeskConversation, { reference: row.reference })),
      onSettled: () => setClaimingId(null),
    });
  };

  return (
    <div className="space-y-6">
      {/* Tabs come from the route, so they render before any call and stay usable through every
          state below — including the error one. */}
      <Tabs
        value={tab}
        onValueChange={(next) => void navigate(generatePath(paths.helpdeskConversations, { tab: next }))}
      >
        <TabsList aria-label="Support queues">
          {CONVERSATION_TABS.map((spec) => (
            <TabsTrigger key={spec.key} value={spec.key}>
              {spec.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {list.isPending ? (
        <ConversationsSkeleton />
      ) : list.isError && list.data === undefined ? (
        <ErrorState
          title="Could not load conversations"
          error={list.error}
          onRetry={() => void list.refetch()}
        />
      ) : (
        <>
          <MetricStrip metrics={metrics.data} />

          <ConversationFiltersBar
            filters={filters}
            setFilters={setFilters}
            reasons={reasons.data ?? []}
            teams={teams.data ?? []}
            total={list.data?.total ?? 0}
            page={list.data?.page ?? 1}
            lastPage={list.data?.last_page ?? 1}
            shown={list.data?.rows.length ?? 0}
            perPage={list.data?.per_page ?? 25}
            busy={list.isFetching}
          />

          {(list.data?.rows.length ?? 0) === 0 ? (
            hasActiveFilters ? (
              <EmptyState
                icon={SearchX}
                title="No conversations match these filters"
                description={
                  metrics.data === undefined ? undefined : `${metrics.data.needs_person} need a person`
                }
                action={
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    Clear filters
                  </Button>
                }
              />
            ) : (
              // The one good-news state: no second line, no action.
              <EmptyState icon={Inbox} title="Nothing is waiting" />
            )
          ) : (
            <ConversationsTable
              rows={list.data?.rows ?? []}
              tab={tab}
              meId={meId}
              onClaim={onClaim}
              claimingId={claimingId}
            />
          )}
        </>
      )}
    </div>
  );
}
