import { queryOptions, useMutation, useQueryClient } from '@tanstack/react-query';
import { getDriverAvailabilities, deleteDriverAvailability } from '../apis/driver-availability.api';
import { DRIVER_AVAILABILITY_QUERY_KEYS } from '../config/driver-availability.config';
import type { DriverAvailabilityFilters } from '@/types/driver-availability.types';

export function driverAvailabilitiesQuery(filters: DriverAvailabilityFilters) {
  return queryOptions({
    queryKey: DRIVER_AVAILABILITY_QUERY_KEYS.list({ ...filters }),
    queryFn: ({ signal }) => getDriverAvailabilities(filters, signal),
  });
}

export function useDeleteDriverAvailability() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteDriverAvailability(id),
    onSuccess: () => void qc.invalidateQueries({ queryKey: DRIVER_AVAILABILITY_QUERY_KEYS.all }),
  });
}