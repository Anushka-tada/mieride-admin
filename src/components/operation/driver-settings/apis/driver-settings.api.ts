

// // src/components/operation/driver-settings/apis/driver-settings.api.ts
// import { http } from '@/apis/client';
// import type {
//   AssignmentRules,
//   DriverPayRule,
//   DriverSettings,
//   PayoutSchedule,
//   RideRate,
// } from '@/types/driver-settings.types';

// interface ApiResponse {
//   data: {
//     pay_rules: Array<{
//       ride_id: number;
//       ride: string;
//       pay_rule: string;
//       rate: string;
//       minimum_pay: string;
//     }>;
//     payout: {
//       payout_cycle: string;
//       payout_day: string | null;
//       quick_withdraw_enabled: boolean;
//       minimum_withdraw: string | number | null;
//       maximum_withdraw: string | number | null;
//       withdrawal_fee_percent: string | number | null;
//       requests_per_day: number | null;
//     };
//     assignment: {
//       instant_method: string;
//       scheduled_method: string;
//       reconfirmation_minutes: number | null;
//       confirmation_limit_minutes: number | null;
//       offer_response_seconds: number | null;
//       // 👇 Yahan naye fields add kiye hain
//       instant_availability_required: boolean;
//       scheduled_availability_required: boolean;
//       auto_reassign: boolean;
//       reassignment_attempts: number | null;
//       after_failed_attempts: string | null;
//       retry_delay_seconds: number | null;
//       keep_on_ride_board_minutes: number | null;
//       auto_repost: boolean;
//       repost_attempts: number | null;
//       after_board_expiry: string | null;
//       repost_interval_minutes: number | null;
//     };
//     instant_rates: Array<{
//       ride_id: number;
//       ride: string;
//       silver: string | number;
//       gold: string | number;
//       platinum: string | number;
//       diamond: string | number;
//     }>;
//     ride_board_rates: Array<{
//       ride_id: number;
//       ride: string;
//       silver: string | number;
//       gold: string | number;
//       platinum: string | number;
//       diamond: string | number;
//     }>;
//     notify_driver_route_changes: boolean;
//   };
// }

// function toNumber(value: string | number | null | undefined, fallback = 0): number {
//   if (value === null || value === undefined || value === '') return fallback;
//   const num = Number(value);
//   return Number.isFinite(num) ? num : fallback;
// }

// function fromResponse(body: ApiResponse): DriverSettings {
//   const payRules: DriverPayRule[] = body.data.pay_rules.map((r) => ({
//     id: String(r.ride_id),
//     rideGroup: r.ride,
//     payRule: r.pay_rule as DriverPayRule['payRule'],
//     rate: toNumber(r.rate),
//     minimumPay: toNumber(r.minimum_pay),
//   }));

//   const payout: PayoutSchedule = {
//     payoutCycle: body.data.payout.payout_cycle as PayoutSchedule['payoutCycle'],
//     payoutDay: (body.data.payout.payout_day ?? '') as PayoutSchedule['payoutDay'],
//     quickWithdraw: body.data.payout.quick_withdraw_enabled,
//     minimumWithdraw: toNumber(body.data.payout.minimum_withdraw),
//     maximumWithdraw: toNumber(body.data.payout.maximum_withdraw),
//     withdrawalFee: toNumber(body.data.payout.withdrawal_fee_percent),
//     requestsPerDay: toNumber(body.data.payout.requests_per_day),
//   };

//   const a = body.data.assignment;
//   const assignment: AssignmentRules = {
//     instantMethod: a.instant_method as AssignmentRules['instantMethod'],
//     scheduledMethod: a.scheduled_method as AssignmentRules['scheduledMethod'],
//     reconfirmationMinutes: a.reconfirmation_minutes,
//     confirmationLimitMinutes: a.confirmation_limit_minutes,
//     offerResponseSeconds: a.offer_response_seconds,
//     // 👇 Yahan safely data map ho raha hai
//     instantAvailabilityRequired: a.instant_availability_required ?? true,
//     scheduledAvailabilityRequired: a.scheduled_availability_required ?? true,
//     autoReassign: a.auto_reassign,
//     reassignmentAttempts: toNumber(a.reassignment_attempts, 0),
//     afterFailedAttempts: (a.after_failed_attempts ?? '') as AssignmentRules['afterFailedAttempts'],
//     retryDelaySeconds: a.retry_delay_seconds,
//     keepOnRideBoardMinutes: a.keep_on_ride_board_minutes,
//     autoRepost: a.auto_repost,
//     repostAttempts: a.repost_attempts,
//     afterBoardExpiry: (a.after_board_expiry ?? '') as AssignmentRules['afterBoardExpiry'],
//     repostIntervalMinutes: a.repost_interval_minutes,
//   };

