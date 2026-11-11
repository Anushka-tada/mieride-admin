/**
 * One conversation — page 10, and the seven states on page 16.
 *
 * ============================================================================================
 * 760 / 380, NOT 50/50
 * ============================================================================================
 *
 * The transcript is the work; the context is reference. And only the transcript scrolls: the case
 * header and the composer are pinned, so Send and the SLA are reachable at any scroll position.
 *
 * ============================================================================================
 * ONE THREAD, AND NO SEPARATE AI LOG TO GO AND FIND
 * ============================================================================================
 *
 * The agent reads what ELAYA already did before typing — rider, agent and ELAYA in the order
 * they spoke. The tool trace hangs under the message it belongs to rather than in a panel
 * somewhere else, because the question it answers is "do I believe this sentence".
 */
import { useQuery } from '@tanstack/react-query';

import { useCurrentAdmin, usePermission } from '@/auth';
import { ErrorState } from '@/components/common/feedback/error-state';
import { PageLoader } from '@/components/common/feedback/page-loader';

import { conversationQuery, sendFailureReason } from './apis/conversations.api';
import { composerQuickRepliesQuery } from './apis/quick-replies.api';
import { AskForMoreDialog } from './ask-for-more-dialog';
import { SUPPORT_PERMISSIONS } from './config/conversation-tabs';
import { ConversationHeader } from './conversation-header';
import { ConversationThread } from './conversation-thread';
import { ContextRail } from './context-rail';
import type { SendMessageInput } from '@/types/support.types';
import { useConversationActions } from './hooks/use-conversation-actions';
import { useSocketConnected } from './hooks/use-support-events';
import { ReassignDialog } from './reassign-dialog';
import { ReplyComposer } from './reply-composer';
import { ResolveDialog } from './resolve-dialog';
import { useState, useRef, useEffect , useCallback } from 'react';

export function ConversationPanel({ reference }: { reference: string }) {
  const meId = useCurrentAdmin()?.id ?? null;
  const connected = useSocketConnected();

  const canReply = usePermission(SUPPORT_PERMISSIONS.reply);
  const canAssign = usePermission(SUPPORT_PERMISSIONS.assign);
  const canResolve = usePermission(SUPPORT_PERMISSIONS.resolve);

  // ONE QUERY. The transcript arrives with the case — there is no separate thread endpoint.
  const conversation = useQuery(conversationQuery(reference));
  const quickReplies = useQuery(
    composerQuickRepliesQuery(conversation.data?.quick_reply_category_id ?? null),
  );

  const actions = useConversationActions(reference);
  const [dialog, setDialog] = useState<'resolve' | 'reassign' | 'ask' | null>(null);

   const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);


   const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timer);
  }, [conversation.data?.parts, scrollToBottom]);

  if (conversation.isPending) return <PageLoader />;
  if (conversation.isError || conversation.data === undefined) {
    return (
      <ErrorState
        title="Could not load this conversation"
        error={conversation.error}
        onRetry={() => void conversation.refetch()}
      />
    );
  }

  const row = conversation.data;
  const id = row.id;
  const mine = row.assigned_to_id !== null && row.assigned_to_id === meId;
  const firstName = (row.requester_full_name ?? row.requester_name ?? '').split(' ')[0] ?? null;

  const composerState =
    row.status === 'resolved'
      ? 'resolved'
      : row.elaya_state === 'running'
        ? 'elaya'
        : row.assigned_to_id === null
          ? 'unclaimed'
          : mine
            ? 'mine'
            : 'someone-else';

  // `onSent` is what empties the composer, so a failed send keeps the agent's words and their
  // photo and a successful one does not leave either behind to be sent twice.
  const send = (input: SendMessageInput, onSent: () => void) =>
    actions.reply.mutate({ id, input }, { onSuccess: onSent });

  const busy =
    actions.claim.isPending ||
    actions.takeOver.isPending ||
    actions.reopen.isPending ||
    actions.assign.isPending;

  return (
    <div className="flex flex-col gap-5 lg:flex-row">
      <div className="flex h-[calc(100dvh-114px)] min-h-125 w-full flex-col overflow-hidden rounded-xl bg-surface lg:w-[760px]">
        <ConversationHeader
          conversation={row}
          meId={meId}
          connected={connected}
          can={{ assign: canAssign, resolve: canResolve }}
          busy={busy}
          onAssignToMe={() => actions.claim.mutate(id)}
          onTakeOver={() => actions.takeOver.mutate(id)}
          onReassign={() => setDialog('reassign')}
          onReopen={() => actions.reopen.mutate(id)}
          onResolve={() => setDialog('resolve')}
          onAskForMore={() => setDialog('ask')}
        />

        {/* The only part of this column that scrolls. */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4">
         <ConversationThread parts={row.parts} onScrollToBottom={scrollToBottom} />
        </div>

        <ReplyComposer
          requesterFirstName={firstName}
          state={composerState}
          quickReplies={quickReplies.data ?? []}
          canReply={canReply}
          canAssign={canAssign}
          sending={actions.reply.isPending}
          failed={actions.reply.isError}
          failureReason={actions.reply.isError ? sendFailureReason(actions.reply.error) : null}
          onSend={send}
          onClaim={() => actions.claim.mutate(id)}
          onTakeOver={() => actions.takeOver.mutate(id)}
        />
      </div>

      <div className="w-full lg:w-95">
        <ContextRail conversation={row} canAssign={canAssign} onReassign={() => setDialog('reassign')} />
      </div>

      <ResolveDialog
        open={dialog === 'resolve'}
        onOpenChange={(open) => setDialog(open ? 'resolve' : null)}
        reference={row.reference}
        submitting={actions.resolve.isPending}
        onSubmit={(input) => actions.resolve.mutateAsync({ id, input })}
      />

      <ReassignDialog
        open={dialog === 'reassign'}
        onOpenChange={(open) => setDialog(open ? 'reassign' : null)}
        reference={row.reference}
        teamId={row.team_id}
        teamName={row.team_name}
        submitting={actions.assign.isPending}
        onSubmit={(input) => actions.assign.mutateAsync({ id, input })}
      />

      <AskForMoreDialog
        open={dialog === 'ask'}
        onOpenChange={(open) => setDialog(open ? 'ask' : null)}
        requesterFirstName={firstName}
        submitting={actions.ask.isPending}
        onSubmit={(body) => actions.ask.mutateAsync({ id, body })}
      />
    </div>
  );
}
