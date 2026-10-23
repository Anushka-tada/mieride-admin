import { http } from '@/apis/client';
import type { CancellationSettings } from '@/types/cancellation.types';

export async function fetchCancellationSettings(signal?: AbortSignal): Promise<CancellationSettings> {
  const { data: body } = await http.get<{ data: CancellationSettings }>('/admin/cancellation-settings', { signal });
  return body.data;
}

export async function updateCancellationSettings(
  payload: CancellationSettings,
  signal?: AbortSignal,
): Promise<CancellationSettings> {
  const { data: body } = await http.patch<{ data: CancellationSettings }>(
    '/admin/cancellation-settings',
    payload,
    { signal },
  );
  return body.data;
}