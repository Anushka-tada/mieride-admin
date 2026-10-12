// src/components/bookings/utils/route-labels.ts
//
// How the dispatch prints its ids, counts and durations. Pure text, no components, so every table
// formats a group id or a route time the same way.

export const HEAD = 'bg-muted px-2 font-semibold whitespace-nowrap text-center text-[12px]';
export const CELL = 'px-2 py-2 align-middle text-[12px] font-medium text-center';

/** `GR-00008`, as the detail page prints a rider-side group. Null for a private ride. */
export function groupLabel(groupId: number | null): string {
  return groupId === null ? '--' : `GR-${String(groupId).padStart(5, '0')}`;
}

/** `BID00001`. The API sends a plain integer and takes no position on the prefix. */
export const bookingLabel = (id: number) => `BID${String(id).padStart(5, '0')}`;

/** Always two digits, as every count in the design is printed. */
export const twoDigits = (n: number) => String(n).padStart(2, '0');

/**
 * `00 Hr 39 Mins`. The figure is DESK-ENTERED and null until somebody types it, so "--" is the
 * honest answer — a route with no time typed is not a route that takes no time.
 */
export function routeTime(minutes: number | null): string {
  if (minutes === null) return '--';
  const hours = Math.floor(minutes / 60);
  return `${String(hours).padStart(2, '0')} Hr ${twoDigits(minutes % 60)} Mins`;
}

/** `45 min | 20 km`, the Enroute list's estimate. Either half may be missing. */
export function tripEstimate(minutes: number | null, km: string | null): string {
  const parts = [minutes === null ? null : `${minutes} min`, km === null ? null : `${km} km`].filter(Boolean);
  return parts.length === 0 ? '--' : parts.join(' | ');
}

/** `Pickup-1 … Final Drop-off`. The label comes from the position, never from stored text. */
export function stopLabel(count: number, index: number, kind: 'pickup' | 'dropoff'): string {
  if (kind === 'dropoff' && index === count - 1) return 'Final Drop-off';
  return `${kind === 'pickup' ? 'Pickup' : 'Drop off'}-${index + 1}`;
}
