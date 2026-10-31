// src/components/growth/geo-deals/config/geo-deals.config.ts

export const GEO_DEALS_PAGE_SIZE = 10;

export const GEO_DEALS_QUERY_KEYS = {
  all: ['geo-deals'] as const,
  list: (filters: Record<string, unknown>) =>
    [...GEO_DEALS_QUERY_KEYS.all, 'list', filters] as const,
  detail: (id: string) => 
    [...GEO_DEALS_QUERY_KEYS.all, 'detail', id] as const,
};

export const GEO_DEAL_STATUS_COLORS: Record<string, string> = {
  Active: 'bg-[#E2FFEB] text-[#00A431]',
  Paused: 'bg-[#FFF1CF] text-[#FFB500]',
  Expired: 'bg-[#FFECEB] text-[#DD4132]',
};
