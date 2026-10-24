// import { http } from '@/apis/client';
// import type { 
//   CancellationSettings, 
//   RiderCancellationRule, 
//   PolicyExceptionRule, 
//   DriverCancellationRule 
// } from '@/types/cancellation.types';

// // --- API Payload Types (Snake Case) ---

// interface ApiRule {
//   audience: 'rider' | 'driver';
//   kind: 'stage' | 'exception';
//   stage_key: string;
//   position: number;
//   is_active: boolean;
//   rider_charge: string | null;
//   rider_charge_value: string | null;
//   rider_refund: string | null;
//   rider_refund_value: string | null;
//   driver_comp: string | null;
//   driver_comp_value: string | null;
//   treatment: string | null;
//   system_action: string | null;
//   rider_outcome: string | null;
//   driver_fee: string | null;
//   driver_fee_value: string | null;
//   driver_record: string | null;
// }

// interface ApiAccessHold {
//   tracking_window_days: number;
//   serious_before_hold: number;
//   first_hold_hours: number;
//   repeat_within_days: number;
//   second_hold_days: number;
//   future_repeat: string;
//   apply_automatically: boolean;
//   notify_driver: boolean;
//   cancellation_reason_required: boolean;
//   driver_note_required: boolean;
// }

// // 👇 Naya Payload Interface banaya taaki 'any' na lagana pade
// interface ApiPayload {
//   rules: ApiRule[];
//   access_hold: ApiAccessHold;
// }

// interface ApiResponse {
//   data?: {
//     rules?: ApiRule[];
//     access_hold?: ApiAccessHold;
//   };
//   rules?: ApiRule[];
//   access_hold?: ApiAccessHold;
// }

// // --- Mappings ---
// const STAGE_LABELS: Record<string, string> = {
//   more_than_1hr_before: 'More Than 1 hr Before Pickup',
//   within_1hr_before: 'Within 1 hr Before Pickup',
//   driver_travelling: 'Driver Travelling to Pickup',
//   driver_nearby: 'Driver Nearby',
//   driver_arrived: 'Driver Arrived',
//   rider_no_show: 'Rider No-Show',
//   other_disputed: 'Other / Disputed Case',
//   claim_withdrawn: 'Claim Withdrawn • Before Assignment',
//   assigned_over_2hr: 'Assign • More Than 2 hr Before',
//   last_minute_within_2hr: 'Last-Minute • Within 2 hr',
//   driver_enroute: 'Driver Enroute',
//   other_unclassified: 'Other / Unclassified Case',
// };

// const EXCEPTION_LABELS: Record<string, string> = {
//   driver_cancels: 'Driver Cancels',
//   admin_cancels: 'Admin Cancels',
//   assured_cancelled_by_mieride: 'Sharing Assured • Cancelled by Mie Ride',
//   driver_exceeds_delay: 'Driver Exceeds Allowed Delay',
// };

// const CHARGE_MAP: Record<string, string> = {
//   no_charge: 'No Charge', fixed_fee: 'Fixed Fee ($)', pct_25: '25% of Fare',
//   pct_50: '50% of Fare', pct_75: '75% of Fare', full_fare: 'Full Fare',
//   full_fare_plus_wait: 'Full Fare + Wait Charges', payment_on_hold: 'Payment on Hold',
//   custom_amount: 'custom_amount',
// };

// const REFUND_MAP: Record<string, string> = {
//   full: 'Full Refund', remaining_balance: 'Remaining Balance', pct_75: '75% Refund',
//   pct_50: '50% Refund', pct_25: '25% Refund', none: 'No Refund',
//   double: 'Double Refund', pending_review: 'Pending Review', custom_amount: 'custom_refund',
// };

// const COMP_MAP: Record<string, string> = {
//   none: 'No Compensation', fixed_amount: 'Fixed Amount ($)', pct_25: '25% of Driver Pay',
//   pct_50: '50% of Driver Pay', pct_75: '75% of Driver Pay', full_driver_pay: 'Full Driver Pay',
//   pending_review: 'Pending Review', custom_amount: 'custom_compensation',
// };

