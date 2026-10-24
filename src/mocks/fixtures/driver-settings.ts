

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

export const DRIVER_SETTINGS_FIXTURE: DriverSettings = {
  payRules: [
    {
      id: '1',
      rideGroup: 'Sharing',
      payRule: 'fare_percentage',
      rate: 15,
      minimumPay: 15,
    },
    {
      id: '2',
      rideGroup: 'Personal • 4-Seater',
      payRule: 'per_kilometre',
      rate: 20,
      minimumPay: 20,
    },
    {
      id: '3',
      rideGroup: 'Personal • 6-Seater',
      payRule: 'fare_percentage',
      rate: 15,
      minimumPay: 15,
    },
    {
      id: '4',
      rideGroup: 'Premium',
      payRule: 'per_kilometre',
      rate: 20,
      minimumPay: 20,
    },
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
    notifyDriverRouteChanges: false, // 👈 Yahan move kiya
  },
  instantRates: [
    { id: '1', rideGroup: 'Sharing', silver: 70, gold: 75, platinum: 80, diamond: 85 },
    { id: '2', rideGroup: 'Personal • 4-Seater', silver: 80, gold: 90, platinum: 110, diamond: 120 },
    { id: '3', rideGroup: 'Personal • 6-Seater', silver: 90, gold: 110, platinum: 120, diamond: 130 },
    { id: '4', rideGroup: 'Premium', silver: 110, gold: 120, platinum: 130, diamond: 140 },
  ],
  rideBoardRates: [
    { id: '1', rideGroup: 'Sharing', silver: 70, gold: 75, platinum: 80, diamond: 85 },
    { id: '2', rideGroup: 'Personal • 4-Seater', silver: 80, gold: 90, platinum: 110, diamond: 120 },
    { id: '3', rideGroup: 'Personal • 6-Seater', silver: 90, gold: 110, platinum: 120, diamond: 130 },
    { id: '4', rideGroup: 'Premium', silver: 110, gold: 120, platinum: 130, diamond: 140 },
  ],
};