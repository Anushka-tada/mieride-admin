
// // src/mocks/driver-settings.handlers.ts
// import { http, HttpResponse } from 'msw';
// import type { ApiEnvelope } from '@/apis/client';
// import type { DriverSettings, RideRate } from '@/types/driver-settings.types';

// import { DRIVER_SETTINGS_FIXTURE } from './fixtures/driver-settings';
// import { apiUrl } from './utils';

// interface ApiLevel {
//   id: number;
//   name: string;
// }

// interface ApiLevelRate {
//   ride_group: string;
//   driver_level_id: number;
//   channel: 'instant' | 'board';
//   rate: string | null;
// }

// interface ApiDriverSettingsResponse {
//   pay_rules: Array<{
//     ride_group: string;
//     ride_group_label: string;
//     pay_rule: string;
//     rate: string;
//     minimum_pay: string;
//   }>;
//   payout: {
//     payout_cycle: string;
//     payout_day: string | null;
//     quick_withdraw_enabled: boolean;
//     minimum_withdraw: string | null;
//     maximum_withdraw: string | null;
//     withdrawal_fee_percent: string | null;
//     requests_per_day: number | null;
//   };
//   assignment: {
//     instant_method: string;
//     scheduled_method: string;
//     reconfirmation_minutes: number | null;
//     confirmation_limit_minutes: number | null;
//     offer_response_seconds: number | null;
//     availability_required: boolean;
//     board_availability_required: boolean;
//     auto_reassign: boolean;
//     reassignment_attempts: number | null;
//     after_failed_attempts: string | null;
//     retry_delay_seconds: number | null;
//     keep_on_board_minutes: number | null;
//     auto_repost: boolean;
//     repost_attempts: number | null;
//     after_board_expiry: string | null;
//     repost_interval_minutes: number | null;
//     notify_driver_route_changes: boolean;
//   };
//   levels: ApiLevel[];
//   level_rates: ApiLevelRate[];
// }

// function toAmountString(value: number | null): string | null {
//   if (value === null || value === undefined) return null;
//   return Number(value).toFixed(2);
// }

// function formatToApiResponse(data: DriverSettings): ApiDriverSettingsResponse {
//   const level_rates: ApiLevelRate[] = [];

//   const pushRates = (rates: RideRate[], channel: 'instant' | 'board') => {
//     rates.forEach((r) => {
//       data.levels.forEach((level) => {
//         level_rates.push({
//           ride_group: r.id,
//           driver_level_id: level.id,
//           channel,
//           // An empty cell goes back as null, which is what the server stores it as.
//           rate: toAmountString(r.rates[level.id] ?? null),
//         });
//       });
//     });
//   };

//   pushRates(data.instantRates || [], 'instant');
//   pushRates(data.rideBoardRates || [], 'board');

//   return {
//     pay_rules: data.payRules.map((r) => ({
//       ride_group: r.id,
//       ride_group_label: r.rideGroup,
//       pay_rule: r.payRule,
//       // The server's fallback for an empty base-level cell. The card does not set it.
//       rate: '0.00',
//       minimum_pay: toAmountString(r.minimumPay) || '0.00',
//     })),
//     payout: {
//       payout_cycle: data.payout.payoutCycle,
//       payout_day: data.payout.payoutCycle === 'daily' ? null : data.payout.payoutDay,
//       quick_withdraw_enabled: data.payout.quickWithdraw,
//       minimum_withdraw: toAmountString(data.payout.minimumWithdraw),
//       maximum_withdraw: toAmountString(data.payout.maximumWithdraw),
//       withdrawal_fee_percent: toAmountString(data.payout.withdrawalFee),
//       requests_per_day: data.payout.requestsPerDay,
//     },
//     assignment: {
//       instant_method: data.assignment.instantMethod,
//       scheduled_method: data.assignment.scheduledMethod,
//       reconfirmation_minutes: data.assignment.reconfirmationMinutes,
//       confirmation_limit_minutes: data.assignment.confirmationLimitMinutes,
//       offer_response_seconds: data.assignment.offerResponseSeconds,
//       availability_required: data.assignment.instantAvailabilityRequired,
//       board_availability_required: data.assignment.scheduledAvailabilityRequired,
//       auto_reassign: data.assignment.autoReassign,
//       reassignment_attempts: data.assignment.reassignmentAttempts,
//       after_failed_attempts: data.assignment.afterFailedAttempts,
//       retry_delay_seconds: data.assignment.retryDelaySeconds,
//       keep_on_board_minutes: data.assignment.keepOnRideBoardMinutes,
//       auto_repost: data.assignment.autoRepost,
//       repost_attempts: data.assignment.repostAttempts,
//       after_board_expiry: data.assignment.afterBoardExpiry,
//       repost_interval_minutes: data.assignment.repostIntervalMinutes,
//       notify_driver_route_changes: data.assignment.notifyDriverRouteChanges,
//     },
//     levels: [
//       { id: 1, name: 'Silver' },
//       { id: 2, name: 'Gold' },
//       { id: 3, name: 'Platinum' },
//       { id: 4, name: 'Diamond' },
//     ],
//     level_rates,
//   };
// }

// let settings: DriverSettings = structuredClone(DRIVER_SETTINGS_FIXTURE);

// export const driverSettingsHandlers = [
//   http.get(apiUrl('/admin/driver-settings'), () => {
//     return HttpResponse.json<ApiEnvelope<ApiDriverSettingsResponse>>({
//       data: formatToApiResponse(settings),
//     });
//   }),

