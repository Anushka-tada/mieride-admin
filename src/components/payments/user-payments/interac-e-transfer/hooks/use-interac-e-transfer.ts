import { keepPreviousData, queryOptions, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  fetchInteracRequests, 
  approveInteracRequest, 
  rejectInteracRequest, 
  type FetchInteracParams 
} from '../apis/interac-e-transfer.api';

export function interacRequestsQuery(params: FetchInteracParams) {
  return queryOptions({
    // 👇 Query key me params object direct daal diya
    queryKey: ['interac-requests', params],
    // 👇 fetchInteracRequests ko object aur signal pass kiya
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