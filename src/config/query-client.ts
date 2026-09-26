import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { getErrorMessage, isApiError } from '@/apis/client/api-error';
import { useSessionStore } from '@/auth/session-store';

declare module '@tanstack/react-query' {
  interface Register {
    mutationMeta: {
      /** `false` when the screen shows the error itself, e.g. next to a form's fields. Default: a toast. */
      errorToast?: boolean;
    };
  }
}

/**
 * Server-state cache for the whole app.
 *
 * - Data counts as fresh for 30 s; after that it is refetched when a screen mounts or the window
 *   regains focus. Override per query (`staleTime`, `refetchInterval`) where a screen needs live data.
 * - A failed read is retried twice, but only when retrying can help (network, timeout, 5xx).
 * - A failed mutation shows a toast unless it sets `meta: { errorToast: false }`.
 * - A failed first load is the page's to show (`isError`); a failed background refresh gets a toast,
 *   because the page keeps showing the older data.
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    queryCache: new QueryCache({
      onError: (error, query) => {
        if (query.state.data !== undefined && isWorthAToast(error)) toast.error(getErrorMessage(error));
      },
    }),
    mutationCache: new MutationCache({
      onError: (error, _variables, _onMutateResult, mutation) => {
        if (mutation.meta?.errorToast !== false && isWorthAToast(error)) toast.error(getErrorMessage(error));
      },
    }),
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        retry: (failureCount, error) => failureCount < 2 && isRetryable(error),
      },
    },
  });
}

/** Retrying helps only when the request never got a real answer, or the server failed. */
function isRetryable(error: Error): boolean {
  if (!isApiError(error)) return false; // a bug in our own code fails again
  return error.kind === 'network' || error.kind === 'timeout' || (error.status ?? 0) >= 500;
}

/** A 401 was already announced by the HTTP client, and a cancelled request is not a failure. */
function isWorthAToast(error: Error): boolean {
  return !(isApiError(error) && (error.kind === 'cancelled' || error.status === 401));
}

export const queryClient = createQueryClient();

// Cached data belongs to the admin who fetched it. Drop it whenever that changes: sign-in, sign-out,
// a rejected token, or a sign-in/out in another tab.
useSessionStore.subscribe((state, previous) => {
  if (state.session?.token !== previous.session?.token) queryClient.clear();
});
