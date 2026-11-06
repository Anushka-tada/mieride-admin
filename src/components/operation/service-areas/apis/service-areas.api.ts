// src/components/operation/service-areas/apis/service-areas.api.ts
import { http, type ApiEnvelope, type Paginated } from '@/apis/client';
import type {
  Corridor,
  CorridorFilters,
  CorridorPayload,
  CorridorSummaryChip,
  Province,
  ProvinceFilters,
  ProvincePayload,
  ProvinceUpdate,
  CityRoute,
  CityRouteFilters,
  CityRoutePayload,
  CityRouteStatus,
  CityOption,
  PricingModelOption,
  CityRouteSummaryChip,
} from '@/types/service-areas.types';     
import {
  PROVINCES_PAGE_SIZE,
  CORRIDORS_PAGE_SIZE,
  CITY_ROUTES_PAGE_SIZE,
} from '../config/service-areas.config';
import type { CityPayload } from '@/types/service-areas.types'; 

// ─────────── Provinces ───────────

interface ProvincesListResponse {
  message: string;
  status: string;
  statusCode: string;
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
  has_more_pages: boolean;
  data: Province[];
}

export async function searchProvinces(
  filters: ProvinceFilters,
  signal?: AbortSignal,
): Promise<Paginated<Province>> {
  const params = new URLSearchParams({
    page: String(filters.page),
    per_page: String(PROVINCES_PAGE_SIZE),
  });
  if (filters.search) params.set('q', filters.search);

  const { data: body } = await http.get<ProvincesListResponse>(
    `/admin/provinces?${params.toString()}`,
    { signal },
  );

  return {
    items: body.data,
    page: body.current_page,
    perPage: body.per_page,
    total: body.total,
    lastPage: body.last_page,
  };
}

export async function createProvince(
  payload: ProvincePayload,
  signal?: AbortSignal,
): Promise<Province> {
  const { data: body } = await http.post<ApiEnvelope<Province>>(
    '/admin/provinces',
    payload,
    { signal },
  );
  return body.data;
}

export async function updateProvince(
  payload: ProvinceUpdate,
  signal?: AbortSignal,
): Promise<Province> {
  const { data: body } = await http.patch<ApiEnvelope<Province>>(
    '/admin/provinces',
    payload,
    { signal },
  );
  return body.data;
}

export async function deleteProvince(
  id: number,
  signal?: AbortSignal,
): Promise<void> {
  await http.delete(`/admin/provinces/${id}`, { signal });
}

// ─────────── Corridors ───────────

export interface CorridorsSummary {
  provinces: CorridorSummaryChip[];
  totalAll: number;
}

interface CorridorsListResponse {
  data: Corridor[];
  meta: {
    page: number;
    perPage: number;
    total: number;
    summary: {
      provinces: CorridorSummaryChip[];
      total_all: number;
    };
  };
}

export async function searchCorridors(
  filters: CorridorFilters,
  signal?: AbortSignal,
): Promise<Paginated<Corridor, CorridorsSummary>> {
  const params = new URLSearchParams({
    page: String(filters.page),
    per_page: String(CORRIDORS_PAGE_SIZE),
  });
  if (filters.search) params.set('q', filters.search);
  if (filters.province && filters.province !== 'all') {
    params.set('province', filters.province);
  }

  const { data: body } = await http.get<CorridorsListResponse>(
    `/admin/corridors?${params.toString()}`,
    { signal },
  );

  return {
    items: body.data,
    page: body.meta.page,
    perPage: body.meta.perPage,
    total: body.meta.total,
    lastPage: Math.max(Math.ceil(body.meta.total / body.meta.perPage), 1),
    summary: {
      provinces: body.meta.summary.provinces,
      totalAll: body.meta.summary.total_all,
    },
  };
}

export async function createCity(
  payload: CityPayload,
  signal?: AbortSignal,
): Promise<{ id: number; name: string; province: string }> {
  const { data: body } = await http.post<ApiEnvelope<{ id: number; name: string; province: string }>>(
    '/admin/cities',
    payload,
    { signal },
  );
  return body.data;
}

export async function createCorridor(
  payload: CorridorPayload,
  signal?: AbortSignal,
): Promise<Corridor> {
  const { data: body } = await http.post<ApiEnvelope<Corridor>>(
    '/admin/corridors',
    payload,
    { signal },
  );
  return body.data;
}

export async function updateCorridor(
  id: number,
  payload: CorridorPayload,
  signal?: AbortSignal,
): Promise<Corridor> {
  const { data: body } = await http.patch<ApiEnvelope<Corridor>>(
    `/admin/corridors/${id}`,
    payload,
    { signal },
  );
  return body.data;
}

