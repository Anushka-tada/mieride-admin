// src/components/out-of-area/config/out-of-area.config.ts

export const OUT_OF_AREA_PAGE_SIZE = 10;

export const OUT_OF_AREA_QUERY_KEYS = {
  all: ['out-of-area'] as const,
  list: (filters: Record<string, unknown>) => [...OUT_OF_AREA_QUERY_KEYS.all, 'list', filters] as const,
};