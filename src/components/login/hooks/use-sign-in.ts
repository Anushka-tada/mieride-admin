import { useMutation } from '@tanstack/react-query';

import { useSessionStore, type Session } from '@/auth';

import { fetchMyPermissions, signInWithPassword, type AdminCredentials } from '../apis/login.api';

/**
 * Signs an admin in: exchanges email and password for a token, loads the admin's permissions with it,
 * then stores the session. The login route's guard redirects as soon as the session exists.
 *
 * No error toast: wrong credentials come back as an ApiError ("Incorrect password",
 * "Email not registered") that the login form shows next to its fields.
 */
export function useSignIn() {
  const setSession = useSessionStore((state) => state.setSession);

  return useMutation({
    mutationFn: async (credentials: AdminCredentials): Promise<Session> => {
      const { token, admin } = await signInWithPassword(credentials);
      const { isSuperadmin, permissions } = await fetchMyPermissions(token);
      return { token, admin, isSuperadmin, permissions };
    },
    onSuccess: (session) => setSession(session),
    meta: { errorToast: false },
  });
}
