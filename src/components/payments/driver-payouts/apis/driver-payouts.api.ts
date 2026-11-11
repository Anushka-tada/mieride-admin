// src/components/payments/driver-payouts/apis/driver-payouts.api.ts
import { http } from '@/apis/client';
import type { WeeklyPayoutResponse } from '@/types/driver-payouts.types';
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

  // Apna actual endpoint yahan dalein
  const { data: body } = await http.get<WeeklyPayoutResponse>(
    `/admin/driver-payouts/weekly?${params.toString()}`,
    { signal },
  );
  
  return body;
}