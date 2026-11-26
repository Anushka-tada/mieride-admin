// src/types/ride-routes.types.ts
//
// The new dispatch's shapes, mirroring `admin-workspace.md` §9 and the Admin Workspace Wiring
// Guide. These are the NEW flow (`/admin/ride-routes`, `/admin/ride-bookings`), not the ported
// desk the Current Group tab used to read — see `src/components/bookings/README.md`.
//
// Money is ALWAYS a two-place string ("25.50"), never a number: the API sends decimals as text so
// nothing rounds them on the way in. A null money field means "not configured / not known" and is
// never the same as zero.

/** Which tab a route is in. `hold` is reachable in the backend's state machine but nothing moves a
 *  route there yet, so that tab is permanently empty — see the README. */

export interface RouteBookingRider {
  id: number;
  unique_id: string | null;
  name: string;
  rider_image: string | null;
}

export interface RouteBooking {
  id: number;
  booking_code: string;
  rider: RouteBookingRider;
    is_guaranteed?: boolean | number; 
  source: string;
  destination: string;
  ride_type: string;
  ride_sub_type: string;
  scheduled_time: string | null;
  passengers: number | null;
  rider_id: number | null,
  /** Only present on Multi-Stop bookings */
  stops?: { order: number; address: string }[];
}

export type RouteState =
  'manual' | 'offered' | 'accepted' | 'enroute' | 'completed' | 'missed' | 'hold' | 'cancelled';

export type StopKind = 'pickup' | 'dropoff';
/** `near` prints as "Heading to pickup" / "Heading to drop-off" BY KIND — one state, two labels. */
export type StopDriverState = 'upcoming' | 'near' | 'arrived';
export type StopRiderState = 'waiting' | 'onboard' | 'picked_up' | 'dropped';

export interface RouteStop {
  id: number;
  booking_id: number;
   rider_id: number;         // <-- ADDED
    is_guaranteed?: boolean | number ;
  rider_name: string;     
  rider_phone?: string | null; 
  passengers: number; 
  kind: StopKind;
  position: number;
  address: string;
  scheduled_at: string | null;
  driver_state: StopDriverState;
  rider_state: StopRiderState;
  arrived_at: string | null;
  completed_at: string | null;
   rider_image: string | null;
}

export interface DriverLevel {
  id: number;
  name: string;
  position: number;
}

/** The driver panel. Counts are over THIS flow — the admin driver screen's own figures come from
 *  the retired dispatch's tables and would read zero for a driver who only works routes. */
export interface RouteDriver {
  id: number;
  unique_id: string | null;
  name: string;
  email: string;
  phone: string;
  image: string | null;
  vehicle_no: string | null;
  vehicle_name: string | null;
  vehicle_colour: string | null;
  routes_completed: number;
  /** Null, not 0, where no offer was ever answered: "never asked" is not "never accepts". */
  acceptance_rate: number | null;
    level: DriverLevel | null;
  rating: string | null;        
}

export interface RouteProgress {
  pickups_done: number;
  pickups: number;
  dropoffs_done: number;
  dropoffs: number;
}

export interface Route {
  id: number;
  /** `GRP00012` — the ROUTE's id, formatted. Not a `ride_groups` id. */
  group_id: string;
  from_city: string;
  //  ride_group_id: string | null;
  to_city: string;
  first_pickup_at: string;
  pickup_extension_minutes: number;
  /** Desk-entered. Null until somebody types it — render "--", never 0. */
  route_minutes: number | null;
  distance_km: string | null;
  passengers: number | null;
  /** Already collapsed server-side: one distinct value prints its name, several print the count. */
  category: string;
  ride_type: string;
  state: RouteState;
  offer_mode: 'direct' | 'board' | null;
  attempt: number;
  /** An absolute instant; count down to it. Null means a board post — "Open for Claim". */
  offer_expires_at: string | null;
  driver_id: number | null;
  driver: RouteDriver | null;
  driver_pay: string | null;
  waiting_charge: string;
  driver_bonus: string;
  driver_hst: string;
  adjustment: string;
  mie_reserve: string | null;
  progress: RouteProgress;
  /** The driving is done. NOT settled — `state` stays `enroute` until the desk completes it. */
  all_delivered: boolean;
  stops: RouteStop[];
   bookings?: RouteBooking[];
    seats: number | null;
      user_total: string;
  level_pay: LevelPay[];
  score?: ProfitScore | null;
  rider_total?: number | null;
}

