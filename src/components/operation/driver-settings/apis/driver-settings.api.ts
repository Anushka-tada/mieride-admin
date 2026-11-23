
// import { http } from '@/apis/client';
// import type {
//   AssignmentRules,
//   DriverLevel,
//   DriverPayRule,
//   DriverSettings,
//   PayoutSchedule,
//   RideRate,
// } from '@/types/driver-settings.types';

// // --- API Payload Types (Snake Case) ---

// interface ApiLevel {
//   id: number;
//   name: string;
// }

// interface ApiLevelRate {
//   /** The ride group — `sharing`, `personal_4` — the same key the pay rule carries. */
//   ride_group: string;
//   driver_level_id: number;
//   channel: 'instant' | 'board';
//   /** Null is an EMPTY cell, which the server reads as "fall back to the pay rule's own rate". */
//   rate: string | null;
// }

// interface ApiPayout {
//   payout_cycle: string;
//   payout_day: string | null;
//   quick_withdraw_enabled: boolean;
//   minimum_withdraw: string | null;
//   maximum_withdraw: string | null;
//   withdrawal_fee_percent: string | null;
//   requests_per_day: number | null;
// }

// interface ApiAssignment {
//   instant_method: string;
//   scheduled_method: string;
//   reconfirmation_minutes: number | null;
//   confirmation_limit_minutes: number | null;
//   offer_response_seconds: number | null;
//   availability_required: boolean;
//   board_availability_required: boolean;
//   auto_reassign: boolean;
//   reassignment_attempts: number | null;
//   after_failed_attempts: string | null;
//   retry_delay_seconds: number | null;
//   keep_on_board_minutes: number | null;
//   auto_repost: boolean;
//   repost_attempts: number | null;
//   after_board_expiry: string | null;
//   repost_interval_minutes: number | null;
//   notify_driver_route_changes: boolean;
// }

// interface ApiResponse {
//   data: {
//     pay_rules?: Array<{
//       ride_group: string;
//       ride_group_label: string;
//       pay_rule: string;
//       /** The server's fallback for an empty Silver cell. Read-only here: the card has no Rate. */
//       rate: string;
//       minimum_pay: string;
//     }>;
//     payout?: ApiPayout;
//     assignment?: ApiAssignment;
//     levels?: ApiLevel[];
//     level_rates?: ApiLevelRate[];
//   };
// }

// // --- Helpers ---

// function toNumber(value: string | number | null | undefined, fallback = 0): number {
//   if (value === null || value === undefined || value === '') return fallback;
//   const num = Number(value);
//   return Number.isFinite(num) ? num : fallback;
// }

// function toNullableNumber(value: string | number | null | undefined): number | null {
//   if (value === null || value === undefined || value === '') return null;
//   const num = Number(value);
//   return Number.isFinite(num) ? num : null;
// }

// function toStringAmount(value: number | null): string | null {
//   if (value === null || value === undefined) return null;
//   return Number(value).toFixed(2);
// }

// // 👇 Yahan Default Objects banaye taaki TS error na de
// const defaultPayout: ApiPayout = {
//   payout_cycle: '',
//   payout_day: null,
//   quick_withdraw_enabled: false,
//   minimum_withdraw: null,
//   maximum_withdraw: null,
//   withdrawal_fee_percent: null,
//   requests_per_day: null,
// };

// const defaultAssignment: ApiAssignment = {
//   instant_method: '',
//   scheduled_method: '',
//   reconfirmation_minutes: null,
//   confirmation_limit_minutes: null,
//   offer_response_seconds: null,
//   availability_required: true,
//   board_availability_required: true,
//   auto_reassign: false,
//   reassignment_attempts: 0,
//   after_failed_attempts: null,
//   retry_delay_seconds: null,
//   keep_on_board_minutes: null,
//   auto_repost: false,
//   repost_attempts: null,
//   after_board_expiry: null,
//   repost_interval_minutes: null,
//   notify_driver_route_changes: false,
// };

// // --- Transformers ---

// function fromResponse(body: ApiResponse): DriverSettings {
//   const d = body?.data || {};
  
//   const rawPayRules = Array.isArray(d.pay_rules) ? d.pay_rules : [];
//   const rawLevelRates = Array.isArray(d.level_rates) ? d.level_rates : [];
  
