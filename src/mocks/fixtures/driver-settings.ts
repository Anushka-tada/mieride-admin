
// // src/mocks/fixtures/driver-settings.ts
// import type { DriverSettings } from '@/types/driver-settings.types';

// /**
//  * The design's own figures, so the mocked screen is the screen the kit draws.
//  *
//  * FOUR RIDE GROUPS, which is what the live catalogue produces: both Sharing types are one row,
//  * Saver and Express at the same seat count are one row, and Premium is its own. The ids are the
//  * derived group keys the server sends and a Publish sends back.
//  *
//  * The rates follow each row's pay rule — 70/75/80/85 as PERCENTAGES where Sharing is on Fare
//  * Percentage, 0.80/0.90/1.10/1.20 as DOLLARS PER KILOMETRE where Personal • 4-Seater is on Per
//  * Kilometre. Only the Silver column is paid from; the rest are stored and nothing reads them.
//  */
// export const DRIVER_SETTINGS_FIXTURE: DriverSettings = {
//   payRules: [
//     { id: 'sharing', rideGroup: 'Sharing', payRule: 'fare_percentage', minimumPay: 15 },
//     { id: 'personal_4', rideGroup: 'Personal • 4-Seater', payRule: 'per_kilometre', minimumPay: 20 },
//     { id: 'personal_6', rideGroup: 'Personal • 6-Seater', payRule: 'fare_percentage', minimumPay: 15 },
//     { id: 'premium', rideGroup: 'Premium', payRule: 'per_kilometre', minimumPay: 20 },
//   ],
//   payout: {
//     payoutCycle: 'weekly',
//     payoutDay: 'monday',
//     quickWithdraw: true,
//     minimumWithdraw: 25,
//     maximumWithdraw: 500,
//     withdrawalFee: 12.5,
//     requestsPerDay: 2,
//   },
//   assignment: {
//     instantMethod: 'manual',
//     scheduledMethod: 'manual',
//     reconfirmationMinutes: null,
//     confirmationLimitMinutes: null,
//     offerResponseSeconds: null,
//     instantAvailabilityRequired: true,
//     scheduledAvailabilityRequired: true,
//     autoReassign: true,
//     reassignmentAttempts: 4,
//     afterFailedAttempts: 'post_to_ride_board',
//     retryDelaySeconds: 10,
//     keepOnRideBoardMinutes: 120,
//     autoRepost: true,
//     repostAttempts: 3,
//     afterBoardExpiry: 'auto_assign',
//     repostIntervalMinutes: 30,
//     notifyDriverRouteChanges: false,
//   },
//   levels: [
//     { id: 1, name: 'Silver' },
//     { id: 2, name: 'Gold' },
//     { id: 3, name: 'Platinum' },
//     { id: 4, name: 'Diamond' },
//   ],
//   instantRates: [
//     { id: 'sharing', rideGroup: 'Sharing', rates: { 1: 70, 2: 75, 3: 80, 4: 85 } },
//     { id: 'personal_4', rideGroup: 'Personal • 4-Seater', rates: { 1: 0.8, 2: 0.9, 3: 1.1, 4: 1.2 } },
//     { id: 'personal_6', rideGroup: 'Personal • 6-Seater', rates: { 1: 75, 2: 80, 3: 85, 4: 90 } },
//     // Premium has no figures yet: an empty cell falls back to the pay rule, and the grid must
//     // draw that as empty rather than as a rate of zero.
//     { id: 'premium', rideGroup: 'Premium', rates: { 1: null, 2: null, 3: null, 4: null } },
//   ],
//   rideBoardRates: [
//     { id: 'sharing', rideGroup: 'Sharing', rates: { 1: 65, 2: 70, 3: 75, 4: 80 } },
//     { id: 'personal_4', rideGroup: 'Personal • 4-Seater', rates: { 1: 0.75, 2: 0.85, 3: 1.05, 4: 1.15 } },
//     { id: 'personal_6', rideGroup: 'Personal • 6-Seater', rates: { 1: 70, 2: 75, 3: 80, 4: 85 } },
//     { id: 'premium', rideGroup: 'Premium', rates: { 1: null, 2: null, 3: null, 4: null } },
//   ],

