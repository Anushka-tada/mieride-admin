/**
 * Every filter and every option. The query string is the state; there is no hidden one.
 *
 * The Reason options are NOT here: they are served, so a new handoff reason needs no release.
 * Nor are the teams, for the same reason.
 */
import type { HandledFilter, SlaFilter } from '@/types/support.types';

export const HANDLED_OPTIONS: readonly { value: HandledFilter; label: string }[] = [
  { value: 'needs-person', label: 'Needs a person' },
  { value: 'all', label: 'Everything' },
  { value: 'elaya', label: 'ELAYA only' },
  { value: 'direct', label: 'Direct only' },
];

export const SLA_OPTIONS: readonly { value: SlaFilter; label: string }[] = [
  { value: 'any', label: 'Any SLA' },
  { value: 'breached', label: 'Breached' },
  { value: 'due-soon', label: 'Due in 15m' },
  { value: 'on-time', label: 'On time' },
];

/** Sent as `reason=all` / `team=all` means "no filter", and is left off the request. */
export const ALL = 'all';

/** The search box waits this long after the last keystroke. */
export const SEARCH_DEBOUNCE_MS = 300;

/**
 * The Inbox re-reads on its own as well as on a socket nudge.
 *
 * A desk that only moves when the server pushes is a desk that is silently wrong for as long as
 * one dropped frame lasts. The socket makes it quick; this makes it eventually right.
 */
export const CONVERSATIONS_REFRESH_MS = 30_000;
