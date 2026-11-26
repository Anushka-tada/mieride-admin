// src/types/accepted.types.ts
import type { DriverLevel } from './ride-routes.types';


export interface AcceptedRider {
  id: number;
  unique_id: string;
  name: string;
  image: string | null;
}

export interface AcceptedBooking {
  id: number;
  booking_code: string;
  rider: AcceptedRider;
  source: string;
  destination: string;
  ride_type: string;
  ride_sub_type: string;
  scheduled_time: string | null;
  passengers: number | null;
  /** Only present on Multi-Stop bookings */
  stops?: { order: number; address: string }[];
}

export type RideTypeBadgeVariant = 'assured' | 'saver' | 'express' | 'premium' | 'personalSaver' | 'default';

export interface AcceptedDriver {
  id: number;
  driver_code: string;
  name: string;
  image: string | null;
  meta: string;
  vehicle_number: string;
  vehicle_name: string;
  email: string;
  phone: string;
  
   level: DriverLevel | null;
  rating: string | null;
  routes_completed: number;
  acceptance_rate: number | null;
    routeId?: number; 
}

export interface AcceptedGroup {
  id: number;
   group_id: string | null; 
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
  bookings: AcceptedBooking[];
  driver: AcceptedDriver | null;
  seats: number | null;
}

export interface AcceptedFilters {
  page: number;
  perPage: number;
  q: string;      
  region: string;
   category: string;    
  ride_type: string;
}

export type AcceptedFilterChange = Partial<Omit<AcceptedFilters, 'perPage'>>;