// const TREATMENT_MAP: Record<string, string> = {
//   standard_reassign: 'Standard Reassign', priority_reassign: 'Priority Reassign',
//   emergency_reassign: 'Emergency Reassign', notify_rider: 'Notify Rider',
//   full_refund: 'Full Refund', double_refund_benefit: 'Double Refund Benefit',
//   free_cancellation_available: 'Free Cancellation Available', send_for_manual_review: 'Send for Manual Review',
//   no_additional_action: 'No Additional Action',
// };

// const SYSTEM_ACTION_MAP: Record<string, string> = {
//   remove_claim: 'Remove Claim', standard_reassign: 'Standard Reassign', priority_reassign: 'Priority Reassign',
//   emergency_reassign: 'Emergency Reassign', post_to_ride_board: 'Post to Ride Board',
//   move_to_manual_assignment: 'Move to Manual Assignment', send_for_manual_review: 'Send for Manual Review',
// };

// const DRIVER_OUTCOME_MAP: Record<string, string> = {
//   no_change: 'No Change', no_charge: 'No Change', booking_protected: 'Booking Protected',
//   protected_until_reassigned: 'Protected Until Reassigned', refund_if_unfilled: 'Refund If Unfilled',
//   protected_or_refund_if_unfilled: 'Protected / Refund If Unfilled', full_refund: 'Full Refund', pending_review: 'Pending Review',
// };

// const DRIVER_FEE_MAP: Record<string, string> = {
//   no_fee: 'No Fee ($0.00)', amount_5: '$5.00', amount_10: '$10.00', amount_20: '$20.00',
//   partial_driver_pay: 'Partial Driver Pay', full_driver_pay: 'Full Driver Pay',
//   custom_amount: 'custom_amount', payout_on_hold: 'Payout on Hold',
// };

// const DRIVER_RECORD_MAP: Record<string, string> = {
//   no_impact: 'No Impact', recorded: 'Recorded', warning: 'Warning',
//   serious: 'Serious', under_review: 'Under Review', admin_review_required: 'Admin Review Required',
// };

// // --- Helper Functions ---
// function getUiValue(map: Record<string, string>, apiVal: string | null, apiAmount: string | null): string {
//   if (!apiVal) return '';
//   const mapped = map[apiVal] || apiVal;
//   if (mapped.startsWith('custom_') && apiAmount) return `${mapped}:${apiAmount}`;
//   return mapped;
// }

// function getApiValue(map: Record<string, string>, uiVal: string): { base: string; amount: string | null } {
//   if (!uiVal) return { base: '', amount: null };
//   const [baseUi = '', amount] = uiVal.split(':');
//   const apiKey = Object.keys(map).find(k => map[k] === baseUi) || baseUi || '';
//   return { base: apiKey, amount: amount || null };
// }

// const DEFAULT_ACCESS_HOLD: ApiAccessHold = {
//   tracking_window_days: 7,
//   serious_before_hold: 3,
//   first_hold_hours: 168,
//   repeat_within_days: 90,
//   second_hold_days: 14,
//   future_repeat: '30d_plus_review',
//   apply_automatically: true,
//   notify_driver: true,
//   cancellation_reason_required: true,
//   driver_note_required: true,
// };

// // --- Transformers ---
// function fromResponse(body: ApiResponse): CancellationSettings {
//   const d = body?.data || body || {};
//   const rules = d.rules || [];

//   const riderStages = rules.filter(r => r.audience === 'rider' && r.kind === 'stage');
//   const riderExceptions = rules.filter(r => r.audience === 'rider' && r.kind === 'exception');
//   const driverStages = rules.filter(r => r.audience === 'driver' && r.kind === 'stage');

//   const riderRules: RiderCancellationRule[] = riderStages.map((r) => ({
//     id: r.stage_key,
//     stage: STAGE_LABELS[r.stage_key] || r.stage_key,
//     riderCharge: getUiValue(CHARGE_MAP, r.rider_charge, r.rider_charge_value),
//     riderRefund: getUiValue(REFUND_MAP, r.rider_refund, r.rider_refund_value),
//     driverCompensation: getUiValue(COMP_MAP, r.driver_comp, r.driver_comp_value),
//     status: r.is_active,
//   }));

//   const policyExceptions: PolicyExceptionRule[] = riderExceptions.map((r) => ({
//     id: r.stage_key,
//     condition: EXCEPTION_LABELS[r.stage_key] || r.stage_key,
//     riderCharge: getUiValue(CHARGE_MAP, r.rider_charge, r.rider_charge_value),
//     riderRefund: getUiValue(REFUND_MAP, r.rider_refund, r.rider_refund_value),
//     treatment: TREATMENT_MAP[r.treatment || ''] || r.treatment || '',
//   }));

