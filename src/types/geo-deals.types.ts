// src/types/geo-deals.types.ts

export type GeoDealStatus = 'Active' | 'Paused' | 'Expired';

export interface GeoDeal {
  id: string;
  // Table ke liye zaroori fields
  name: string; 
  image: string;
  lockedAddress: string;
  discount: string;
  activeSchedule: string;
  status: GeoDealStatus;

  // Naye fields (Step 1, 2, 3 ke liye)
  fileName?: string;
  startDate?: string;
  endDate?: string;
  selectedDays?: string[];
  repeatWeekly?: boolean;
  appliesWhen?: 'pickup' | 'dropoff' | 'either';
  
  // Step 3 fields
  riderTitle?: string;
  riderSubtitle?: string;
  whenToUse?: string;
  whereItApplies?: string;
  offerTerms?: string;
}

export interface GeoDealsSummary {
  total: number;
  active: number;
  paused: number;
  expired: number;
}

export interface GeoDealFilters {
  search?: string;
  status?: string;
  page: number;
}