// src/components/directory/config/directory.config.ts
export const DIRECTORY_PAGE_SIZE = 10;

export const DIRECTORY_QUERY_KEYS = {
  all: ['directory'] as const,
  analytics: () => [...DIRECTORY_QUERY_KEYS.all, 'analytics'] as const,
  users: (filters: Record<string, unknown>) => [...DIRECTORY_QUERY_KEYS.all, 'users', filters] as const,
  userProfile: (id: string) => [...DIRECTORY_QUERY_KEYS.all, 'user-profile', id] as const,
};



export const USER_STATUS_COLORS: Record<string, string> = {
  active: 'bg-[#E2FFEB] text-[#00A431]',
  approve: 'bg-[#E2FFEB] text-[#00A431]',
  'in-active': 'bg-[#FFEAE8] text-[#DD4132]',
  inactive: 'bg-[#FFEAE8] text-[#DD4132]',
  suspended: 'bg-[#EFF6FF] text-[#3B82F6]',
  block: 'bg-[#FFF7E6] text-[#D97706]',
  blocked: 'bg-[#FFF7E6] text-[#D97706]',
  hold: 'bg-[#E5E5E5] text-[#6B6B6B]',
};
