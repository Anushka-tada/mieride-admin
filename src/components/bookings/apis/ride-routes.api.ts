// src/components/bookings/apis/ride-routes.api.ts
//
// Every call the new dispatch makes. One file because the eleven tabs are four endpoints and a
// set of actions over the same two resources, and splitting them per tab would mean each one
// re-declaring the same envelope types.
//
// THESE ARE THE NEW ENDPOINTS. The tabs used to read `/admin/groups/search`, which is a Laravel
// port of the retired desk and is deleted at cutover. See `../../README.md`.
import { keepPreviousData, queryOptions } from '@tanstack/react-query';

import { http, type ApiEnvelope, type Paginated } from '@/apis/client';
import { queryKeys } from '@/config/query-keys';

import type {
  AddToRoutePreview,
  AssignmentPanel,
  BookingDetail,
  Cancellation,
  QueueHorizon,
  Receipt,
  Route,
  RouteFilters,
  RouteState,
  Settlement,
  WaitingBooking,
  CancellationDetailResponse,
} from '@/types/ride-routes.types';

import type { RouteClaim } from '@/types/assigned.types';

/** The house collection envelope: `{data: [...], meta: {page, perPage, total}}`. */
interface Collection<T> {
  data: T[];
  meta: { page: number; perPage: number; total: number };
}

const PER_PAGE = 20;

function paginate<T>(body: Collection<T>): Paginated<T> {
  const perPage = PER_PAGE; 
  return {
    items: body.data,
    page: body.meta.page,
    perPage,
    total: body.meta.total,
    lastPage: Math.max(1, Math.ceil(body.meta.total / perPage)),
  };
}



/** Only send a filter that has a value: an empty `q` would be a search for nothing. */
function filterParams(filters: RouteFilters): Record<string, string | number> {
  return {
    page: filters.page,
    perPage: PER_PAGE,
    ...(filters.q ? { q: filters.q } : {}),
    ...(filters.region ? { region: filters.region } : {}),
     ...(filters.category ? { category: filters.category } : {}),    
    ...(filters.ride_type ? { ride_type: filters.ride_type } : {}),
  };
}

// ---- Current / Upcoming Group -----------------------------------------------------------------

export async function fetchQueue(
  horizon: QueueHorizon,
  filters: RouteFilters,
  signal?: AbortSignal,
): Promise<Paginated<WaitingBooking>> {
  const { data } = await http.get<Collection<WaitingBooking>>('/admin/ride-routes/queue', {
    params: { horizon, ...filterParams(filters) },
    signal,
  });
  return paginate(data);
}

export function queueQuery(horizon: QueueHorizon, filters: RouteFilters) {
  return queryOptions({
    queryKey: queryKeys.dispatch.queue(horizon, filters),
    queryFn: ({ signal }) => fetchQueue(horizon, filters, signal),
    placeholderData: keepPreviousData,
  });
}

// ---- the route tabs ----------------------------------------------------------------------------

export async function fetchRoutes(
  state: RouteState,
  filters: RouteFilters,
  signal?: AbortSignal,
): Promise<Paginated<Route>> {
  const { data } = await http.get<Collection<Route>>('/admin/ride-routes', {
    params: { state, ...filterParams(filters) },
    signal,
  });
  return paginate(data);
}

/**
 * Route Setup's **Group ID** box: find one route by whatever the operator typed.
 *
 * NO `state`, DELIBERATELY. The tabs each ask for one; this is not a tab. A desk moving a booking
 * onto an existing group does not know, and should not have to guess, which tab that group's route
 * is sitting on today — so the search spans every state at once, which `page(state: null)` on the
 * server is built for.
 *
 * The server accepts three forms of the same thing: `GRP00012`, a bare route id, and the rider-side
 * pool id that Current Group prints in its own Group ID column. Resolving here rather than
 * formatting the number into the URL is what stops the panel reporting "route 21 does not exist"
 * for an id the operator never typed.
 */
export async function findRouteByGroupId(q: string, signal?: AbortSignal): Promise<Route | null> {
  const { data } = await http.get<Collection<Route>>('/admin/ride-routes', {
    params: { page: 1, q },
    signal,
  });
  return data.data[0] ?? null;
}

