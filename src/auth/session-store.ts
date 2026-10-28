//src/auth/session-store

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AdminUser, Session } from './auth.types';

const STORAGE_KEY = 'mieride-admin.session';

interface SessionState {
  session: Session | null;
  setSession: (session: Session) => void;
  clearSession: () => void;
}

/**
 * The signed-in admin: API token, profile and permissions. Kept in localStorage so a reload stays
 * signed in, and shared by every open tab.
 *
 *   in a component:  const admin = useSessionStore((state) => state.session?.admin);
 *   anywhere else:   useSessionStore.getState().session
 *
 * Select the smallest slice you need; the component then re-renders only when that slice changes.
 */
export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      session: null,
      setSession: (session) => set({ session }),
      clearSession: () => set({ session: null }),
    }),
    {
      name: STORAGE_KEY,
      // Bump when `Session` changes shape: stored sessions of another version are dropped (sign in again).
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ session }) => ({ session }),
    },
  ),
);

// Another tab signed in or out: adopt its session so every tab shows the same admin.
window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY) void useSessionStore.persist.rehydrate();
});

/** The signed-in admin, or null. */
export function useCurrentAdmin(): AdminUser | null {
  return useSessionStore((state) => state.session?.admin ?? null);
}

/**
 * Signs out of this browser. The API has no sign-out endpoint, so the token is forgotten rather than
 * revoked. The route guard then shows the login page.
 */
export function signOut(): void {
  useSessionStore.getState().clearSession();
}
