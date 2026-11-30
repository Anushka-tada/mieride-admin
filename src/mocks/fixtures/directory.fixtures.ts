// src/mocks/fixtures/directory.fixtures.ts
import type {
  User,
  Ride,
  AnalyticsSummary,
  AnalyticsFunnel,
  AnalyticsGrowth,
  RecentUserResponse,
  RecentActivityResponse,
} from '@/types/directory.types';

// ==========================================================
// ANALYTICS FIXTURES
// ==========================================================

export const SUMMARY_FIXTURE: AnalyticsSummary = {
  total_users: { value: 4560, change_percent: 18.5 },
  active_users: { value: 3000, change_percent: 10.2 },
  new_users: { value: 1560, change_percent: -12.3 },
  ios_users: { value: 2250, change_percent: 18.5 },
  android_users: { value: 2500, change_percent: -12.3 },
};

export const FUNNEL_FIXTURE: AnalyticsFunnel = {
  stages: [
    { key: 'registered', label: 'Registered', count: 15620, percent: 92 },
    { key: 'account_created', label: 'Account Created', count: 9680, percent: 63 },
    { key: 'email_verified', label: 'Phone Verified', count: 7920, percent: 47 },
    { key: 'first_ride_booked', label: 'First Ride Booked', count: 2250, percent: 28 },
    { key: 'first_ride_completed', label: 'First Ride Completed', count: 1180, percent: 19 },
    { key: 'reported', label: 'Repeat Users', count: 785, percent: 12 },
  ],
};

export const GROWTH_FIXTURE: AnalyticsGrowth = {
  points: [
    { label: 'Jul 2026', from: '2026-07-01', to: '2026-07-31', new_users: 120, total_users: 4000 },
    { label: 'Aug 2026', from: '2026-08-01', to: '2026-08-31', new_users: 150, total_users: 4150 },
    { label: 'Sep 2026', from: '2026-09-01', to: '2026-09-30', new_users: 180, total_users: 4330 },
    { label: 'Oct 2026', from: '2026-10-01', to: '2026-10-31', new_users: 100, total_users: 4430 },
    { label: 'Nov 2026', from: '2026-11-01', to: '2026-11-30', new_users: 130, total_users: 4560 },
  ],
};

export const RECENT_USERS_FIXTURE: RecentUserResponse[] = [
  { id: 1, unique_id: 'MIEUR1001', username: 'John Doe', image: null, city: 'Brampton', joined_at: '2026-11-29T10:00:00Z', status: 'Active', status_key: 'active' },
  { id: 2, unique_id: 'MIEUR1002', username: 'Jane Smith', image: null, city: 'Toronto', joined_at: '2026-11-28T14:30:00Z', status: 'Active', status_key: 'active' },
  { id: 3, unique_id: 'MIEUR1003', username: 'Michael J', image: null, city: 'Mississauga', joined_at: '2026-11-27T09:15:00Z', status: 'Hold', status_key: 'hold' },
];

export const RECENT_ACTIVITIES_FIXTURE: RecentActivityResponse[] = [
  { kind: 'booked_ride', rider_id: 1, rider_name: 'John Doe', message: 'John Doe booked a new ride', at: '2026-11-30T10:30:00Z' },
  { kind: 'cancelled_ride', rider_id: 2, rider_name: 'Jane Smith', message: 'Jane Smith cancelled a ride', at: '2026-11-30T09:45:00Z' },
  { kind: 'profile_update', rider_id: 3, rider_name: 'Michael J', message: 'Michael J updated profile', at: '2026-11-29T16:20:00Z' },
];


// ==========================================================
// DIRECTORY (USER & RIDE) FIXTURES
// ==========================================================

