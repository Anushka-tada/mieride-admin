

// // src/mocks/fixtures/driver-settings.ts
// import type { DriverSettings } from '@/types/driver-settings.types';

// export const DRIVER_SETTINGS_FIXTURE: DriverSettings = {
//   payRules: [
//     {
//       id: '1',
//       rideGroup: 'Sharing',
//       payRule: 'fare_percentage',
//       rate: 15, // Rate UI me nahi dikh raha par data me rehna chahiye
//       minimumPay: 15,
//     },
//     {
//       id: '2',
//       rideGroup: 'Personal • 4-Seater',
//       payRule: 'per_kilometre',
//       rate: 20,
//       minimumPay: 20,
//     },
//     {
//       id: '3',
//       rideGroup: 'Personal • 6-Seater',
//       payRule: 'fare_percentage',
//       rate: 15,
//       minimumPay: 15,
//     },
//     {
//       id: '4',
//       rideGroup: 'Premium',
//       payRule: 'per_kilometre',
//       rate: 20,
//       minimumPay: 20,
//     },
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
//      instantAvailabilityRequired: true, 
//   scheduledAvailabilityRequired: true, 
//     autoReassign: true,
//     reassignmentAttempts: 4,
//     afterFailedAttempts: 'post_to_ride_board',
//      retryDelaySeconds: 10,
//     keepOnRideBoardMinutes: 120,
//     autoRepost: true,
//     repostAttempts: 3,
//     afterBoardExpiry: 'auto_assign',
//     repostIntervalMinutes: 30,
//   },
//   // Naye fields jo UI Image me the (Ye pehle se 4 rows the, toh ye sahi hain)
//   instantRates: [
//     { id: '1', rideGroup: 'Sharing', silver: 70, gold: 75, platinum: 80, diamond: 85 },
//     { id: '2', rideGroup: 'Personal • 4-Seater', silver: 80, gold: 90, platinum: 110, diamond: 120 },
//     { id: '3', rideGroup: 'Personal • 6-Seater', silver: 90, gold: 110, platinum: 120, diamond: 130 },
//     { id: '4', rideGroup: 'Premium', silver: 110, gold: 120, platinum: 130, diamond: 140 },
//   ],
//   rideBoardRates: [
//     { id: '1', rideGroup: 'Sharing', silver: 70, gold: 75, platinum: 80, diamond: 85 },
//     { id: '2', rideGroup: 'Personal • 4-Seater', silver: 80, gold: 90, platinum: 110, diamond: 120 },
//     { id: '3', rideGroup: 'Personal • 6-Seater', silver: 90, gold: 110, platinum: 120, diamond: 130 },
//     { id: '4', rideGroup: 'Premium', silver: 110, gold: 120, platinum: 130, diamond: 140 },
//   ],
//   notifyDriverRouteChanges: false,
// };



// src/mocks/fixtures/driver-settings.ts
// src/mocks/fixtures/driver-settings.ts
import type { DriverSettings } from '@/types/driver-settings.types';

/**
 * The design's own figures, so the mocked screen is the screen the kit draws.
 *
 * FOUR RIDE GROUPS, which is what the live catalogue produces: both Sharing types are one row,
 * Saver and Express at the same seat count are one row, and Premium is its own. The ids are the
 * derived group keys the server sends and a Publish sends back.
 *
 * The rates follow each row's pay rule — 70/75/80/85 as PERCENTAGES where Sharing is on Fare
 * Percentage, 0.80/0.90/1.10/1.20 as DOLLARS PER KILOMETRE where Personal • 4-Seater is on Per
 * Kilometre. Only the Silver column is paid from; the rest are stored and nothing reads them.
 */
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
    { id: 1, name: 'Silver' },
    { id: 2, name: 'Gold' },
    { id: 3, name: 'Platinum' },
    { id: 4, name: 'Diamond' },
  ],
  instantRates: [
    { id: 'sharing', rideGroup: 'Sharing', rates: { 1: 70, 2: 75, 3: 80, 4: 85 } },
    { id: 'personal_4', rideGroup: 'Personal • 4-Seater', rates: { 1: 0.8, 2: 0.9, 3: 1.1, 4: 1.2 } },
    { id: 'personal_6', rideGroup: 'Personal • 6-Seater', rates: { 1: 75, 2: 80, 3: 85, 4: 90 } },
    // Premium has no figures yet: an empty cell falls back to the pay rule, and the grid must
    // draw that as empty rather than as a rate of zero.
    { id: 'premium', rideGroup: 'Premium', rates: { 1: null, 2: null, 3: null, 4: null } },
  ],
  rideBoardRates: [
    { id: 'sharing', rideGroup: 'Sharing', rates: { 1: 65, 2: 70, 3: 75, 4: 80 } },
    { id: 'personal_4', rideGroup: 'Personal • 4-Seater', rates: { 1: 0.75, 2: 0.85, 3: 1.05, 4: 1.15 } },
    { id: 'personal_6', rideGroup: 'Personal • 6-Seater', rates: { 1: 70, 2: 75, 3: 80, 4: 85 } },
    { id: 'premium', rideGroup: 'Premium', rates: { 1: null, 2: null, 3: null, 4: null } },
  ],
};
