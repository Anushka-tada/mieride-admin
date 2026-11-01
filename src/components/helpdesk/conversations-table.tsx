/**
 * The queue's table — pages 4, 8 and 9. One table, four tabs, one endpoint.
 *
 * The widths are the design's: nine columns summing to exactly 1160 at a 1440 viewport, declared
 * in a `<colgroup>` so a long subject cannot push the SLA chip off the end of the row. A tab that
 * hides a column drops its `<col>` with it, and the rest take the space.
 *
 * SORTING IS SERVER-SIDE ON WAITING TIME, DESCENDING, ALWAYS. The oldest unanswered case is the
 * top row, so an agent working downwards is working the right case without having chosen a sort.
 * There is no header control to click, because there is nothing to choose.
 */
import { CONVERSATION_COLUMNS, tabSpec } from './config/conversation-tabs';
import { ConversationRow } from './conversation-row';
import type { ConversationRow as Row, ConversationTab } from '@/types/support.types';

interface ConversationsTableProps {
  rows: readonly Row[];
  tab: ConversationTab;
  meId: number | null;
  onClaim: (row: Row) => void;
  claimingId: number | null;
}

export function ConversationsTable({ rows, tab, meId, onClaim, claimingId }: ConversationsTableProps) {
  const spec = tabSpec(tab);
  const columns = CONVERSATION_COLUMNS.filter((column) => !spec.hide.includes(column.key));

  return (
    <div className="overflow-x-auto rounded-xl bg-surface">
      <table className="w-full min-w-[980px] table-fixed border-collapse">
        <colgroup>
          {columns.map((column) => (
            <col key={column.key} style={{ width: `${column.width}px` }} />
          ))}
        </colgroup>
        <thead>
          <tr className="h-11 bg-muted text-left">
            {columns.map((column, index) => (
              <th
                key={column.key}
                scope="col"
                className={headerClass(index === 0, index === columns.length - 1)}
              >
                {/* The Resolved tab's Reason column is the Resolution. */}
                {column.key === 'reason' ? spec.reasonLabel : column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <ConversationRow
              key={row.id}
              row={row}
              meId={meId}
              hide={spec.hide}
              onClaim={onClaim}
              claiming={claimingId === row.id}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function headerClass(first: boolean, last: boolean): string {
  const edge = first ? ' pl-4' : last ? ' pr-4 text-right' : '';
  return `px-2 text-xs font-semibold text-foreground${edge}`;
}
