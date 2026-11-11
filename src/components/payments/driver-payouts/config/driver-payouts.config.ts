// src/components/payments/driver-payouts/config/driver-payouts.config.ts

export const WEEKLY_PAYOUTS_PAGE_SIZE = 10;

export const DRIVER_PAYOUTS_QUERY_KEYS = {
  all: ['driver-payouts'] as const,
  weekly: (filters: Record<string, unknown>) => [...DRIVER_PAYOUTS_QUERY_KEYS.all, 'weekly', filters] as const,
};