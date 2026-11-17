//C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\components\driver-availability\hooks\use-driver-availability.ts
import { queryOptions, useMutation, useQueryClient } from '@tanstack/react-query';
import { getDriverAvailabilities, deleteDriverAvailability, getShifts } from '../apis/driver-availability.api';
import { DRIVER_AVAILABILITY_QUERY_KEYS } from '../config/driver-availability.config';
import type { DriverAvailabilityFilters } from '@/types/driver-availability.types';

export function driverAvailabilitiesQuery(filters: DriverAvailabilityFilters) {
  return queryOptions({
    queryKey: DRIVER_AVAILABILITY_QUERY_KEYS.list({ ...filters }),
    queryFn: ({ signal }) => getDriverAvailabilities(filters, signal),
  });
}

export function shiftsQuery() {
  return queryOptions({
    queryKey: [...DRIVER_AVAILABILITY_QUERY_KEYS.all, 'shifts'],
    queryFn: ({ signal }) => getShifts(signal),
  });
}

export function useDeleteDriverAvailability() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ driverId, onDate }: { driverId: number; onDate: string }) => 
      deleteDriverAvailability(driverId, onDate),
    onSuccess: () => void qc.invalidateQueries({ queryKey: DRIVER_AVAILABILITY_QUERY_KEYS.all }),
  });
}