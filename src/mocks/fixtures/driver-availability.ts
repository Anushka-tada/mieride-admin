import type { DriverAvailability, Preference, Shift } from '@/types/driver-availability.types';

const DEFAULT_AVAILABILITY: Shift[] = [
  { id: 6, name: 'Night Shift - 4:00 PM to 8:00 PM', start_time: '00:00', end_time: '04:00' },
  { id: 1, name: 'Early Birds Shift - 4:00 AM to 8:00 AM', start_time: '04:00', end_time: '08:00' },
  { id: 2, name: 'Morning Shift - 8:00 AM to 12:00 PM', start_time: '08:00', end_time: '12:00' },
  { id: 3, name: 'Evening Shift - 12:00 PM to 4:00 PM', start_time: '12:00', end_time: '16:00' },
];

const DEFAULT_PREFERENCES: Preference[] = [
  {
    id: 1,
    name: 'Shared Ride - Instant',
    description: 'More ride requests, more earning opportunities',
    icon: null,
    accent: '#f59e0b',
    badge: 'Highest Demand',
    is_shared: true,
    is_asap: true,
    is_premium: false,
  },
  {
    id: 4,
    name: 'Shared Ride - Schedule',
    description: 'More ride requests, more earning opportunities',
    icon: null,
    accent: '#f59e0b',
    badge: 'Highest Demand',
    is_shared: true,
    is_asap: false,
    is_premium: false,
  },
  {
    id: 2,
    name: 'Private Ride',
    description: 'Ride requests based on nearby demand',
    icon: null,
    accent: '#f59e0b',
    badge: 'Regular Demand',
    is_shared: false,
    is_asap: true,
    is_premium: false,
  },
];

export const DRIVER_AVAILABILITY_FIXTURE: DriverAvailability[] = Array.from({ length: 12 }).map((_, i) => ({
  driver_id: i + 1,
  on_date: '2026-11-14',
  driver_name: 'John Doe',
  vehicle_no: 'MH 01 M37',
  start_city_id: 4,
  start_city: 'Brampton',
  max_distance_km: 50,
  preferences_saved: true,
  availability: [...DEFAULT_AVAILABILITY],
  preferences: [...DEFAULT_PREFERENCES],
}));