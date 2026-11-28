// src/mocks/fixtures/directory.fixtures.ts
import type { UserAnalytics, User, Ride } from '@/types/directory.types';


export const ANALYTICS_FIXTURE: UserAnalytics = {
  stats: {
    totalUsers: { value: '4560', trend: '+18.5%', isUp: true },
    activeUsers: { value: '3000', trend: '+18.5%', isUp: true },
    newUsers: { value: '1560', trend: '-12.3%', isUp: false },
    androidUsers: { value: '2500', trend: '-12.3%', isUp: false },
    iosUsers: { value: '2250', trend: '+18.5%', isUp: true },
  },
  funnel: [
    { label: 'Registered', value: '92%', count: '15,620', color: '#C59AFF' },
    { label: 'Account Created', value: '63%', count: '9,680', color: '#65C6E9' },
    { label: 'Phone Verified', value: '47%', count: '7,920', color: '#87DEA9' },
    { label: 'First Ride Booked', value: '28%', count: '2,250', color: '#F9D189' },
    { label: 'First Ride Completed', value: '19%', count: '1,180', color: '#F9B689' },
    { label: 'Repeat Users', value: '12%', count: '785', color: '#ED8E8C' },
  ],
  locations: [
    { name: 'Brampton', value: '28%', color: '#C59AFF' },
    { name: 'Ontario', value: '22%', color: '#87DEA9' },
    { name: 'Mississauga', value: '18%', color: '#ED8E8C' },
    { name: 'Bolton', value: '14%', color: '#F9B689' },
    { name: 'Other', value: '18%', color: '#6B6B6B' },
  ],
};

export const USERS_FIXTURE: User[] = [
  // 1. Active User (Android)
  {
    id: 'MIEDR1001',
    name: 'John Doe',
    email: 'johndoe123@gmail.com',
    phone: '+1 416 555 0199',
    device: 'Android',
    wallet: '$340.50',
    lastAppOpen: '2sec ago',
    status: 'Active',
    gender: 'Male',
    joinedDate: '15 Aug 2025',
    dob: '27 Sep 1998',
    referralCode: 'XVIHT04',
    stats: {
      lastAppOpen: '2d ago',
      lastRideBooked: '1h ago',
      lastRideCompleted: '5h ago',
      lastWalletTopUp: '1w ago',
      lastNotificationOpened: '10min ago',
      totalRidesLifetime: '75',
      monthlyRideCount: '06',
    }
  },
  
  // 2. In-active / Hold User (Apple)
  {
    id: 'MIEDR1002',
    name: 'Jane Smith',
    email: 'janesmith@example.com',
    phone: '+1 416 555 0200',
    device: 'Apple',
    wallet: '$150.00',
    lastAppOpen: '10min ago',
    status: 'In-active', // Yeh Hold ki tarah behave karega UI me
    gender: 'Female',
    joinedDate: '20 Nov 2025',
    dob: '12 May 1995',
    referralCode: 'JANE99',
    stats: {
      lastAppOpen: '10min ago',
      lastRideBooked: '2d ago',
      lastRideCompleted: '2d ago',
      lastWalletTopUp: '2w ago',
      lastNotificationOpened: '1h ago',
      totalRidesLifetime: '12',
      monthlyRideCount: '02',
    }
  },

  // 3. Suspended User (Apple)
  {
    id: 'MIEDR1003',
    name: 'Michael Johnson',
    email: 'michael.j@example.com',
    phone: '+1 416 555 0201',
    device: 'Apple',
    wallet: '$0.00',
    lastAppOpen: '5h ago',
    status: 'Suspended',
    gender: 'Male',
    joinedDate: '10 Jan 2024',
    dob: '05 Mar 1990',
    referralCode: 'MJ2024',
    stats: {
      lastAppOpen: '5h ago',
      lastRideBooked: '1w ago',
      lastRideCompleted: '1w ago',
      lastWalletTopUp: '1m ago',
      lastNotificationOpened: '3d ago',
      totalRidesLifetime: '250',
      monthlyRideCount: '15',
    }
  },

  // 4. Blocked / Temporary Block User (Android)
  {
    id: 'MIEDR1004',
    name: 'Emily Davis',
    email: 'emily.davis@example.com',
    phone: '+1 416 555 0202',
    device: 'Android',
    wallet: '$50.00',
    lastAppOpen: '1d ago',
    status: 'Blocked', // Yeh Temporary Block ki tarah behave karega UI me
    gender: 'Female',
    joinedDate: '05 Mar 2026',
    dob: '22 Aug 2000',
    referralCode: 'EMILY88',
    stats: {
      lastAppOpen: '1d ago',
      lastRideBooked: '3d ago',
      lastRideCompleted: '3d ago',
      lastWalletTopUp: '1w ago',
      lastNotificationOpened: '2d ago',
      totalRidesLifetime: '5',
      monthlyRideCount: '01',
    }
  },
  
  // 5. Another Active User (Android) - just for list
  {
    id: 'MIEDR1005',
    name: 'Robert Wilson',
    email: 'robert.w@example.com',
    phone: '+1 416 555 0203',
    device: 'Android',
    wallet: '$200.00',
    lastAppOpen: '4d ago',
    status: 'Active',
    gender: 'Male',
    joinedDate: '01 Dec 2025',
    dob: '10 Oct 1988',
    referralCode: 'ROB123',
    stats: {
      lastAppOpen: '4d ago',
      lastRideBooked: '4d ago',
      lastRideCompleted: '4d ago',
      lastWalletTopUp: '2w ago',
      lastNotificationOpened: '5d ago',
      totalRidesLifetime: '30',
      monthlyRideCount: '04',
    }
  },
];

