import { http } from '@/apis/client';
import type { OutOfAreaRecord, OutOfAreaSummary, OutOfAreaFilters } from '@/types/out-of-area.types';
import { OUT_OF_AREA_PAGE_SIZE } from '../config/out-of-area.config';

interface OutOfAreaResponse {
  data: OutOfAreaRecord[];
  meta: {
    page: number;
    perPage: number;
    total: number;
  };
}

export async function getOutOfAreaRequests(filters: OutOfAreaFilters, signal?: AbortSignal) {
  const params = new URLSearchParams({
    page: String(filters.page),
    per_page: String(OUT_OF_AREA_PAGE_SIZE),
  });
  
  // Filter using both halves of the route as per the PDF guide
  if (filters.from_city && filters.to_city) {
    params.set('from_city', filters.from_city);
    params.set('to_city', filters.to_city);
  }

  const { data: body } = await http.get<OutOfAreaResponse>(
    `/admin/out-of-area?${params.toString()}`,
    { signal },
  );

  return {
    items: body.data,
    page: body.meta.page,
    perPage: body.meta.perPage,
    total: body.meta.total,
    lastPage: Math.max(Math.ceil(body.meta.total / body.meta.perPage), 1),
  };
}

// New function for the top summary strip
export async function getOutOfAreaSummary(signal?: AbortSignal) {
  const { data: body } = await http.get<{ data: OutOfAreaSummary[] }>(
    '/admin/out-of-area/summary',
    { signal }
  );
  return body.data;
}