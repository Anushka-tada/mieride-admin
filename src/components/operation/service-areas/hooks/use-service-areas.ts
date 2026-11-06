// src/components/operation/service-areas/hooks/use-service-areas.ts
import {
  keepPreviousData,
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import {
  createCityRoute,
  createCorridor,
  createProvince,
  deleteCityRoute,
  deleteCorridor,
  deleteProvince,
  listPricingModels,
  searchCities,
  searchCityRoutes,
  searchCorridors,
  searchProvinces,
  updateCityRoute,
  updateCityRouteStatus,
  updateCorridor,
  updateProvince,
  
} from '../apis/service-areas.api';
import {
  SERVICE_AREA_QUERY_KEYS,
  SERVICE_AREA_STALE_TIME,
} from '../config/service-areas.config';
import type {
  CityRouteFilters,
  CityRoutePayload,
  CityRouteStatus,
  CorridorFilters,
  CorridorPayload,
  ProvinceFilters,
  ProvincePayload,
  ProvinceUpdate,
  
} from '@/types/service-areas.types';
import { updateCorridorStatus, type CorridorStatusPayload } from '../apis/service-areas.api';
import { createCity } from '../apis/service-areas.api'; 
import type { CityPayload } from '@/types/service-areas.types'; //

// ─────────── Provinces ───────────

export function provincesQuery(filters: ProvinceFilters) {
  return queryOptions({
    queryKey: SERVICE_AREA_QUERY_KEYS.provinces({ ...filters }),
    queryFn: ({ signal }) => searchProvinces(filters, signal),
    placeholderData: keepPreviousData,
    staleTime: SERVICE_AREA_STALE_TIME,
  });
}

export function useCreateProvince() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: ProvincePayload) => createProvince(payload),
    onSuccess: () => void qc.invalidateQueries({ queryKey: SERVICE_AREA_QUERY_KEYS.all }),
  });
}

export function useUpdateProvince() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: ProvinceUpdate) => updateProvince(payload),
    onSuccess: () => void qc.invalidateQueries({ queryKey: SERVICE_AREA_QUERY_KEYS.all }),
  });
}

export function useDeleteProvince() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteProvince(id),
    onSuccess: () => void qc.invalidateQueries({ queryKey: SERVICE_AREA_QUERY_KEYS.all }),
  });
}

// ─────────── Corridors ───────────

export function corridorsQuery(filters: CorridorFilters) {
  return queryOptions({
    queryKey: SERVICE_AREA_QUERY_KEYS.corridors({ ...filters }),
    queryFn: ({ signal }) => searchCorridors(filters, signal),
    placeholderData: keepPreviousData,
    staleTime: SERVICE_AREA_STALE_TIME,
  });
}

export function useCreateCorridor() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CorridorPayload) => createCorridor(payload),
    onSuccess: () => void qc.invalidateQueries({ queryKey: SERVICE_AREA_QUERY_KEYS.all }),
  });
}

export function useUpdateCorridor() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: CorridorPayload }) =>
      updateCorridor(id, payload),
    onSuccess: () => void qc.invalidateQueries({ queryKey: SERVICE_AREA_QUERY_KEYS.all }),
  });
}

export function useCreateCity() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CityPayload) => createCity(payload),
    onSuccess: () => {
    
      void qc.invalidateQueries({ queryKey: SERVICE_AREA_QUERY_KEYS.all });
    },
  });
}

export function useDeleteCorridor() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteCorridor(id),
    onSuccess: () => void qc.invalidateQueries({ queryKey: SERVICE_AREA_QUERY_KEYS.all }),
  });
}

export function useUpdateCorridorStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: CorridorStatusPayload }) =>
      updateCorridorStatus(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['corridors'] });
    },
  });
}

// ─────────── City Routes ───────────

export function cityRoutesQuery(filters: CityRouteFilters) {
  return queryOptions({
    queryKey: SERVICE_AREA_QUERY_KEYS.cityRoutes({ ...filters }),
    queryFn: ({ signal }) => searchCityRoutes(filters, signal),
    placeholderData: keepPreviousData,
    staleTime: SERVICE_AREA_STALE_TIME,
  });
}

export function useCreateCityRoute() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CityRoutePayload) => createCityRoute(payload),
    onSuccess: () => void qc.invalidateQueries({ queryKey: SERVICE_AREA_QUERY_KEYS.all }),
  });
}

export function useUpdateCityRoute() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: CityRoutePayload }) =>
      updateCityRoute(id, payload),
    onSuccess: () => void qc.invalidateQueries({ queryKey: SERVICE_AREA_QUERY_KEYS.all }),
  });
}

export function useUpdateCityRouteStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: CityRouteStatus }) =>
      updateCityRouteStatus(id, status),
    onSuccess: () => void qc.invalidateQueries({ queryKey: SERVICE_AREA_QUERY_KEYS.all }),
  });
}

export function useDeleteCityRoute() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteCityRoute(id),
    onSuccess: () => void qc.invalidateQueries({ queryKey: SERVICE_AREA_QUERY_KEYS.all }),
  });
}

// ─────────── Shared ───────────

export function citiesSearchQuery(query: string) {
  return queryOptions({
    queryKey: SERVICE_AREA_QUERY_KEYS.cities(query),
    queryFn: ({ signal }) => searchCities(query, signal),
    enabled: query.length >= 2,
    staleTime: 30_000,
  });
}

export function pricingModelsQuery() {
  return queryOptions({
    queryKey: SERVICE_AREA_QUERY_KEYS.pricingModels(),
    queryFn: ({ signal }) => listPricingModels(signal),
    staleTime: SERVICE_AREA_STALE_TIME,
  });
}

// src/components/operation/service-areas/hooks/use-service-areas.ts
import { useQuery } from '@tanstack/react-query';
import { getCorridorPreview } from '../apis/service-areas.api';




export function useCorridorPreview(
  cities: Array<{ id: number; name: string; province: string }>, 
  direction: string | null
) {
  return useQuery({
    queryKey: ['corridor-preview', cities, direction],
    queryFn: () => getCorridorPreview({ cities, direction: direction as 'one_way' | 'two_way' }),
   enabled: cities.length >= 2 && !!direction && cities.every(c => c.id !== undefined),
  });
}