// src/components/bookings/components/current-group/config/current-group.config.ts

import type { UserRegion } from '../../../bookings.types';

export const CURRENT_GROUP_PAGE_SIZE = 10;
export const CURRENT_GROUP_REFRESH_MS = 30_000;
export const CURRENT_GROUP_PARAMS = { page: 'page', date: 'date', region: 'region',  category: 'category',   ride_type: 'ride_type',   q: 'q',  } as const;

export const USER_REGIONS: { value: UserRegion; label: string }[] = [
  { value: 'ontario', label: 'Ontario' },
  { value: 'thunder_bay', label: 'Thunder Bay' },
];

export const ALL_REGIONS = 'all';
export const ALL_DATES = 'all';
