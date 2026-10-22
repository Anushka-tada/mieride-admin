import type { CancellationSettings } from '@/types/cancellation.types';

export const CANCELLATION_SETTINGS_FIXTURE: CancellationSettings = {
  allowRiderCancel: true,
  allowDriverCancel: true,
  cancellationFee: 10,
  freeCancellationTimeMinutes: 5,
  noShowFee: 15,
};