export function routesQuery(state: RouteState, filters: RouteFilters) {
  return queryOptions({
    queryKey: queryKeys.dispatch.routes(state, filters),
    queryFn: ({ signal }) => fetchRoutes(state, filters, signal),
    placeholderData: keepPreviousData,
  });
}

export async function fetchRoute(id: number, signal?: AbortSignal): Promise<Route> {
  const { data } = await http.get<ApiEnvelope<Route>>(`/admin/ride-routes/${id}`, { signal });
  return data.data;
}

export function routeQuery(id: number) {
  return queryOptions({
    queryKey: queryKeys.dispatch.route(id),
    queryFn: ({ signal }) => fetchRoute(id, signal),
  });
}

// ---- building and offering ----------------------------------------------------------------------

/** NOT a group id: a route may carry bookings from several groups, so the desk sends what it picked. */
export async function buildRoute(bookingIds: number[]): Promise<Route> {
  const { data } = await http.post<ApiEnvelope<Route>>('/admin/ride-routes', { booking_ids: bookingIds });
  return data.data;
}

export async function fetchAssignmentPanel(id: number, signal?: AbortSignal): Promise<AssignmentPanel> {
  const { data } = await http.get<ApiEnvelope<AssignmentPanel>>(`/admin/ride-routes/${id}/assignment`, {
    signal,
  });
  return data.data;
}

export function assignmentPanelQuery(id: number) {
  return queryOptions({
    queryKey: queryKeys.dispatch.assignment(id),
    queryFn: ({ signal }) => fetchAssignmentPanel(id, signal),
  });
}

export async function assignRoute(
  id: number,
  body: { driver_ids: number[]; pay: string; suggestion?: string },
): Promise<Route> {
  const { data } = await http.post<ApiEnvelope<Route>>(`/admin/ride-routes/${id}/assign`, body);
  return data.data;
}

/**
 * `driver_ids` IS NOT AN OFFER LIST HERE, which is the whole difference from `assignRoute`.
 *
 * Those drivers are not asked, given a countdown or notified: the posting simply appears on their
 * Ride Board past the work preferences, distance limit and shared availability that would have
 * hidden it. Claiming it is their answer, and the desk still chooses between claimants.
 *
 * ALWAYS SENT, EVEN EMPTY. The server treats an omitted list as "leave the last posting's
 * hand-picked drivers alone" and an empty one as "nobody in particular", and this screen is a
 * fresh decision every time it opens — so the box the operator is looking at is the list.
 */
export async function postToBoard(
  id: number,
  body: { pay: string; driver_ids: number[]; suggestion?: string },
): Promise<Route> {
  const { data } = await http.post<ApiEnvelope<Route>>(`/admin/ride-routes/${id}/post-to-board`, body);
  return data.data;
}

// export async function withdrawRoute(id: number): Promise<Route> {
//   const { data } = await http.post<ApiEnvelope<Route>>(`/admin/ride-routes/${id}/withdraw`, {});
//   return data.data;
// }


export interface WithdrawRouteBody {
  notify_driver?: boolean;
}

export async function withdrawRoute(
  id: number,
  body: WithdrawRouteBody = {},
): Promise<Route> {
  const { data } = await http.post<ApiEnvelope<Route>>(
    `/admin/ride-routes/${id}/withdraw`,
    body,
  );
  return data.data;
}


// ---- editing ------------------------------------------------------------------------------------

export interface EditRouteBody {
  stops?: { id: number; kind: 'pickup' | 'dropoff'; position: number }[];
  first_pickup_at?: string;
  route_minutes?: number | null;
  distance_km?: string | null;
  driver_pay?: string | null;
  pickup_extension_minutes?: number;
  notify_driver?: number | string | boolean | null;
}


/** Only what is sent is written. `null` and absent differ: absent is unchanged, null is cleared. */
export async function editRoute(id: number, body: EditRouteBody): Promise<Route> {
  const { data } = await http.patch<ApiEnvelope<Route>>(`/admin/ride-routes/${id}`, body);
  return data.data;
}

export interface AddToRouteBody {
  booking_ids: number[];
  first_pickup_at?: string;
  route_minutes?: number | null;
  distance_km?: string | null;
  driver_pay?: string | null;
    notify_driver?: boolean;
    level_pay?: { driver_level_id: number; amount: string }[];
}

