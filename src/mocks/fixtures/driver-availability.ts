// src/mocks/fixtures/driver-availability.ts
import type { DriverAvailability } from '@/types/driver-availability.types';

// Reusable data (Figma ke hisaab se)
const DEFAULT_AVAILABILITY = [
  { id: '1', label: 'Mid-Night', startTime: '12:00AM', endTime: '04:00AM' },
  { id: '2', label: 'Morning', startTime: '08:00AM', endTime: '12:00PM' },
  { id: '3', label: 'Evening', startTime: '04:00PM', endTime: '08:00PM' },
  { id: '4', label: 'Night', startTime: '08:00PM', endTime: '12:00AM' },
];

const DEFAULT_PREFERENCES = [
  { id: '1', title: 'Shared Ride-Instant', description: 'More ride requests, more earning opportunities', type: 'shared-instant' },
  { id: '2', title: 'Shared Ride-Schedule', description: 'More ride requests, more earning opportunities', type: 'shared-schedule' },
  { id: '3', title: 'Private Ride', description: 'Ride requests based on nearby demand', type: 'private' },
  { id: '4', title: 'Premium', description: 'Premium requests when available', type: 'premium' },
] as const;

// 12 items generate kar rahe hain pagination test ke liye
export const DRIVER_AVAILABILITY_FIXTURE: DriverAvailability[] = Array.from({ length: 12 }).map((_, i) => ({
  id: String(i + 1),
  driverName: 'John Doe',
  vehicleNumber: 'MH 01 M37',
  startCity: 'Brampton',
  date: '09 Nov 2026',
  distanceRange: '50 KM',
  availability: DEFAULT_AVAILABILITY,
  preferences: [...DEFAULT_PREFERENCES],
}));