/** One row of Current / Upcoming Group: a booking with no route yet. */
export interface WaitingBooking {
  booking_id: number;
  group_id: number | null;
  from_city: string;
  to_city: string;
  pickup_address: string;
  dropoff_address: string;
  category: string;
  ride_type: string;
  seats: number | null;
  accent: string | null;
  passengers: number;
  depart_at: string | null;
  time_choice: string | null;
  /** Always null today — the model has no history yet. Render the chip only when non-null. */
  ai_confidence: 'low' | 'medium' | 'high' | null;
  is_guaranteed?: number;
}

export interface PaySuggestion {
  kind: 'standard' | 'break_even' | 'priority';
  amount: string | null;
  acceptance: 'low' | 'medium' | 'high' | null;
  margin: string | null;
  note: string;
}

export interface LevelSuggestions {
  driver_level_id: number;
  driver_level_name: string;
  position: number;
  suggestions: PaySuggestion[];
}


export interface AssignmentPanel {
  route: Route;
  rider_total: string;
  mie_reserve: string | null;
  /** Why the reserve is null, where it is. Show this, not a zero. */
  mie_reserve_note: string | null;
  suggestions: PaySuggestion[];
   levels: LevelSuggestions[]; 
  offer_response_seconds: number | null;
  attempts_of: number;
  after_failed_attempts: string | null;
  /** Empty by design: the three tabs need driver-side data that does not exist yet. */
  drivers: unknown[];
}

/** Add to Route's Impact Summary. Signed TEXT — the sign is part of the figure. */
export interface RouteImpact {
  pickup_shift: string | null;
  route_time: string | null;
  distance: string | null;
  driver_payout: string | null;
  breaks_route_hike: boolean;
}
/** One column of the pay grid on a route — what a driver of that rung is paid. §9. */
export interface LevelPay {
  driver_level_id: number;
  driver_level_name: string;
  position: number;
  /** String, not float — §1 of the wiring guide. */
  amount: string;
   margin?: string | number;
  accepted?: boolean
}



export interface AddToRoutePreview {
  route: Route;
  added: { booking_id: number; pickup_address: string; dropoff_address: string }[];
  impact: RouteImpact;
  /** Before adding the bookings — same values as route.level_pay. */
  current_level_pay: LevelPay[];
  /** After the merge — what the "Updated Driver Payout" column should show. */
  updated_level_pay: LevelPay[];
}

export interface ProfitScore {
  verdict: 'profit' | 'loss' | 'break_even' | null;
  margin: string | null;
  note: string;
}

export interface SettlementBooking {
  booking_id: number;
  rider: string;
  from_city: string;
  to_city: string;
  source: string;
  destination: string;
  base_fare: string;
  hst: string;
  total: string;
  passengers: number;
  category: string;
  ride_type: string;
  accent: string | null;
  paid_via: string | null;
  dropoff_time: string | null;
}

export interface Settlement {
  route: Route;
  rider_total: string;
  rider_base: string;
  rider_hst: string;
  payout: string;
  /** NOT the margin — it is before the fixed cost. `score` is the verdict. */
  net_collection: string;
  score: ProfitScore;
  bookings: SettlementBooking[];
}

export type RefundOutcome = 'full' | 'partial' | 'none' | 'double' | 'pending' | 'null';
export type RefundDestination = 'wallet' | 'gateway' | 'none';

