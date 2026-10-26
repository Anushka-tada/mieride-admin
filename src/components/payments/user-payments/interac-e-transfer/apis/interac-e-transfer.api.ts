import { http } from '@/apis/client';
import type { InteracRequest } from '@/types/interac-e-transfer.types';

export async function fetchInteracRequests(signal?: AbortSignal): Promise<InteracRequest[]> {
  const { data: body } = await http.get<{ data: InteracRequest[] }>('/admin/payments/interac/requests', { signal });
  return body.data;
}

export async function fetchInteracHistory(signal?: AbortSignal): Promise<InteracRequest[]> {
  const { data: body } = await http.get<{ data: InteracRequest[] }>('/admin/payments/interac/history', { signal });
  return body.data;
}

// Optional: Agar accept/reject call karna ho
export async function processInteracRequest(
  id: number,
  action: 'accept' | 'reject',
  reason?: string
): Promise<void> {
  await http.post('/admin/payments/interac/action', { id, action, reason });
}