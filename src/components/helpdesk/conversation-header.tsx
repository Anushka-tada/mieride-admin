/**
 * The case header — pages 10 and 16. 72px, pinned, and it carries the conversation's whole state.
 *
 * ============================================================================================
 * FIVE STATES, EACH WITH ITS OWN ACTION
 * ============================================================================================
 *
 *   mine / unclaimed     Assign to me
 *   ELAYA is on it       Take over      — it has to CANCEL the run, or ELAYA finishes its
 *                                         sentence after the agent has answered and the rider
 *                                         gets two replies
 *   somebody else's      Reassign       — a lead can force it; an agent cannot type into a
 *                                         colleague's case
 *   resolved             Reopen         — a write with its own system message. A closed case that
 *                                         silently accepted a reply is one the SLA stopped
 *                                         counting
 *   socket dropped       unchanged      — the banner warns about INCOMING messages only. Sending
 *                                         is a POST and still works; saying "offline" here would
 *                                         stop an agent finishing a reply they could have sent
 *
 * Resolve and Ask for more sit here too. Page 15 says both open "from the conversation", and this
 * is where every other state write on the screen already is — putting them in the composer would
 * mean two kinds of control under one Send.
 */
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import { paths } from '@/config/paths';

import type { ConversationDetail } from '@/types/support.types';
import { useNow } from './hooks/use-now';
import { ago, elapsed, slaTone, stamp } from './utils/conversation-format';

export interface ConversationHeaderProps {
  conversation: ConversationDetail;
  meId: number | null;
  connected: boolean;
  can: { assign: boolean; resolve: boolean };
  busy: boolean;
  onAssignToMe: () => void;
  onTakeOver: () => void;
  onReassign: () => void;
  onReopen: () => void;
  onResolve: () => void;
  onAskForMore: () => void;
}

export function ConversationHeader({
  conversation,
  meId,
  connected,
  can,
  busy,
  onAssignToMe,
  onTakeOver,
  onReassign,
  onReopen,
  onResolve,
  onAskForMore,
}: ConversationHeaderProps) {
  const now = useNow();
  const mine = conversation.assigned_to_id !== null && conversation.assigned_to_id === meId;
  const live = conversation.elaya_state === 'running';
  const resolved = conversation.status === 'resolved';
  const someoneElses = !mine && !live && !resolved && conversation.assigned_to_id !== null;

  return (
    <header className="space-y-2 border-b border-border bg-surface px-4 py-3">
      <div className="flex items-start gap-3">
        <Button asChild variant="ghost" size="icon-sm" aria-label="Back to the queue">
          <Link to={paths.helpdeskInbox}>
            <ArrowLeft />
          </Link>
        </Button>

        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-bold">
            {conversation.reference} · {conversation.subject}
          </h2>
          <p className="truncate text-xs text-muted-foreground">
            {[
              conversation.requester_full_name ?? conversation.requester_name,
              conversation.requester_type === 'driver' ? 'driver' : 'rider',
              `opened by ${conversation.opened_by === 'elaya' ? 'ELAYA' : 'the desk'} ${ago(conversation.opened_at, now) ?? ''}`,
            ]
              .filter(Boolean)
              .join('  ·  ')}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {conversation.reason !== null && <Badge>{conversation.reason}</Badge>}
          {conversation.sla !== 'none' && conversation.sla !== 'paused' && !resolved && (
            <Badge tone={slaTone(conversation.sla)}>{conversation.sla_label}</Badge>
          )}

          {/* Only these two ever sit beside the state action, and only while the case is open. */}
          {!resolved && mine && (
            <>
              <Button variant="outline" size="sm" onClick={onAskForMore} disabled={busy}>
                Ask for more
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onResolve}
                disabled={busy || !can.resolve}
                title={can.resolve ? undefined : 'You do not have permission to resolve a case.'}
              >
                Resolve
              </Button>
            </>
          )}

          <StateAction
            live={live}
            resolved={resolved}
            mine={mine}
            someoneElses={someoneElses}
            can={can}
            busy={busy}
            onAssignToMe={onAssignToMe}
            onTakeOver={onTakeOver}
            onReassign={onReassign}
            onReopen={onReopen}
          />
        </div>
      </div>

      <StatusLine
        conversation={conversation}
        connected={connected}
        live={live}
        resolved={resolved}
        someoneElses={someoneElses}
        now={now}
      />
    </header>
  );
}

