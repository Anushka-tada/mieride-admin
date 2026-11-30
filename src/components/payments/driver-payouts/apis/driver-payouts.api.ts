// src/components/payments/driver-payouts/apis/driver-payouts.api.ts
import { http } from '@/apis/client';
import type { WeeklyPayoutResponse ,  AccountInfoResponse , PayPayoutResponse } from '@/types/driver-payouts.types';
import { WEEKLY_PAYOUTS_PAGE_SIZE } from '../config/driver-payouts.config';

export async function getWeeklyPayouts(
  filters: { search?: string; page: number },
  signal?: AbortSignal,
): Promise<WeeklyPayoutResponse> {
  const params = new URLSearchParams({
    page: String(filters.page),
    per_page: String(WEEKLY_PAYOUTS_PAGE_SIZE),
  });
  
  if (filters.search) params.set('q', filters.search);

  const { data: body } = await http.get<WeeklyPayoutResponse>(
    `/admin/driver-payouts/weekly?${params.toString()}`,
    { signal },
  );
  
  return body;
}

export async function getPayoutAccountInfo(payoutId: string, signal?: AbortSignal) {
  const { data } = await http.get<AccountInfoResponse>(
    `/admin/driver-payouts/weekly/${payoutId}/account-info`,
    { signal }
  );
  return data.data; 
}

export async function markPayoutAsPaid(payoutId: string, signal?: AbortSignal) {
  const { data } = await http.post<PayPayoutResponse>(
    `/admin/driver-payouts/weekly/${payoutId}/pay`,
    {}, 
    { signal }
  );
  return data;
}