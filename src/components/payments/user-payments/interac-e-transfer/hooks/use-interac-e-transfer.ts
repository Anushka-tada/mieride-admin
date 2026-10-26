import { queryOptions, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  fetchInteracRequests, 
  fetchInteracHistory, 
  processInteracRequest 
} from '../apis/interac-e-transfer.api';
import { 
  INTERAC_REQUESTS_QUERY_KEY, 
  INTERAC_HISTORY_QUERY_KEY, 
  INTERAC_STALE_TIME 
} from '../config/interac-e-transfer.config';

export function interacRequestsQuery() {
  return queryOptions({
    queryKey: INTERAC_REQUESTS_QUERY_KEY,
    queryFn: ({ signal }) => fetchInteracRequests(signal),
    staleTime: INTERAC_STALE_TIME,
  });
}

export function interacHistoryQuery() {
  return queryOptions({
    queryKey: INTERAC_HISTORY_QUERY_KEY,
    queryFn: ({ signal }) => fetchInteracHistory(signal),
    staleTime: INTERAC_STALE_TIME,
  });
}

// Optional: Hook for Accept/Reject
export function useProcessInteracRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, action, reason }: { id: number; action: 'accept' | 'reject'; reason?: string }) => 
      processInteracRequest(id, action, reason),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: INTERAC_REQUESTS_QUERY_KEY });
      void qc.invalidateQueries({ queryKey: INTERAC_HISTORY_QUERY_KEY });
    },
  });
}