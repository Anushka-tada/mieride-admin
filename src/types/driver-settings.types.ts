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

/**
 * One row of Driver Pay Rules — one per RIDE GROUP.
 *
 * Sharing, Personal • 4-Seater, Personal • 6-Seater, Premium. The server derives these from the
 * ride catalogue (`is_shared`, then `is_premium`, then `seats`), so a new seat count adds a row
 * without a release and the client never builds the list itself.
 *
 * NO RATE. The card sets the pay METHOD and the floor; the figure is a cell of the Instant Rate
 * and Ride Board Rate grids below it, per driver level and per channel.
 */
export interface DriverPayRule {
  /** `sharing` | `personal_4` | `personal_6` | `premium` — what a Publish sends back. */
  id: string;
  /** `Personal • 4-Seater` — the Ride Group column. */
  rideGroup: string;
  payRule: PayRule;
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

/**
 * One column of both rate grids.
 *
 * FROM THE SERVER, NOT A CONSTANT HERE. The ids are rows of `driver_levels`; hard-coding 1 to 4
 * writes every rate against whatever happens to hold those ids, which is only Silver to Diamond
 * on a database nobody has edited by hand.
 */
export interface DriverLevel {
  id: number;
  /** `Silver` — what the column header prints, and what tints it. */
  name: string;
}

/** One row of a rate grid: a ride group, and its figure at each level. */
export interface RideRate {
  /** The ride group key, matching the pay rule's `id`. */
  id: string;
  rideGroup: string;
  /** Keyed by driver level id. Null is an empty cell, which is NOT a rate of zero. */
  rates: Record<number, number | null>;
}

export interface DriverSettings {
  payRules: DriverPayRule[];
  payout: PayoutSchedule;
  assignment: AssignmentRules;
  /** The grids' columns, lowest rung first. Silver is the one every driver is paid at. */
  levels: DriverLevel[];
  instantRates: RideRate[];
  rideBoardRates: RideRate[];
}