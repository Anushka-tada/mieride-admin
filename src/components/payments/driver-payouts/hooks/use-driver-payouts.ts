// src/components/payments/driver-payouts/hooks/use-driver-payouts.ts
import { useMutation, useQueryClient, keepPreviousData, queryOptions } from '@tanstack/react-query';
import { getWeeklyPayouts, getPayoutAccountInfo, markPayoutAsPaid } from '../apis/driver-payouts.api';
import { DRIVER_PAYOUTS_QUERY_KEYS } from '../config/driver-payouts.config';


export function weeklyPayoutsQuery(filters: { search?: string; page: number }) {
  return queryOptions({
    queryKey: DRIVER_PAYOUTS_QUERY_KEYS.weekly({ ...filters }),
    queryFn: ({ signal }) => getWeeklyPayouts(filters, signal),
    placeholderData: keepPreviousData,
  });
}

export function payoutAccountInfoQuery(payoutId: string | null) {
  return queryOptions({
    queryKey: ['driver-payout-account-info', payoutId],
    queryFn: ({ signal }) => getPayoutAccountInfo(payoutId!, signal),
    enabled: !!payoutId, 
  });
}

export function usePayPayoutMutation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (payoutId: string) => markPayoutAsPaid(payoutId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DRIVER_PAYOUTS_QUERY_KEYS.weekly({ page: 1 }) });
    },
  });
}