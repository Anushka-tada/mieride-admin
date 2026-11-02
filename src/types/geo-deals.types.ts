// src/types/geo-deals.types.ts
export type GeoDealStatus = 'active' | 'paused' | 'expired';
export type AppliesWhen = 'pickup' | 'dropoff' | 'either';


export interface CorridorCity {
  id: number;
  name: string;
  province_id: number;
  province: string;
  position: number;
}

export interface Corridor {
  id: number;
  code: string;
  name: string;
  provinces: string[];
  pricing_model_id: number;
  pricing_model: string;
  ride_frequency_minutes: number;
  direction: string;
  status: string;
  display_status: string;
  cities: CorridorCity[]; 
  route_count: number;
}

export interface GeoDealSlot {
  weekday: string;
  time_type: 'pickup' | 'dropoff';
  time: string;
  seats: number;
}

export interface GeoCity {
  id: number | null;
  name: string;
  lat?: string;
  long?: string;
  province?: string;
}

export interface GeoDeal {
 id: number | null;
  title: string;
  image: string | null;
  location: string;
  discount_percent: string;
  days_of_week: string[];
  schedule_label: string;
  start_date: string;
  end_date: string;
  status: GeoDealStatus;
}

export interface GeoDealDetail extends GeoDeal {
  max_discount_amount: string | null;
  lat: string | null;
  long: string | null;
  province: string | null;
  applies_when: AppliesWhen;
  repeat_weekly: boolean;
  ride_id: number;
  corridor_id: number | null;
  where_it_applies: string[];
  rider_title: string;
  rider_subtitle: string | null;
  when_to_use: string | null;
  offer_terms: string | null;
  slots: GeoDealSlot[];
  dates: string[];
}

export interface GeoDealFilters {
  search?: string;
  status?: string;
  page: number;
}