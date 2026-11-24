// src/types/service-areas.types.ts

// ─────────── Province ───────────

export interface Province {
  id: number;
  name: string;
  hst_percent: string;
  created_at?: string;
  updated_at?: string;
}

export interface ProvincePayload {
  name: string;
  hst_percent: string;
}

export interface ProvinceUpdate {
  id: number;
  hst_percent: string;
}

export interface ProvinceFilters {
  search: string;
  page: number;
}

// ─────────── Corridor ───────────

export type CorridorDirection = 'one_way' | 'two_way';
export type CorridorStatus = 'active' | 'maintenance';
export type DisplayStatus = 'active' | 'maintenance' | 'scheduled';

export interface CorridorCity {
  id: number;
  name: string;
  province: string;
  position: number;
}

export interface CorridorRoute {
  from_city_id: number;
  to_city_id: number;
  from_city: string;
  to_city: string;
  outbound_pickup_at: boolean;
  outbound_dropoff_by: boolean;
  return_pickup_at: boolean;
  return_dropoff_by: boolean;
  /**
   * Whether this corridor prices the journey when more than one corridor serves it. Covers BOTH
   * directions of the pair — the backend keeps one flag per route row, not one per direction.
   */
  is_preferred: boolean;
}

export interface CorridorMaintenance {
  start: string | null;
  end: string;
  reason?: string;
}

export interface Corridor {
  id: number;
  code: string;
  name: string;
  province: string;
  pricing_model_id: number;
  pricing_model: string;
  ride_frequency_minutes: number;
  direction: CorridorDirection;
  status: CorridorStatus;
  display_status?: DisplayStatus;
  maintenance?: CorridorMaintenance | null;
  routes?: CorridorRoute[];
  cities: CorridorCity[];
  route_count?: number;
}

export interface CorridorFilters {
  search: string;
  province: string;   // "all" | "Ontario" | "British Columbia" | ...
  page: number;
}

export interface CorridorSummaryChip {
  province: string;   // "Ontario"
  count: number;
}

export interface CorridorFormCity {
  id: number | null;
  name: string;
  province?: string; 
  province_id?: number | null; 
  lat?: string | null;      
  long?: string | null;    
  source?: string; 
}

export interface CorridorFormData {
  name: string;
  pricing_model_id: number | null;
  ride_frequency_minutes: number | null;
  direction: CorridorDirection | null;
  cities: CorridorFormCity[];
  status: CorridorStatus | '';
  maintenance_until: string; 

  /** Per route row, keyed by `${from}-${to}` city names. `DEFAULT_ROUTE_TIMINGS` is the default. */
  routeTimings?: Record<
    string,
    {
      outbound_pickup_at: boolean;
      outbound_dropoff_by: boolean;
      return_pickup_at: boolean;
      return_dropoff_by: boolean;
      is_preferred: boolean;
    }
  >;
}

/** Payload for create — omits id/code/cities/routes because backend generates them. */
export interface CorridorRouteInput {
  from_city_id: number;
  to_city_id: number;
  outbound_pickup_at: boolean;
  outbound_dropoff_by: boolean;
  return_pickup_at: boolean;
  return_dropoff_by: boolean;
  is_preferred: boolean;
}

export interface CityPayload {
   name: string;
  province_id?: number;
  lat?: string;        
  long?: string; 
}


export interface CorridorPayload {
  name: string;
   province: string; 
  pricing_model_id: number;
  ride_frequency_minutes: number;
  direction: CorridorDirection;
    cities: Array<{ id: number; name: string; province: string }>;
  routes: CorridorRouteInput[];
}
// ─────────── City Routes ───────────

export type CityRouteTimeOption = 'pickup_at' | 'dropoff_by' | 'both';
export type CityRouteStatus = 'active' | 'maintenance';

export interface CityRoute {
  id: number;
  city: string;         
  province: string;       
  pricing_model_id: number;
  pricing_model: string;
  ride_frequency_minutes: number;
  pickup_at: boolean;
  dropoff_by: boolean;
  time_option: CityRouteTimeOption;
  status: CityRouteStatus;
  corridor_id: number | null;   
  city_id?: number;          
}

export interface CityRouteFilters {
  search: string;
  province: string;   // "all" | "Ontario" | ...
  page: number;
}

export interface CityRouteSummaryChip {
  province: string;
  count: number;
}

export interface CityRouteFormData {
  city: number | null;
  city_name: string;
  pricing_model_id: number | null;
  ride_frequency_minutes: number | null;
  pickup_at: boolean;
  dropoff_by: boolean;
   status: CityRouteStatus | '';
    province_id?: number | null;
  lat?: string | null;
  long?: string | null;
  
}

export interface CityRoutePayload {
  city: number;
  pricing_model_id: number;
  ride_frequency_minutes: number;
  pickup_at: boolean;
  dropoff_by: boolean;
   status: CityRouteStatus;
}

export interface CityOption {
  id: number;
  name: string;
  province?: string;
   source?: string; 
     province_id?: number | null;
  lat?: string | null;     
  long?: string | null; 
}

export interface PricingModelOption {
  id: number;
  name: string;
}