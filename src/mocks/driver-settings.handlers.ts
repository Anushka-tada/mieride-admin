
// // src/mocks/driver-settings.handlers.ts
// import { http, HttpResponse } from 'msw';

// import type { ApiEnvelope } from '@/apis/client';
// import type { DriverSettings } from '@/types/driver-settings.types';

// import { DRIVER_SETTINGS_FIXTURE } from './fixtures/driver-settings';
// import { apiUrl } from './utils';

// let settings: DriverSettings = structuredClone(DRIVER_SETTINGS_FIXTURE);

// // 1. Type define karein API data ke liye (taaki `any` use na karna pade)
// export interface DriverSettingsApiResponseData {
//   pay_rules: Array<{
//     ride_id: number;
//     ride: string;
//     pay_rule: string;
//     rate: string;
//     minimum_pay: string;
//   }>;
//   payout: {
//     payout_cycle: string;
//     payout_day: string | null;
//     quick_withdraw_enabled: boolean;
//     minimum_withdraw: string | number | null;
//     maximum_withdraw: string | number | null;
//     withdrawal_fee_percent: string | number | null;
//     requests_per_day: number | null;
//   };
//   assignment: {
//     instant_method: string;
//     scheduled_method: string;
//     reconfirmation_minutes: number | null;
//     confirmation_limit_minutes: number | null;
//     offer_response_seconds: number | null;
//     availability_required: boolean;
//     auto_reassign: boolean;
//     reassignment_attempts: number | null;
//     after_failed_attempts: string | null;
//   };
//   instant_rates: Array<{
//     ride_id: number;
//     ride: string;
//     silver: string;
//     gold: string;
//     platinum: string;
//     diamond: string;
//   }>;
//   ride_board_rates: Array<{
//     ride_id: number;
//     ride: string;
//     silver: string;
//     gold: string;
//     platinum: string;
//     diamond: string;
//   }>;
//   notify_driver_route_changes: boolean;
// }

// // 2. Data conversion function jo camelCase se snake_case banayega
// function toApiResponse(data: DriverSettings): DriverSettingsApiResponseData {
//   return {
//     pay_rules: data.payRules.map((r) => ({
//       ride_id: Number(r.id),
//       ride: r.rideGroup,
//       pay_rule: r.payRule,
//       rate: String(r.rate),
//       minimum_pay: String(r.minimumPay),
//     })),
//     payout: {
//       payout_cycle: data.payout.payoutCycle,
//       payout_day: data.payout.payoutDay || null,
//       quick_withdraw_enabled: data.payout.quickWithdraw,
//       minimum_withdraw: data.payout.minimumWithdraw,
//       maximum_withdraw: data.payout.maximumWithdraw,
//       withdrawal_fee_percent: data.payout.withdrawalFee,
//       requests_per_day: data.payout.requestsPerDay,
//     },
//     assignment: {
//       instant_method: data.assignment.instantMethod,
//       scheduled_method: data.assignment.scheduledMethod,
//       reconfirmation_minutes: data.assignment.reconfirmationMinutes,
//       confirmation_limit_minutes: data.assignment.confirmationLimitMinutes,
//       offer_response_seconds: data.assignment.offerResponseSeconds,
//       availability_required: data.assignment.availabilityRequired,
//       auto_reassign: data.assignment.autoReassign,
//       reassignment_attempts: data.assignment.reassignmentAttempts,
//       after_failed_attempts: data.assignment.afterFailedAttempts || null,
//     },
//     instant_rates: data.instantRates?.map(r => ({
//       ride_id: Number(r.id),
//       ride: r.rideGroup,
//       silver: String(r.silver),
//       gold: String(r.gold),
//       platinum: String(r.platinum),
//       diamond: String(r.diamond),
//     })) || [],
//     ride_board_rates: data.rideBoardRates?.map(r => ({
//       ride_id: Number(r.id),
//       ride: r.rideGroup,
//       silver: String(r.silver),
//       gold: String(r.gold),
//       platinum: String(r.platinum),
//       diamond: String(r.diamond),
//     })) || [],
//     notify_driver_route_changes: data.notifyDriverRouteChanges,
//   };
// }

// export const driverSettingsHandlers = [
//   http.get(apiUrl('/admin/driver-settings'), () => {
//     // Yahan <any> ki jagah apna naya type use kiya hai
//     return HttpResponse.json<ApiEnvelope<DriverSettingsApiResponseData>>({ 
//       data: toApiResponse(settings) 
//     });
//   }),

//   http.patch(apiUrl('/admin/driver-settings'), async ({ request }) => {
//     // Payload ko bhi proper type diya hai
//     const payload = (await request.json()) as DriverSettingsApiResponseData;
    
//     // Asal app me backend isko save karega, mock me hum data return kar rahe hain
//     return HttpResponse.json<ApiEnvelope<DriverSettingsApiResponseData>>({ data: payload });
//   }),
// ];

// export function resetDriverSettingsMocks() {
//   settings = structuredClone(DRIVER_SETTINGS_FIXTURE);
// }

// src/mocks/driver-settings.handlers.ts
// src/mocks/driver-settings.handlers.ts
import { http, HttpResponse } from 'msw';
import type { ApiEnvelope } from '@/apis/client';
import type { DriverSettings, RideRate } from '@/types/driver-settings.types';

import { DRIVER_SETTINGS_FIXTURE } from './fixtures/driver-settings';
import { apiUrl } from './utils';

