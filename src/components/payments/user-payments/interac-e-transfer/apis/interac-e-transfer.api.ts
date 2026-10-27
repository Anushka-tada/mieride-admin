import { http } from '@/apis/client';
import type { RawInteracResponse, InteracResponse, PaymentStatus } from '@/types/interac-e-transfer.types';

function formatId(id: number) {
  return `REQ-${String(id).padStart(5, '0')}`;
}

// 👇 Ye interface export karna zaroori hai
export interface FetchInteracParams {
  state: PaymentStatus | 'all';
  page?: number;
  search?: string;
  dateFrom?: string;
  dateTo?: string;
}

// 👇 Function ab (params, signal) accept karta hai
export async function fetchInteracRequests(
  params: FetchInteracParams,
  signal?: AbortSignal
): Promise<InteracResponse> {
  
  const queryParams: Record<string, string | number> = {
    page: params.page || 1,
    limit: 10,
  };

  if (params.state !== 'all') {
    queryParams.state = params.state;
  }

  if (params.search) {
    queryParams.search = params.search;
  }

  if (params.dateFrom && params.dateTo) {
    queryParams.date_from = params.dateFrom;
    queryParams.date_to = params.dateTo;
  }

  const { data: body } = await http.get<RawInteracResponse>('/admin/wallet-top-ups', {
    params: queryParams,
    signal,
    skipSuccessToast: true,
    skipErrorToast: true
  });

  return {
    items: body.data.items.map((raw) => ({
      id: String(raw.id),
      request_id: formatId(raw.id),
      user_name: raw.rider_name || '--',
      user_unique_id: raw.rider_unique_id || '--',
      submitted_at: raw.requested_at,
      amount: raw.amount,
      proof_url: raw.receipt_url,
      status: raw.state,
      reviewed_at: raw.reviewed_at,
      reviewed_by: raw.reviewed_by_name,
      reject_reason: raw.review_note,
    })),
    page: body.data.page,
    perPage: body.data.limit,
    total: body.data.total,
    lastPage: Math.max(1, Math.ceil(body.data.total / body.data.limit)),
  };
}

export async function approveInteracRequest(id: string): Promise<void> {
  await http.post(`/admin/wallet-top-ups/${id}/approve`);
}

export async function rejectInteracRequest(id: string, note?: string): Promise<void> {
  await http.post(`/admin/wallet-top-ups/${id}/reject`, { note });
}