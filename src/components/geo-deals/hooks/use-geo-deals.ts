// src/components/growth/geo-deals/hooks/use-geo-deals.ts
import { keepPreviousData, queryOptions } from '@tanstack/react-query';
import { GEO_DEALS_QUERY_KEYS } from '../config/geo-deals.config';
import type { GeoDealFilters } from '@/types/geo-deals.types';
import { searchGeoDeals, getGeoDeal } from '../apis/geo-deals.api';

export function geoDealsQuery(filters: GeoDealFilters) {
  return queryOptions({
    queryKey: GEO_DEALS_QUERY_KEYS.list({ ...filters }),
    queryFn: ({ signal }) => searchGeoDeals(filters, signal),
    placeholderData: keepPreviousData,
  });
}

export function geoDealDetailQuery(id?: string) {
  return queryOptions({
    queryKey: GEO_DEALS_QUERY_KEYS.detail(id || ''),
    queryFn: ({ signal }) => getGeoDeal(id as string, signal),
    enabled: !!id, 
  });
}