//   const driverRules: DriverCancellationRule[] = driverStages.map((r) => ({
//     id: r.stage_key,
//     stage: STAGE_LABELS[r.stage_key] || r.stage_key,
//     systemAction: SYSTEM_ACTION_MAP[r.system_action || ''] || r.system_action || '',
//     riderOutcome: DRIVER_OUTCOME_MAP[r.rider_outcome || ''] || r.rider_outcome || '',
//     driverFee: getUiValue(DRIVER_FEE_MAP, r.driver_fee, r.driver_fee_value),
//     driverRecord: DRIVER_RECORD_MAP[r.driver_record || ''] || r.driver_record || '',
//     status: r.is_active,
//   }));

//   const accessHoldData = d.access_hold || DEFAULT_ACCESS_HOLD;
  
//   const accessHold = {
//     trackingWindowDays: accessHoldData.tracking_window_days,
//     seriousBeforeHold: accessHoldData.serious_before_hold,
//     firstHoldHours: accessHoldData.first_hold_hours,
//     repeatWithinDays: accessHoldData.repeat_within_days,
//     secondHoldDays: accessHoldData.second_hold_days,
//     futureRepeat: accessHoldData.future_repeat,
//     applyAutomatically: accessHoldData.apply_automatically,
//     notifyDriver: accessHoldData.notify_driver,
//     cancellationReasonRequired: accessHoldData.cancellation_reason_required,
//     driverNoteRequired: accessHoldData.driver_note_required,
//   };

//   return { riderRules, policyExceptions, driverRules, accessHold };
// }

// // 👇 FIX: any ki jagah ApiPayload return type kiya
// function toPayload(settings: CancellationSettings): ApiPayload {
//   const rules: ApiRule[] = [];

//   settings.riderRules.forEach((r, index) => {
//     const charge = getApiValue(CHARGE_MAP, r.riderCharge);
//     const refund = getApiValue(REFUND_MAP, r.riderRefund);
//     const comp = getApiValue(COMP_MAP, r.driverCompensation);
//     const stageKey = Object.keys(STAGE_LABELS).find(k => STAGE_LABELS[k] === r.stage) || r.id;

//     rules.push({
//       audience: 'rider', kind: 'stage', stage_key: stageKey, position: index + 1, is_active: r.status,
//       rider_charge: charge.base || null, rider_charge_value: charge.amount,
//       rider_refund: refund.base || null, rider_refund_value: refund.amount,
//       driver_comp: comp.base || null, driver_comp_value: comp.amount,
//       treatment: null, system_action: null, rider_outcome: null, driver_fee: null, driver_fee_value: null, driver_record: null,
//     });
//   });

//   settings.policyExceptions.forEach((r, index) => {
//     const charge = getApiValue(CHARGE_MAP, r.riderCharge);
//     const refund = getApiValue(REFUND_MAP, r.riderRefund);
//     const stageKey = Object.keys(EXCEPTION_LABELS).find(k => EXCEPTION_LABELS[k] === r.condition) || r.id;

//     rules.push({
//       audience: 'rider', kind: 'exception', stage_key: stageKey, position: index + 1, is_active: true,
//       rider_charge: charge.base || null, rider_charge_value: charge.amount,
//       rider_refund: refund.base || null, rider_refund_value: refund.amount,
//       driver_comp: null, driver_comp_value: null,
//       treatment: Object.keys(TREATMENT_MAP).find(k => TREATMENT_MAP[k] === r.treatment) || r.treatment || null,
//       system_action: null, rider_outcome: null, driver_fee: null, driver_fee_value: null, driver_record: null,
//     });
//   });

//   settings.driverRules.forEach((r, index) => {
//     const fee = getApiValue(DRIVER_FEE_MAP, r.driverFee);
//     const stageKey = Object.keys(STAGE_LABELS).find(k => STAGE_LABELS[k] === r.stage) || r.id;

