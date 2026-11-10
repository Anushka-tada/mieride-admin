// src/types/out-of-area.types.ts

export interface OutOfAreaSummary {
  route: string;
  count: number;
}

export interface OutOfAreaRecord {
  id: string;
  userId: string;
  userName: string;
  source: string;
  destination: string;
  phone: string;
  requestedRoute: string | null;
  travelPreferences: string | null;
  rideOption: string | null;
}

export interface OutOfAreaFilters {
  page: number;
  route?: string;
}