//   // 👇 FIX: Yahan {} ki jagah default object use kiya
//   const apiPayout = d.payout || defaultPayout;
//   const apiAssignment = d.assignment || defaultAssignment;

//   const payRules: DriverPayRule[] = rawPayRules.map((r) => ({
//     id: r.ride_group,
//     rideGroup: r.ride_group_label,
//     payRule: r.pay_rule as DriverPayRule['payRule'],
//     minimumPay: toNumber(r.minimum_pay),
//   }));

//   const payout: PayoutSchedule = {
//     payoutCycle: (apiPayout.payout_cycle ?? '') as PayoutSchedule['payoutCycle'],
//     payoutDay: (apiPayout.payout_day ?? '') as PayoutSchedule['payoutDay'],
//     quickWithdraw: apiPayout.quick_withdraw_enabled ?? false,
//     minimumWithdraw: toNullableNumber(apiPayout.minimum_withdraw),
//     maximumWithdraw: toNullableNumber(apiPayout.maximum_withdraw),
//     withdrawalFee: toNullableNumber(apiPayout.withdrawal_fee_percent),
//     requestsPerDay: apiPayout.requests_per_day ?? null,
//   };

//   const assignment: AssignmentRules = {
//     instantMethod: (apiAssignment.instant_method ?? '') as AssignmentRules['instantMethod'],
//     scheduledMethod: (apiAssignment.scheduled_method ?? '') as AssignmentRules['scheduledMethod'],
//     reconfirmationMinutes: apiAssignment.reconfirmation_minutes ?? null,
//     confirmationLimitMinutes: apiAssignment.confirmation_limit_minutes ?? null,
//     offerResponseSeconds: apiAssignment.offer_response_seconds ?? null,
//     instantAvailabilityRequired: apiAssignment.availability_required ?? true,
//     scheduledAvailabilityRequired: apiAssignment.board_availability_required ?? true,
//     autoReassign: apiAssignment.auto_reassign ?? false,
//     reassignmentAttempts: toNumber(apiAssignment.reassignment_attempts, 0),
//     afterFailedAttempts: (apiAssignment.after_failed_attempts ?? '') as AssignmentRules['afterFailedAttempts'],
//     retryDelaySeconds: apiAssignment.retry_delay_seconds ?? null,
//     keepOnRideBoardMinutes: apiAssignment.keep_on_board_minutes ?? null,
//     autoRepost: apiAssignment.auto_repost ?? false,
//     repostAttempts: apiAssignment.repost_attempts ?? null,
//     afterBoardExpiry: (apiAssignment.after_board_expiry ?? '') as AssignmentRules['afterBoardExpiry'],
//     repostIntervalMinutes: apiAssignment.repost_interval_minutes ?? null,
//     notifyDriverRouteChanges: apiAssignment.notify_driver_route_changes ?? false,
//   };

//   // THE COLUMNS COME FROM THE SERVER. `driver_levels` ids are rows, not constants, so a grid
//   // built against a hard-coded 1-to-4 writes rates against whatever holds those ids.
//   const levels: DriverLevel[] = (d.levels ?? []).map((l) => ({ id: l.id, name: l.name }));

//   const gridFor = (channel: 'instant' | 'board'): RideRate[] =>
//     payRules.map((rule) => {
//       const row = rawLevelRates.filter((lr) => lr.ride_group === rule.id && lr.channel === channel);
//       const rates: Record<number, number | null> = {};
//       for (const level of levels) {
//         // An absent cell stays NULL. Reading it as 0 would show the desk a rate of zero where
//         // the server will in fact fall back to the pay rule, and save that zero on the next
//         // Publish — which is the figure a driver is then paid.
//         rates[level.id] = toNullableNumber(row.find((lr) => lr.driver_level_id === level.id)?.rate);
//       }
//       return { id: rule.id, rideGroup: rule.rideGroup, rates };
//     });

//   return {
//     payRules,
//     payout,
//     assignment,
//     levels,
//     instantRates: gridFor('instant'),
//     rideBoardRates: gridFor('board'),
//   };
// }

// function toPayload(settings: DriverSettings) {
//   const level_rates: ApiLevelRate[] = [];

