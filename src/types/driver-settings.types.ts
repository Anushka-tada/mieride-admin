// // src/types/driver-settings.types.ts

// // ─────────────────────────── Existing Basic Types ───────────────────────────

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

// // ─────────────────────────── Driver Levels Types (NEW) ───────────────────────────

// export type ReviewFrequency = 'weekly' | 'every_two_weeks' | 'monthly' | 'quarterly' | 'manual_only';
// export type PerformancePeriod = 'prev_7_days' | 'prev_30_days' | 'prev_60_days' | 'prev_90_days' | 'since_last_review';
// export type ApprovalMethod = 'automatic' | 'auto_with_admin' | 'manual';
// export type NoShowTreatment = 'count_against_driver' | 'exclude_verified' | 'exclude_all' | 'manual_review';
// export type ThirdPartyRides = 'include' | 'include_completed' | 'exclude';
// export type InsufficientActivity = 'keep_current' | 'extend_period' | 'not_enough_data' | 'manual_review';
// export type LevelChangeEffect = 'immediately' | 'next_payout' | 'next_review' | 'custom_date';

// export interface PerformanceRequirementRow {
//   id: string;
//   label: string;
//   /** Keyed by driver level id (e.g., 1, 2, 3, 4). Use null if not enough data. */
//   values: Record<number, string | number | null>; 
// }

// export interface ReviewSchedule {
//   reviewFrequency: ReviewFrequency | '';
//   performancePeriod: PerformancePeriod | '';
//   nextReviewDate: string; // ISO date string or custom format
//   approvalMethod: ApprovalMethod | '';
// }

// export interface CalculationRules {
//   minimumEligibleRides: number | 'custom';
//   customEligibleRides?: number;
//   minimumRatedRides: number | 'custom';
//   customRatedRides?: number;
//   onTimeGracePeriodMinutes: number;
//   noShowTreatment: NoShowTreatment | '';
//   thirdPartyRides: ThirdPartyRides | '';
//   insufficientActivity: InsufficientActivity | '';
  
//   // Switches (Toggles)
//   complainAssignedRides: boolean;
//   excludeSystemError: boolean;
//   excludeRiderCancellations: boolean;
//   excludeInvalidRequest: boolean;
//   excludeAdminCancellations: boolean;
//   excludeVerifyExternalDelays: boolean;
// }

// export interface UpgradeDowngradeRules {
//   levelChangeEffect: LevelChangeEffect | '';
//   customDate?: string;
//   downgradeWarningDays: number;
//   insufficientActivityAction: InsufficientActivity | '';
  
//   // Switches
//   manualOverride: boolean;
//   overrideExpiryRequired: boolean;
//   overrideReasonRequired: boolean;
// }

// export interface NotificationSettings {
//   type: 'level_upgrade' | 'level_downgrade' | 'performance_warning';
//   push: boolean;
//   inApp: boolean;
//   email: boolean;
//   whatsapp: boolean;
// }

// export interface DriverLevelsData {
//   performanceRequirements: PerformanceRequirementRow[];
//   reviewSchedule: ReviewSchedule;
//   calculationRules: CalculationRules;
//   upgradeDowngradeRules: UpgradeDowngradeRules;
//   notifications: NotificationSettings[];
//   notifyDriverAboutRouteChanges: boolean;
// }

// // ─────────────────────────── Existing Pay/Assignment Types ───────────────────────────

// export interface DriverPayRule {
//   id: string;
//   rideGroup: string;
//   payRule: PayRule;
//   minimumPay: number;
// }

// export interface PayoutSchedule {
//   payoutCycle: PayoutCycle | '';
//   payoutDay: PayoutDay | '';
//   quickWithdraw: boolean;
//   minimumWithdraw: number | null;
//   maximumWithdraw: number | null;
//   withdrawalFee: number | null;
//   requestsPerDay: number | null;
// }

// export interface AssignmentRules {
//   instantMethod: InstantMethod | '';
//   scheduledMethod: ScheduledMethod | '';
//   reconfirmationMinutes: number | null;
//   confirmationLimitMinutes: number | null;
//   offerResponseSeconds: number | null;
  