//   const mapRates = (rates: ApiResponse['data']['instant_rates']): RideRate[] => 
//     rates.map((r) => ({
//       id: String(r.ride_id),
//       rideGroup: r.ride,
//       silver: toNumber(r.silver),
//       gold: toNumber(r.gold),
//       platinum: toNumber(r.platinum),
//       diamond: toNumber(r.diamond),
//     }));

//   return { 
//     payRules, 
//     payout, 
//     assignment,
//     instantRates: mapRates(body.data.instant_rates || []),
//     rideBoardRates: mapRates(body.data.ride_board_rates || []),
//     notifyDriverRouteChanges: body.data.notify_driver_route_changes || false,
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
//   const body = {
//     pay_rules: payload.payRules.map((r) => ({
//       ride_id: Number(r.id),
//       pay_rule: r.payRule,
//       rate: String(r.rate),
//       minimum_pay: String(r.minimumPay),
//     })),
//     payout: {
//       payout_cycle: payload.payout.payoutCycle,
//       payout_day:
//         payload.payout.payoutCycle === 'daily' ? null : payload.payout.payoutDay,
//       quick_withdraw_enabled: payload.payout.quickWithdraw,
//       minimum_withdraw: String(payload.payout.minimumWithdraw),
//       maximum_withdraw: String(payload.payout.maximumWithdraw),
//       withdrawal_fee_percent: String(payload.payout.withdrawalFee),
//       requests_per_day: payload.payout.requestsPerDay,
//     },
//     assignment: {
//       instant_method: payload.assignment.instantMethod,
//       scheduled_method: payload.assignment.scheduledMethod,
//       reconfirmation_minutes: payload.assignment.reconfirmationMinutes,
//       confirmation_limit_minutes: payload.assignment.confirmationLimitMinutes,
//       offer_response_seconds: payload.assignment.offerResponseSeconds,
//       // 👇 Payload me bhi naye fields ja rahe hain
//       instant_availability_required: payload.assignment.instantAvailabilityRequired,
//       scheduled_availability_required: payload.assignment.scheduledAvailabilityRequired,
//       auto_reassign: payload.assignment.autoReassign,
//       reassignment_attempts: payload.assignment.reassignmentAttempts,
//       after_failed_attempts: payload.assignment.afterFailedAttempts,
//       retry_delay_seconds: payload.assignment.retryDelaySeconds,
//       keep_on_ride_board_minutes: payload.assignment.keepOnRideBoardMinutes,
//       auto_repost: payload.assignment.autoRepost,
//       repost_attempts: payload.assignment.repostAttempts,
//       after_board_expiry: payload.assignment.afterBoardExpiry,
//       repost_interval_minutes: payload.assignment.repostIntervalMinutes,
//     },
//     instant_rates: payload.instantRates.map((r) => ({
//       ride_id: Number(r.id),
//       silver: String(r.silver),
//       gold: String(r.gold),
//       platinum: String(r.platinum),
//       diamond: String(r.diamond),
//     })),
//     ride_board_rates: payload.rideBoardRates.map((r) => ({
//       ride_id: Number(r.id),
//       silver: String(r.silver),
//       gold: String(r.gold),
//       platinum: String(r.platinum),
//       diamond: String(r.diamond),
//     })),
//     notify_driver_route_changes: payload.notifyDriverRouteChanges,
//   };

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
  DriverPayRule,
  DriverSettings,
  PayoutSchedule,
  RideRate,
} from '@/types/driver-settings.types';

// --- API Payload Types (Snake Case) ---