//   http.patch(apiUrl('/admin/driver-settings'), async ({ request }) => {
//     const payload = (await request.json()) as ApiDriverSettingsResponse;
//     return HttpResponse.json<ApiEnvelope<ApiDriverSettingsResponse>>({ 
//       data: payload 
//     });
//   }),
// ];

// export function resetDriverSettingsMocks() {
//   settings = structuredClone(DRIVER_SETTINGS_FIXTURE);
// }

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
  ride_group: string;
  driver_level_id: number;
  channel: 'instant' | 'board';
  rate: string | null;
}

interface ApiLevelPolicyRules {
  review_frequency: string;
  performance_period: string;
  next_review_date: string | null;
  approval_method: string;
  minimum_eligible_rides: number;
  minimum_rated_rides: number;
  on_time_grace_minutes: number;
  no_show_treatment: string;
  third_party_rides: string;
  insufficient_activity: string;
  count_assigned_rides: boolean;
  exclude_system_error: boolean;
  exclude_rider_cancels: boolean;
  exclude_invalid_requests: boolean;
  exclude_admin_cancels: boolean;
  exclude_external_delays: boolean;
  level_change_effect: string;
  level_change_effect_date: string | null;
  downgrade_warning_days: number | null;
  manual_override_enabled: boolean;
  override_expiry_required: boolean;
  override_reason_required: boolean;
}

interface ApiLevelPolicyRequirement {
  driver_level_id: number;
  metric: string;
  threshold: string | null;
}

interface ApiLevelPolicyNotification {
  event: string;
  channel: 'push' | 'in_app' | 'email' | 'whatsapp';
  enabled: boolean;
  wired: boolean;
}

interface ApiLevelPolicy {
  rules: ApiLevelPolicyRules;
  requirements: ApiLevelPolicyRequirement[];
  notifications: ApiLevelPolicyNotification[];
}

interface ApiDriverSettingsResponse {
  pay_rules: Array<{
    ride_group: string;
    ride_group_label: string;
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
  level_policy: ApiLevelPolicy;
}

function toAmountString(value: number | null): string | null {
  if (value === null || value === undefined) return null;
  return Number(value).toFixed(2);
}

function formatToApiResponse(data: DriverSettings): ApiDriverSettingsResponse {
  const level_rates: ApiLevelRate[] = [];

  const pushRates = (rates: RideRate[], channel: 'instant' | 'board') => {
    rates.forEach((r) => {
      data.levels.forEach((level) => {
        level_rates.push({
          ride_group: r.id,
          driver_level_id: level.id,
          channel,
          rate: toAmountString(r.rates[level.id] ?? null),
        });
      });
    });
  };

  pushRates(data.instantRates || [], 'instant');
  pushRates(data.rideBoardRates || [], 'board');

  const lp = data.levelPolicy;

  const level_policy: ApiLevelPolicy = {
    rules: {
      review_frequency: lp.reviewSchedule.reviewFrequency,
      performance_period: lp.reviewSchedule.performancePeriod,
      next_review_date: lp.reviewSchedule.nextReviewDate,
      approval_method: lp.reviewSchedule.approvalMethod,
      minimum_eligible_rides: lp.calculationRules.minimumEligibleRides,
      minimum_rated_rides: lp.calculationRules.minimumRatedRides,
      on_time_grace_minutes: lp.calculationRules.onTimeGracePeriodMinutes,
      no_show_treatment: lp.calculationRules.noShowTreatment,
      third_party_rides: lp.calculationRules.thirdPartyRides,
      insufficient_activity: lp.calculationRules.insufficientActivity,
      count_assigned_rides: lp.calculationRules.complainAssignedRides,
      exclude_system_error: lp.calculationRules.excludeSystemError,
      exclude_rider_cancels: lp.calculationRules.excludeRiderCancellations,
      exclude_invalid_requests: lp.calculationRules.excludeInvalidRequest,
      exclude_admin_cancels: lp.calculationRules.excludeAdminCancellations,
      exclude_external_delays: lp.calculationRules.excludeVerifyExternalDelays,
      level_change_effect: lp.upgradeDowngradeRules.levelChangeEffect,
      level_change_effect_date: lp.upgradeDowngradeRules.levelChangeEffectDate,
      downgrade_warning_days: lp.upgradeDowngradeRules.downgradeWarningDays,
      manual_override_enabled: lp.upgradeDowngradeRules.manualOverride,
      override_expiry_required: lp.upgradeDowngradeRules.overrideExpiryRequired,
      override_reason_required: lp.upgradeDowngradeRules.overrideReasonRequired,
    },
    requirements: lp.requirements.map((r): ApiLevelPolicyRequirement => ({
      driver_level_id: r.driverLevelId,
      metric: r.metric,
      threshold: r.threshold === null ? null : r.threshold.toFixed(2),
    })),
    notifications: lp.notifications.flatMap((row): ApiLevelPolicyNotification[] => [
      { event: row.type, channel: 'push', enabled: row.push, wired: true },
      { event: row.type, channel: 'in_app', enabled: row.inApp, wired: true },
      { event: row.type, channel: 'email', enabled: row.email, wired: false },
      { event: row.type, channel: 'whatsapp', enabled: row.whatsapp, wired: false },
    ]),
  };

  return {
    pay_rules: data.payRules.map((r) => ({
      ride_group: r.id,
      ride_group_label: r.rideGroup,
      pay_rule: r.payRule,
      rate: '0.00',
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
    level_policy,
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
      data: payload,
    });
  }),
];

export function resetDriverSettingsMocks() {
  settings = structuredClone(DRIVER_SETTINGS_FIXTURE);
}