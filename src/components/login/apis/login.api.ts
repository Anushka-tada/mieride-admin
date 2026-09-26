import { http, type ApiEnvelope } from '@/apis/client';
import type { AdminPermission, AdminUser } from '@/auth';

/** The API calls the login page makes. */

export interface AdminCredentials {
  email: string;
  password: string;
}

/** POST /auth/admin/sessions (Laravel `login`): the token travels beside `data`. */
interface SignInResponse extends ApiEnvelope<AdminUser> {
  token: string;
  tokenGuard: string;
  isMieRideAdmin: number | boolean;
}

/** GET /admin/profile/permissions (Laravel `get-my-assigned-permissions`). */
interface MyPermissionsResponse extends ApiEnvelope<AdminPermission[]> {
  is_superadmin: number;
}

export async function signInWithPassword(credentials: AdminCredentials) {
  const { data: body } = await http.post<SignInResponse>('/auth/admin/sessions', credentials);
  return { token: body.token, admin: body.data };
}

/** Takes the token explicitly because it runs right after sign-in, before the session is stored. */
export async function fetchMyPermissions(token: string) {
  const { data: body } = await http.get<MyPermissionsResponse>('/admin/profile/permissions', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return { isSuperadmin: Boolean(body.is_superadmin), permissions: body.data };
}