interface ApiLevel {
  id: number;
  name: string;
}

interface ApiLevelRate {
  // The kind of work (`driver_ride_preferences`), which is what dispatch matches a driver on.
  preference_id: number;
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

interface ApiResponse {
  data: {
    pay_rules?: Array<{
      preference_id: number;
      preference: string;
      pay_rule: string;
      rate: string;
      minimum_pay: string;
    }>;
    payout?: ApiPayout;
    assignment?: ApiAssignment;
    levels?: ApiLevel[];
    level_rates?: ApiLevelRate[];
  };
}

// --- Helpers ---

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

// 👇 Yahan Default Objects banaye taaki TS error na de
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

// --- Transformers ---

function fromResponse(body: ApiResponse): DriverSettings {
  const d = body?.data || {};
  
  const rawPayRules = Array.isArray(d.pay_rules) ? d.pay_rules : [];
  const rawLevelRates = Array.isArray(d.level_rates) ? d.level_rates : [];
  
  // 👇 FIX: Yahan {} ki jagah default object use kiya
  const apiPayout = d.payout || defaultPayout;
  const apiAssignment = d.assignment || defaultAssignment;

  const payRules: DriverPayRule[] = rawPayRules.map((r) => ({
    id: String(r.preference_id),
    rideGroup: r.preference,
    payRule: r.pay_rule as DriverPayRule['payRule'],
    rate: toNumber(r.rate),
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

  const instantRates: RideRate[] = payRules.map((rule) => {
    const rowRates = rawLevelRates.filter(
      (lr) => lr.preference_id === Number(rule.id) && lr.channel === 'instant'
    );
    const getRate = (levelId: number) => toNumber(rowRates.find(lr => lr.driver_level_id === levelId)?.rate);
    
    return {
      id: rule.id,
      rideGroup: rule.rideGroup,
      silver: getRate(1),
      gold: getRate(2),
      platinum: getRate(3),
      diamond: getRate(4),
    };
  });

  const rideBoardRates: RideRate[] = payRules.map((rule) => {
    const rowRates = rawLevelRates.filter(
      (lr) => lr.preference_id === Number(rule.id) && lr.channel === 'board'
    );
    const getRate = (levelId: number) => toNumber(rowRates.find(lr => lr.driver_level_id === levelId)?.rate);
    
    return {
      id: rule.id,
      rideGroup: rule.rideGroup,
      silver: getRate(1),
      gold: getRate(2),
      platinum: getRate(3),
      diamond: getRate(4),
    };
  });

  return { payRules, payout, assignment, instantRates, rideBoardRates };
}

function toPayload(settings: DriverSettings) {
  const level_rates: ApiLevelRate[] = [];

  settings.instantRates.forEach((row) => {
    level_rates.push(
      { preference_id: Number(row.id), driver_level_id: 1, channel: 'instant', rate: toStringAmount(row.silver) },
      { preference_id: Number(row.id), driver_level_id: 2, channel: 'instant', rate: toStringAmount(row.gold) },
      { preference_id: Number(row.id), driver_level_id: 3, channel: 'instant', rate: toStringAmount(row.platinum) },
      { preference_id: Number(row.id), driver_level_id: 4, channel: 'instant', rate: toStringAmount(row.diamond) },
    );
  });

  settings.rideBoardRates.forEach((row) => {
    level_rates.push(
      { preference_id: Number(row.id), driver_level_id: 1, channel: 'board', rate: toStringAmount(row.silver) },
      { preference_id: Number(row.id), driver_level_id: 2, channel: 'board', rate: toStringAmount(row.gold) },
      { preference_id: Number(row.id), driver_level_id: 3, channel: 'board', rate: toStringAmount(row.platinum) },
      { preference_id: Number(row.id), driver_level_id: 4, channel: 'board', rate: toStringAmount(row.diamond) },
    );
  });

  return {
    pay_rules: settings.payRules.map((r) => ({
      preference_id: Number(r.id),
      pay_rule: r.payRule,
      rate: toStringAmount(r.rate) || "0.00",
      minimum_pay: toStringAmount(r.minimumPay) || "0.00",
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