// src/components/operation/service-areas/config/service-areas.config.ts

export const SERVICE_AREA_TABS = [
  { key: 'provinces', label: 'Provinces' },
  { key: 'corridors', label: 'Corridors' },
  { key: 'city-routes', label: 'City Routes' },
] as const;

export type ServiceAreaTabKey = (typeof SERVICE_AREA_TABS)[number]['key'];

export const PROVINCES_PAGE_SIZE = 10;
export const CORRIDORS_PAGE_SIZE = 10;
export const CITY_ROUTES_PAGE_SIZE = 10;

export const SERVICE_AREA_STALE_TIME = 5 * 60_000;

export const CORRIDOR_STATUS_COLORS: Record<string, string> = {
  active: 'bg-[#00A431] text-white',
  maintenance: 'bg-[#FFB500] text-[#1C1C1C]',
};

/** Chip dot colors, keyed by province name (falls back to grey). */
export const PROVINCE_CHIP_COLORS: Record<string, string> = {
  all: '#00A431',
  Ontario: '#22C55E',
  'British Columbia': '#3B82F6',
  'Nova Scotia': '#8B5CF6',
  Punjab: '#EF4444',
  Chandigarh: '#F97316',
  Bihar: '#EAB308',
  Odisha: '#8B5CF6',
  'West Bengal': '#EC4899',
  Delhi: '#14B8A6',
  Maharashtra: '#6366F1',
  'Tamil Nadu': '#F43F5E',
};

export function chipColorFor(province: string): string {
  return PROVINCE_CHIP_COLORS[province] ?? '#6B6B6B';
}

export const CITY_ROUTE_TIME_COLORS: Record<string, string> = {
  pickup_at: 'bg-[#F0F0F0] text-[#1C1C1C]',
  dropoff_by: 'bg-[#F0F0F0] text-[#1C1C1C]',
  both: 'bg-[#F0F0F0] text-[#1C1C1C]',
};

export const CITY_ROUTE_TIME_LABELS: Record<string, string> = {
  pickup_at: 'Pickup at',
  dropoff_by: 'Drop-off by',
  both: 'Both',
};

export const SERVICE_AREA_QUERY_KEYS = {
  all: ['service-areas'] as const,
  provinces: (filters: Record<string, unknown>) =>
    [...SERVICE_AREA_QUERY_KEYS.all, 'provinces', filters] as const,
  corridors: (filters: Record<string, unknown>) =>
    [...SERVICE_AREA_QUERY_KEYS.all, 'corridors', filters] as const,
  cityRoutes: (filters: Record<string, unknown>) =>
    [...SERVICE_AREA_QUERY_KEYS.all, 'city-routes', filters] as const,
  cities: (query: string) =>
    [...SERVICE_AREA_QUERY_KEYS.all, 'cities', query] as const,
  pricingModels: () =>
    [...SERVICE_AREA_QUERY_KEYS.all, 'pricing-models'] as const,
};