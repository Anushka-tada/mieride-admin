/**
 * Money, from the integer the provider billed.
 *
 * ============================================================================================
 * ONE PLACE DIVIDES
 * ============================================================================================
 *
 * Every cost on the wire is `*_micro`: millionths of a US dollar, as an integer. This file is the
 * only thing that turns one into a number with a point in it, so a figure cannot be rounded
 * twice on its way to two different tiles.
 *
 * FOUR DECIMALS UNDER A DOLLAR. A support turn costs a fraction of a cent, and "$0.00" on every
 * row of a cost table is a screen that cannot tell a free day from a quiet one.
 */
const MICRO_PER_DOLLAR = 1_000_000;

export function formatCost(micro: number): string {
  const dollars = micro / MICRO_PER_DOLLAR;
  if (micro === 0) return '$0.0000';
  return dollars < 1 ? `$${dollars.toFixed(4)}` : `$${dollars.toFixed(2)}`;
}

/** Thousands separated, for a token count. `12,480`, never `12480`. */
export function formatCount(value: number): string {
  return value.toLocaleString('en-CA');
}

/**
 * `1.4s` / `840ms`, and an em dash for a run that never finished.
 *
 * A null latency is not a zero: the run was abandoned or is still going, and a table saying 0 ms
 * would read as the fastest answer of the day.
 */
export function formatLatency(ms: number | null): string {
  if (ms === null) return '—';
  return ms >= 1000 ? `${(ms / 1000).toFixed(1)}s` : `${ms}ms`;
}

/** `1 Nov, 09:46` in the viewer's own zone, from an ISO instant. Never a relative time. */
export function formatMoment(iso: string): string {
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return '—';
  return at.toLocaleString('en-CA', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

/** `1 Nov` from a `YYYY-MM-DD` Toronto calendar date, with no zone arithmetic applied to it. */
export function formatDay(day: string): string {
  const [, month, date] = day.split('-');
  if (month === undefined || date === undefined) return day;
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${Number(date)} ${MONTHS[Number(month) - 1] ?? month}`;
}
