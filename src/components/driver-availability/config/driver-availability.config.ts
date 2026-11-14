//C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\components\driver-availability\config\driver-availability.config.ts
export const DRIVER_AVAILABILITY_PAGE_SIZE = 10;

export const DRIVER_AVAILABILITY_QUERY_KEYS = {
  all: ['driver-availability'] as const,
  list: (filters: Record<string, unknown>) => [...DRIVER_AVAILABILITY_QUERY_KEYS.all, 'list', filters] as const,
};