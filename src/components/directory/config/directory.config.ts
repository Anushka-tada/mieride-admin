// src/components/directory/config/directory.config.ts
export const DIRECTORY_PAGE_SIZE = 10;

export const DIRECTORY_QUERY_KEYS = {
  all: ['directory'] as const,
  analytics: () => [...DIRECTORY_QUERY_KEYS.all, 'analytics'] as const,
  users: (filters: Record<string, unknown>) => [...DIRECTORY_QUERY_KEYS.all, 'users', filters] as const,
  userProfile: (id: string) => [...DIRECTORY_QUERY_KEYS.all, 'user-profile', id] as const,
};

export const USER_STATUS_COLORS: Record<string, string> = {
  'Active': 'bg-[#E2FFEB] text-[#00A431]',
  'In-active': 'bg-[#FFECEB] text-[#DD4132]',
  'Suspended': 'bg-[#EBF1FF] text-[#3B82F6]',
  'Blocked': 'bg-[#FFF8E6] text-[#FFB500]',
};