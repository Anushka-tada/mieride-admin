// src/types/current-group.types.ts

export interface BookingRider {
  id: number;
  unique_id: string | null;
  first_name: string | null;
  last_name: string | null;
  image: string | null;
}


export interface GroupBooking {
  id: number;
  custom_booking_id: string | null;
  group_id: number | null;
  //  ride_group_id: number | string | null;
  source: string | null;
  destination: string | null;
  source_city: string | null;
  destination_city: string | null;
  booking_date: string | null;
  booking_time: string | null;
  time_choice: string | null;
  number_of_people: string | null;
  trip_guarantee: number | boolean | string;
  unique_id: string | null;
  username: string;
  user_details: BookingRider | null;
  category_details: { id: number; name: string } | null;
  ai_confidence: 'high' | 'moderate' | 'low' | null; 
  ride_type: string | null;
  accent: string | null;
   seats: number | null;
    is_guaranteed?: number;
}

export type BookingGroup = GroupBooking[];


export interface GroupDate {
  viewDate: string;
  payloadDate: string;
}


export interface CurrentGroupFilters {
  page: number;
  perPage: number;
  date: string;
region: string;
category: string;  
  ride_type: string;
  q: string;
}

export type CurrentGroupFilterChange = Partial<Omit<CurrentGroupFilters, 'perPage'>>;