//     levelPolicy: {
//     reviewSchedule: {
//       reviewFrequency: 'monthly',
//       performancePeriod: 'previous_30',
//       nextReviewDate: '2026-12-16',
//       approvalMethod: 'automatic_with_review',
//     },
//     calculationRules: {
//       minimumEligibleRides: 20,
//       minimumRatedRides: 10,
//       onTimeGracePeriodMinutes: 5,
//       noShowTreatment: 'exclude_verified_no_fault',
//       thirdPartyRides: 'exclude',
//       insufficientActivity: 'keep_current',
//       complainAssignedRides: true,
//       excludeSystemError: true,
//       excludeRiderCancellations: true,
//       excludeInvalidRequest: true,
//       excludeAdminCancellations: true,
//       excludeVerifyExternalDelays: true,
//     },
//     upgradeDowngradeRules: {
//       levelChangeEffect: 'next_review_cycle',
//       levelChangeEffectDate: null,
//       downgradeWarningDays: 5,
//       insufficientActivityAction: 'keep_current',
//       manualOverride: true,
//       overrideExpiryRequired: true,
//       overrideReasonRequired: true,
//     },
//     notifications: [
//       { type: 'level_upgrade',       push: true, inApp: true, email: true, whatsapp: true },
//       { type: 'level_downgrade',     push: true, inApp: true, email: true, whatsapp: true },
//       { type: 'performance_warning', push: true, inApp: true, email: true, whatsapp: true },
//     ],
//     // Silver (id=1) is the base rung → NO requirement entries.
//     // Only Gold / Platinum / Diamond appear here.
//     requirements: [
//       { driverLevelId: 2, metric: 'acceptance_rate', threshold: 75 },
//       { driverLevelId: 2, metric: 'completion_rate', threshold: 95 },
//       { driverLevelId: 2, metric: 'on_time_pickup',  threshold: 75 },
//       { driverLevelId: 2, metric: 'rider_rating',    threshold: 4.5 },
//       { driverLevelId: 2, metric: 'rides_completed', threshold: 60 },

//       { driverLevelId: 3, metric: 'acceptance_rate', threshold: 85 },
//       { driverLevelId: 3, metric: 'completion_rate', threshold: 95 },
//       { driverLevelId: 3, metric: 'on_time_pickup',  threshold: 85 },
//       { driverLevelId: 3, metric: 'rider_rating',    threshold: 4.7 },
//       { driverLevelId: 3, metric: 'rides_completed', threshold: 80 },

//       { driverLevelId: 4, metric: 'acceptance_rate', threshold: 92 },
//       { driverLevelId: 4, metric: 'completion_rate', threshold: 98 },
//       { driverLevelId: 4, metric: 'on_time_pickup',  threshold: 92 },
//       { driverLevelId: 4, metric: 'rider_rating',    threshold: 4.85 },
//       { driverLevelId: 4, metric: 'rides_completed', threshold: 100 },
//     ],
//   },
// };



import type { DriverSettings } from '@/types/driver-settings.types';

