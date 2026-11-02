// src/components/growth/geo-deals/hooks/use-geo-deals.ts
import { queryOptions, useMutation, useQueryClient } from '@tanstack/react-query';
import { getGeoDeals, getGeoDeal, publishGeoDeal, updateGeoDeal, getCorridors, searchGeoCities } from '../apis/geo-deals.api';
import { GEO_DEALS_QUERY_KEYS } from '../config/geo-deals.config';
import type { GeoDealFilters } from '@/types/geo-deals.types';
import { searchGeoAddress } from '../apis/geo-deals.api';


export function geoDealsQuery(filters: GeoDealFilters) {
  return queryOptions({
    queryKey: GEO_DEALS_QUERY_KEYS.list({ ...filters }),
    queryFn: ({ signal }) => getGeoDeals(filters, signal),
  });
}

export function geoDealDetailQuery(id?: string) {
  return queryOptions({
    queryKey: GEO_DEALS_QUERY_KEYS.detail(id || ''),
    queryFn: ({ signal }) => getGeoDeal(id!, signal),
    enabled: !!id,
  });
}

export function corridorsQuery() {
  return queryOptions({
    queryKey: GEO_DEALS_QUERY_KEYS.corridors(),
    queryFn: ({ signal }) => getCorridors(signal),
    staleTime: 5 * 60 * 1000,
  });
}

export function usePublishGeoDeal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (formData: FormData) => publishGeoDeal(formData),
    onSuccess: () => void qc.invalidateQueries({ queryKey: GEO_DEALS_QUERY_KEYS.all }),
  });
}

export function useUpdateGeoDeal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, formData }: { id: string; formData: FormData }) => updateGeoDeal(id, formData),
    onSuccess: () => void qc.invalidateQueries({ queryKey: GEO_DEALS_QUERY_KEYS.all }),
  });
}

export function addressSearchQuery(query: string) {
  return queryOptions({
    queryKey: [...GEO_DEALS_QUERY_KEYS.all, 'address-search', query],
    queryFn: ({ signal }) => searchGeoAddress(query, signal),
    enabled: query.length >= 2, // 2 characters ke baad hi call kare
    staleTime: 30_000,
  });
}


export function citySearchQuery(query: string) {
  return queryOptions({
    queryKey: [...GEO_DEALS_QUERY_KEYS.all, 'city-search', query],
    queryFn: ({ signal }) => searchGeoCities(query, signal), 
    enabled: query.length >= 2,
    staleTime: 30_000,
  });
}