//     rules.push({
//       audience: 'driver', kind: 'stage', stage_key: stageKey, position: index + 1, is_active: r.status,
//       rider_charge: null, rider_charge_value: null, rider_refund: null, rider_refund_value: null, driver_comp: null, driver_comp_value: null,
//       treatment: null,
//       system_action: Object.keys(SYSTEM_ACTION_MAP).find(k => SYSTEM_ACTION_MAP[k] === r.systemAction) || r.systemAction || null,
//       rider_outcome: Object.keys(DRIVER_OUTCOME_MAP).find(k => DRIVER_OUTCOME_MAP[k] === r.riderOutcome) || r.riderOutcome || null,
//       driver_fee: fee.base || null, driver_fee_value: fee.amount,
//       driver_record: Object.keys(DRIVER_RECORD_MAP).find(k => DRIVER_RECORD_MAP[k] === r.driverRecord) || r.driverRecord || null,
//     });
//   });

//   return {
//     rules,
//     access_hold: {
//       tracking_window_days: settings.accessHold.trackingWindowDays,
//       serious_before_hold: settings.accessHold.seriousBeforeHold,
//       first_hold_hours: settings.accessHold.firstHoldHours,
//       repeat_within_days: settings.accessHold.repeatWithinDays,
//       second_hold_days: settings.accessHold.secondHoldDays,
//       future_repeat: settings.accessHold.futureRepeat,
//       apply_automatically: settings.accessHold.applyAutomatically,
//       notify_driver: settings.accessHold.notifyDriver,
//       cancellation_reason_required: settings.accessHold.cancellationReasonRequired,
//       driver_note_required: settings.accessHold.driverNoteRequired,
//     },
//   };
// }

// export async function fetchCancellationSettings(signal?: AbortSignal): Promise<CancellationSettings> {
//   const { data: body } = await http.get<ApiResponse>('/admin/cancellation-settings', { signal });
//   return fromResponse(body);
// }

// export async function updateCancellationSettings(payload: CancellationSettings, signal?: AbortSignal): Promise<CancellationSettings> {
//   const apiPayload = toPayload(payload);
//   const { data: body } = await http.patch<ApiResponse>('/admin/cancellation-settings', apiPayload, { signal });
//   return fromResponse(body);
// }

import { http } from '@/apis/client';
import type { 
  CancellationSettings, 
  RiderCancellationRule, 
  PolicyExceptionRule, 
  DriverCancellationRule 
} from '@/types/cancellation.types';

// --- API Payload Types (Snake Case) ---

// Ye interface PATCH (Save) ke liye use hoga jisme audience aur kind chahiye
interface ApiRulePatch {
  audience: 'rider' | 'driver';
  kind: 'stage' | 'exception';
  stage_key: string;
  position: number;
  is_active: boolean;
  rider_charge: string | null;
  rider_charge_value: string | null;
  rider_refund: string | null;
  rider_refund_value: string | null;
  driver_comp: string | null;
  driver_comp_value: string | null;
  treatment: string | null;
  system_action: string | null;
  rider_outcome: string | null;
  driver_fee: string | null;
  driver_fee_value: string | null;
  driver_record: string | null;
}

// Ye interface GET (Fetch) ke liye use hoga
interface ApiRuleGet {
  stage_key: string;
  position: number;
  is_active: boolean;
  rider_charge: string | null;
  rider_charge_value: string | null;
  rider_refund: string | null;
  rider_refund_value: string | null;
  driver_comp: string | null;
  driver_comp_value: string | null;
  treatment: string | null;
  system_action: string | null;
  rider_outcome: string | null;
  driver_fee: string | null;
  driver_fee_value: string | null;
  driver_record: string | null;
}

interface ApiAccessHold {
  tracking_window_days: number;
  serious_before_hold: number;
  first_hold_hours: number;
  repeat_within_days: number;
  second_hold_days: number;
  future_repeat: string;
  apply_automatically: boolean;
  notify_driver: boolean;
  cancellation_reason_required: boolean;
  driver_note_required: boolean;
}

// PATCH Request Payload
interface ApiPatchPayload {
  rules: ApiRulePatch[];
  access_hold: ApiAccessHold;
}

// GET Response Payload
interface ApiGetResponse {
  data: {
    rider_stages?: ApiRuleGet[];
    rider_exceptions?: ApiRuleGet[];
    driver_stages?: ApiRuleGet[];
    access_hold?: ApiAccessHold;
  };
}