//   const pushGrid = (rows: RideRate[], channel: 'instant' | 'board') => {
//     for (const row of rows) {
//       for (const level of settings.levels) {
//         level_rates.push({
//           ride_group: row.id,
//           driver_level_id: level.id,
//           channel,
//           rate: toStringAmount(row.rates[level.id] ?? null),
//         });
//       }
//     }
//   };

//   pushGrid(settings.instantRates, 'instant');
//   pushGrid(settings.rideBoardRates, 'board');

//   return {
//     // NO `rate`. The pay rule sets the method and the floor; the figure is a grid cell.
//     pay_rules: settings.payRules.map((r) => ({
//       ride_group: r.id,
//       pay_rule: r.payRule,
//       minimum_pay: toStringAmount(r.minimumPay) || "0.00",
//     })),
//     payout: {
//       payout_cycle: settings.payout.payoutCycle,
//       payout_day: settings.payout.payoutCycle === 'daily' ? null : settings.payout.payoutDay,
//       quick_withdraw_enabled: settings.payout.quickWithdraw,
//       minimum_withdraw: toStringAmount(settings.payout.minimumWithdraw),
//       maximum_withdraw: toStringAmount(settings.payout.maximumWithdraw),
//       withdrawal_fee_percent: toStringAmount(settings.payout.withdrawalFee),
//       requests_per_day: settings.payout.requestsPerDay,
//     },
//     assignment: {
//       instant_method: settings.assignment.instantMethod,
//       scheduled_method: settings.assignment.scheduledMethod,
//       reconfirmation_minutes: settings.assignment.reconfirmationMinutes,
//       confirmation_limit_minutes: settings.assignment.confirmationLimitMinutes,
//       offer_response_seconds: settings.assignment.offerResponseSeconds,
//       availability_required: settings.assignment.instantAvailabilityRequired,
//       board_availability_required: settings.assignment.scheduledAvailabilityRequired,
//       auto_reassign: settings.assignment.autoReassign,
//       reassignment_attempts: settings.assignment.reassignmentAttempts,
//       after_failed_attempts: settings.assignment.afterFailedAttempts,
//       retry_delay_seconds: settings.assignment.retryDelaySeconds,
//       keep_on_board_minutes: settings.assignment.keepOnRideBoardMinutes,
//       auto_repost: settings.assignment.autoRepost,
//       repost_attempts: settings.assignment.repostAttempts,
//       after_board_expiry: settings.assignment.afterBoardExpiry,
//       repost_interval_minutes: settings.assignment.repostIntervalMinutes,
//       notify_driver_route_changes: settings.assignment.notifyDriverRouteChanges,
//     },
//     level_rates,
//   };
// }

// export async function fetchDriverSettings(signal?: AbortSignal): Promise<DriverSettings> {
//   const { data: body } = await http.get<ApiResponse>('/admin/driver-settings', { signal });
//   return fromResponse(body);
// }

// export async function updateDriverSettings(
//   payload: DriverSettings,
//   signal?: AbortSignal,
// ): Promise<DriverSettings> {
//   const body = toPayload(payload);
//   const { data: response } = await http.patch<ApiResponse>(
//     '/admin/driver-settings',
//     body,
//     { signal },
//   );
//   return fromResponse(response);
// }

import { http } from '@/apis/client';
import type {
  AssignmentRules,
  DriverLevel,
  DriverLevelsData,
  DriverPayRule,
  DriverSettings,
  LevelMetric,
  NotificationSettings,
  PayoutSchedule,
  RideRate,
} from '@/types/driver-settings.types';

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

interface ApiPayout {
  payout_cycle: string;
  payout_day: string | null;
  quick_withdraw_enabled: boolean;
  minimum_withdraw: string | null;
  maximum_withdraw: string | null;
  withdrawal_fee_percent: string | null;
  requests_per_day: number | null;
}

