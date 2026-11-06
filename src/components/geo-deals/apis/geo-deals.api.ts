import { http } from '@/apis/client';
import type { GeoDeal, GeoDealDetail, GeoDealFilters, Corridor } from '@/types/geo-deals.types';
import { GEO_DEALS_PAGE_SIZE } from '../config/geo-deals.config';
import type { GeoCity } from '@/types/geo-deals.types'; 

// 1. Get List
export async function getGeoDeals(filters: GeoDealFilters, signal?: AbortSignal) {
  const params = new URLSearchParams({
    page: String(filters.page),
    per_page: String(GEO_DEALS_PAGE_SIZE),
  });
  if (filters.search) params.set('q', filters.search);
  if (filters.status && filters.status !== 'All') params.set('status', filters.status.toLowerCase());

  const { data: body } = await http.get(`/admin/geo-deals?${params.toString()}`, { signal });
  return {
    items: body.data as GeoDeal[],
    meta: body.meta,
    summary: body.meta.summary,
  };
}

// 2. Get Single Detail
export async function getGeoDeal(id: string, signal?: AbortSignal) {
  const { data: body } = await http.get<{ data: GeoDealDetail }>(`/admin/geo-deals/${id}`, { signal });
  return body.data;
}   

// 3. Publish (Create)
export async function publishGeoDeal(formData: FormData, signal?: AbortSignal) {
  const { data: body } = await http.post<{ data: GeoDeal }>('/admin/geo-deals/publish', formData, { signal });
  return body.data;
}

// 4. Save & Continue (Update)
export async function updateGeoDeal(id: string, formData: FormData, signal?: AbortSignal) {
  const { data: body } = await http.patch<{ data: GeoDeal }>(`/admin/geo-deals/${id}`, formData, { signal });
  return body.data;
}

// 5. Get Corridors
export async function getCorridors(signal?: AbortSignal) {
  const { data: body } = await http.get<{ data: Corridor[] }>('/admin/corridors?per_page=200', { signal });
  return body.data;
}



export interface GeoAddressSuggestion {
  location: string;
  lat: string;
  long: string;
  province: string;
}




interface CitiesListResponse {
  data: GeoCity[];
  meta: {
    page: number;
    perPage: number;
    total: number;
  };
}

export async function searchGeoCities(
  query: string,
  signal?: AbortSignal,
): Promise<GeoCity[]> {
  const params = new URLSearchParams({ q: query, limit: '50' });
  const { data: body } = await http.get<CitiesListResponse>(
    `/admin/cities?${params.toString()}`,
    { signal },
  );
  return body.data;
}


export interface GeoAddress {
  formatted: string; 
  lat: string;
  long: string;
  city: string;
  province: string;
  postcode?: string;
}


export async function searchGeoAddress(
  query: string,
  signal?: AbortSignal,
): Promise<GeoAddress[]> {
  const params = new URLSearchParams({ q: query, limit: '10' });
  const { data: body } = await http.get<{ data: GeoAddress[] }>(
    `/admin/geo/addresses?${params.toString()}`,
    { signal },
  );
  return body.data;
}