// ==========================================================
// RIDES_FIXTURE — Figma ke saare cases (Ride History tab)
// ==========================================================

const GREEN = 'bg-[#E2FFEB] text-[#00A431]';
const RED = 'bg-[#FFECEB] text-[#DD4132]';
const BLUE = 'bg-[#E3EFFF] text-[#3B82F6]';
const YELLOW = 'bg-[#FFF4DD] text-[#F5A524]';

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
const FARE_50 = { baseFare: 50, waitingCharges: 0, discounts: 0, hst: 0, total: 50 };

const STOPS_4: Ride['stops'] = [
  { label: '9 Iguana Trail, Brampton, ON', time: '09:10 AM' },
  { label: '10 Iguana Trail, Brampton, ON', time: '09:25 AM' },
  { label: '20 Iguana Trail, Brampton, ON', time: '09:40 AM' },
  { label: '50 Iguana Trail, Brampton, ON', time: '09:55 AM' },
];

const STOPS_6: Ride['stops'] = [
  { label: '9 Iguana Trail, Brampton, ON', time: '09:10 AM' },
  { label: '10 Iguana Trail, Brampton, ON', time: '09:15 AM' },
  { label: '20 Iguana Trail, Brampton, ON', time: '09:25 AM' },
  { label: '30 Iguana Trail, Brampton, ON', time: '09:33 AM' },
  { label: '40 Iguana Trail, Brampton, ON', time: '09:45 AM' },
  { label: '50 Iguana Trail, Brampton, ON', time: '09:55 AM' },
];

// Cancelled rides ke multi-stop (driver-cancel) labels
const CANCEL_STOPS_3: Ride['stops'] = [
  { label: '9 Iguana Trail, Brampton, ON' },
  { label: '10 Iguana Trail, Brampton, ON' },
  { label: '20 Iguana Trail, Brampton, ON' },
  { label: '12258 Coleraine Dr, Bolton, ON' },
];

const CANCEL_STOPS_5: Ride['stops'] = [
  { label: '9 Iguana Trail, Brampton, ON' },
  { label: '10 Iguana Trail, Brampton, ON' },
  { label: '20 Iguana Trail, Brampton, ON' },
  { label: '30 Iguana Trail, Brampton, ON' },
  { label: '40 Iguana Trail, Brampton, ON' },
  { label: '12258 Coleraine Dr, Bolton, ON' },
];