/** Writes nothing — a POST because the body carries a selection and the desk's proposed figures. */
export async function previewAddition(id: number, body: AddToRouteBody): Promise<AddToRoutePreview> {
  const { data } = await http.post<ApiEnvelope<AddToRoutePreview>>(
    `/admin/ride-routes/${id}/stops/preview`,
     body,
    {
      skipSuccessToast: true,
      // skipErrorToast: true,
    }
  );
  return data.data;
}

export async function addToRoute(id: number, body: AddToRouteBody): Promise<Route> {
  const { data } = await http.post<ApiEnvelope<Route>>(`/admin/ride-routes/${id}/stops`, body);
  return data.data;
}

// ---- the trip -----------------------------------------------------------------------------------

export async function moveStop(
  routeId: number,
  stopId: number,
  move: 'near' | 'arrived' | 'complete',
): Promise<Route> {
  const { data } = await http.post<ApiEnvelope<Route>>(
    `/admin/ride-routes/${routeId}/stops/${stopId}/${move}`,
    {},
  );
  return data.data;
}

// ---- settlement ---------------------------------------------------------------------------------

export async function fetchSettlement(id: number, signal?: AbortSignal): Promise<Settlement> {
  const { data } = await http.get<ApiEnvelope<Settlement>>(`/admin/ride-routes/${id}/settlement`, {
    signal,
  });
  return data.data;
}

export function settlementQuery(id: number) {
  return queryOptions({
    queryKey: queryKeys.dispatch.settlement(id),
    queryFn: ({ signal }) => fetchSettlement(id, signal),
  });
}

export interface SettleBody {
  driver_pay: string;
  waiting_charge?: string;
  driver_bonus?: string;
  driver_hst?: string;
  adjustment?: string;
}

export async function completeRoute(id: number, body: SettleBody): Promise<Route> {
  const { data } = await http.post<ApiEnvelope<Route>>(`/admin/ride-routes/${id}/complete`, body);
  return data.data;
}

/** Signed, both ways. A delta beside the settlement — the route stays `completed`. */
export async function adjustRoute(id: number, body: { amount: string; reason?: string }): Promise<Route> {
  const { data } = await http.post<ApiEnvelope<Route>>(`/admin/ride-routes/${id}/adjust`, body);
  return data.data;
}

// export async function reassignRoute(id: number): Promise<Route> {
//   const { data } = await http.post<ApiEnvelope<Route>>(`/admin/ride-routes/${id}/reassign`, {});
//   return data.data;
// }

// export async function confirmMissed(id: number, reason?: string): Promise<Route> {
//   const { data } = await http.post<ApiEnvelope<Route>>(`/admin/ride-routes/${id}/confirm-missed`, {
//     ...(reason ? { reason } : {}),
//   });
//   return data.data;
// }


// ---- Missed Tab Actions -------------------------------------------------------

export interface ConfirmMissedBody {
  added_minutes?: number;
}

/** Shifts every stop on the route by that many mins. 0 = Keep Same Time. */
export async function confirmMissed(id: number, body: ConfirmMissedBody = {}): Promise<Route> {
  const { data } = await http.post<ApiEnvelope<Route>>(
    `/admin/ride-routes/${id}/confirm-missed`, 
    body
  );
  return data.data;
}

export interface ReassignRouteBody {
  mode: 'automatic' | 'manual';
}

/** Both modes withdraw it from the driver who didn't confirm. */
export async function reassignRoute(id: number, body: ReassignRouteBody): Promise<Route> {
  const { data } = await http.post<ApiEnvelope<Route>>(
    `/admin/ride-routes/${id}/reassign`, 
    body
  );
  return data.data;
}
// ---- receipts -----------------------------------------------------------------------------------

export async function fetchRouteReceipt(
  id: number,
  audience: 'admin' | 'driver',
  signal?: AbortSignal,
): Promise<Receipt> {
  const { data } = await http.get<ApiEnvelope<Receipt>>(`/admin/ride-routes/${id}/receipt`, {
    params: { audience },
    signal,
  });
  return data.data;
}

