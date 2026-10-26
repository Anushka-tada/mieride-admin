// src/types/assigned.types.ts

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
}

export interface RouteClaim {
  driver_id: number;      
  name: string;
  vehicle_no: string | null;
  phone: string;
  total_rides: number;    
  completed_rides: number;  
}

export type AssignedFilterChange = Partial<Omit<AssignedFilters, 'perPage'>>;