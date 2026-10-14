import axios, { isAxiosError } from 'axios';
import { toast } from 'sonner';

import { env } from '@/config/env';
import { useSessionStore } from '@/auth/session-store';

import { fromAxiosError, fromFailureBody, type ApiError } from './api-error';
import { isFailureBody } from './envelope';

/**
 * The one HTTP client for the MieRide API. Feature `*.api.ts` files call it; components never do.
 *
 *   const { data: body } = await http.post<ApiEnvelope<Driver[]>>('/admin/drivers/search', filters, { signal });
 *   return body.data;
 *
 * - Sends JSON by default. For uploads, pass `toFormData(values)` as the body.
 * - Adds `Authorization: Bearer <token>` while an admin is signed in.
 * - Rejects only with `ApiError`, including for HTTP 200 bodies that say `status: "failure"`.
 * - A 401 ends the session; the route guard then shows the login page.
 */
export const http = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  timeout: env.VITE_API_TIMEOUT_MS,
  headers: { Accept: 'application/json' },
});

http.interceptors.request.use((config) => {
  const token = useSessionStore.getState().session?.token;
  // A caller may send its own token: sign-in does, before the session is stored.
  if (token && !config.headers.has('Authorization')) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }
  return config;
});

http.interceptors.response.use(
  (response) => {
    // A Laravel-era refusal at HTTP 200: { "status": "failure", "message": "Incorrect password", … }.
    if (isFailureBody(response.data)) {
      return Promise.reject(fromFailureBody(response.status, response.data));
    }

     const method = response.config.method?.toUpperCase();
    const isMutation =
      method === 'POST' || method === 'PATCH' || method === 'PUT' || method === 'DELETE';

    if (isMutation) {
      const message = response.data?.message ?? 'Saved successfully';
      toast.success(message);
    }


    return response;
  },
   (error: unknown) => {
    if (!isAxiosError(error)) return Promise.reject(error);

    const apiError = fromAxiosError(error);

    if (isSessionRejected(apiError)) {
      endRejectedSession();
    } else if (shouldToastError(apiError)) {
      toast.error(apiError.message);
    }

    return Promise.reject(apiError);
  },
);

/**
 * The API refused the token itself: 401 with {"message": "Token required"} or {"message": "Unauthorized"}.
 * A 401 whose body says `status: "failure"` is a refusal of one action, not of the session.
 */
function isSessionRejected(error: ApiError): boolean {
  return error.status === 401 && !isFailureBody(error.body);
}

function endRejectedSession(): void {
  const { session, clearSession } = useSessionStore.getState();
  if (!session) return; // already signed out, e.g. by a parallel request
  clearSession();
  toast.error('Your session has expired. Please sign in again.', { id: 'session-expired' });
}


function shouldToastError(error: ApiError): boolean {
  if (error.kind === 'cancelled') return false;
  if (error.status === 401) return false;
  if (error.status === 409 || error.status === 412) return false;
  return true;
}