export async function fetchBookingReceipt(
  id: number,
  audience: 'admin' | 'rider',
  signal?: AbortSignal,
): Promise<Receipt> {
  const { data } = await http.get<ApiEnvelope<Receipt>>(`/admin/ride-bookings/${id}/receipt`, {
    params: { audience },
    signal,
  });
  return data.data;
}

// ---- cancellations ------------------------------------------------------------------------------

export async function fetchCancellations(
  filters: RouteFilters,
  signal?: AbortSignal,
): Promise<Paginated<Cancellation>> {
  const { data } = await http.get<Collection<Cancellation>>('/admin/ride-bookings/cancellations', {
    params: { page: filters.page },
    signal,
  });
  return paginate(data);
}

export function cancellationsQuery(filters: RouteFilters) {
  return queryOptions({
    queryKey: queryKeys.dispatch.cancellations(filters),
    queryFn: ({ signal }) => fetchCancellations(filters, signal),
    placeholderData: keepPreviousData,
  });
}

export interface CancelBookingBody {
  // refund_outcome: 'null' | 'partial' | 'none' | 'double';
  // refund_destination: 'wallet' | 'gateway' | 'none';
  // cancellation_fee?: string;
  refund_outcome?: 'full' | 'double';
  reason?: string;
  cancelled_by?: 'rider' | 'admin' | 'driver';
   refund_destination?: 'wallet'; 
}

export async function cancelBooking(id: number, body: CancelBookingBody): Promise<unknown> {
  const { data } = await http.post<ApiEnvelope<unknown>>(`/admin/ride-bookings/${id}/cancel`, body);
  return data.data;
}

/** Tops the cancellation up to the full fare — the button has no amount. */
export async function refundCancellation(
  id: number,
  body: { refund_destination: 'wallet' | 'gateway'; reason?: string },
): Promise<unknown> {
  const { data } = await http.post<ApiEnvelope<unknown>>(`/admin/ride-bookings/${id}/refund`, body);
  return data.data;
}

export async function restoreBooking(id: number): Promise<unknown> {
  const { data } = await http.post<ApiEnvelope<unknown>>(`/admin/ride-bookings/${id}/restore`, {});
  return data.data;
}

// ---- the three-pane booking detail ---------------------------------------------------------------

export async function fetchBookingDetail(id: number, signal?: AbortSignal): Promise<BookingDetail> {
  const { data } = await http.get<ApiEnvelope<BookingDetail>>(`/admin/ride-bookings/${id}`, { signal });
  return data.data;
}

export function bookingDetailQuery(id: number) {
  return queryOptions({
    queryKey: queryKeys.dispatch.booking(id),
    queryFn: ({ signal }) => fetchBookingDetail(id, signal),
  });
}


// 1. List Claims
export async function fetchRouteClaims(
  id: number,
  signal?: AbortSignal,
): Promise<RouteClaim[]> {
  const { data } = await http.get<ApiEnvelope<RouteClaim[]>>(
    `/admin/ride-routes/${id}/claims`,
    { signal, skipSuccessToast: true }
  );
  return data.data;
}

export function routeClaimsQuery(id: number) {
  return queryOptions({
    queryKey: ['route-claims', id],
    queryFn: ({ signal }: { signal: AbortSignal }) => fetchRouteClaims(id, signal),
  });
}

// 2. Assign Claim
export async function assignRouteClaim(
  routeId: number,
  driverId: number,
): Promise<Route> {
  const { data } = await http.post<ApiEnvelope<Route>>(
    `/admin/ride-routes/${routeId}/claims/assign`,
    { driver_id: driverId },
  );
  return data.data;
}


export interface AddToRouteRequestBody {
  booking_ids: number[];
  plan: { kind: 'pickup' | 'dropoff'; position: number; stop_id?: number | null; booking_id?: number }[];
  first_pickup_at?: string;
  route_minutes?: number | null;
  distance_km?: string | null;
  driver_pay?: string | null;
  notify_driver?: boolean;
  expires_in_seconds?: number;
    level_pay?: { driver_level_id: number; amount: string }[]; 
}

export async function requestAddToRoute(id: number, body: AddToRouteRequestBody): Promise<Route> {
  const { data } = await http.post<ApiEnvelope<Route>>(`/admin/ride-routes/${id}/stops/request`, body);
  return data.data;
}

