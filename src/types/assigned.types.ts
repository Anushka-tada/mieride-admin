// src/types/assigned.types.ts
import type { DriverLevel } from './ride-routes.types';


export interface AssignedRider {
  id: number;
  unique_id: string;
  name: string;
  image: string | null;
}

export interface AssignedBooking {
  id: number;
  booking_code: string;
  rider: AssignedRider;
  source: string;
  destination: string;
  ride_type: string;
  ride_sub_type: string;
  scheduled_time: string | null;
  passengers: number | null;
  /** Only present on Multi-Stop bookings */
  stops?: { order: number; address: string }[];
}

export type DriverAssignmentStatus = 'sent' | 'failed' | 'rejected';

export interface AssignedDriver {
  id: number;
  name: string;
  vehicle_number: string;
  status: DriverAssignmentStatus;
    level: DriverLevel | null;

}

export type RideTypeBadgeVariant =
  | 'assured'
  | 'saver'
  | 'express'
  | 'premium'
  | 'personalSaver'
  | 'default';


export type ScheduleKind = 'scheduled' | 'open' | 'attempt' | 'claimed';

export interface AssignedGroup {
  id: number;
   group_id: string | null;
  //  ride_group_id: string | null;
  source_city: string;
  destination_city: string;
  categories_label: string | null;
  ride_types_label: string | null;
  ride_type_badge: string | null;
  ride_type_badge_variant: RideTypeBadgeVariant | null;
  ride_type_badge_sub: string | null;
  first_pickup_time: string;
  passengers: number | null;
  total_route_time: string;
  schedule: {
    kind: ScheduleKind;
    label: string;
  
    expiresAt?: string | null;
  };
  bookings: AssignedBooking[];
  drivers: AssignedDriver[];
  seats: number | null;
}

export interface AssignedFilters {
  page: number;
  perPage: number;
  q: string;      
  region: string;
   category?: string;  
  ride_type?: string; 
}

export interface RouteClaim {
  driver_id: number;      
  name: string;
  vehicle_no: string | null;
  phone: string;
  total_rides: number;    
  completed_rides: number;  
    driver_level?: { id: number; name: string; position: number } | null;
}

export type AssignedFilterChange = Partial<Omit<AssignedFilters, 'perPage'>>;


export type AddRequestStatus = 'pending' | 'accepted' | 'declined' | 'expired' | 'withdrawn' | 'unavailable';

export interface AddRequestPlanItem {
  kind: 'pickup' | 'dropoff';
  position: number;
  stop_id?: number | null;
  booking_id: number;
}

export interface RouteAddRequest {
  id: number;
  route_id: number;
  status: AddRequestStatus;
  driver_id: number | null;
  expires_at: string | null;
  created_at: string;
  booking_ids: number[];
  plan: AddRequestPlanItem[];
  first_pickup_at?: string | null;
  route_minutes?: number | null;
  distance_km?: string | null;
  driver_pay?: string | null;
}