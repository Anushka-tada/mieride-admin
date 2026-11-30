// src/call/call-store.ts
import { create } from 'zustand';

export type CallView = 'compact' | 'expanded';





export interface ActiveCall {
  phoneNumber: string;
  riderName?: string;
  riderImage?: string | null;

   userId?: string;
  email?: string;
view?: CallView;


}

interface CallState {
  activeCall: ActiveCall | null;
  startCall: (call: ActiveCall) => void;
  endCall: () => void;
  setCallView: (view: CallView) => void;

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
  setCallView: (view) =>
  set((state) =>
    state.activeCall ? { activeCall: { ...state.activeCall, view } } : state,
  ),

}));

