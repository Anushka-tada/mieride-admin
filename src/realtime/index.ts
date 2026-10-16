// src/realtime/index.ts
export { SocketProvider } from './socket-provider';
export { getSocket, closeSocket, refreshSocketAuth } from './socket';
export type { DispatchEventName, DispatchEventPayload } from './types';