// /**
//  * Response shapes of the MieRide API.
//  *
//  * The NestJS backend answers exactly as the Laravel API it replaces, so a JSON body looks like
//  *
//  *   { "status": "success", "statusCode": "200", "message": "…", "data": …, …other keys beside data }
//  *
//  * Things to know when typing an endpoint:
//  * - `statusCode` is usually the STRING "200", on some routes a number.
//  * - Many refusals come back as HTTP 200 with `status: "failure"`. The HTTP client turns those into an
//  *   `ApiError`, so a resolved request is always a success.
//  * - Some routes put extra keys beside `data` (a login's `token`, paging keys, counters). Extend
//  *   `ApiEnvelope` for those: `interface LoginResponse extends ApiEnvelope<Admin> { token: string }`.
//  * - Paging keys differ from route to route; each feature maps its list response to `Paginated<T>`.
//  * - Values are typed as the API sends them: DECIMAL columns arrive as strings ("4.70"), TINYINT(1) as 0 | 1.
//  */
// export interface ApiEnvelope<T> {
//   status?: string;
//   statusCode?: string | number;
//   message?: string;
//   data: T;
// }

// /** One page of a list, whatever paging keys the route used. */
// export interface Paginated<T> {
//   items: T[];
//   page: number;
//   perPage: number;
//   total: number;
//   lastPage: number;
// }

// /** A refusal: HTTP 200 (or 4xx) with `status: "failure"`. */
// export interface FailureBody {
//   status: 'failure';
//   statusCode?: string | number;
//   message?: string;
//   [key: string]: unknown;
// }

// export function isRecord(value: unknown): value is Record<string, unknown> {
//   return typeof value === 'object' && value !== null && !Array.isArray(value);
// }

// export function isFailureBody(body: unknown): body is FailureBody {
//   return isRecord(body) && body.status === 'failure';
// }


/**
 * Response shapes of the MieRide API.
 * ... (baaki comment same rahega)
 */
export interface ApiEnvelope<T> {
  status?: string;
  statusCode?: string | number;
  message?: string;
  data: T;
}

/**
 * One page of a list.
 * `S` is the shape of any extra payload carried alongside the page —
 * e.g. the corridors endpoint's `meta.summary`.
 */
export interface Paginated<T, S = unknown> {
  items: T[];
  page: number;
  perPage: number;
  total: number;
  lastPage: number;
  summary?: S;
}

export interface FailureBody {
  status: 'failure';
  statusCode?: string | number;
  message?: string;
  [key: string]: unknown;
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isFailureBody(body: unknown): body is FailureBody {
  return isRecord(body) && body.status === 'failure';
}