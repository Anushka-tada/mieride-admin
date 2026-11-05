// mieride-admin-panel\src\components\payments\user-payments\interac-e-transfer\hooks\use-interac-e-transfer.ts

import { keepPreviousData, queryOptions, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  fetchInteracRequests, 
  approveInteracRequest, 
  rejectInteracRequest, 
  type FetchInteracParams 
} from '../apis/interac-e-transfer.api';

export function interacRequestsQuery(params: FetchInteracParams) {
  return queryOptions({
    queryKey: ['interac-requests', params],
    queryFn: ({ signal }) => fetchInteracRequests(params, signal),
    placeholderData: keepPreviousData,
  });
}

export function useProcessInteracRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, action, note }: { id: string; action: 'approve' | 'reject'; note?: string }) => {
      if (action === 'approve') return approveInteracRequest(id);
      return rejectInteracRequest(id, note);
    },
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['interac-requests'] }),
  });
}