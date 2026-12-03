// src/components/directory/driver-directory/config/driver-directory.config.ts

export const DRIVER_DIRECTORY_PAGE_SIZE = 10;

export const DRIVER_DIRECTORY_QUERY_KEYS = {
  all: ['driver-directory'] as const,
  lists: () => [...DRIVER_DIRECTORY_QUERY_KEYS.all, 'list'] as const,
  list: (filters: Record<string, unknown>) => [...DRIVER_DIRECTORY_QUERY_KEYS.lists(), { filters }] as const,
  details: () => [...DRIVER_DIRECTORY_QUERY_KEYS.all, 'detail'] as const,
  detail: (id: string) => [...DRIVER_DIRECTORY_QUERY_KEYS.details(), id] as const,
  
  // 👇 Naya Key: Funds update hone ke baad list invalidate karne ke liye
  funds: (id: string) => [...DRIVER_DIRECTORY_QUERY_KEYS.detail(id), 'funds'] as const,
};

// 👇 Status Colors (Figma ke hisaab se exact match)
export const DRIVER_STATUS_COLORS: Record<string, string> = {
  'New Request': 'bg-[#E8F1FF] text-[#3B82F6]',
  'Incomplete': 'bg-[#FFECEB] text-[#DD4132]',
  'Re-issued': 'bg-[#FFF6E6] text-[#FFB500]',
  'Resubmitted': 'bg-[#F8E7FF] text-[#A21CAF]',
  'Approved': 'bg-[#E2FFEB] text-[#00A431]',
  'Updated': 'bg-[#F7F7F7] text-[#6B6B6B]',
};