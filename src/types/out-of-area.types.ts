export interface OutOfAreaSummary {
  from_city: string;
  to_city: string;
  from_city_id: number | null;
  to_city_id: number | null;
  count: number;
}

export interface OutOfAreaRider {
  id: number;
  unique_id: string;
  first_name: string;
  last_name: string;
  country_code: string;
  contact: string;
}

export interface OutOfAreaRecord {
  id: number;
  rider_id: number;
  rider: OutOfAreaRider | null;
  source: string;
  destination: string;
  from_city: string | null;
  to_city: string | null;
  from_city_id: number | null;
  to_city_id: number | null;
  travel_days: number[];
  ride_id: number | null;
  ride_name: string | null;
  attempts: number;
  on_date: string;
  requested_at: string | null;
  created_at: string;
}

export interface OutOfAreaFilters {
  page: number;
  from_city?: string;
  to_city?: string;
}