export interface CorridorStatusPayload {
  status: 'active' | 'maintenance';
  maintenance?: { start: string | null; end: string; reason?: string };
}

export async function updateCorridorStatus(
  id: number,
  payload: CorridorStatusPayload,
  signal?: AbortSignal,
): Promise<Corridor> {
  const { data: body } = await http.patch<ApiEnvelope<Corridor>>(
    `/admin/corridors/${id}/status`,
    payload,
    { signal },
  );
  return body.data;
}

export async function deleteCorridor(
  id: number,
  signal?: AbortSignal,
): Promise<void> {
  await http.delete(`/admin/corridors/${id}`, { signal });
}

// ─────────── City Routes ───────────

interface CityRoutesListResponse {
  data: CityRoute[];
  meta: {
    page: number;
    perPage: number;
    total: number;
    summary: {
      provinces: CityRouteSummaryChip[];
      total_all: number;
    };
  };
}

export interface CityRoutesSummary {
  provinces: CityRouteSummaryChip[];
  totalAll: number;
}

export async function searchCityRoutes(
  filters: CityRouteFilters,
  signal?: AbortSignal,
): Promise<Paginated<CityRoute, CityRoutesSummary>> {
  const params = new URLSearchParams({
    page: String(filters.page),
    per_page: String(CITY_ROUTES_PAGE_SIZE),
  });
  if (filters.search) params.set('q', filters.search);
  if (filters.province && filters.province !== 'all') {
    params.set('province', filters.province);   // 👈 NAME now
  }

  const { data: body } = await http.get<CityRoutesListResponse>(
    `/admin/city-routes?${params.toString()}`,
    { signal },
  );

  return {
    items: body.data,
    page: body.meta.page,
    perPage: body.meta.perPage,
    total: body.meta.total,
    lastPage: Math.max(Math.ceil(body.meta.total / body.meta.perPage), 1),
    summary: {
      provinces: body.meta.summary.provinces,
      totalAll: body.meta.summary.total_all,
    },
  };
}

export async function createCityRoute(
  payload: CityRoutePayload,
  signal?: AbortSignal,
): Promise<CityRoute> {
  const { data: body } = await http.post<ApiEnvelope<CityRoute>>(
    '/admin/city-routes',
    payload,
    { signal },
  );
  return body.data;
}

export async function updateCityRoute(
  id: number,
  payload: CityRoutePayload,
  signal?: AbortSignal,
): Promise<CityRoute> {
  const { data: body } = await http.patch<ApiEnvelope<CityRoute>>(
    `/admin/city-routes/${id}`,
    payload,
    { signal },
  );
  return body.data;
}

export async function updateCityRouteStatus(
  id: number,
  status: CityRouteStatus,
  signal?: AbortSignal,
): Promise<CityRoute> {
  const { data: body } = await http.patch<ApiEnvelope<CityRoute>>(
    `/admin/city-routes/${id}/status`,
    { status },
    { signal },
  );
  return body.data;
}

export async function deleteCityRoute(
  id: number,
  signal?: AbortSignal,
): Promise<void> {
  await http.delete(`/admin/city-routes/${id}`, { signal });
}

// ─────────── Shared resources ───────────

interface CitiesListResponse {
  data: Array<CityOption & { id: number | null }>;
  meta: {
    page: number;
    perPage: number;
    total: number;
  };
}

export async function searchCities(
  query: string,
  signal?: AbortSignal,
): Promise<Array<CityOption & { id: number | null }>> {
  const params = new URLSearchParams({ q: query, limit: '50' });
  const { data: body } = await http.get<CitiesListResponse>(
    `/admin/cities?${params.toString()}`,
    { signal },
  );
  return body.data;
}

export async function listPricingModels(
  signal?: AbortSignal,
): Promise<PricingModelOption[]> {
  const { data: body } = await http.get<ApiEnvelope<PricingModelOption[]>>(
    '/admin/pricing-models',
    { signal },
  );
  return body.data;
}


export interface CorridorPreviewPayload {
  cities: Array<{ id: number; name: string; province: string }>;
  direction: 'one_way' | 'two_way';
}

export interface PreviewRouteResponse {
  from_city_id: number;
  to_city_id: number;
  from_city: string;
  to_city: string;
}

export async function getCorridorPreview(payload: CorridorPreviewPayload): Promise<PreviewRouteResponse[]> {
  const { data } = await http.post<ApiEnvelope<PreviewRouteResponse[]>>(
    '/admin/corridors/preview', 
    payload
  );
  return data.data;
}