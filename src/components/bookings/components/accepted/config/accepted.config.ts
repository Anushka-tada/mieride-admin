// src/components/bookings/accepted/config/accepted.config.ts
export const ACCEPTED_PAGE_SIZE = 10;
export const ACCEPTED_REFRESH_MS = 30_000;

export const ACCEPTED_PARAMS = {
  page: 'page',
  region: 'region',
  category: 'category',
  ride_type: 'ride_type',
  q: 'q',
} as const;