export async function fetchAddRequest(id: number, signal?: AbortSignal): Promise<RouteAddRequest[]> {
  const { data } = await http.get<ApiEnvelope<RouteAddRequest[]>>(`/admin/ride-routes/${id}/stops/requests`, { signal });
  return data.data;
}

export async function withdrawAddRequest(routeId: number, requestId: number): Promise<RouteAddRequest> {
  const { data } = await http.post<ApiEnvelope<RouteAddRequest>>(`/admin/ride-routes/${routeId}/stops/requests/${requestId}/withdraw`, {});
  return data.data;
}

// ride-routes.api.ts

export type AddRequestStatus = 'pending' | 'accepted' | 'declined' | 'expired' | 'withdrawn' | 'unavailable';

export interface AddRequestPlanItem {
  kind: 'pickup' | 'dropoff';
  position: number;
  stop_id?: number | null;
  booking_id: number;
}

export interface RouteAddRequest {
  id: number;
  route_id: number;
  status: AddRequestStatus;
  driver_id: number | null;
  expires_at: string | null;
  created_at: string;
  booking_ids: number[];
  plan: AddRequestPlanItem[];
  first_pickup_at?: string | null;
  route_minutes?: number | null;
  distance_km?: string | null;
  driver_pay?: string | null;
}


// src/components/bookings/apis/ride-routes.api.ts

// ---- Trip Chat Messages -------------------------------------------------------------------------

export interface RideMessage {
  id: number;
  sender_type: 'rider' | 'driver';
  message: string; 
  created_at: string;
  delivered_at: string | null;
  read_at: string | null;
}

export async function fetchRideMessages(
  bookingId: number,
  signal?: AbortSignal,
): Promise<RideMessage[]> {
  const { data } = await http.get<ApiEnvelope<RideMessage[]>>(
    `/admin/ride-bookings/${bookingId}/messages`,
    { signal },
  );
  return data.data;
}

export function rideMessagesQuery(bookingId: number) {
  return queryOptions({
    queryKey: ['ride-messages', bookingId],
    queryFn: ({ signal }) => fetchRideMessages(bookingId, signal),
    enabled: Number.isInteger(bookingId) && bookingId > 0,
  });
}


export interface RouteCandidate {
  id: number;
  name: string;
  unique_id: string | null;
  image: string | null;
  vehicle_no: string | null;
  vehicle_size: string | null;
  total_rides: number | null;
  city: string | null;
  ride_preferences?: string | null; 
  distance_range?: string | null;
}

export interface CandidatesResponse {
  data: RouteCandidate[];
  current_page: number;
  last_page: number;
  total: number;
}

export async function fetchRouteCandidates(
  routeId: number,
  tab: string,
  q: string,
  page: number,
  signal?: AbortSignal
): Promise<CandidatesResponse> {
  const params = new URLSearchParams({
    tab: tab === 'all' ? 'all' : tab, 
    page: String(page),
    ...(q ? { q } : {}),
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data } = await http.get<any>(
    `/admin/ride-routes/${routeId}/candidates?${params.toString()}`,
    { signal }
  );
  
  
  return {
    data: data.data || [],
    current_page: data.current_page || data.meta?.page || 1,
    last_page: data.last_page || data.meta?.total_pages || 1,
    total: data.total || data.meta?.total || 0,
  };
}

export function routeCandidatesQuery(routeId: number, tab: string, q: string, page: number) {
  return queryOptions({
    queryKey: ['route-candidates', routeId, tab, q, page],
    queryFn: ({ signal }) => fetchRouteCandidates(routeId, tab, q, page, signal),
    enabled: routeId > 0,
    placeholderData: keepPreviousData,
  });
}

export async function fetchCancellationDetail(
  bookingId: number,
  signal?: AbortSignal,
): Promise<CancellationDetailResponse> {
  const { data } = await http.get<ApiEnvelope<CancellationDetailResponse>>(
    `/admin/ride-bookings/${bookingId}/cancellation`,
    { signal },
  );
  return data.data;
}

export function cancellationDetailQuery(bookingId: number) {
  return queryOptions({
    queryKey: ['cancellation-detail', bookingId],
    queryFn: ({ signal }) => fetchCancellationDetail(bookingId, signal),
    enabled: bookingId > 0,
  });
}