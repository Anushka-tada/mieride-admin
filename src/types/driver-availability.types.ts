export interface TimeSlot {
  id: string;
  label: string;
  startTime: string;
  endTime: string;
}

export interface Preference {
  id: string;
  title: string;
  description: string;
  type: 'shared-instant' | 'shared-schedule' | 'private' | 'premium';
}

export interface DriverAvailability {
  id: string;
  driverName: string;
  vehicleNumber: string;
  startCity: string;
  date: string;
  distanceRange: string;
  availability: TimeSlot[];
  preferences: Preference[];
}

export interface DriverAvailabilityFilters {
  timeSlot: string;
  page: number;
}