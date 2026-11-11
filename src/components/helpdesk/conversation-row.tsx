/**
 * One row of the Inbox — page 5. 64px tall, nine columns that sum to exactly 1160.
 *
 * ============================================================================================
 * A ROW IS A LINK, NOT A SET OF CONTROLS
 * ============================================================================================
 *
 * The whole row navigates to the conversation and the trailing button is a shortcut that claims
 * first and then navigates. Nothing else in the row is clickable, so there is no inner hit target
 * to miss.
 *
 * The REFERENCE is the real link and the row's click is the convenience on top of it: a `<tr>`
 * with an `onClick` is not reachable by keyboard and is announced by nothing, and a `<button>`
 * nested inside an `<a>` is not valid HTML. One anchor, one button, and the row hands its click
 * to the anchor.
 *
 * BREACHED IS MARKED TWICE — a red chip and a 3px red edge in the row's gutter. Due soon is amber
 * and On time is a tint, so one red chip stays findable among eight rows.
 */
import { generatePath, Link, useNavigate } from 'react-router';

import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import { paths } from '@/config/paths';
import { cn } from '@/utils/cn';

import type { ColumnKey } from './config/conversation-tabs';
import type { ConversationRow as Row } from '@/types/support.types';
import { useNow } from './hooks/use-now';
import { assigneeLabel, elapsed, isLive, reasonLabel, rowAction, slaTone } from './utils/conversation-format';

interface ConversationRowProps {
  row: Row;
  /** The signed-in admin, so Open / Claim / View can tell whose case it is. */
  meId: number | null;
  hide: readonly ColumnKey[];
  onClaim: (row: Row) => void;
  claiming: boolean;
}

const ACTION_LABELS = {
  open: 'Open',
  claim: 'Claim',
  view: 'View',
  watch: 'Watch',
} as const;

export function ConversationRow({ row, meId, hide, onClaim, claiming }: ConversationRowProps) {
  const navigate = useNavigate();
  const action = rowAction(row, meId);
  const live = isLive(row);
  const href = generatePath(paths.helpdeskConversation, { reference: row.reference });
  const shows = (key: ColumnKey) => !hide.includes(key);

  return (
    <tr
      className={cn(
        'h-16 cursor-pointer border-b border-border transition-colors',
        // A live row is tinted, not animated: a spinner on six rows at once turns the queue into
        // a slot machine, and the thing an agent needs to read is the LIST.
        live ? 'bg-[#FBFBF6]' : 'bg-surface hover:bg-muted/40',
        row.sla === 'breached' && 'border-l-[3px] border-l-danger',
      )}
      onClick={(event) => {
        // Let the anchor and the button answer their own clicks.
        if ((event.target as HTMLElement).closest('a,button')) return;
        void navigate(href);
      }}
    >
      <Cell className="pl-4">
        <Link
          to={href}
          className="text-xs font-semibold tabular-nums underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {row.reference}
        </Link>
      </Cell>

      <Cell>
        <span className="block truncate text-sm font-semibold">
          {row.requester_name ?? `#${row.requester_id}`}
        </span>
        <span className="text-[11px] text-muted-foreground">
          {row.requester_type === 'driver' ? 'driver' : 'rider'}
        </span>
      </Cell>

      <Cell>
        {/* ====================================================================================
            WHICH ROWS ARE WAITING ON US
            ====================================================================================

            The queue is ordered by recency, and recency alone cannot tell a rider's reply from
            an agent reassigning the case — so the count is what says a thread has something in
            it nobody has answered. Until it existed the desk opened conversations one at a time
            to find out.

            ON THE SUBJECT, because that is the column an agent reads to decide whether to open
            a row. The weight carries it at a glance and the count says how much is waiting. */}
        <div className="flex items-center gap-2">
          <span
            className={cn('min-w-0 truncate text-sm', row.new_messages > 0 && 'font-semibold')}
            title={row.subject}
          >
            {row.subject}
          </span>
          {row.new_messages > 0 && (
            <Badge
              tone="danger"
              className="shrink-0 px-1.5 py-0 text-[11px] tabular-nums"
              aria-label={`${row.new_messages} new ${row.new_messages === 1 ? 'message' : 'messages'}`}
            >
              {row.new_messages}
            </Badge>
          )}
        </div>
      </Cell>

      {shows('handled') && (
        <Cell>
          <span className="text-sm">{row.handled_by === 'elaya' ? 'ELAYA' : 'Direct'}</span>
        </Cell>
      )}

      <Cell>
        {/* Lower case means ELAYA still owns it; Title Case means a person has it. */}
        <span className={cn('block truncate text-sm', live && 'text-muted-foreground')}>
          {reasonLabel(row)}
        </span>
      </Cell>

      {shows('waiting') && (
        <Cell>
          <WaitingCell row={row} />
        </Cell>
      )}

      {shows('sla') && (
        <Cell>
          {/* No chip at all while the clock is paused — never a green one. */}
          {row.sla === 'none' || row.sla === 'paused' ? (
            <span className="text-sm text-muted-foreground">{row.sla === 'paused' ? 'Paused' : '—'}</span>
          ) : (
            <Badge tone={slaTone(row.sla)}>{row.sla_label}</Badge>
          )}
        </Cell>
      )}

      {shows('assigned') && (
        <Cell>
          <span className="block truncate text-sm">{assigneeLabel(row)}</span>
        </Cell>
      )}

      <Cell className="pr-4 text-right">
        <Button
          // One lime control per row: Open is lime because the case is already this agent's.
          variant={action === 'open' ? 'accent' : 'outline'}
          size="sm"
          isLoading={claiming}
          onClick={() => (action === 'claim' ? onClaim(row) : void navigate(href))}
        >
          {ACTION_LABELS[action]}
        </Button>
      </Cell>
    </tr>
  );
}

/**
 * The waiting time.
 *
 * The server sends it already derived, except while ELAYA is mid-run: a live row counts in
 * seconds, which is the one number on this screen whose whole point is that it is moving.
 */
function WaitingCell({ row }: { row: Row }) {
  const now = useNow();
  if (!isLive(row)) {
    return <span className="text-sm tabular-nums">{row.waiting ?? '—'}</span>;
  }
  return (
    <span className="text-sm text-muted-foreground tabular-nums">
      {elapsed(row.last_activity_at, now) ?? row.waiting ?? '—'}
    </span>
  );
}

function Cell({ className, children }: { className?: string; children?: React.ReactNode }) {
  return <td className={cn('px-2 align-middle', className)}>{children}</td>;
}
