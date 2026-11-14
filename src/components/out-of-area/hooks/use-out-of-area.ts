import { queryOptions } from '@tanstack/react-query';
import { getOutOfAreaRequests, getOutOfAreaSummary } from '../apis/out-of-area.api';
import { OUT_OF_AREA_QUERY_KEYS } from '../config/out-of-area.config';
import type { OutOfAreaFilters } from '@/types/out-of-area.types';

export function outOfAreaQuery(filters: OutOfAreaFilters) {
  return queryOptions({
    queryKey: OUT_OF_AREA_QUERY_KEYS.list({ ...filters }),
    queryFn: ({ signal }) => getOutOfAreaRequests(filters, signal),
  });
}

export function outOfAreaSummaryQuery() {
  return queryOptions({
    queryKey: [...OUT_OF_AREA_QUERY_KEYS.all, 'summary'],
    queryFn: ({ signal }) => getOutOfAreaSummary(signal),
  });
}