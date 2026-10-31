// src/components/growth/geo-deals/apis/geo-deals.api.ts
import { http, type Paginated } from '@/apis/client';
import type { GeoDeal, GeoDealFilters, GeoDealsSummary } from '@/types/geo-deals.types';
import { GEO_DEALS_PAGE_SIZE } from '../config/geo-deals.config';

interface GeoDealsListResponse {
  data: GeoDeal[];
  meta: {
    page: number;
    perPage: number;
    total: number;
    summary: GeoDealsSummary; 
  };
}


export async function searchGeoDeals(
  filters: GeoDealFilters,
  signal?: AbortSignal,
): Promise<Paginated<GeoDeal, GeoDealsSummary>> { 
  const params = new URLSearchParams({
    page: String(filters.page),
    per_page: String(GEO_DEALS_PAGE_SIZE),
  });
  
  if (filters.search) params.set('q', filters.search);
  if (filters.status && filters.status !== 'All') params.set('status', filters.status);

  const { data: body } = await http.get<GeoDealsListResponse>(
    `/admin/geo-deals?${params.toString()}`,
    { signal },
  );

  return {
    items: body.data,
    page: body.meta.page,
    perPage: body.meta.perPage,
    total: body.meta.total,
    lastPage: Math.max(Math.ceil(body.meta.total / body.meta.perPage), 1),
    summary: body.meta.summary, 
  };
}

export async function getGeoDeal(
  id: string,
  signal?: AbortSignal,
): Promise<GeoDeal> {
  const { data: body } = await http.get<{ data: GeoDeal }>(
    `/admin/geo-deals/${id}`,
    { signal },
  );
  return body.data;
}