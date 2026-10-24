// export type PayRule = 'fare_percentage' | 'per_kilometre';
// export type PayoutCycle = 'daily' | 'weekly' | 'fortnightly' | 'monthly';
// export type PayoutDay =
//   | 'monday' | 'tuesday' | 'wednesday' | 'thursday'
//   | 'friday' | 'saturday' | 'sunday';
// export type InstantMethod =
//   | 'direct_offer' | 'sequential_offer' | 'broadcast_offer' | 'manual';
// export type ScheduledMethod =
//   | 'ride_board' | 'direct_offer' | 'auto_assign' | 'manual';
// export type FailedAttemptAction =
//   | 'move_to_manual' | 'post_to_ride_board' | 'increase_pay_and_retry';

// export interface DriverPayRule {
//   id: string;
//   rideGroup: string;
//   payRule: PayRule;
//   rate: number;
//   minimumPay: number;
// }

// export interface PayoutSchedule {
//   payoutCycle: PayoutCycle | '';
//   payoutDay: PayoutDay | '';
//   quickWithdraw: boolean;
//   minimumWithdraw: number;
//   maximumWithdraw: number;
//   withdrawalFee: number;
//   requestsPerDay: number;
// }

// export interface AssignmentRules {
//   instantMethod: InstantMethod | '';
//   scheduledMethod: ScheduledMethod | '';
//   reconfirmationMinutes: number | null;
//   confirmationLimitMinutes: number | null;
//   offerResponseSeconds: number | null;
//    instantAvailabilityRequired: boolean;
//   scheduledAvailabilityRequired: boolean;
//   autoReassign: boolean;
//   reassignmentAttempts: number;
//   afterFailedAttempts: FailedAttemptAction | '';
  

//   retryDelaySeconds: number | null;
//   keepOnRideBoardMinutes: number | null;
//   autoRepost: boolean;
//   repostAttempts: number | null;
//   afterBoardExpiry: string;
//   repostIntervalMinutes: number | null;
// }

// // export interface DriverSettings {
// //   payRules: DriverPayRule[];
// //   payout: PayoutSchedule;
// //   assignment: AssignmentRules;
// // }

// // Add new interface for rates
// export interface DriverLevelRates {
//   silver: number;
//   gold: number;
//   platinum: number;
//   diamond: number;
// }

// export interface RideRate extends DriverLevelRates {
//   id: string;
//   rideGroup: string;
// }

// export interface DriverSettings {
//   payRules: DriverPayRule[];
//   payout: PayoutSchedule;
//   assignment: AssignmentRules;
//   instantRates: RideRate[];      // NEW
//   rideBoardRates: RideRate[];    // NEW
//   notifyDriverRouteChanges: boolean; // NEW
// }

export type PayRule = 'fare_percentage' | 'per_kilometre';
export type PayoutCycle = 'daily' | 'weekly' | 'fortnightly' | 'monthly';
export type PayoutDay =
  | 'monday' | 'tuesday' | 'wednesday' | 'thursday'
  | 'friday' | 'saturday' | 'sunday';
export type InstantMethod =
  | 'direct_offer' | 'sequential_offer' | 'broadcast_offer' | 'manual';
export type ScheduledMethod =
  | 'ride_board' | 'direct_offer' | 'auto_assign' | 'manual';
export type FailedAttemptAction =
  | 'move_to_manual' | 'post_to_ride_board' | 'increase_pay_and_retry';

export interface DriverPayRule {
  id: string;
  rideGroup: string;
  payRule: PayRule;
  rate: number;
  minimumPay: number;
}

export interface PayoutSchedule {
  payoutCycle: PayoutCycle | '';
  payoutDay: PayoutDay | '';
  quickWithdraw: boolean;
  minimumWithdraw: number | null; // Null allowed
  maximumWithdraw: number | null; // Null allowed
  withdrawalFee: number | null;   // Null allowed
  requestsPerDay: number | null;  // Null allowed
}

export interface AssignmentRules {
  instantMethod: InstantMethod | '';
  scheduledMethod: ScheduledMethod | '';
  reconfirmationMinutes: number | null;
  confirmationLimitMinutes: number | null;
  offerResponseSeconds: number | null;
  
  instantAvailabilityRequired: boolean;
  scheduledAvailabilityRequired: boolean;
  
  autoReassign: boolean;
  reassignmentAttempts: number;
  afterFailedAttempts: FailedAttemptAction | '';
  retryDelaySeconds: number | null;
  keepOnRideBoardMinutes: number | null;
  autoRepost: boolean;
  repostAttempts: number | null;
  afterBoardExpiry: string;
  repostIntervalMinutes: number | null;
  
  notifyDriverRouteChanges: boolean; // 👈 PDF ke hisaab se yahan aaya
}

export interface DriverLevelRates {
  silver: number;
  gold: number;
  platinum: number;
  diamond: number;
}

export interface RideRate extends DriverLevelRates {
  id: string;
  rideGroup: string;
}

export interface DriverSettings {
  payRules: DriverPayRule[];
  payout: PayoutSchedule;
  assignment: AssignmentRules;
  instantRates: RideRate[];
  rideBoardRates: RideRate[];
}