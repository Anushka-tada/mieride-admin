// src/realtime/socket.ts
import { io, type Socket } from 'socket.io-client';

import { env } from '@/config/env';
import { useSessionStore } from '@/auth/session-store';

/**
 * Resolve the Socket.IO server URL. Prefer an explicit VITE_SOCKET_URL; otherwise
 * derive it from the API base URL by stripping the path — the socket server lives
 * at the host root, not under /api/v1.
 */
function resolveSocketUrl(): string {
  if (env.VITE_SOCKET_URL) return env.VITE_SOCKET_URL;
  try {
    return new URL(env.VITE_API_BASE_URL).origin;
  } catch {
    return env.VITE_API_BASE_URL;
  }
}

let socket: Socket | null = null;

/**
 * Lazily create (and connect) the Socket.IO client. Idempotent — the same instance
 * is returned to every caller, so the whole app shares one connection.
 *
 * The desk:dispatch room is auto-joined by the server based on the admin's persona,
 * so the frontend never emits a `join` event.
 */
export function getSocket(): Socket {
  if (socket) return socket;

  const token = useSessionStore.getState().session?.token;

  socket = io(resolveSocketUrl(), {
    auth: { token },
    transports: ['websocket', 'polling'],
    autoConnect: true,
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 8000, 
    withCredentials: false,
  });

  socket.on('connect', () => {
    console.log('[socket] connected', { id: socket?.id });
  });

  socket.on('disconnect', (reason) => {
    console.warn('[socket] disconnected', { reason });
  });

  socket.on('connect_error', (err) => {
    console.error('[socket] connect_error', {
      message: err.message,
      name: err.name,
    });
  });

  return socket;
}

/**
 * Update the auth token on the existing socket without dropping the connection.
 * Call this whenever the session changes (sign-in after a reload).
 */
export function refreshSocketAuth(): void {
  const token = useSessionStore.getState().session?.token;
  if (!socket) return;
  // socket.io-client exposes `auth` as a mutable object.
  (socket.auth as { token?: string }).token = token;
  if (socket.connected) {
    socket.disconnect().connect();
  } else {
    socket.connect();
  }
}

/**
 * Tear the connection down completely. Used on sign-out.
 */
export function closeSocket(): void {
  if (!socket) return;
  socket.removeAllListeners();
  socket.disconnect();
  socket = null;
}