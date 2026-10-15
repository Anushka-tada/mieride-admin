// src/call/call-store.ts
import { create } from 'zustand';

export interface ActiveCall {
  phoneNumber: string;
  riderName?: string;
  riderImage?: string | null;
}

interface CallState {
  activeCall: ActiveCall | null;
  startCall: (call: ActiveCall) => void;
  endCall: () => void;
}

export const useCallStore = create<CallState>((set) => ({
  activeCall: null,
  startCall: (call) => {
    console.log('[Twilio] Store: startCall', call);
    set({ activeCall: call });
  },
  endCall: () => {
    console.log('[Twilio] Store: endCall');
    set({ activeCall: null });
  },
}));