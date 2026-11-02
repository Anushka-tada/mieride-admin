// mieride-admin-panel/src/components/geo-deals/config/geo-deals.config.ts

export const GEO_DEALS_PAGE_SIZE = 10;

// TanStack Query Keys
export const GEO_DEALS_QUERY_KEYS = {
  all: ['geo-deals'] as const,
  list: (filters: Record<string, unknown>) => [...GEO_DEALS_QUERY_KEYS.all, 'list', filters] as const,
  detail: (id: string) => [...GEO_DEALS_QUERY_KEYS.all, 'detail', id] as const,
  corridors: () => [...GEO_DEALS_QUERY_KEYS.all, 'corridors'] as const,
};


export const GEO_DEALS_STALE_TIME = 5 * 60 * 1000; 
export const CORRIDORS_STALE_TIME = 30 * 60 * 1000; 


export const GEO_DEAL_STATUS_COLORS: Record<string, string> = {  
  active: 'bg-[#E2FFEB] text-[#00A431]',
  paused: 'bg-[#FFF1CF] text-[#AA7B0A]',
  expired: 'bg-[#FFECEB] text-[#DD4132]',
};


export const WEEKDAYS = [
  { label: 'Mon', value: 'mon' },
  { label: 'Tue', value: 'tue' },
  { label: 'Wed', value: 'wed' },
  { label: 'Thu', value: 'thu' },
  { label: 'Fri', value: 'fri' },
  { label: 'Sat', value: 'sat' },
  { label: 'Sun', value: 'sun' },
] as const;

export const WEEKDAY_LABELS = WEEKDAYS.map(d => d.label); // For Step 1
export const WEEKDAY_VALUES = WEEKDAYS.map(d => d.value); // For API


export const APPLIES_WHEN_OPTIONS = [
  { value: 'pickup', label: 'Pickup Address' },
  { value: 'dropoff', label: 'Drop-off Address' },
  { value: 'either', label: 'Either' },
] as const;


export const TIME_TYPES = [
  { value: 'pickup', label: 'Pickup time', base: 3, suffix: 'PM' },
  { value: 'dropoff', label: 'Drop-off time', base: 6, suffix: 'AM' },
] as const;