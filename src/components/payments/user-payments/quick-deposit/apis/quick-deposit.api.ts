import { http } from '@/apis/client';
import type { RawQuickDepositResponse, QuickDepositResponse, RawDepositStatus, DepositStatus } from '@/types/quick-deposit.types';

interface SearchParams {
  page?: number;
  q?: string;
  status?: string;
}

function mapStatus(rawStatus: RawDepositStatus): DepositStatus {
  const s = Number(rawStatus);
  if (s === 1) return 'accepted';
  if (s === -1) return 'rejected';
  return 'pending';
}

export async function fetchQuickDeposits(params: SearchParams, signal?: AbortSignal): Promise<QuickDepositResponse> {
  const { data: body } = await http.post<RawQuickDepositResponse>(
    '/admin/card-top-ups/search',
    {
      // 👇 Wapas page_no kar diya
      page_no: params.page || 1, 
      per_page: 10,
      search_key: params.q || '',
      status: params.status || '',
    },
     { 
      signal,
      skipSuccessToast: true, 
      skipErrorToast: true  ,
    }
  );

  const rawItems = Array.isArray(body?.data) ? body.data : [];

  return {
    items: rawItems.map((raw) => ({
      id: String(raw.id),
      // 👇 FIX: raw.user null ho sakta hai, isliye optional chaining lagaya
      user_id: raw.user?.unique_id || '--',
      user_name: raw.user ? `${raw.user.first_name || ''} ${raw.user.last_name || ''}`.trim() : '--',
      date_time: raw.created_at,
      country_code: raw.user?.country_code || '',
      contact: raw.user?.contact || '',
      amount: raw.amount,
      payment_method: raw.source,
      transaction_id: raw.transaction_id,
      status: mapStatus(raw.status),
    })),
    page: body.current_page || 1,
    perPage: body.per_page || 10,
    total: body.total_records || 0,
    lastPage: body.total_pages || 1,
    totals: {
      total: body.total || '0.00',
      today: body.today_total || '0.00',
      monthly: body.monthly_total || '0.00',
    },
  };
}