// src/components/operation/cancellation/hooks/use-cancellation.ts
import { queryOptions, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchCancellationSettings, updateCancellationSettings } from '../apis/cancellation.api';
import type { CancellationSettings } from '@/types/cancellation.types'; // 👈 import type use kiya
import { CANCELLATION_QUERY_KEY, CANCELLATION_STALE_TIME } from '../config/cancellation.config';

export function cancellationSettingsQuery() {
  return queryOptions({
    queryKey: CANCELLATION_QUERY_KEY,
    // 👇 Fix: Yahan signal extract kiya hai context object se
    queryFn: ({ signal }) => fetchCancellationSettings(signal), 
    staleTime: CANCELLATION_STALE_TIME,
  });
}

export function useUpdateCancellationSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CancellationSettings) => updateCancellationSettings(payload),
    onSuccess: () => void qc.invalidateQueries({ queryKey: CANCELLATION_QUERY_KEY }),
  });
}