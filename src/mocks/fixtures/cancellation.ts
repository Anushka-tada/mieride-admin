import type { CancellationSettings } from '@/types/cancellation.types';

export const CANCELLATION_SETTINGS_FIXTURE: CancellationSettings = {
  riderRules: [
    { id: '1', stage: 'More Than 1 hr Before Pickup', riderCharge: 'Fixed Fee ($)', riderRefund: 'Remaining Balance', driverCompensation: 'No Compensation', status: true },
    { id: '2', stage: 'Within 1 hr Before Pickup', riderCharge: '25% of Fare', riderRefund: '75% Refund', driverCompensation: '25% of Driver Pay', status: true },
    { id: '3', stage: 'Driver Travelling to Pickup', riderCharge: '50% of Fare', riderRefund: '50% Refund', driverCompensation: '50% of Driver Pay', status: true },
    { id: '4', stage: 'Driver Nearby', riderCharge: '75% of Fare', riderRefund: '25% Refund', driverCompensation: '75% of Driver Pay', status: true },
    { id: '5', stage: 'Driver Arrived', riderCharge: 'Full Fare', riderRefund: 'No Refund', driverCompensation: 'Full Driver Pay', status: true },
    { id: '6', stage: 'Rider No-Show', riderCharge: 'Full Fare + Wait Charges', riderRefund: 'No Refund', driverCompensation: 'Full Driver Pay', status: true },
    { id: '7', stage: 'Other / Disputed Case', riderCharge: 'Payment on Hold', riderRefund: 'Pending Review', driverCompensation: 'Pending Review', status: true },
  ],
  policyExceptions: [
    { id: '1', condition: 'Driver Cancels', riderCharge: 'No Charge', riderRefund: 'Full Refund', treatment: 'Priority Reassign' },
    { id: '2', condition: 'Admin Cancels', riderCharge: 'No Charge', riderRefund: 'Full Refund', treatment: 'Notify Rider' },
    { id: '3', condition: 'Sharing Assured • Cancelled by Mie Ride', riderCharge: 'No Charge', riderRefund: 'Double Refund', treatment: 'Policy Benefit' },
    { id: '4', condition: 'Driver Exceeds Allowed Delay', riderCharge: 'No Charge', riderRefund: 'Full Refund', treatment: 'Rider May Cancel Free' },
  ],
  driverRules: [
    { id: '1', stage: 'Claim Withdrawn • Before Assignment', systemAction: 'remove_claim', riderOutcome: 'no_change', driverFee: 'no_fee', driverRecord: 'no_impact', status: true },
    { id: '2', stage: 'Assign • More Than 2 hr Before', systemAction: 'priority_reassign', riderOutcome: 'no_change', driverFee: 'amount_5', driverRecord: 'warning', status: true },
    { id: '3', stage: 'Last-Minute • Within 2 hr', systemAction: 'priority_reassign', riderOutcome: 'no_change', driverFee: 'amount_10', driverRecord: 'serious', status: true },
    { id: '4', stage: 'Driver Enroute', systemAction: 'emergency_reassign', riderOutcome: 'protected_or_refund_if_unfilled', driverFee: 'amount_20', driverRecord: 'serious', status: true },
    { id: '5', stage: 'Other / Unclassified Case', systemAction: 'send_for_manual_review', riderOutcome: 'booking_protected', driverFee: 'payout_on_hold', driverRecord: 'under_review', status: true },
  ],
  accessHold: {
    trackingWindowDays: 7,
    seriousBeforeHold: 3,
    firstHoldHours: 168,
    repeatWithinDays: 90,
    secondHoldDays: 14,
    futureRepeat: '30d_plus_review',
    applyAutomatically: true,
    notifyDriver: true,
    cancellationReasonRequired: true,
    driverNoteRequired: true,
  },
};