// src/mocks/fixtures/driver-settings.ts
import type { DriverSettings } from '@/types/driver-settings.types';

export const DRIVER_SETTINGS_FIXTURE: DriverSettings = {
  payRules: [
    {
      id: '1',
      rideGroup: 'Mie Sharing Saver',
      payRule: 'fare_percentage',
      rate: 4,
      minimumPay: 20,
    },
    {
      id: '2',
      rideGroup: 'Mie Sharing Assured',
      payRule: 'fare_percentage',
      rate: 0,
      minimumPay: 0,
    },
    {
      id: '3',
      rideGroup: 'Mie Personal Saver 4-Seater',
      payRule: 'fare_percentage',
      rate: 0,
      minimumPay: 0,
    },
    {
      id: '4',
      rideGroup: 'Mie Express Saver 4-Seater',
      payRule: 'fare_percentage',
      rate: 0,
      minimumPay: 0,
    },
    {
      id: '5',
      rideGroup: 'Mie Personal Saver 6-Seater',
      payRule: 'fare_percentage',
      rate: 0,
      minimumPay: 0,
    },
    {
      id: '6',
      rideGroup: 'Mie Express Saver 6-Seater',
      payRule: 'fare_percentage',
      rate: 0,
      minimumPay: 0,
    },
    {
      id: '7',
      rideGroup: 'Mie Premium',
      payRule: 'fare_percentage',
      rate: 0,
      minimumPay: 0,
    },
  ],
  payout: {
    payoutCycle: 'weekly',
    payoutDay: 'monday',
    quickWithdraw: false,
    minimumWithdraw: 0,
    maximumWithdraw: 3,
    withdrawalFee: 0,
    requestsPerDay: 0,
  },
  assignment: {
    instantMethod: 'manual',
    scheduledMethod: 'manual',
    reconfirmationMinutes: null,
    confirmationLimitMinutes: null,
    offerResponseSeconds: null,
    availabilityRequired: true,
    autoReassign: true,
    reassignmentAttempts: 4,
    afterFailedAttempts: 'post_to_ride_board',
  },
};