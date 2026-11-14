// src/components/bookings/bookings.types.ts
/** The endpoint's `booking_city` values. */
export type UserRegion = 'ontario' | 'thunder_bay';

/** The Current Group tab's filters. They live in the URL. */
export interface CurrentGroupFilters {
  page: number;
  perPage: number;
  /** "YYYY-MM-DD", or '' for every date. */
  date: string;
   region: string;
   category: string;  
  ride_type: string; 
   q: string;
}

export type CurrentGroupFilterChange = Partial<Omit<CurrentGroupFilters, 'perPage'>>;

export interface UpcomingGroupFilters {
  page: number;
  perPage: number;
  /** "YYYY-MM-DD", or '' for every date. */
  date: string;
   region: string;
  q: string;
}

export type UpcomingGroupFilterChange = Partial<Omit<UpcomingGroupFilters, 'perPage'>>;