export const USERS_FIXTURE: User[] = [
  {
    sr_no: 1,
    id: 1001,
    unique_id: 'MIEDR1001',
    first_name: 'John',
    last_name: 'Doe',
    dob: '1998-09-27',
    image: null,
    email: 'johndoe123@gmail.com',
    country_code: '1',
    contact: '4165550199',
    device_type: 'android',
    wallet_balance: '340.50',
    last_app_open_at: '2026-11-30T10:00:00Z',
    status: 'Active',
    status_key: 'active',
    created_at: '2025-08-15T00:00:00Z',
    gender: 'Male',
  },
  {
    sr_no: 2,
    id: 1002,
    unique_id: 'MIEDR1002',
    first_name: 'Jane',
    last_name: 'Smith',
    dob: '1995-05-12',
    image: null,
    email: 'janesmith@example.com',
    country_code: '1',
    contact: '4165550200',
    device_type: 'ios',
    wallet_balance: '150.00',
    last_app_open_at: '2026-11-30T09:50:00Z',
    status: 'Hold',
    status_key: 'hold',
    created_at: '2025-11-20T00:00:00Z',
    gender: 'Female',
  },
  {
    sr_no: 3,
    id: 1003,
    unique_id: 'MIEDR1003',
    first_name: 'Michael',
    last_name: 'Johnson',
    dob: '1990-03-05',
    image: null,
    email: 'michael.j@example.com',
    country_code: '1',
    contact: '4165550201',
    device_type: 'ios',
    wallet_balance: '0.00',
    last_app_open_at: '2026-11-30T05:00:00Z',
    status: 'Suspended',
    status_key: 'suspended',
    created_at: '2024-01-10T00:00:00Z',
    gender: 'Male',
  },
];

const GREEN = 'bg-[#E2FFEB] text-[#00A431]';
const RED = 'bg-[#FFECEB] text-[#DD4132]';

const LOC = {
  pickupLocation: '9 Iguana Trail, Brampton, ON',
  dropoffLocation: '12258 Coleraine Dr, Bolton, ON',
};

const DRIVER = {
  driverName: 'John Doe',
  driverRating: '4.8',
  vehicleModel: 'Toyota Fortuner · White',
  vehiclePlate: 'MH01M37',
};

const PAX = { passengerName: 'John Doe', passengerRating: '4.8' };
const TXN = '83dbq923hzx92Bzxeqp1f';
const TIMELINE = { driverArrived: '01:55 PM', pickedUp: '02:00 PM', droppedOff: '02:45 PM' };
const FARE_25 = { baseFare: 25, waitingCharges: 0, discounts: 0, hst: 0, total: 25 };

export const RIDES_FIXTURE: Ride[] = [
  {
    id: 'BID-00005',
    status: 'Complete',
    date: 'Nov 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Sharing Assured',
    passengersCount: 3,
    scheduledPickup: '10 Nov 2026 • 09:40 PM',
    rideDuration: '45 Min • 20 Km',
    paidVia: 'Apple Pay',
    transactionId: TXN,
    ...LOC,
    timeline: TIMELINE,
    fare: FARE_25,
    ...PAX,
    ...DRIVER,
    statusColor: GREEN,
  },
  {
    id: 'BID-00017',
    status: 'Cancelled',
    date: '22 Oct 2026',
    cancelledDate: '22 Oct 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Sharing Saver',
    passengersCount: 3,
    scheduledPickup: '22 Oct 2026 • 2:00 PM',
    paidVia: 'Apple Pay',
    ...LOC,
    ...PAX,
    ...DRIVER,
    fare: FARE_25,
    cancellation: {
      cancelledBy: 'User',
      time: '2:00 PM',
      timeStatus: 'on_the_way',
      cancellationFee: 5,
      refundAmount: 20,
      refundMethod: 'Apple Pay',
      refundStatus: 'Partial refund issued',
      refundId: TXN,
      message: 'Your refund has been returned to your original payment method.',
    },
    statusColor: RED,
  },
  {
    id: 'BID-00024',
    status: 'Cancelled',
    date: '22 Oct 2026',
    cancelledDate: '22 Oct 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Sharing Saver',
    passengersCount: 3,
    scheduledPickup: '22 Oct 2026 • 2:00 PM',
    paidVia: 'Apple Pay',
    ...LOC,
    ...PAX,
    ...DRIVER,
    fare: FARE_25,
    cancellation: {
      cancelledBy: 'Driver',
      time: '2:00 PM',
      timeStatus: 'on_the_way',
      cancellationFee: 0,
      refundAmount: 25,
      refundMethod: 'Apple Pay',
      refundStatus: 'Full refund issued',
      refundId: TXN,
      message: 'Your refund has been returned to your original payment method.',
    },
    statusColor: RED,
  },
];