//   instantAvailabilityRequired: boolean;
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
  
//   notifyDriverRouteChanges: boolean; 
// }

// export interface DriverLevel {
//   id: number;
//   name: string;
// }

// export interface RideRate {
//   id: string;
//   rideGroup: string;
//   rates: Record<number, number | null>;
// }

// // ─────────────────────────── Main Driver Settings Interface ───────────────────────────

// export interface DriverSettings {
//   payRules: DriverPayRule[];
//   payout: PayoutSchedule;
//   assignment: AssignmentRules;
//   levels: DriverLevel[];
//   instantRates: RideRate[];
//   rideBoardRates: RideRate[];
  
//   // 👈 Naya section yahan add kiya
//   driverLevels?: DriverLevelsData; 
// }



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

export type PayRule = 'fare_percentage' | 'per_kilometre';

export interface DriverPayRule {
  id: string;
  rideGroup: string;
  payRule: PayRule;
  minimumPay: number;
}

export interface PayoutSchedule {
  payoutCycle: string;
  payoutDay: string;
  quickWithdraw: boolean;
  minimumWithdraw: number | null;
  maximumWithdraw: number | null;
  withdrawalFee: number | null;
  requestsPerDay: number | null;
}

export interface AssignmentRules {
  instantMethod: string;
  scheduledMethod: string;
  reconfirmationMinutes: number | null;
  confirmationLimitMinutes: number | null;
  offerResponseSeconds: number | null;
  instantAvailabilityRequired: boolean;
  scheduledAvailabilityRequired: boolean;
  autoReassign: boolean;
  reassignmentAttempts: number;
  afterFailedAttempts: string;
  retryDelaySeconds: number | null;
  keepOnRideBoardMinutes: number | null;
  autoRepost: boolean;
  repostAttempts: number | null;
  afterBoardExpiry: string;
  repostIntervalMinutes: number | null;
  notifyDriverRouteChanges: boolean;
}

export interface  DriverLevel {
  id: number;
  name: string;
  colorClass?: string; 
}

export interface RideRate {
  id: string;
  rideGroup: string;
  rates: Record<number, number | null>;
}

export type LevelMetric =
  | 'acceptance_rate'
  | 'completion_rate'
  | 'on_time_pickup'
  | 'rider_rating'
  | 'rides_completed';

export interface LevelRequirement {
  driverLevelId: number;
  metric: LevelMetric;
  threshold: number | null;
}

export interface NotificationSettings {
  type: string;
  push: boolean;
  inApp: boolean;
  email: boolean;
  whatsapp: boolean;
}

export interface DriverLevelsData {
  reviewSchedule: {
    reviewFrequency: string;
    performancePeriod: string;
    nextReviewDate: string | null;
    approvalMethod: string;
  };
  calculationRules: {
    minimumEligibleRides: number;
    minimumRatedRides: number;
    onTimeGracePeriodMinutes: number;
    noShowTreatment: string;
    thirdPartyRides: string;
    insufficientActivity: string;
    complainAssignedRides: boolean;
    excludeSystemError: boolean;
    excludeRiderCancellations: boolean;
    excludeInvalidRequest: boolean;
    excludeAdminCancellations: boolean;
    excludeVerifyExternalDelays: boolean;
  };
  upgradeDowngradeRules: {
    levelChangeEffect: string;
    levelChangeEffectDate: string | null;
    downgradeWarningDays: number | null;
    insufficientActivityAction: string;
    manualOverride: boolean;
    overrideExpiryRequired: boolean;
    overrideReasonRequired: boolean;
  };
  notifications: NotificationSettings[];
  requirements: LevelRequirement[];
}

export interface DriverSettings {
  payRules: DriverPayRule[];
  payout: PayoutSchedule;
  assignment: AssignmentRules;
  levels: DriverLevel[];
  instantRates: RideRate[];
  rideBoardRates: RideRate[];
  levelPolicy: DriverLevelsData;
}