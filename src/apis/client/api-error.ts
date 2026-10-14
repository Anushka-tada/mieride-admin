import { AxiosError, isCancel } from 'axios';

import { isRecord, type FailureBody } from './envelope';

/**
 * What went wrong, in the terms a screen needs:
 * - `network`   no response at all: offline, DNS, CORS, server down
 * - `timeout`   no response within VITE_API_TIMEOUT_MS
 * - `cancelled` the request was aborted (e.g. React Query dropped a stale request); never shown
 * - `http`      the server answered with a 4xx/5xx status
 * - `business`  the server answered 2xx with `status: "failure"`, e.g. "Incorrect password"
 */
export type ApiErrorKind = 'network' | 'timeout' | 'cancelled' | 'http' | 'business';

/** Field name → first message, e.g. `{ email: 'The email has already been taken.' }`. */
export type FieldErrors = Record<string, string>;

interface ApiErrorInit {
  kind: ApiErrorKind;
  message: string;
  status?: number;
  fieldErrors?: FieldErrors;
  body?: unknown;
  cause?: unknown;
}

/** The only error the HTTP client rejects with. */
export class ApiError extends Error {
  override readonly name = 'ApiError';
  readonly kind: ApiErrorKind;
  /** The HTTP status; undefined when no response arrived. */
  readonly status: number | undefined;
  /** Validation messages by field, from the response's `errors` or `data` bag. Empty when there are none. */
  readonly fieldErrors: FieldErrors;
  /** The raw response body, for the rare screen that needs a route-specific key. */
  readonly body: unknown;

  constructor({ kind, message, status, fieldErrors = {}, body, cause }: ApiErrorInit) {
    super(message, { cause });
    this.kind = kind;
    this.status = status;
    this.fieldErrors = fieldErrors;
    this.body = body;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

/** A message that is safe to show an admin, whatever was thrown. */
export function getErrorMessage(error: unknown): string {
  return isApiError(error) ? error?.message : 'Something went wrong. Please try again.';
}

/** An ApiError from anything axios rejects with. */
export function fromAxiosError(error: AxiosError): ApiError {
  if (isCancel(error)) {
    return new ApiError({ kind: 'cancelled', message: 'The request was cancelled.', cause: error });
  }

  const { response } = error;
  if (!response) {
    const timedOut = error.code === AxiosError.ECONNABORTED || error.code === AxiosError.ETIMEDOUT;
    return new ApiError({
      kind: timedOut ? 'timeout' : 'network',
      message: timedOut
        ? 'The server took too long to respond. Please try again.'
        : 'Could not reach the server. Check your connection and try again.',
      cause: error,
    });
  }

  const fieldErrors = fieldErrorsIn(response.data);
  return new ApiError({
    kind: 'http',
    status: response.status,
    message: messageIn(response.data) ?? fallbackMessage(response.status, fieldErrors),
    fieldErrors,
    body: response.data,
    cause: error,
  });
}

/** An ApiError from a 2xx response whose body says `status: "failure"`. */
export function fromFailureBody(status: number, body: FailureBody): ApiError {
  const fieldErrors = fieldErrorsIn(body);
  return new ApiError({
    kind: 'business',
    status,
    message: messageIn(body) ?? 'The request could not be completed.',
    fieldErrors,
    body,
  });
}

function messageIn(body: unknown): string | undefined {
  if (!isRecord(body)) return undefined;

  // NestJS envelope: { error: { code, message, requestId } }
  if (
    isRecord(body.error) &&
    typeof body.error.message === 'string' &&
    body.error.message.trim() !== ''
  ) {
    return body.error.message;
  }

  // Laravel-era envelope: { message: "…" }
  if (typeof body.message === 'string' && body.message.trim() !== '') {
    return body.message;
  }

  return undefined;
}

/** Laravel's validator bag, `{ field: ['message', …] }`, found under `errors` or `data` depending on the route. */
function fieldErrorsIn(body: unknown): FieldErrors {
  if (!isRecord(body)) return {};
  const bag = [body.errors, body.data].find(isErrorBag);
  if (!bag) return {};
  return Object.fromEntries(Object.entries(bag).map(([field, messages]) => [field, messages[0]]));
}

function isErrorBag(value: unknown): value is Record<string, [string, ...string[]]> {
  return (
    isRecord(value) &&
    Object.keys(value).length > 0 &&
    Object.values(value).every(
      (messages) =>
        Array.isArray(messages) &&
        messages.length > 0 &&
        messages.every((message) => typeof message === 'string'),
    )
  );
}

function fallbackMessage(status: number, fieldErrors: FieldErrors): string {
  if (Object.keys(fieldErrors).length > 0) return 'Please correct the highlighted fields.';
  if (status === 401) return 'Your session has expired. Please sign in again.';
  if (status === 403) return "You don't have permission to do that.";
  if (status === 404) return 'Not found.';
  if (status === 413) return 'The file is too large.';
  if (status === 429) return 'Too many requests. Please wait a moment and try again.';
  if (status >= 500) return 'Something went wrong on the server. Please try again.';
  return 'The request could not be completed.';
}
