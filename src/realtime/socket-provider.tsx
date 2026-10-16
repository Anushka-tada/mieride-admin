// src/realtime/socket-provider.tsx
import { useEffect, type ReactNode } from 'react';

import { useSessionStore } from '@/auth/session-store';

import { closeSocket, getSocket, refreshSocketAuth } from './socket';
import { useDispatchEvents } from './use-dispatch-events';

/**
 * Keeps the Socket.IO connection in step with the session:
 *  - no session → closed
 *  - session → connected (and re-auth'd on every token change)
 *
 * Also subscribes to the five dispatch events so every tab gets live updates.
 */
export function SocketProvider({ children }: { children: ReactNode }) {
  const token = useSessionStore((s) => s.session?.token ?? null);

  // Connect when a token exists, tear down when it disappears.
  useEffect(() => {
    if (token) {
      getSocket();
      refreshSocketAuth();
    } else {
      closeSocket();
    }
  }, [token]);

  // Five event listeners — safe to call even without a session (no-ops).
  useDispatchEvents();

  return <>{children}</>;
}