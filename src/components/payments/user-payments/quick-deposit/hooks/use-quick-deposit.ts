import { keepPreviousData, queryOptions } from '@tanstack/react-query';
import { fetchQuickDeposits } from '../apis/quick-deposit.api';

interface SearchParams {
  page: number;
  q: string;
  status: string;
}

export function quickDepositsQuery(params: SearchParams) {
  return queryOptions({
    queryKey: ['quick-deposits', params],
    queryFn: ({ signal }) => fetchQuickDeposits(params, signal),
    placeholderData: keepPreviousData,
  });
}