export interface Cancellation {
  id: number;
  booking_id: number;
  rider_id: number;
  cancelled_by: string;
  reason: string | null;
  refund_outcome?: RefundOutcome;
  refund_destination?: RefundDestination;
  refunded_to: string | null;
  cancellation_fee?: string;
  refund_amount: string;
  cancellation_stage: string;
  cancelled_at: string;
  from_city: string;
  to_city: string;
  ride_type: string;
  fare_total: string;
  passengers: number;
  is_guaranteed: boolean;

  // 👇 NEW FIELDS FROM PDF & ERROR SCREENSHOT
  rider_name?: string | null;
  rider_unique_id?: string | null;
  rider_image?: string | null;
  paid_via?: string | null;
  pickup_address?: string | null;
  dropoff_address?: string | null;
  category?: string | null;
  depart_date?: string | null;
  depart_time?: string | null;
  refunded_at?: string | null;
  driver_status?: 'assigned' | 'not_assigned';
  admin_note?: string | null;
}

// 👇 NAYA TYPE CANCELLATION DETAIL RESPONSE KE LIYE
export interface CancellationDriver {
  id: number;
  unique_id: string | null;
  name: string;
  image: string | null;
  vehicle_no: string | null;
  vehicle_name: string | null;
  vehicle_colour: string | null;
  routes_completed: number;
  acceptance_rate: number | null;
  rating: string | null;
}

export interface CancellationDetailResponse {
  cancellation: Cancellation;
  driver: CancellationDriver | null;
  remaining_refundable: string;
}

export interface ReceiptLine {
  label: string;
  value: string;
  emphasis?: boolean;
}

export interface Receipt {
  title: string;
  reference: string;
  issued_for: 'admin' | 'driver' | 'rider';
  sections: { heading: string; lines: ReceiptLine[] }[];
  notes: string[];
}

// ---- the three-pane booking detail ------------------------------------------------------------

export interface RiderProfile {
  id: number;
  unique_id: string | null;
  name: string;
  email: string | null;
  phone: string | null;
  gender: string | null;
  image: string | null;
  /** From the ledger, not `users.user_wallet`. */
  wallet_balance: string | null;
  total_rides: number;
  completed: number;
  cancelled: number;
  last_completed_at: string | null;
  is_first_ride: boolean;
}

export interface RiderHistoryItem {
  booking_id: number;
  from_city: string;
  to_city: string;
  source: string;
  destination: string;
  depart_at: string | null;
  passengers: number;
  fare_amount: string;
  /** Set only where money went back. The design prints a fare OR a refund, never both. */
  refund_amount: string | null;
  status: 'completed' | 'cancelled' | 'refunded' | 'upcoming';
}

export interface BookingRide {
  id: number;
  ride_id: number;
  ride_name: string;
  accent: string | null;
  category: string;
  service_id: number;
  is_guaranteed: boolean;
  seat_state: string;
  driver_state: string;
  from_city: string;
  to_city: string;
  pickup_address: string;
  dropoff_address: string;
  distance_km: string;
  base_fare: string;
  hst: string;
  fare_total: string;
  passengers: number;
  is_asap: boolean;
  depart_date: string | null;
  depart_time: string | null;
  time_choice: string | null;
  payment_status: string;
  payment_method: string | null;
  group: {
    id: number | null;
    joined: number | null;
    min_to_confirm: number | null;
    capacity: number | null;
    confirmed: boolean;
  } | null;
  created_at: string;
}

export interface BookingDetail {
  ride: BookingRide;
  payment_status: string;
  rider: RiderProfile | null;
  history: RiderHistoryItem[];
  ai_confidence: 'low' | 'medium' | 'high' | null;
}

// ---- filters ----------------------------------------------------------------------------------

export type QueueHorizon = 'current' | 'upcoming';

export interface RouteFilters {
  page: number;
  q: string;
  region: string;
    category: string;   
  ride_type: string;
}
