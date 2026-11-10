export const DRIVER_AVAILABILITY_PAGE_SIZE = 10;

export const DRIVER_AVAILABILITY_QUERY_KEYS = {
  all: ['driver-availability'] as const,
  list: (filters: Record<string, unknown>) => [...DRIVER_AVAILABILITY_QUERY_KEYS.all, 'list', filters] as const,
};

export const TIME_SLOTS = [
  { key: 'all', label: 'All Times' },
  { key: 'mid-night', label: 'Mid-Night', time: '12 AM - 04 AM' },
  { key: 'early-bird', label: 'Early Bird', time: '04 AM - 08 AM' },
  { key: 'morning', label: 'Morning', time: '08 AM - 12 PM' },
  { key: 'afternoon', label: 'Afternoon', time: '12 PM - 04 PM' },
  { key: 'evening', label: 'Evening', time: '04 PM - 08 PM' },
  { key: 'night', label: 'Night', time: '08 PM - 12 AM' },
] as const;