// --- Mappings ---
const STAGE_LABELS: Record<string, string> = {
  more_than_1hr_before: 'More Than 1 hr Before Pickup',
  within_1hr_before: 'Within 1 hr Before Pickup',
  driver_travelling: 'Driver Travelling to Pickup',
  driver_nearby: 'Driver Nearby',
  driver_arrived: 'Driver Arrived',
  rider_no_show: 'Rider No-Show',
  other_disputed: 'Other / Disputed Case',
  claim_withdrawn: 'Claim Withdrawn • Before Assignment',
  assigned_over_2hr: 'Assign • More Than 2 hr Before',
  last_minute_within_2hr: 'Last-Minute • Within 2 hr',
  driver_enroute: 'Driver Enroute',
  other_unclassified: 'Other / Unclassified Case',
};

const EXCEPTION_LABELS: Record<string, string> = {
  driver_cancels: 'Driver Cancels',
  admin_cancels: 'Admin Cancels',
  assured_cancelled_by_mieride: 'Sharing Assured • Cancelled by Mie Ride',
  driver_exceeds_delay: 'Driver Exceeds Allowed Delay',
};

const CHARGE_MAP: Record<string, string> = {
  no_charge: 'No Charge', fixed_fee: 'Fixed Fee ($)', pct_25: '25% of Fare',
  pct_50: '50% of Fare', pct_75: '75% of Fare', full_fare: 'Full Fare',
  full_fare_plus_wait: 'Full Fare + Wait Charges', payment_on_hold: 'Payment on Hold',
  custom_amount: 'custom_amount',
};

const REFUND_MAP: Record<string, string> = {
  full: 'Full Refund', remaining_balance: 'Remaining Balance', pct_75: '75% Refund',
  pct_50: '50% Refund', pct_25: '25% Refund', none: 'No Refund',
  double: 'Double Refund', pending_review: 'Pending Review', custom_amount: 'custom_refund',
};

const COMP_MAP: Record<string, string> = {
  none: 'No Compensation', fixed_amount: 'Fixed Amount ($)', pct_25: '25% of Driver Pay',
  pct_50: '50% of Driver Pay', pct_75: '75% of Driver Pay', full_driver_pay: 'Full Driver Pay',
  pending_review: 'Pending Review', custom_amount: 'custom_compensation',
};

const TREATMENT_MAP: Record<string, string> = {
  standard_reassign: 'Standard Reassign', priority_reassign: 'Priority Reassign',
  emergency_reassign: 'Emergency Reassign', notify_rider: 'Notify Rider',
  full_refund: 'Full Refund', double_refund_benefit: 'Double Refund Benefit',
  free_cancellation_available: 'Free Cancellation Available', send_for_manual_review: 'Send for Manual Review',
  no_additional_action: 'No Additional Action',
};

const SYSTEM_ACTION_MAP: Record<string, string> = {
  remove_claim: 'Remove Claim', standard_reassign: 'Standard Reassign', priority_reassign: 'Priority Reassign',
  emergency_reassign: 'Emergency Reassign', post_to_ride_board: 'Post to Ride Board',
  move_to_manual_assignment: 'Move to Manual Assignment', send_for_manual_review: 'Send for Manual Review',
};

const DRIVER_OUTCOME_MAP: Record<string, string> = {
  no_change: 'No Change', no_charge: 'No Change', booking_protected: 'Booking Protected',
  protected_until_reassigned: 'Protected Until Reassigned', refund_if_unfilled: 'Refund If Unfilled',
  protected_or_refund_if_unfilled: 'Protected / Refund If Unfilled', full_refund: 'Full Refund', pending_review: 'Pending Review',
};

const DRIVER_FEE_MAP: Record<string, string> = {
  no_fee: 'No Fee ($0.00)', amount_5: '$5.00', amount_10: '$10.00', amount_20: '$20.00',
  partial_driver_pay: 'Partial Driver Pay', full_driver_pay: 'Full Driver Pay',
  custom_amount: 'custom_amount', payout_on_hold: 'Payout on Hold',
};

const DRIVER_RECORD_MAP: Record<string, string> = {
  no_impact: 'No Impact', recorded: 'Recorded', warning: 'Warning',
  serious: 'Serious', under_review: 'Under Review', admin_review_required: 'Admin Review Required',
};

// --- Helpers ---

