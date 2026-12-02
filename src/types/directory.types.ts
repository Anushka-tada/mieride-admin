// src/types/directory.types.ts

export interface UserAnalytics {
  stats: {
    totalUsers: { value: string; trend: string; isUp: boolean };
    activeUsers: { value: string; trend: string; isUp: boolean };
    newUsers: { value: string; trend: string; isUp: boolean };
    androidUsers: { value: string; trend: string; isUp: boolean };
    iosUsers: { value: string; trend: string; isUp: boolean };
  };
  funnel: Array<{ label: string; value: string; count: string; color: string }>;
  locations: Array<{ name: string; value: string; color: string }>;
}

/** Raw user object as returned by the API (`/users` listing). */
export interface User {
  sr_no: number;
  id: number;
  unique_id: string;
  first_name: string | null;
  last_name: string | null;
  dob: string | null;
  image: string | null;             
  email: string | null;
  country_code: string | null;     
  contact: string | null;            // phone number without country code
  device_type: 'android' | 'ios' | null;
  wallet_balance: string;            // e.g. "12442.47"
  last_app_open_at: string | null;   // ISO datetime
  status: string;                    // display label e.g. "Approve"
  status_key: string;                // machine key e.g. "active"
  created_at: string;                // ISO datetime

  avatar?: string;
  gender?: string;
  joinedDate?: string;
  referralCode?: string;
  stats?: {
    lastAppOpen: string;
    lastRideBooked: string;
    lastRideCompleted: string;
    lastWalletTopUp: string;
    lastNotificationOpened: string;
    totalRidesLifetime: string;
    monthlyRideCount: string;
  };
}

export interface UserFilters {
  search?: string;
  page: number;
  device?: string;
  status?: string[];
}



export interface RideStop {
  label: string; 
  time?: string; 
}

export interface RideCancellation {
  cancelledBy: 'User' | 'Driver' | 'Admin' | 'System';
  reason?: string;
  time: string; 
  timeStatus?: 'arrived' | 'on_the_way' | 'not_assigned';
  arrivedTime?: string; 
  cancelledAtTime?: string; 
  infoMessage?: string; 


  groupNotCompleted?: { joined: number; required: number; message: string };


  paymentMode?: 'refund' | 'authorisation';
  cancellationFee?: number;
  refundAmount?: number;
  compensation?: number; 
  refundMethod?: string; 
  refundStatus?: 'Full refund issued' | 'Partial refund issued' | 'Refund not eligible' | 'Refunded';
  refundId?: string;
  creditedTo?: string; 
  creditStatus?: string; 
  authorisationStatus?: string; 
  authorisationId?: string; 
  message?: string; 
}

export interface Ride {
  id: string;
  status: 'Complete' | 'Cancelled' | 'Refunded' | 'No-show';
  date: string;
  cancelledDate?: string; 

  rideCategory: string;
  rideType: string;
  vehicleSize?: string;
  passengersCount?: number;
  deal?: { label: string; percent?: number }; 
  scheduledPickup?: string;
  scheduledDropoff?: string;
  dropoffBy?: string; 
  rideDuration?: string;
  paidVia: string;
  payerName?: string; 
  isCorporate?: boolean;
  transactionId?: string;

  pickupLocation: string;
  dropoffLocation: string;
  stops?: RideStop[]; 

  timeline?: { driverArrived?: string; pickedUp?: string; droppedOff?: string };

  fare: {
    baseFare: number;
    waitingCharges: number;
    discounts: number;
    hst: number;
    total: number;
  };

  passengerName: string;
  passengerRating: string;
  driverName?: string;
  driverRating?: string | number;
  vehicleModel?: string;
  vehiclePlate?: string;

  cancellation?: RideCancellation;

  statusColor: string;
}

export interface AnalyticsStat {
  value: number;
  change_percent: number | null;
}

export interface AnalyticsSummary {
  total_users: AnalyticsStat;
  active_users: AnalyticsStat;
  new_users: AnalyticsStat;
  ios_users: AnalyticsStat;
  android_users: AnalyticsStat;
}

export interface FunnelStage {
  key: string;
  label: string;
  count: number;
  percent: number;
}

export interface AnalyticsFunnel {
  stages: FunnelStage[];
}

export interface GrowthPoint {
  label: string;
  from: string;
  to: string;
  new_users: number;
  total_users: number;
}

export interface AnalyticsGrowth {
  points: GrowthPoint[];
}

export interface RecentUserResponse {
  id: number;
  unique_id: string;
  username: string;
  image: string | null;
  city: string | null;
  joined_at: string;
  status: string;
  status_key: string;
}

export interface RecentUser {
  id: number;
  name: string;
  city: string;
  join: string;
  status: string;
  status_key: string;
}

export interface RecentActivityResponse {
  kind: string;
  rider_id: number;
  rider_name: string;
  message: string;
  at: string;
}

export interface RecentActivity {
  type: string;
  title: string;
  time: string;
  color: string;
  bg: string;
}

// ==========================================
// API response / payload types 
// ==========================================

export interface UserDetailsResponse {
  id: number;
  unique_id: string;
  first_name: string;
  last_name: string;
  gender: string;
  dob: string;
  image: string;
  email: string;
  country_code: string;
  contact: string;
  referral_code: string;
  device_type: 'android' | 'ios';
  status: string;
  status_key: string;
  joined_at: string;
  wallet_balance: string;
  activity: {
    last_app_open_at: string;
    last_ride_booked_at: string;
    last_ride_completed_at: string;
    last_wallet_top_up_at: string;
    last_notification_opened_at: string;
    total_rides: number;
    completed_rides: number;
    cancelled_rides: number;
    monthly_ride_count: number;
  };
  blocked_till?: number | null | string;
  status_reason?: string | null;
}

export interface WalletSummary {
  balance: string;
  currency: string;
  pending_top_up: { id: string; amount: string; requested_at: string } | null;
}

export interface WalletTransaction {
  id: string;
  kind: string;
  title: string;
  status: string;
  amount: string;          // signed: "-35.00"
  display_amount: string;  // "35.00"
  method: string;
  booking_reference: string | null;
  occurred_at: string;
  memo: string | null;
}

export interface WalletTransactionsResponse {
  items: WalletTransaction[];
  page: number;
  limit: number;
  has_more: boolean;
  total: number;
}

export type RideTab = 'all' | 'completed' | 'cancelled' | 'refunded' | 'no_show';

export interface AccountStatusPayload {
  status: string;
  blocked_till?: string;
  reason?: string;
}