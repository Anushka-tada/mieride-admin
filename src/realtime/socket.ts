// src/realtime/socket.ts
import { io, type Socket } from 'socket.io-client';
import { env } from '@/config/env';
import { useSessionStore } from '@/auth/session-store';

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (socket) return socket;

  const token = useSessionStore.getState().session?.token;

  // Backend ne kaha hai: wss://<host>/ws
  // Localhost par wss:// nahi chalta, isliye secure protocol auto-detect karenge
  const host = env.VITE_WEBSOCKET_HOST || 'testapi.mieride.ca'; 
   const isLocalhost = host.includes('localhost') || host.includes('127.0.0.1');
  const protocol = isLocalhost ? 'http' : 'https';
  const socketUrl = `${protocol}://${host}`;

  socket = io(socketUrl, {
    path: '/ws', // 👈 Backend ne jo custom path diya hai
    auth: { token },
    transports: ['websocket','polling', ], 
    autoConnect: true,
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 8000,
    withCredentials: false,
  });

  socket.on('connect', () => {
    console.log('[socket] ✅ connected to', socketUrl, 'path:', '/ws');
  });

  socket.on('disconnect', (reason) => {
    console.warn('[socket] ❌ disconnected', { reason });
  });

  socket.on('connect_error', (err) => {
    console.error('[socket] ⚠️ connect_error', {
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