interface ApiLevel {
  id: number;
  name: string;
}

interface ApiLevelRate {
  preference_id: number;
  driver_level_id: number;
  channel: 'instant' | 'board';
  rate: string | null;
}

interface ApiDriverSettingsResponse {
  pay_rules: Array<{
    preference_id: number;
    preference: string;
    pay_rule: string;
    rate: string;
    minimum_pay: string;
  }>;
  payout: {
    payout_cycle: string;
    payout_day: string | null;
    quick_withdraw_enabled: boolean;
    minimum_withdraw: string | null;
    maximum_withdraw: string | null;
    withdrawal_fee_percent: string | null;
    requests_per_day: number | null;
  };
  assignment: {
    instant_method: string;
    scheduled_method: string;
    reconfirmation_minutes: number | null;
    confirmation_limit_minutes: number | null;
    offer_response_seconds: number | null;
    availability_required: boolean;
    board_availability_required: boolean;
    auto_reassign: boolean;
    reassignment_attempts: number | null;
    after_failed_attempts: string | null;
    retry_delay_seconds: number | null;
    keep_on_board_minutes: number | null;
    auto_repost: boolean;
    repost_attempts: number | null;
    after_board_expiry: string | null;
    repost_interval_minutes: number | null;
    notify_driver_route_changes: boolean;
  };
  levels: ApiLevel[];
  level_rates: ApiLevelRate[];
}

function toAmountString(value: number | null): string | null {
  if (value === null || value === undefined) return null;
  return Number(value).toFixed(2);
}

function formatToApiResponse(data: DriverSettings): ApiDriverSettingsResponse {
  const level_rates: ApiLevelRate[] = [];

  const pushRates = (rates: RideRate[], channel: 'instant' | 'board') => {
    rates.forEach((r) => {
      level_rates.push(
        { preference_id: Number(r.id), driver_level_id: 1, channel, rate: String(r.silver) },
        { preference_id: Number(r.id), driver_level_id: 2, channel, rate: String(r.gold) },
        { preference_id: Number(r.id), driver_level_id: 3, channel, rate: String(r.platinum) },
        { preference_id: Number(r.id), driver_level_id: 4, channel, rate: String(r.diamond) }
      );
    });
  };

  pushRates(data.instantRates || [], 'instant');
  pushRates(data.rideBoardRates || [], 'board');

  return {
    pay_rules: data.payRules.map((r) => ({
      preference_id: Number(r.id),
      preference: r.rideGroup,
      pay_rule: r.payRule,
      rate: toAmountString(r.rate) || '0.00',
      minimum_pay: toAmountString(r.minimumPay) || '0.00',
    })),
    payout: {
      payout_cycle: data.payout.payoutCycle,
      payout_day: data.payout.payoutCycle === 'daily' ? null : data.payout.payoutDay,
      quick_withdraw_enabled: data.payout.quickWithdraw,
      minimum_withdraw: toAmountString(data.payout.minimumWithdraw),
      maximum_withdraw: toAmountString(data.payout.maximumWithdraw),
      withdrawal_fee_percent: toAmountString(data.payout.withdrawalFee),
      requests_per_day: data.payout.requestsPerDay,
    },
    assignment: {
      instant_method: data.assignment.instantMethod,
      scheduled_method: data.assignment.scheduledMethod,
      reconfirmation_minutes: data.assignment.reconfirmationMinutes,
      confirmation_limit_minutes: data.assignment.confirmationLimitMinutes,
      offer_response_seconds: data.assignment.offerResponseSeconds,
      availability_required: data.assignment.instantAvailabilityRequired,
      board_availability_required: data.assignment.scheduledAvailabilityRequired,
      auto_reassign: data.assignment.autoReassign,
      reassignment_attempts: data.assignment.reassignmentAttempts,
      after_failed_attempts: data.assignment.afterFailedAttempts,
      retry_delay_seconds: data.assignment.retryDelaySeconds,
      keep_on_board_minutes: data.assignment.keepOnRideBoardMinutes,
      auto_repost: data.assignment.autoRepost,
      repost_attempts: data.assignment.repostAttempts,
      after_board_expiry: data.assignment.afterBoardExpiry,
      repost_interval_minutes: data.assignment.repostIntervalMinutes,
      notify_driver_route_changes: data.assignment.notifyDriverRouteChanges,
    },
    levels: [
      { id: 1, name: 'Silver' },
      { id: 2, name: 'Gold' },
      { id: 3, name: 'Platinum' },
      { id: 4, name: 'Diamond' },
    ],
    level_rates,
  };
}

let settings: DriverSettings = structuredClone(DRIVER_SETTINGS_FIXTURE);

export const driverSettingsHandlers = [
  http.get(apiUrl('/admin/driver-settings'), () => {
    return HttpResponse.json<ApiEnvelope<ApiDriverSettingsResponse>>({
      data: formatToApiResponse(settings),
    });
  }),

  http.patch(apiUrl('/admin/driver-settings'), async ({ request }) => {
    const payload = (await request.json()) as ApiDriverSettingsResponse;
    return HttpResponse.json<ApiEnvelope<ApiDriverSettingsResponse>>({ 
      data: payload 
    });
  }),
];

export function resetDriverSettingsMocks() {
  settings = structuredClone(DRIVER_SETTINGS_FIXTURE);
}