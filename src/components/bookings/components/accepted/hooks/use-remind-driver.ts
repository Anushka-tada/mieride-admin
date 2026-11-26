import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { getErrorMessage } from '@/apis/client';
import { remindDriver } from '../api/accepted.api';

export function useRemindDriver() {
  return useMutation({
    mutationFn: (routeId: number) => remindDriver(routeId),
    onSuccess: () => toast.success('Reminder sent to driver.'),
    onError: (err) => toast.error(getErrorMessage(err)),
  });
}