import { type ReactNode } from 'react';
import { useFcmNotifications } from './use-fcm-notifications';

export function NotificationProvider({ children }: { children: ReactNode }) {

  useFcmNotifications();

  return <>{children}</>;
}