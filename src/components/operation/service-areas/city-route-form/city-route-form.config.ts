// src/components/operation/service-areas/city-route-form/city-route-form.config.ts

export const CITY_ROUTE_RIDE_FREQUENCY_OPTIONS = [
  { value: 15, label: 'Every 15 Minutes' },
  { value: 30, label: 'Every 30 Minutes' },
  { value: 60, label: 'Every 60 Minutes' },
] as const;

export const CITY_ROUTE_TIME_OPTIONS = [
  { value: 'pickup_at', label: 'Pickup At' },
  { value: 'dropoff_by', label: 'Drop-off By' },
] as const;

export const CITY_ROUTE_STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'maintenance', label: 'Maintenance' },
] as const;