function getUiValue(map: Record<string, string>, apiVal: string | null, apiAmount: string | null): string {
  if (!apiVal) return '';
  const mapped = map[apiVal] || apiVal;
  if (mapped.startsWith('custom_') && apiAmount) return `${mapped}:${apiAmount}`;
  return mapped;
}

function getApiValue(map: Record<string, string>, uiVal: string): { base: string; amount: string | null } {
  if (!uiVal) return { base: '', amount: null };
  const [baseUi = '', amount] = uiVal.split(':');
  const apiKey = Object.keys(map).find(k => map[k] === baseUi) || baseUi || '';
  return { base: apiKey, amount: amount || null };
}

const DEFAULT_ACCESS_HOLD: ApiAccessHold = {
  tracking_window_days: 7,
  serious_before_hold: 3,
  first_hold_hours: 168,
  repeat_within_days: 90,
  second_hold_days: 14,
  future_repeat: '30d_plus_review',
  apply_automatically: true,
  notify_driver: true,
  cancellation_reason_required: true,
  driver_note_required: true,
};

// --- Transformers ---

// GET Response ko Frontend format me convert karta hai
function fromResponse(body: ApiGetResponse): CancellationSettings {
  const d = body.data || {};
  const riderStages = d.rider_stages || [];
  const riderExceptions = d.rider_exceptions || [];
  const driverStages = d.driver_stages || [];

  const riderRules: RiderCancellationRule[] = riderStages.map((r) => ({
    id: r.stage_key,
    stage: STAGE_LABELS[r.stage_key] || r.stage_key,
    riderCharge: getUiValue(CHARGE_MAP, r.rider_charge, r.rider_charge_value),
    riderRefund: getUiValue(REFUND_MAP, r.rider_refund, r.rider_refund_value),
    driverCompensation: getUiValue(COMP_MAP, r.driver_comp, r.driver_comp_value),
    status: r.is_active,
  }));

  const policyExceptions: PolicyExceptionRule[] = riderExceptions.map((r) => ({
    id: r.stage_key,
    condition: EXCEPTION_LABELS[r.stage_key] || r.stage_key,
    riderCharge: getUiValue(CHARGE_MAP, r.rider_charge, r.rider_charge_value),
    riderRefund: getUiValue(REFUND_MAP, r.rider_refund, r.rider_refund_value),
    treatment: TREATMENT_MAP[r.treatment || ''] || r.treatment || '',
  }));

  const driverRules: DriverCancellationRule[] = driverStages.map((r) => ({
    id: r.stage_key,
    stage: STAGE_LABELS[r.stage_key] || r.stage_key,
    systemAction: SYSTEM_ACTION_MAP[r.system_action || ''] || r.system_action || '',
    riderOutcome: DRIVER_OUTCOME_MAP[r.rider_outcome || ''] || r.rider_outcome || '',
    driverFee: getUiValue(DRIVER_FEE_MAP, r.driver_fee, r.driver_fee_value),
    driverRecord: DRIVER_RECORD_MAP[r.driver_record || ''] || r.driver_record || '',
    status: r.is_active,
  }));

  const accessHoldData = d.access_hold || DEFAULT_ACCESS_HOLD;
  
  const accessHold = {
    trackingWindowDays: accessHoldData.tracking_window_days,
    seriousBeforeHold: accessHoldData.serious_before_hold,
    firstHoldHours: accessHoldData.first_hold_hours,
    repeatWithinDays: accessHoldData.repeat_within_days,
    secondHoldDays: accessHoldData.second_hold_days,
    futureRepeat: accessHoldData.future_repeat,
    applyAutomatically: accessHoldData.apply_automatically,
    notifyDriver: accessHoldData.notify_driver,
    cancellationReasonRequired: accessHoldData.cancellation_reason_required,
    driverNoteRequired: accessHoldData.driver_note_required,
  };

  return { riderRules, policyExceptions, driverRules, accessHold };
}

