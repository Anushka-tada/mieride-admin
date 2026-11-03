// src/types/directory.types.ts

export interface UserAnalytics {
  stats: {
    totalUsers: { value: string; trend: string; isUp: boolean };
    activeUsers: { value: string; trend: string; isUp: boolean };
    newUsers: { value: string; trend: string; isUp: boolean };
    androidUsers: { value: string; trend: string; isUp: boolean };
    iosUsers: { value: string; trend: string; isUp: boolean };
  };
  funnel: Array<{ label: string; value: string; count: string; color: string }>;
  locations: Array<{ name: string; value: string; color: string }>;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  device: 'Android' | 'Apple';
  wallet: string;
  lastAppOpen: string;
  status: 'Active' | 'In-active' | 'Suspended' | 'Blocked';
  avatar?: string;
}

export interface UserFilters {
  search?: string;
  device?: string;
  page: number;
}