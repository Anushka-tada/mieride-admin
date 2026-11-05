// src/components/bookings/components/upcoming-group/upcoming-group.config.ts
import type { UserRegion } from '../../bookings.types';

export const UPCOMING_GROUP_PAGE_SIZE = 10;
export const UPCOMING_GROUP_REFRESH_MS = 30_000;

// 👇 Yahan q: 'q' add karein
export const UPCOMING_GROUP_PARAMS = { 
  page: 'page', 
  date: 'date', 
  region: 'region',
  q: 'q' 
} as const;

export const USER_REGIONS: { value: UserRegion; label: string }[] = [
  { value: 'ontario', label: 'Ontario' },
  { value: 'thunder_bay', label: 'Thunder Bay' },
];

export const ALL_REGIONS = 'all';
export const ALL_DATES = 'all';