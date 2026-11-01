/**
 * The four tabs, and which columns each one hides.
 *
 * ONE TABLE, FOUR PRESETS. A column added here appears in all four and a bug fixed here is fixed
 * four times — which is why the tab is a filter on one list call and not a screen of its own.
 * Three of the four differ only in which columns are hidden; Resolved is the real difference,
 * because its Reason column shows the RESOLUTION.
 */
import type { ConversationTab, HandledFilter } from '@/types/support.types';

/** Every column the table can draw, and the width it has in the design's 1160px grid. */
export const CONVERSATION_COLUMNS = [
  { key: 'reference', label: 'Request', width: 100 },
  { key: 'from', label: 'From', width: 170 },
  { key: 'subject', label: 'Subject', width: 280 },
  { key: 'handled', label: 'Handled by', width: 110 },
  { key: 'reason', label: 'Reason', width: 130 },
  { key: 'waiting', label: 'Waiting', width: 70 },
  { key: 'sla', label: 'SLA', width: 95 },
  { key: 'assigned', label: 'Assigned', width: 115 },
  { key: 'action', label: '', width: 90 },
] as const;

export type ColumnKey = (typeof CONVERSATION_COLUMNS)[number]['key'];

interface TabSpec {
  key: ConversationTab;
  label: string;
  /** Columns this tab drops. Every one of them is the same value on every row of it. */
  hide: readonly ColumnKey[];
  /** The Handled by filter this tab opens with, and draws as applied. */
  defaultHandled: HandledFilter;
  /** Resolved prints the resolution where the others print the handoff reason. */
  reasonLabel: string;
}

export const CONVERSATION_TABS: readonly TabSpec[] = [
  {
    key: 'inbox',
    label: 'Inbox',
    hide: [],
    defaultHandled: 'needs-person',
    reasonLabel: 'Reason',
  },
  {
    // The Assigned column is dropped: it is the same name on every row.
    key: 'assigned',
    label: 'Assigned to me',
    hide: ['assigned'],
    defaultHandled: 'all',
    reasonLabel: 'Reason',
  },
  {
    // Nothing is dropped. Handled by is always ELAYA here and it is kept, because the column is
    // what the eye tracks down.
    key: 'escalated',
    label: 'Escalated by ELAYA',
    hide: [],
    defaultHandled: 'all',
    reasonLabel: 'Reason',
  },
  {
    // Waiting and SLA mean nothing on a closed case. Reason becomes Resolution — what was
    // actually done, which is the only thing anybody opens this tab to find.
    key: 'resolved',
    label: 'Resolved',
    hide: ['waiting', 'sla'],
    defaultHandled: 'all',
    reasonLabel: 'Resolution',
  },
];

export const DEFAULT_CONVERSATION_TAB: ConversationTab = 'inbox';

export function tabSpec(tab: ConversationTab): TabSpec {
  return CONVERSATION_TABS.find((t) => t.key === tab) ?? CONVERSATION_TABS[0]!;
}

/** Whether a URL segment names a tab. `inbox` is a tab; `SR-000123` is a conversation. */
export function isConversationTab(value: string | undefined): value is ConversationTab {
  return CONVERSATION_TABS.some((t) => t.key === value);
}

/** The page size is fixed. Pagination, not infinite scroll: a queue is worked top-down. */
export const CONVERSATION_PAGE_SIZE = 25;

/** The permissions on page 23, one per route. */
export const SUPPORT_PERMISSIONS = {
  view: 'support.conversation.view',
  reply: 'support.conversation.reply',
  assign: 'support.conversation.assign',
  resolve: 'support.conversation.resolve',
  quickReplies: 'support.quick_reply.manage',
  settings: 'support.settings.manage',
} as const;
