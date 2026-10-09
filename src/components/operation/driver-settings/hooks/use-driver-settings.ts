//src\components\operation\driver-settings\hooks\use-driver-settings.ts

import { queryOptions, useMutation, useQueryClient } from '@tanstack/react-query';

import { fetchDriverSettings, updateDriverSettings } from '../apis/driver-settings.api';
import {
  DRIVER_SETTINGS_QUERY_KEY,
  DRIVER_SETTINGS_STALE_TIME,
} from '../config/driver-settings.config';
import type { DriverSettings } from '@/types/driver-settings.types';

export function driverSettingsQuery() {
  return queryOptions({
    queryKey: DRIVER_SETTINGS_QUERY_KEY,
    queryFn: ({ signal }) => fetchDriverSettings(signal),
    staleTime: DRIVER_SETTINGS_STALE_TIME,
  });
}

export function useUpdateDriverSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: DriverSettings) => updateDriverSettings(payload),
    onSuccess: () => void qc.invalidateQueries({ queryKey: DRIVER_SETTINGS_QUERY_KEY }),
  });
}