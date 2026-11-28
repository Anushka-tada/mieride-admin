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

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  device: 'Android' | 'Apple';
  wallet: string;
  lastAppOpen: string;
  status: 'Active' | 'In-active' | 'Suspended' | 'Blocked';
  avatar?: string;
  gender?: string;
  joinedDate?: string;
  dob?: string;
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
  device?: string;
  page: number;
}


// src/types/directory.types.ts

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