export const RIDES_FIXTURE: Ride[] = [
  // ======================= COMPLETED (Nov 2026) =======================

  // 1. Sharing Assured (3 passengers)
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

  // 2. Sharing Saver (2 passengers)
  {
    id: 'BID-00006',
    status: 'Complete',
    date: 'Nov 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Sharing Saver',
    passengersCount: 2,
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

  // 3. MieWeek (paid via Mie Wallet)
  {
    id: 'BID-00007',
    status: 'Complete',
    date: 'Nov 2026',
    rideCategory: 'MieWeek',
    rideType: 'Mie Sharing Assured',
    passengersCount: 2,
    scheduledPickup: '10 Nov 2026 • 09:40 PM',
    rideDuration: '45 Min • 20 Km',
    paidVia: 'Mie Wallet',
    transactionId: TXN,
    ...LOC,
    timeline: TIMELINE,
    fare: FARE_25,
    ...PAX,
    ...DRIVER,
    statusColor: GREEN,
  },

  // 4. Corporate (no payment breakdown, drop-off by)
  {
    id: 'BID-00008',
    status: 'Complete',
    date: 'Nov 2026',
    rideCategory: 'Corporate',
    rideType: 'Mie Sharing Assured',
    isCorporate: true,
    dropoffBy: '10 Nov 2026(10:05 PM)',
    scheduledDropoff: '10 Nov 2026 • 09:40 PM',
    rideDuration: '45 Min • 20 Km',
    paidVia: 'MIE Technologies Pvt. Ltd.',
    payerName: 'MIE Technologies Pvt. Ltd.',
    ...LOC,
    timeline: TIMELINE,
    fare: FARE_25,
    ...PAX,
    ...DRIVER,
    statusColor: GREEN,
  },

  // 5. Special Deals (Chauphara Sahib Rides 50% off)
  {
    id: 'BID-00009',
    status: 'Complete',
    date: 'Nov 2026',
    rideCategory: 'Special Deals',
    rideType: 'Mie Sharing Assured',
    deal: { label: 'Chauphara Sahib Rides', percent: 50 },
    passengersCount: 2,
    scheduledPickup: '10 Nov 2026 • 09:40 PM',
    rideDuration: '45 Min • 20 Km',
    paidVia: 'Apple Pay',
    transactionId: TXN,
    ...LOC,
    timeline: TIMELINE,
    fare: { baseFare: 50, waitingCharges: 0, discounts: 25, hst: 0, total: 25 },
    ...PAX,
    ...DRIVER,
    statusColor: GREEN,
  },

  // 6. Personal Saver - 4 seater
  {
    id: 'BID-00010',
    status: 'Complete',
    date: 'Nov 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Personal Saver',
    vehicleSize: '4 Seater',
    passengersCount: 2,
    scheduledPickup: '10 Nov 2026 • 09:40 PM',
    rideDuration: '45 Min • 20 Km',
    paidVia: 'Apple Pay',
    transactionId: TXN,
    ...LOC,
    timeline: TIMELINE,
    fare: FARE_50,
    ...PAX,
    ...DRIVER,
    statusColor: GREEN,
  },

  // 7. Personal Express - 6 seater
  {
    id: 'BID-00011',
    status: 'Complete',
    date: 'Nov 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Personal Express',
    vehicleSize: '6 Seater',
    passengersCount: 2,
    scheduledPickup: '10 Nov 2026 • 09:40 PM',
    rideDuration: '45 Min • 20 Km',
    paidVia: 'Apple Pay',
    transactionId: TXN,
    ...LOC,
    timeline: TIMELINE,
    fare: FARE_50,
    ...PAX,
    ...DRIVER,
    statusColor: GREEN,
  },

  // 8. Multi-Stop - Personal Saver (4-Seater)
  {
    id: 'BID-00012',
    status: 'Complete',
    date: 'Nov 2026',
    rideCategory: 'Multi-Stop',
    rideType: 'Mie Personal Saver',
    vehicleSize: '4-Seater',
    stops: STOPS_4,
    rideDuration: '45 Min • 20 Km',
    paidVia: 'Apple Pay',
    transactionId: TXN,
    ...LOC,
    fare: FARE_50,
    ...PAX,
    ...DRIVER,
    statusColor: GREEN,
  },

  // 9. Multi-Stop - Personal Express (6-Seater)
  {
    id: 'BID-00013',
    status: 'Complete',
    date: 'Nov 2026',
    rideCategory: 'Multi-Stop',
    rideType: 'Mie Personal Express',
    vehicleSize: '6-Seater',
    stops: STOPS_6,
    rideDuration: '45 Min • 20 Km',
    paidVia: 'Apple Pay',
    transactionId: TXN,
    ...LOC,
    fare: FARE_50,
    ...PAX,
    ...DRIVER,
    statusColor: GREEN,
  },

  // 10. Mie Premium (route card me footer + badge nahi)
  {
    id: 'BID-00014',
    status: 'Complete',
    date: 'Nov 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Premium',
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

  // ===================== REFUNDED / NO-SHOW (Oct 2026) =====================

  // 11. Refunded
  {
    id: 'BID-00015',
    status: 'Refunded',
    date: 'Oct 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Sharing Saver',
    passengersCount: 2,
    scheduledPickup: '28 Oct 2026 • 09:40 AM',
    rideDuration: '45 Min • 20 Km',
    paidVia: 'Apple Pay',
    transactionId: TXN,
    ...LOC,
    timeline: TIMELINE,
    fare: { baseFare: 20, waitingCharges: 0, discounts: 0, hst: 0, total: 20 },
    ...PAX,
    ...DRIVER,
    statusColor: BLUE,
  },

  // 12. No-show
  {
    id: 'BID-00016',
    status: 'No-show',
    date: 'Oct 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Premium',
    scheduledPickup: '27 Oct 2026 • 09:40 AM',
    rideDuration: '45 Min • 20 Km',
    paidVia: 'Apple Pay',
    transactionId: TXN,
    ...LOC,
    timeline: TIMELINE,
    fare: { baseFare: 30, waitingCharges: 0, discounts: 0, hst: 0, total: 30 },
    ...PAX,
    ...DRIVER,
    statusColor: YELLOW,
  },

  // ======================= CANCELLED BY USER =======================

  // 13. User cancel — driver on the way, partial refund ($5 fee)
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

  // 14. User cancel — driver arrived, no refund
  {
    id: 'BID-00018',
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
      timeStatus: 'arrived',
      arrivedTime: '01:55 PM',
      cancelledAtTime: '01:58 PM',
      cancellationFee: 25,
      refundAmount: 0,
      refundStatus: 'Refund not eligible',
      message: 'This cancellation is not eligible for a refund.',
    },
    statusColor: RED,
  },

  // 15. User cancel — no driver assigned, full refund (driver card nahi)
  {
    id: 'BID-00019',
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
    fare: FARE_25,
    cancellation: {
      cancelledBy: 'User',
      time: '2:00 PM',
      timeStatus: 'not_assigned',
      cancellationFee: 0,
      refundAmount: 25,
      refundMethod: 'Apple Pay',
      refundStatus: 'Full refund issued',
      refundId: TXN,
      message: 'Your refund has been returned to your original payment method.',
    },
    statusColor: RED,
  },

  // 16. User cancel — Personal Express 6-Seater, on the way, partial
  {
    id: 'BID-00020',
    status: 'Cancelled',
    date: '22 Oct 2026',
    cancelledDate: '22 Oct 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Personal Express',
    vehicleSize: '6-Seater',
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

  // ======================= CANCELLED BY ADMIN =======================

  // 17. Admin — group not completed (payment hold released)
  {
    id: 'BID-00021',
    status: 'Cancelled',
    date: '22 Oct 2026',
    cancelledDate: '22 Oct 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Sharing Saver',
    scheduledPickup: '22 Oct 2026 • 2:00 PM',
    paidVia: 'Apple Pay',
    ...LOC,
    ...PAX,
    fare: FARE_25,
    cancellation: {
      cancelledBy: 'Admin',
      time: '2:00 PM',
      timeStatus: 'not_assigned',
      groupNotCompleted: {
        joined: 2,
        required: 3,
        message: 'Your Sharing Saver ride was cancelled because the minimum of 3 riders wasn’t reached',
      },
      paymentMode: 'authorisation',
      cancellationFee: 0,
      refundAmount: 0,
      authorisationStatus: 'Released',
      authorisationId: 'AUTH-001246',
      message: 'Your payment hold has been released. Your bank may take some time to remove it from your account.',
    },
    statusColor: RED,
  },

  // 18. Admin — Assured ride cancelled (refund + compensation)
  {
    id: 'BID-00022',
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
    fare: FARE_25,
    cancellation: {
      cancelledBy: 'Admin',
      time: '2:00 PM',
      timeStatus: 'not_assigned',
      infoMessage:
        'We’re sorry your Assured ride was cancelled. Your payment has been refunded, and an equal amount has been added to your Mie Wallet as compensation.',
      cancellationFee: 0,
      refundAmount: 25,
      compensation: 25,
      refundMethod: 'Apple Pay',
      refundStatus: 'Refunded',
      refundId: 'REF-849302',
      creditedTo: 'Mie Wallet',
      creditStatus: 'Added',
      authorisationId: 'AUTH-001246',
      message: 'Your $25.00 refund has been returned to your original payment method. Your $25.00 compensation is available in your Mie Wallet for future rides.',
    },
    statusColor: RED,
  },

  // 19. Admin — driver not found, full refund
  {
    id: 'BID-00023',
    status: 'Cancelled',
    date: '22 Oct 2026',
    cancelledDate: '22 Oct 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Personal Express',
    vehicleSize: '6-Seater',
    scheduledPickup: '22 Oct 2026 • 2:00 PM',
    paidVia: 'Apple Pay',
    ...LOC,
    ...PAX,
    ...DRIVER,
    fare: FARE_25,
    cancellation: {
      cancelledBy: 'System',
      time: '2:00 PM',
      infoMessage: 'We’re sorry, we couldn’t find a driver to accept your ride, so your booking was cancelled',
      cancellationFee: 0,
      refundAmount: 25,
      refundMethod: 'Apple Pay',
      refundStatus: 'Full refund issued',
      refundId: TXN,
      message: 'Your refund has been returned to your original payment method.',
    },
    statusColor: RED,
  },

  // ======================= CANCELLED BY DRIVER =======================

  // 20. Driver cancel — full refund to Apple Pay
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

  // 21. Driver cancel — refund to Mie Wallet
  {
    id: 'BID-00025',
    status: 'Cancelled',
    date: '22 Oct 2026',
    cancelledDate: '22 Oct 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Sharing Saver',
    passengersCount: 3,
    scheduledPickup: '22 Oct 2026 • 2:00 PM',
    paidVia: 'Mie Wallet',
    ...LOC,
    ...PAX,
    ...DRIVER,
    fare: FARE_25,
    cancellation: {
      cancelledBy: 'Driver',
      time: '2:00 PM',
      timeStatus: 'on_the_way',
      infoMessage: 'Your driver cancelled the ride. Your payment has been returned to your Mie Wallet.',
      cancellationFee: 0,
      refundAmount: 25,
      refundMethod: 'Mie Wallet',
      refundStatus: 'Full refund issued',
      refundId: TXN,
      message: 'Your refund is available in your Mie Wallet for future rides.',
    },
    statusColor: RED,
  },

  // 22. Driver cancel — user no-show at pickup, no refund
  {
    id: 'BID-00026',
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
      timeStatus: 'arrived',
      infoMessage: 'Your driver cancelled the ride because you weren’t at the pickup location within the waiting period.',
      cancellationFee: 25,
      refundAmount: 0,
      refundStatus: 'Refund not eligible',
      message: 'Your full payment has been applied to the no-show cancellation fee. No refund is due.',
    },
    statusColor: RED,
  },

  // 23. Driver cancel — Personal Saver 4-Seater (Apple Pay)
  {
    id: 'BID-00027',
    status: 'Cancelled',
    date: '22 Oct 2026',
    cancelledDate: '22 Oct 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Personal Saver',
    vehicleSize: '4-Seater',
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

  // 24. Driver cancel — Personal Express 6-Seater (Mie Wallet)
  {
    id: 'BID-00028',
    status: 'Cancelled',
    date: '22 Oct 2026',
    cancelledDate: '22 Oct 2026',
    rideCategory: 'Standard',
    rideType: 'Mie Personal Express',
    vehicleSize: '6-Seater',
    scheduledPickup: '22 Oct 2026 • 2:00 PM',
    paidVia: 'Mie Wallet',
    ...LOC,
    ...PAX,
    ...DRIVER,
    fare: FARE_25,
    cancellation: {
      cancelledBy: 'Driver',
      time: '2:00 PM',
      timeStatus: 'on_the_way',
      infoMessage: 'Your driver cancelled the ride. Your payment has been returned to your Mie Wallet.',
      cancellationFee: 0,
      refundAmount: 25,
      refundMethod: 'Mie Wallet',
      refundStatus: 'Full refund issued',
      refundId: TXN,
      message: 'Your refund is available in your Mie Wallet for future rides.',
    },
    statusColor: RED,
  },

  // 25. Driver cancel — Multi-Stop, Saver Express 4-Seater (Apple Pay)
  {
    id: 'BID-00029',
    status: 'Cancelled',
    date: '22 Oct 2026',
    cancelledDate: '22 Oct 2026',
    rideCategory: 'Multi-Stop',
    rideType: 'Mie Saver Express',
    vehicleSize: '4-Seater',
    stops: CANCEL_STOPS_3,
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

  // 26. Driver cancel — Multi-Stop Personal Express 6-Seater (Mie Wallet)
  {
    id: 'BID-00030',
    status: 'Cancelled',
    date: '22 Oct 2026',
    cancelledDate: '22 Oct 2026',
    rideCategory: 'Multi-Stop',
    rideType: 'Mie Personal Express',
    vehicleSize: '6-Seater',
    stops: CANCEL_STOPS_5,
    paidVia: 'Mie Wallet',
    ...LOC,
    ...PAX,
    ...DRIVER,
    fare: FARE_25,
    cancellation: {
      cancelledBy: 'Driver',
      time: '2:00 PM',
      timeStatus: 'on_the_way',
      infoMessage: 'Your driver cancelled the ride. Your payment has been returned to your Mie Wallet.',
      cancellationFee: 0,
      refundAmount: 25,
      refundMethod: 'Mie Wallet',
      refundStatus: 'Full refund issued',
      refundId: TXN,
      message: 'Your refund is available in your Mie Wallet for future rides.',
    },
    statusColor: RED,
  },

  // 27. Driver cancel — Multi-Stop Personal Saver, no-show, no refund
  {
    id: 'BID-00031',
    status: 'Cancelled',
    date: '22 Oct 2026',
    cancelledDate: '22 Oct 2026',
    rideCategory: 'Multi-Stop',
    rideType: 'Mie Personal Saver',
    vehicleSize: '4-Seater',
    stops: CANCEL_STOPS_3.slice(0, 3),
    paidVia: 'Apple Pay',
    ...LOC,
    ...PAX,
    ...DRIVER,
    fare: FARE_25,
    cancellation: {
      cancelledBy: 'Driver',
      time: '2:00 PM',
      timeStatus: 'arrived',
      infoMessage: 'Your driver cancelled the ride because you weren’t at the pickup location within the waiting period.',
      cancellationFee: 25,
      refundAmount: 0,
      refundStatus: 'Refund not eligible',
      message: 'Your full payment has been applied to the no-show cancellation fee. No refund is due.',
    },
    statusColor: RED,
  },
];