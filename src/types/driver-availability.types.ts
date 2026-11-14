export interface Shift {
  id: number;
  name: string;
  start_time: string;
  end_time: string;
}

export interface Preference {
  id: number;
  name: string;
  description: string;
  icon: string | null;
  accent: string;
  badge: string | null;
  is_shared: boolean;
  is_asap: boolean;
  is_premium: boolean;
}

export interface DriverAvailability {
  driver_id: number;
  on_date: string;
  driver_name: string;
  vehicle_no: string | null;
  start_city_id: number | null;
  start_city: string | null;
  max_distance_km: number | null;
  preferences_saved: boolean;
  availability: Shift[];
  preferences: Preference[];
}

export interface DriverAvailabilityFilters {
  shift_id?: number;
  page: number;
}