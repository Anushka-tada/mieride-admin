// src/components/payments/driver-payouts/hooks/use-driver-payouts.ts
import { keepPreviousData, queryOptions } from '@tanstack/react-query';
import { getWeeklyPayouts } from '../apis/driver-payouts.api';
import { DRIVER_PAYOUTS_QUERY_KEYS } from '../config/driver-payouts.config';

export function weeklyPayoutsQuery(filters: { search?: string; page: number }) {
  return queryOptions({
    queryKey: DRIVER_PAYOUTS_QUERY_KEYS.weekly({ ...filters }),
    queryFn: ({ signal }) => getWeeklyPayouts(filters, signal),
    placeholderData: keepPreviousData,
  });
}