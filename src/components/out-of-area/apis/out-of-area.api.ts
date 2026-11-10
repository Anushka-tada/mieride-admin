// src/components/out-of-area/apis/out-of-area.api.ts
import { http } from '@/apis/client';
import type { OutOfAreaRecord, OutOfAreaSummary, OutOfAreaFilters } from '@/types/out-of-area.types';
import { OUT_OF_AREA_PAGE_SIZE } from '../config/out-of-area.config';

interface OutOfAreaResponse {
  data: OutOfAreaRecord[];
  summary: OutOfAreaSummary[];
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
  if (filters.route) params.set('route', filters.route);

  // Apna actual endpoint yahan dalein
  const { data: body } = await http.get<OutOfAreaResponse>(
    `/admin/out-of-area?${params.toString()}`,
    { signal },
  );

  return {
    items: body.data,
    summary: body.summary,
    page: body.meta.page,
    perPage: body.meta.perPage,
    total: body.meta.total,
    lastPage: Math.max(Math.ceil(body.meta.total / body.meta.perPage), 1),
  };
}