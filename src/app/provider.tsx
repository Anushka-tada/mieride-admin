
// C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\app\provider.tsx
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import type { ReactNode } from 'react';
import { Toaster } from 'sonner';

import { TooltipProvider } from '@/components/common/ui/tooltip';
import { queryClient } from '@/config/query-client';

import { SocketProvider } from '@/realtime';
import { NotificationProvider } from '@/notifications';

/** App-wide providers. The React Query devtools are left out of production builds automatically. */
export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
        <SocketProvider>
            <NotificationProvider>
      <TooltipProvider delayDuration={300}>{children}</TooltipProvider>
      <Toaster position="top-right" richColors closeButton />
      </NotificationProvider>
      </SocketProvider>
      <ReactQueryDevtools buttonPosition="bottom-left" />
    </QueryClientProvider>
  );
}
