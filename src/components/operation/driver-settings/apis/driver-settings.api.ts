// src\components\operation\driver-settings\apis\driver-settings.api.ts

import { http } from '@/apis/client';
import type {
  AssignmentRules,
  DriverPayRule,
  DriverSettings,
  PayoutSchedule,
} from '@/types/driver-settings.types';

interface ApiResponse {
  data: {
    pay_rules: Array<{
      ride_id: number;
      ride: string;
      pay_rule: string;
      rate: string;
      minimum_pay: string;
    }>;
    payout: {
      payout_cycle: string;
      payout_day: string | null;
      quick_withdraw_enabled: boolean;
      minimum_withdraw: string | number | null;
      maximum_withdraw: string | number | null;
      withdrawal_fee_percent: string | number | null;
      requests_per_day: number | null;
    };
    assignment: {
      instant_method: string;
      scheduled_method: string;
      reconfirmation_minutes: number | null;
      confirmation_limit_minutes: number | null;
      offer_response_seconds: number | null;
      availability_required: boolean;
      auto_reassign: boolean;
      reassignment_attempts: number | null;
      after_failed_attempts: string | null;
    };
  };
}

function toNumber(value: string | number | null | undefined, fallback = 0): number {
  if (value === null || value === undefined || value === '') return fallback;
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function fromResponse(body: ApiResponse): DriverSettings {
  const payRules: DriverPayRule[] = body.data.pay_rules.map((r) => ({
    id: String(r.ride_id),
    rideGroup: r.ride,
    payRule: r.pay_rule as DriverPayRule['payRule'],
    rate: toNumber(r.rate),
    minimumPay: toNumber(r.minimum_pay),
  }));

  const payout: PayoutSchedule = {
    payoutCycle: body.data.payout.payout_cycle as PayoutSchedule['payoutCycle'],
    payoutDay: (body.data.payout.payout_day ?? '') as PayoutSchedule['payoutDay'],
    quickWithdraw: body.data.payout.quick_withdraw_enabled,
    minimumWithdraw: toNumber(body.data.payout.minimum_withdraw),
    maximumWithdraw: toNumber(body.data.payout.maximum_withdraw),
    withdrawalFee: toNumber(body.data.payout.withdrawal_fee_percent),
    requestsPerDay: toNumber(body.data.payout.requests_per_day),
  };

  const a = body.data.assignment;
  const assignment: AssignmentRules = {
    instantMethod: a.instant_method as AssignmentRules['instantMethod'],
    scheduledMethod: a.scheduled_method as AssignmentRules['scheduledMethod'],
    reconfirmationMinutes: a.reconfirmation_minutes,
    confirmationLimitMinutes: a.confirmation_limit_minutes,
    offerResponseSeconds: a.offer_response_seconds,
    availabilityRequired: a.availability_required,
    autoReassign: a.auto_reassign,
    reassignmentAttempts: toNumber(a.reassignment_attempts, 0),
    afterFailedAttempts: (a.after_failed_attempts ?? '') as AssignmentRules['afterFailedAttempts'],
  };

  return { payRules, payout, assignment };
}

export async function fetchDriverSettings(signal?: AbortSignal): Promise<DriverSettings> {
  const { data: body } = await http.get<ApiResponse>('/admin/driver-settings', { signal });
  return fromResponse(body);
}

export async function updateDriverSettings(
  payload: DriverSettings,
  signal?: AbortSignal,
): Promise<DriverSettings> {
  const body = {
    pay_rules: payload.payRules.map((r) => ({
      ride_id: Number(r.id),
      pay_rule: r.payRule,
      rate: String(r.rate),
      minimum_pay: String(r.minimumPay),
    })),
    payout: {
      payout_cycle: payload.payout.payoutCycle,
      payout_day:
        payload.payout.payoutCycle === 'daily' ? null : payload.payout.payoutDay,
      quick_withdraw_enabled: payload.payout.quickWithdraw,
      minimum_withdraw: String(payload.payout.minimumWithdraw),
      maximum_withdraw: String(payload.payout.maximumWithdraw),
      withdrawal_fee_percent: String(payload.payout.withdrawalFee),
      requests_per_day: payload.payout.requestsPerDay,
    },
    assignment: {
      instant_method: payload.assignment.instantMethod,
      scheduled_method: payload.assignment.scheduledMethod,
      reconfirmation_minutes: payload.assignment.reconfirmationMinutes,
      confirmation_limit_minutes: payload.assignment.confirmationLimitMinutes,
      offer_response_seconds: payload.assignment.offerResponseSeconds,
      availability_required: payload.assignment.availabilityRequired,
      auto_reassign: payload.assignment.autoReassign,
      reassignment_attempts: payload.assignment.reassignmentAttempts,
      after_failed_attempts: payload.assignment.afterFailedAttempts,
    },
  };

  const { data: response } = await http.patch<ApiResponse>(
    '/admin/driver-settings',
    body,
    { signal },
  );
  return fromResponse(response);
}