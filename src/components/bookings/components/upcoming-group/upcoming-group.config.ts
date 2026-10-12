// src/components/bookings/components/upcoming-group/upcoming-group.config.ts
import type { UserRegion } from '../../bookings.types';

/** Groups per page. The endpoint allows up to 100. */
export const UPCOMING_GROUP_PAGE_SIZE = 10;

/** How often the list refreshes itself: it is a live operations board. */
export const UPCOMING_GROUP_REFRESH_MS = 30_000;

/** Each filter's key in the URL: /workspace/bookings/upcoming-group?date=2026-09-17&region=ontario&page=2 */
export const UPCOMING_GROUP_PARAMS = { page: 'page', date: 'date', region: 'region' } as const;

export const USER_REGIONS: { value: UserRegion; label: string }[] = [
  { value: 'ontario', label: 'Ontario' },
  { value: 'thunder_bay', label: 'Thunder Bay' },
];

/** The select value for "no region filter": a Radix Select item can't have an empty value. */
export const ALL_REGIONS = 'all';

/** The radio value for "every date", for the same reason. */
export const ALL_DATES = 'all';