interface ApiAssignment {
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
  metric: LevelMetric;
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

interface ApiResponse {
  data: {
    pay_rules?: Array<{
      ride_group: string;
      ride_group_label: string;
      pay_rule: string;
      rate: string;
      minimum_pay: string;
    }>;
    payout?: ApiPayout;
    assignment?: ApiAssignment;
    levels?: ApiLevel[];
    level_rates?: ApiLevelRate[];
    level_policy?: ApiLevelPolicy;
  };
}

function toNumber(value: string | number | null | undefined, fallback = 0): number {
  if (value === null || value === undefined || value === '') return fallback;
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function toNullableNumber(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined || value === '') return null;
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

function toStringAmount(value: number | null): string | null {
  if (value === null || value === undefined) return null;
  return Number(value).toFixed(2);
}

const defaultPayout: ApiPayout = {
  payout_cycle: '',
  payout_day: null,
  quick_withdraw_enabled: false,
  minimum_withdraw: null,
  maximum_withdraw: null,
  withdrawal_fee_percent: null,
  requests_per_day: null,
};

const defaultAssignment: ApiAssignment = {
  instant_method: '',
  scheduled_method: '',
  reconfirmation_minutes: null,
  confirmation_limit_minutes: null,
  offer_response_seconds: null,
  availability_required: true,
  board_availability_required: true,
  auto_reassign: false,
  reassignment_attempts: 0,
  after_failed_attempts: null,
  retry_delay_seconds: null,
  keep_on_board_minutes: null,
  auto_repost: false,
  repost_attempts: null,
  after_board_expiry: null,
  repost_interval_minutes: null,
  notify_driver_route_changes: false,
};

function emptyLevelPolicy(): DriverLevelsData {
  return {
    reviewSchedule: {
      reviewFrequency: 'manual',
      performancePeriod: 'previous_30',
      nextReviewDate: null,
      approvalMethod: 'automatic',
    },
    calculationRules: {
      minimumEligibleRides: 0,
      minimumRatedRides: 0,
      onTimeGracePeriodMinutes: 0,
      noShowTreatment: 'count_against',
      thirdPartyRides: 'include',
      insufficientActivity: 'keep_current',
      complainAssignedRides: true,
      excludeSystemError: true,
      excludeRiderCancellations: true,
      excludeInvalidRequest: true,
      excludeAdminCancellations: true,
      excludeVerifyExternalDelays: true,
    },
    upgradeDowngradeRules: {
      levelChangeEffect: 'immediately',
      levelChangeEffectDate: null,
      downgradeWarningDays: null,
      insufficientActivityAction: 'keep_current',
      manualOverride: false,
      overrideExpiryRequired: false,
      overrideReasonRequired: false,
    },
    notifications: [],
    requirements: [],
  };
}

function groupNotifications(raw: ApiLevelPolicyNotification[]): NotificationSettings[] {
  const map = new Map<string, NotificationSettings>();
  for (const n of raw) {
    let row = map.get(n.event);
    if (!row) {
      row = { type: n.event, push: false, inApp: false, email: false, whatsapp: false };
      map.set(n.event, row);
    }
    if (n.channel === 'push') row.push = n.enabled;
    else if (n.channel === 'in_app') row.inApp = n.enabled;
    else if (n.channel === 'email') row.email = n.enabled;
    else if (n.channel === 'whatsapp') row.whatsapp = n.enabled;
  }
  return Array.from(map.values());
}

function flattenNotifications(rows: NotificationSettings[]): ApiLevelPolicyNotification[] {
  const out: ApiLevelPolicyNotification[] = [];
  for (const r of rows) {
    out.push(
      { event: r.type, channel: 'push', enabled: r.push, wired: true },
      { event: r.type, channel: 'in_app', enabled: r.inApp, wired: true },
      { event: r.type, channel: 'email', enabled: r.email, wired: false },
      { event: r.type, channel: 'whatsapp', enabled: r.whatsapp, wired: false },
    );
  }
  return out;
}

function fromResponse(body: ApiResponse): DriverSettings {
  const d = body?.data || {};

  const rawPayRules = Array.isArray(d.pay_rules) ? d.pay_rules : [];
  const rawLevelRates = Array.isArray(d.level_rates) ? d.level_rates : [];

  const apiPayout = d.payout || defaultPayout;
  const apiAssignment = d.assignment || defaultAssignment;

  const payRules: DriverPayRule[] = rawPayRules.map((r) => ({
    id: r.ride_group,
    rideGroup: r.ride_group_label,
    payRule: r.pay_rule as DriverPayRule['payRule'],
    minimumPay: toNumber(r.minimum_pay),
  }));

  const payout: PayoutSchedule = {
    payoutCycle: (apiPayout.payout_cycle ?? '') as PayoutSchedule['payoutCycle'],
    payoutDay: (apiPayout.payout_day ?? '') as PayoutSchedule['payoutDay'],
    quickWithdraw: apiPayout.quick_withdraw_enabled ?? false,
    minimumWithdraw: toNullableNumber(apiPayout.minimum_withdraw),
    maximumWithdraw: toNullableNumber(apiPayout.maximum_withdraw),
    withdrawalFee: toNullableNumber(apiPayout.withdrawal_fee_percent),
    requestsPerDay: apiPayout.requests_per_day ?? null,
  };

  const assignment: AssignmentRules = {
    instantMethod: (apiAssignment.instant_method ?? '') as AssignmentRules['instantMethod'],
    scheduledMethod: (apiAssignment.scheduled_method ?? '') as AssignmentRules['scheduledMethod'],
    reconfirmationMinutes: apiAssignment.reconfirmation_minutes ?? null,
    confirmationLimitMinutes: apiAssignment.confirmation_limit_minutes ?? null,
    offerResponseSeconds: apiAssignment.offer_response_seconds ?? null,
    instantAvailabilityRequired: apiAssignment.availability_required ?? true,
    scheduledAvailabilityRequired: apiAssignment.board_availability_required ?? true,
    autoReassign: apiAssignment.auto_reassign ?? false,
    reassignmentAttempts: toNumber(apiAssignment.reassignment_attempts, 0),
    afterFailedAttempts: (apiAssignment.after_failed_attempts ?? '') as AssignmentRules['afterFailedAttempts'],
    retryDelaySeconds: apiAssignment.retry_delay_seconds ?? null,
    keepOnRideBoardMinutes: apiAssignment.keep_on_board_minutes ?? null,
    autoRepost: apiAssignment.auto_repost ?? false,
    repostAttempts: apiAssignment.repost_attempts ?? null,
    afterBoardExpiry: (apiAssignment.after_board_expiry ?? '') as AssignmentRules['afterBoardExpiry'],
    repostIntervalMinutes: apiAssignment.repost_interval_minutes ?? null,
    notifyDriverRouteChanges: apiAssignment.notify_driver_route_changes ?? false,
  };

  const levels: DriverLevel[] = (d.levels ?? []).map((l) => ({ id: l.id, name: l.name }));

  const gridFor = (channel: 'instant' | 'board'): RideRate[] =>
    payRules.map((rule) => {
      const row = rawLevelRates.filter((lr) => lr.ride_group === rule.id && lr.channel === channel);
      const rates: Record<number, number | null> = {};
      for (const level of levels) {
        rates[level.id] = toNullableNumber(row.find((lr) => lr.driver_level_id === level.id)?.rate);
      }
      return { id: rule.id, rideGroup: rule.rideGroup, rates };
    });

  const lp = d.level_policy;

  const levelPolicy: DriverLevelsData = lp
    ? {
        reviewSchedule: {
          reviewFrequency: lp.rules.review_frequency,
          performancePeriod: lp.rules.performance_period,
          nextReviewDate: lp.rules.next_review_date,
          approvalMethod: lp.rules.approval_method,
        },
        calculationRules: {
          minimumEligibleRides: lp.rules.minimum_eligible_rides,
          minimumRatedRides: lp.rules.minimum_rated_rides,
          onTimeGracePeriodMinutes: lp.rules.on_time_grace_minutes,
          noShowTreatment: lp.rules.no_show_treatment,
          thirdPartyRides: lp.rules.third_party_rides,
          insufficientActivity: lp.rules.insufficient_activity,
          complainAssignedRides: lp.rules.count_assigned_rides,
          excludeSystemError: lp.rules.exclude_system_error,
          excludeRiderCancellations: lp.rules.exclude_rider_cancels,
          excludeInvalidRequest: lp.rules.exclude_invalid_requests,
          excludeAdminCancellations: lp.rules.exclude_admin_cancels,
          excludeVerifyExternalDelays: lp.rules.exclude_external_delays,
        },
        upgradeDowngradeRules: {
          levelChangeEffect: lp.rules.level_change_effect,
          levelChangeEffectDate: lp.rules.level_change_effect_date,
          downgradeWarningDays: lp.rules.downgrade_warning_days,
          insufficientActivityAction: lp.rules.insufficient_activity,
          manualOverride: lp.rules.manual_override_enabled,
          overrideExpiryRequired: lp.rules.override_expiry_required,
          overrideReasonRequired: lp.rules.override_reason_required,
        },
        notifications: groupNotifications(lp.notifications),
        requirements: lp.requirements.map((r) => ({
          driverLevelId: r.driver_level_id,
          metric: r.metric,
          threshold: toNullableNumber(r.threshold),
        })),
      }
    : emptyLevelPolicy();

  return {
    payRules,
    payout,
    assignment,
    levels,
    instantRates: gridFor('instant'),
    rideBoardRates: gridFor('board'),
    levelPolicy,
  };
}

function toPayload(settings: DriverSettings) {
  const level_rates: ApiLevelRate[] = [];

  const pushGrid = (rows: RideRate[], channel: 'instant' | 'board') => {
    for (const row of rows) {
      for (const level of settings.levels) {
        level_rates.push({
          ride_group: row.id,
          driver_level_id: level.id,
          channel,
          rate: toStringAmount(row.rates[level.id] ?? null),
        });
      }
    }
  };

  pushGrid(settings.instantRates, 'instant');
  pushGrid(settings.rideBoardRates, 'board');

  const lp = settings.levelPolicy;

  return {
    pay_rules: settings.payRules.map((r) => ({
      ride_group: r.id,
      pay_rule: r.payRule,
      minimum_pay: toStringAmount(r.minimumPay) || '0.00',
    })),
    payout: {
      payout_cycle: settings.payout.payoutCycle,
      payout_day: settings.payout.payoutCycle === 'daily' ? null : settings.payout.payoutDay,
      quick_withdraw_enabled: settings.payout.quickWithdraw,
      minimum_withdraw: toStringAmount(settings.payout.minimumWithdraw),
      maximum_withdraw: toStringAmount(settings.payout.maximumWithdraw),
      withdrawal_fee_percent: toStringAmount(settings.payout.withdrawalFee),
      requests_per_day: settings.payout.requestsPerDay,
    },
    assignment: {
      instant_method: settings.assignment.instantMethod,
      scheduled_method: settings.assignment.scheduledMethod,
      reconfirmation_minutes: settings.assignment.reconfirmationMinutes,
      confirmation_limit_minutes: settings.assignment.confirmationLimitMinutes,
      offer_response_seconds: settings.assignment.offerResponseSeconds,
      availability_required: settings.assignment.instantAvailabilityRequired,
      board_availability_required: settings.assignment.scheduledAvailabilityRequired,
      auto_reassign: settings.assignment.autoReassign,
      reassignment_attempts: settings.assignment.reassignmentAttempts,
      after_failed_attempts: settings.assignment.afterFailedAttempts,
      retry_delay_seconds: settings.assignment.retryDelaySeconds,
      keep_on_board_minutes: settings.assignment.keepOnRideBoardMinutes,
      auto_repost: settings.assignment.autoRepost,
      repost_attempts: settings.assignment.repostAttempts,
      after_board_expiry: settings.assignment.afterBoardExpiry,
      repost_interval_minutes: settings.assignment.repostIntervalMinutes,
      notify_driver_route_changes: settings.assignment.notifyDriverRouteChanges,
    },
    level_rates,
    level_policy: {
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
      notifications: flattenNotifications(lp.notifications),
    },
  };
}

export async function fetchDriverSettings(signal?: AbortSignal): Promise<DriverSettings> {
  const { data: body } = await http.get<ApiResponse>('/admin/driver-settings', { signal });
  return fromResponse(body);
}

export async function updateDriverSettings(
  payload: DriverSettings,
  signal?: AbortSignal,
): Promise<DriverSettings> {
  const body = toPayload(payload);
  const { data: response } = await http.patch<ApiResponse>(
    '/admin/driver-settings',
    body,
    { signal },
  );
  return fromResponse(response);
}