function StateAction({
  live,
  resolved,
  mine,
  someoneElses,
  can,
  busy,
  onAssignToMe,
  onTakeOver,
  onReassign,
  onReopen,
}: {
  live: boolean;
  resolved: boolean;
  mine: boolean;
  someoneElses: boolean;
  can: { assign: boolean; resolve: boolean };
  busy: boolean;
  onAssignToMe: () => void;
  onTakeOver: () => void;
  onReassign: () => void;
  onReopen: () => void;
}) {
  if (resolved) {
    return (
      <Button size="sm" onClick={onReopen} isLoading={busy} disabled={!can.resolve}>
        Reopen
      </Button>
    );
  }

  if (live) {
    return (
      <Button size="sm" onClick={onTakeOver} isLoading={busy} disabled={!can.assign}>
        Take over
      </Button>
    );
  }

  if (someoneElses) {
    // The design's "Request it" has no endpoint behind it — nothing asks a colleague to hand a
    // case over. What exists is a forced reassign, which only a lead may do, so the button says
    // what it will actually do and is disabled with the reason when it cannot.
    return can.assign ? (
      <Button size="sm" onClick={onReassign} disabled={busy}>
        Reassign
      </Button>
    ) : (
      <Button size="sm" disabled title="No endpoint asks a colleague to hand a case over yet.">
        Request it
      </Button>
    );
  }

  if (mine) return null;

  return (
    <Button size="sm" onClick={onAssignToMe} isLoading={busy} disabled={!can.assign}>
      Assign to me
    </Button>
  );
}

/** The one line under the title. At most one of these is ever true at a time, except the socket. */
function StatusLine({
  conversation,
  connected,
  live,
  resolved,
  someoneElses,
  now,
}: {
  conversation: ConversationDetail;
  connected: boolean;
  live: boolean;
  resolved: boolean;
  someoneElses: boolean;
  now: Date;
}) {
  if (!connected) {
    return (
      <p role="status" className="pl-11 text-xs text-warning">
        Reconnecting — new messages may not appear
      </p>
    );
  }

  if (live) {
    return (
      <p className="pl-11 text-xs text-muted-foreground">
        ELAYA is answering
        {/* Absent until the endpoint serves it; the line reads without the clause. */}
        {conversation.elaya_started_at == null
          ? ''
          : `  ·  started ${elapsed(conversation.elaya_started_at, now) ?? ''} ago`}
      </p>
    );
  }

  if (resolved) {
    return (
      <p className="pl-11 text-xs text-muted-foreground">
        {[
          conversation.resolved_by_name === null
            ? 'Resolved by ELAYA'
            : `Resolved by ${conversation.resolved_by_name}`,
          stamp(conversation.resolved_at),
          conversation.resolution === null
            ? null
            : conversation.resolution_amount === null
              ? conversation.resolution
              : `${conversation.resolution} $${conversation.resolution_amount}`,
        ]
          .filter(Boolean)
          .join(' · ')}
      </p>
    );
  }

  if (someoneElses) {
    return (
      <p className="pl-11 text-xs text-muted-foreground">
        {conversation.assigned_to_name} claimed this {ago(conversation.assigned_at ?? null, now) ?? ''}
      </p>
    );
  }

  if (conversation.status === 'action_required') {
    return (
      <p className="pl-11 text-xs text-muted-foreground">
        Waiting on {conversation.requester_type === 'driver' ? 'the driver' : 'the rider'} — the clock is
        paused
      </p>
    );
  }

  return null;
}