// Frontend data ko PATCH Request ke single 'rules' array me convert karta hai
function toPayload(settings: CancellationSettings): ApiPatchPayload {
  const rules: ApiRulePatch[] = [];

  // Rider Stages
  settings.riderRules.forEach((r, index) => {
    const charge = getApiValue(CHARGE_MAP, r.riderCharge);
    const refund = getApiValue(REFUND_MAP, r.riderRefund);
    const comp = getApiValue(COMP_MAP, r.driverCompensation);
    const stageKey = Object.keys(STAGE_LABELS).find(k => STAGE_LABELS[k] === r.stage) || r.id;

    rules.push({
      audience: 'rider', kind: 'stage', stage_key: stageKey, position: index + 1, is_active: r.status,
      rider_charge: charge.base || null, rider_charge_value: charge.amount,
      rider_refund: refund.base || null, rider_refund_value: refund.amount,
      driver_comp: comp.base || null, driver_comp_value: comp.amount,
      treatment: null, system_action: null, rider_outcome: null, driver_fee: null, driver_fee_value: null, driver_record: null,
    });
  });

  // Rider Exceptions
  settings.policyExceptions.forEach((r, index) => {
    const charge = getApiValue(CHARGE_MAP, r.riderCharge);
    const refund = getApiValue(REFUND_MAP, r.riderRefund);
    const stageKey = Object.keys(EXCEPTION_LABELS).find(k => EXCEPTION_LABELS[k] === r.condition) || r.id;

    rules.push({
      audience: 'rider', kind: 'exception', stage_key: stageKey, position: index + 1, is_active: true,
      rider_charge: charge.base || null, rider_charge_value: charge.amount,
      rider_refund: refund.base || null, rider_refund_value: refund.amount,
      driver_comp: null, driver_comp_value: null,
      treatment: Object.keys(TREATMENT_MAP).find(k => TREATMENT_MAP[k] === r.treatment) || r.treatment || null,
      system_action: null, rider_outcome: null, driver_fee: null, driver_fee_value: null, driver_record: null,
    });
  });

  // Driver Stages
  settings.driverRules.forEach((r, index) => {
    const fee = getApiValue(DRIVER_FEE_MAP, r.driverFee);
    const stageKey = Object.keys(STAGE_LABELS).find(k => STAGE_LABELS[k] === r.stage) || r.id;

    rules.push({
      audience: 'driver', kind: 'stage', stage_key: stageKey, position: index + 1, is_active: r.status,
      rider_charge: null, rider_charge_value: null, rider_refund: null, rider_refund_value: null, driver_comp: null, driver_comp_value: null,
      treatment: null,
      system_action: Object.keys(SYSTEM_ACTION_MAP).find(k => SYSTEM_ACTION_MAP[k] === r.systemAction) || r.systemAction || null,
      rider_outcome: Object.keys(DRIVER_OUTCOME_MAP).find(k => DRIVER_OUTCOME_MAP[k] === r.riderOutcome) || r.riderOutcome || null,
      driver_fee: fee.base || null, driver_fee_value: fee.amount,
      driver_record: Object.keys(DRIVER_RECORD_MAP).find(k => DRIVER_RECORD_MAP[k] === r.driverRecord) || r.driverRecord || null,
    });
  });

  return {
    rules,
    access_hold: {
      tracking_window_days: settings.accessHold.trackingWindowDays,
      serious_before_hold: settings.accessHold.seriousBeforeHold,
      first_hold_hours: settings.accessHold.firstHoldHours,
      repeat_within_days: settings.accessHold.repeatWithinDays,
      second_hold_days: settings.accessHold.secondHoldDays,
      future_repeat: settings.accessHold.futureRepeat,
      apply_automatically: settings.accessHold.applyAutomatically,
      notify_driver: settings.accessHold.notifyDriver,
      cancellation_reason_required: settings.accessHold.cancellationReasonRequired,
      driver_note_required: settings.accessHold.driverNoteRequired,
    },
  };
}

// --- API Calls ---

export async function fetchCancellationSettings(signal?: AbortSignal): Promise<CancellationSettings> {
  const { data: body } = await http.get<ApiGetResponse>('/admin/cancellation-settings', { signal });
  return fromResponse(body);
}

export async function updateCancellationSettings(payload: CancellationSettings, signal?: AbortSignal): Promise<CancellationSettings> {
  const apiPayload = toPayload(payload);
  
  // PATCH request me backend naye structure (rules) ko expect kar raha hai
  const { data: body } = await http.patch<ApiGetResponse>(
    '/admin/cancellation-settings', 
    apiPayload, 
    { signal }
  );
  
  return fromResponse(body);
}