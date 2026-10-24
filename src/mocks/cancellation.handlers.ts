import { http, HttpResponse } from 'msw';
import type { ApiEnvelope } from '@/apis/client';
import type { CancellationSettings } from '@/types/cancellation.types';
import { CANCELLATION_SETTINGS_FIXTURE } from './fixtures/cancellation';
import { apiUrl } from './utils';

// 👇 1. Naye Types define kiye (bina any ke)
export interface ApiRule {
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

export interface ApiAccessHold {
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

export interface CancellationApiResponseData {
  rules: ApiRule[];
  access_hold: ApiAccessHold;
}

// Mock data helper (Frontend format -> Backend rules array)
function formatToApiResponse(data: CancellationSettings): CancellationApiResponseData {
  // 👇 2. any[] ki jagah ApiRule[] kiya
  const rules: ApiRule[] = [];

  data.riderRules.forEach((r, i) => {
    const [charge, cVal] = r.riderCharge.split(':');
    const [refund, rVal] = r.riderRefund.split(':');
    const [comp, coVal] = r.driverCompensation.split(':');
    
    rules.push({
      audience: 'rider', 
      kind: 'stage', 
      stage_key: r.id, 
      position: i + 1, 
      is_active: r.status,
      rider_charge: charge || '', 
      rider_charge_value: cVal || null,
      rider_refund: refund || '', 
      rider_refund_value: rVal || null,
      driver_comp: comp || '', 
      driver_comp_value: coVal || null,
      treatment: null, 
      system_action: null, 
      rider_outcome: null, 
      driver_fee: null, 
      driver_fee_value: null, 
      driver_record: null,
    });
  });

  data.policyExceptions.forEach((r, i) => {
    const [charge, cVal] = r.riderCharge.split(':');
    const [refund, rVal] = r.riderRefund.split(':');
    
    rules.push({
      audience: 'rider', 
      kind: 'exception', 
      stage_key: r.id, 
      position: i + 1, 
      is_active: true,
      rider_charge: charge || '', 
      rider_charge_value: cVal || null,
      rider_refund: refund || '', 
      rider_refund_value: rVal || null,
      driver_comp: null, 
      driver_comp_value: null, 
      treatment: r.treatment,
      system_action: null, 
      rider_outcome: null, 
      driver_fee: null, 
      driver_fee_value: null, 
      driver_record: null,
    });
  });

  data.driverRules.forEach((r, i) => {
    const [fee, fVal] = r.driverFee.split(':');
    
    rules.push({
      audience: 'driver', 
      kind: 'stage', 
      stage_key: r.id, 
      position: i + 1, 
      is_active: r.status,
      rider_charge: null, 
      rider_charge_value: null, 
      rider_refund: null, 
      rider_refund_value: null, 
      driver_comp: null, 
      driver_comp_value: null,
      treatment: null, 
      system_action: r.systemAction, 
      rider_outcome: r.riderOutcome,
      driver_fee: fee || '', 
      driver_fee_value: fVal || null, 
      driver_record: r.driverRecord,
    });
  });

  return {
    rules,
    access_hold: {
      tracking_window_days: data.accessHold.trackingWindowDays,
      serious_before_hold: data.accessHold.seriousBeforeHold,
      first_hold_hours: data.accessHold.firstHoldHours,
      repeat_within_days: data.accessHold.repeatWithinDays,
      second_hold_days: data.accessHold.secondHoldDays,
      future_repeat: data.accessHold.futureRepeat,
      apply_automatically: data.accessHold.applyAutomatically,
      notify_driver: data.accessHold.notifyDriver,
      cancellation_reason_required: data.accessHold.cancellationReasonRequired,
      driver_note_required: data.accessHold.driverNoteRequired,
    },
  };
}

let settings = structuredClone(CANCELLATION_SETTINGS_FIXTURE);

export const cancellationHandlers = [
  http.get(apiUrl('/admin/cancellation-settings'), () => {
    // 👇 3. ApiEnvelope<any> ki jagah ApiEnvelope<CancellationApiResponseData> kiya
    return HttpResponse.json<ApiEnvelope<CancellationApiResponseData>>({
      data: formatToApiResponse(settings),
    });
  }),

  http.patch(apiUrl('/admin/cancellation-settings'), async ({ request }) => {
    // 👇 4. as any ki jagah as CancellationApiResponseData kiya
    const payload = (await request.json()) as CancellationApiResponseData;
    
    // For testing, we just return the payload back wrapped in data
    return HttpResponse.json<ApiEnvelope<CancellationApiResponseData>>({ 
      data: payload 
    });
  }),
];

export function resetCancellationMocks() {
  settings = structuredClone(CANCELLATION_SETTINGS_FIXTURE);
}