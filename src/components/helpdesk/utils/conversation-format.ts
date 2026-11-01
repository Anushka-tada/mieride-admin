/**
 * Everything the Helpdesk derives on the client. Pure functions, so they are tested without a
 * render and they cannot disagree with each other.
 *
 * The SLA chip and the waiting time are NOT here: the server sends `sla`, `sla_label` and
 * `waiting` already derived against one `now`, and a second implementation on this side is how
 * row 1 comes to read On time above a younger row marked Due soon.
 */
import { BUSINESS_TIME_ZONE } from '@/config/locale';

import type { ConversationRow, SlaChip, ThreadPartKind } from '@/types/support.types';

/** Which `Badge` tone an SLA chip takes. Breached is the only filled one. */
export function slaTone(chip: SlaChip): 'success' | 'warning' | 'danger' | 'neutral' {
  switch (chip) {
    case 'on_time':
      return 'success';
    case 'due_soon':
      return 'warning';
    case 'breached':
      return 'danger';
    default:
      return 'neutral';
  }
}

/**
 * What the trailing control on a row does.
 *
 * `watch` OUTRANKS EVERYTHING ELSE. A conversation ELAYA is mid-sentence on is not claimable,
 * however it looks: the row reads "ELAYA" in Assigned and the button opens it read-only.
 */
export type RowAction = 'open' | 'claim' | 'view' | 'watch';

export function rowAction(row: ConversationRow, meId: number | null): RowAction {
  if (row.elaya_state === 'running') return 'watch';
  if (row.status === 'resolved') return 'view';
  if (row.assigned_to_id === null) return 'claim';
  return row.assigned_to_id === meId ? 'open' : 'view';
}

/**
 * What the Assigned column prints.
 *
 * A row ELAYA is answering reads "ELAYA", and that is the honest answer. An em dash there says
 * unassigned and invites an agent to claim a case a machine is mid-sentence on.
 */
export function assigneeLabel(row: ConversationRow): string {
  if (row.assigned_to_name !== null) return row.assigned_to_name;
  return row.elaya_state === 'running' ? 'ELAYA' : '—';
}

/**
 * The Reason column.
 *
 * CASE IS DOING REAL WORK HERE. A live row carries the verb in lower case — "answering…",
 * "resolved by ELAYA" — where a handed-off row carries a Title Case reason. Lower case means
 * ELAYA is still the owner.
 */
export function reasonLabel(row: ConversationRow): string {
  if (row.status === 'resolved' && row.resolution !== null) return row.resolution;
  if (row.elaya_state === 'running') return 'answering…';
  if (row.elaya_state === 'resolved' && row.assigned_to_id === null) return 'resolved by ELAYA';
  return row.reason ?? '—';
}

/** A live row is tinted rather than animated: a spinner on six rows turns a queue into a slot machine. */
export function isLive(row: ConversationRow): boolean {
  return row.elaya_state === 'running';
}

/** "SP" from "Sidhu Patel", "S" from "Sidhu". Two letters at most. */
export function initials(name: string | null): string {
  const parts = (name ?? '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  const first = parts[0]!.charAt(0);
  const last = parts.length > 1 ? parts[parts.length - 1]!.charAt(0) : '';
  return `${first}${last}`.toUpperCase();
}

/**
 * `en-US`, like `src/utils/date-time.ts`, and for the same reason: `en-GB` abbreviates September
 * to "Sept", which is four letters where every other month is three and the design draws three.
 */
function parts(iso: string, options: Intl.DateTimeFormatOptions) {
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return null;
  return Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: BUSINESS_TIME_ZONE, ...options })
      .formatToParts(at)
      .map((p) => [p.type, p.value]),
  ) as Partial<Record<Intl.DateTimeFormatPartTypes, string>>;
}

/**
 * A message's time: `09:41` inside today, then `18 Sep 09:41`.
 *
 * NEVER A RELATIVE TIME. An agent reading a transcript needs the order, not the recency, and
 * "2 hours ago" on six consecutive messages hides which one came first.
 */
export function threadTime(iso: string, now: Date = new Date()): string {
  const clock = parts(iso, { hour: '2-digit', minute: '2-digit', hour12: false });
  if (!clock) return '';
  if (isSameDay(iso, now)) return `${clock.hour}:${clock.minute}`;
  const day = parts(iso, { day: '2-digit', month: 'short' });
  return `${day?.day ?? ''} ${day?.month ?? ''} ${clock.hour}:${clock.minute}`;
}

/** The divider between two days of a transcript: "18 September 2026". */
export function threadDay(iso: string): string {
  const p = parts(iso, { day: 'numeric', month: 'long', year: 'numeric' });
  return p ? `${p.day} ${p.month} ${p.year}` : '';
}

export function isSameDay(iso: string, other: Date): boolean {
  const a = parts(iso, { year: 'numeric', month: '2-digit', day: '2-digit' });
  const b = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: BUSINESS_TIME_ZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
      .formatToParts(other)
      .map((p) => [p.type, p.value]),
  ) as Record<string, string>;
  return !!a && a.year === b.year && a.month === b.month && a.day === b.day;
}

/** `18 Sep 09:41` — the case header and the This case card. */
export function stamp(iso: string | null): string {
  if (iso === null) return '—';
  const p = parts(iso, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false });
  return p ? `${p.day} ${p.month} ${p.hour}:${p.minute}` : '—';
}

/**
 * How long ago, in words: "8 seconds ago", "4 minutes ago", "3 hours ago", "2 days ago".
 *
 * This one IS relative, and only in the header and the live rows, where the fact being stated is
 * the recency itself — "opened by ELAYA 4 minutes ago", "started 8s ago".
 */
export function ago(iso: string | null, now: Date = new Date()): string | null {
  if (iso === null) return null;
  const at = new Date(iso).getTime();
  if (Number.isNaN(at)) return null;
  const seconds = Math.max(0, Math.round((now.getTime() - at) / 1000));
  if (seconds < 60) return `${seconds} second${seconds === 1 ? '' : 's'} ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days === 1 ? '' : 's'} ago`;
}

/** `8s`, `4m 20s` — the elapsed counter beside a run that is still going. */
export function elapsed(iso: string | null, now: Date = new Date()): string | null {
  if (iso === null) return null;
  const at = new Date(iso).getTime();
  if (Number.isNaN(at)) return null;
  const seconds = Math.max(0, Math.round((now.getTime() - at) / 1000));
  return seconds < 60 ? `${seconds}s` : `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
}

/**
 * A run's cost, from the provider's billed millionths: `$0.004`.
 *
 * Three decimals, because two would print `$0.00` for every run the desk actually makes and the
 * figure is on the screen to be added up.
 */
export function costLabel(micro: number): string {
  return `$${(micro / 1_000_000).toFixed(3)}`;
}

/** `1,940` — a token count is read, not computed. */
export function tokenLabel(tokens: number): string {
  return tokens.toLocaleString('en-CA');
}

/** `1.9s` from milliseconds. */
export function latencyLabel(ms: number): string {
  return `${(ms / 1000).toFixed(1)}s`;
}

/** Who the rider sees. Only `note` is invisible to them, and the chip says so. */
export const PART_VISIBLE_TO_REQUESTER: Readonly<Record<ThreadPartKind, boolean>> = {
  rider: true,
  driver: true,
  agent: true,
  elaya: true,
  system: true,
  note: false,
};