export const DRIVER_SETTINGS_FIXTURE: DriverSettings = {
  payRules: [
    { id: 'sharing', rideGroup: 'Sharing', payRule: 'fare_percentage', minimumPay: 15 },
    { id: 'personal_4', rideGroup: 'Personal • 4-Seater', payRule: 'per_kilometre', minimumPay: 20 },
    { id: 'personal_6', rideGroup: 'Personal • 6-Seater', payRule: 'fare_percentage', minimumPay: 15 },
    { id: 'premium', rideGroup: 'Premium', payRule: 'per_kilometre', minimumPay: 20 },
  ],
  payout: {
    payoutCycle: 'weekly',
    payoutDay: 'monday',
    quickWithdraw: true,
    minimumWithdraw: 25,
    maximumWithdraw: 500,
    withdrawalFee: 12.5,
    requestsPerDay: 2,
  },
  assignment: {
    instantMethod: 'manual',
    scheduledMethod: 'manual',
    reconfirmationMinutes: null,
    confirmationLimitMinutes: null,
    offerResponseSeconds: null,
    instantAvailabilityRequired: true,
    scheduledAvailabilityRequired: true,
    autoReassign: true,
    reassignmentAttempts: 4,
    afterFailedAttempts: 'post_to_ride_board',
    retryDelaySeconds: 10,
    keepOnRideBoardMinutes: 120,
    autoRepost: true,
    repostAttempts: 3,
    afterBoardExpiry: 'auto_assign',
    repostIntervalMinutes: 30,
    notifyDriverRouteChanges: false,
  },
  levels: [
    { id: 1, name: 'Silver' ,  },
    { id: 2, name: 'Gold' },
    { id: 3, name: 'Platinum' },
    { id: 4, name: 'Diamond' },
  ],
  instantRates: [
    { id: 'sharing', rideGroup: 'Sharing', rates: { 1: 70, 2: 75, 3: 80, 4: 85 } },
    { id: 'personal_4', rideGroup: 'Personal • 4-Seater', rates: { 1: 0.8, 2: 0.9, 3: 1.1, 4: 1.2 } },
    { id: 'personal_6', rideGroup: 'Personal • 6-Seater', rates: { 1: 75, 2: 80, 3: 85, 4: 90 } },
    { id: 'premium', rideGroup: 'Premium', rates: { 1: null, 2: null, 3: null, 4: null } },
  ],
  rideBoardRates: [
    { id: 'sharing', rideGroup: 'Sharing', rates: { 1: 65, 2: 70, 3: 75, 4: 80 } },
    { id: 'personal_4', rideGroup: 'Personal • 4-Seater', rates: { 1: 0.75, 2: 0.85, 3: 1.05, 4: 1.15 } },
    { id: 'personal_6', rideGroup: 'Personal • 6-Seater', rates: { 1: 70, 2: 75, 3: 80, 4: 85 } },
    { id: 'premium', rideGroup: 'Premium', rates: { 1: null, 2: null, 3: null, 4: null } },
  ],
  levelPolicy: {
    reviewSchedule: {
      reviewFrequency: 'monthly',
      performancePeriod: 'previous_30',
      nextReviewDate: '2026-12-16',
      approvalMethod: 'automatic_with_review',
    },
    calculationRules: {
      minimumEligibleRides: 20,
      minimumRatedRides: 10,
      onTimeGracePeriodMinutes: 5,
      noShowTreatment: 'exclude_verified_no_fault',
      thirdPartyRides: 'exclude',
      insufficientActivity: 'keep_current',
      complainAssignedRides: true,
      excludeSystemError: true,
      excludeRiderCancellations: true,
      excludeInvalidRequest: true,
      excludeAdminCancellations: true,
      excludeVerifyExternalDelays: true,
    },
    upgradeDowngradeRules: {
      levelChangeEffect: 'next_review_cycle',
      levelChangeEffectDate: null,
      downgradeWarningDays: 5,
      insufficientActivityAction: 'keep_current',
      manualOverride: true,
      overrideExpiryRequired: true,
      overrideReasonRequired: true,
    },
    notifications: [
      { type: 'level_upgrade', push: true, inApp: true, email: true, whatsapp: true },
      { type: 'level_downgrade', push: true, inApp: true, email: true, whatsapp: true },
      { type: 'performance_warning', push: true, inApp: true, email: true, whatsapp: true },
    ],
    requirements: [
      { driverLevelId: 2, metric: 'acceptance_rate', threshold: 75 },
      { driverLevelId: 2, metric: 'completion_rate', threshold: 95 },
      { driverLevelId: 2, metric: 'on_time_pickup', threshold: 75 },
      { driverLevelId: 2, metric: 'rider_rating', threshold: 4.5 },
      { driverLevelId: 2, metric: 'rides_completed', threshold: 60 },
      { driverLevelId: 3, metric: 'acceptance_rate', threshold: 85 },
      { driverLevelId: 3, metric: 'completion_rate', threshold: 95 },
      { driverLevelId: 3, metric: 'on_time_pickup', threshold: 85 },
      { driverLevelId: 3, metric: 'rider_rating', threshold: 4.7 },
      { driverLevelId: 3, metric: 'rides_completed', threshold: 80 },
      { driverLevelId: 4, metric: 'acceptance_rate', threshold: 92 },
      { driverLevelId: 4, metric: 'completion_rate', threshold: 98 },
      { driverLevelId: 4, metric: 'on_time_pickup', threshold: 92 },
      { driverLevelId: 4, metric: 'rider_rating', threshold: 4.85 },
      { driverLevelId: 4, metric: 'rides_completed', threshold: 100 },
    ],
  },
};