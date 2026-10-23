export const CANCELLATION_QUERY_KEY = ['cancellation-settings'] as const;
export const CANCELLATION_STALE_TIME = 5 * 60_000;

// --- Rider Cancellations Options ---

export const RIDER_CHARGE_OPTIONS = [
  { value: 'No Charge', label: 'No Charge' },
  { value: 'Fixed Fee ($)', label: 'Fixed Fee ($)' },
  { value: '25% of Fare', label: '25% of Fare' },
  { value: '50% of Fare', label: '50% of Fare' },
  { value: '75% of Fare', label: '75% of Fare' },
  { value: 'Full Fare', label: 'Full Fare' },
  { value: 'Full Fare + Wait Charges', label: 'Full Fare + Wait Charges' },
  { value: 'Payment on Hold', label: 'Payment on Hold' },
  { value: 'custom_amount', label: 'Custom Amount' }, // Special handling
];

export const RIDER_REFUND_OPTIONS = [
  { value: 'Full Refund', label: 'Full Refund' },
  { value: 'Remaining Balance', label: 'Remaining Balance' },
  { value: '75% Refund', label: '75% Refund' },
  { value: '50% Refund', label: '50% Refund' },
  { value: '25% Refund', label: '25% Refund' },
  { value: 'No Refund', label: 'No Refund' },
  { value: 'Double Refund', label: 'Double Refund' },
  { value: 'Pending Review', label: 'Pending Review' },
  { value: 'custom_refund', label: 'Custom Refund' },
];

export const DRIVER_COMPENSATION_OPTIONS = [
  { value: 'No Compensation', label: 'No Compensation' },
  { value: 'Fixed Amount ($)', label: 'Fixed Amount ($)' },
  { value: '25% of Driver Pay', label: '25% of Driver Pay' },
  { value: '50% of Driver Pay', label: '50% of Driver Pay' },
  { value: '75% of Driver Pay', label: '75% of Driver Pay' },
  { value: 'Full Driver Pay', label: 'Full Driver Pay' },
  { value: 'Pending Review', label: 'Pending Review' },
  { value: 'custom_compensation', label: 'Custom Amount' },
];

export const TREATMENT_OPTIONS = [
  { value: 'Standard Reassign', label: 'Standard Reassign' },
  { value: 'Priority Reassign', label: 'Priority Reassign' },
  { value: 'Emergency Reassign', label: 'Emergency Reassign' },
  { value: 'Notify Rider', label: 'Notify Rider' },
  { value: 'Full Refund', label: 'Full Refund' },
  { value: 'Double Refund Benefit', label: 'Double Refund Benefit' },
  { value: 'Free Cancellation Available', label: 'Free Cancellation Available' },
  { value: 'Send for Manual Review', label: 'Send for Manual Review' },
  { value: 'No Additional Action', label: 'No Additional Action' },
];









// --- Driver Cancellations Options ---


export const SYSTEM_ACTION_OPTIONS = [
  { value: 'remove_claim', label: 'Remove Claim' },
  { value: 'standard_reassign', label: 'Standard Reassign' },
  { value: 'priority_reassign', label: 'Priority Reassign' },
  { value: 'emergency_reassign', label: 'Emergency Reassign' },
  { value: 'post_to_ride_board', label: 'Post to Ride Board' },
  { value: 'move_to_manual_assignment', label: 'Move to Manual Assignment' },
  { value: 'send_for_manual_review', label: 'Send for Manual Review' },
] as const;

export const DRIVER_OUTCOME_OPTIONS = [
  { value: 'no_change', label: 'No Change' },
  { value: 'booking_protected', label: 'Booking Protected' },
  { value: 'protected_until_reassigned', label: 'Protected Until Reassigned' },
  { value: 'refund_if_unfilled', label: 'Refund If Unfilled' },
  { value: 'protected_or_refund_if_unfilled', label: 'Protected / Refund If Unfilled' },
  { value: 'full_refund', label: 'Full Refund' },
  { value: 'pending_review', label: 'Pending Review' },
] as const;

export const DRIVER_FEE_OPTIONS = [
  { value: 'no_fee', label: 'No Fee ($0.00)' },
  { value: 'amount_5', label: '$5.00' },
  { value: 'amount_10', label: '$10.00' },
  { value: 'amount_20', label: '$20.00' },
  { value: 'partial_driver_pay', label: 'Partial Driver Pay' },
  { value: 'full_driver_pay', label: 'Full Driver Pay' },
  { value: 'custom_amount', label: 'Custom Amount' },
  { value: 'payout_on_hold', label: 'Payout on Hold' },
] as const;

export const DRIVER_RECORD_OPTIONS = [
  { value: 'no_impact', label: 'No Impact' },
  { value: 'recorded', label: 'Recorded' },
  { value: 'warning', label: 'Warning' },
  { value: 'serious', label: 'Serious' },
  { value: 'under_review', label: 'Under Review' },
  { value: 'admin_review_required', label: 'Admin Review Required' },
] as const;

// --- Ride Access Hold Options ---
export const TRACKING_WINDOW_OPTIONS = [
  { value: '7', label: '7 Days' },
  { value: '14', label: '14 Days' },
  { value: '30', label: '30 Days' },
  { value: '60', label: '60 Days' },
  { value: '90', label: '90 Days' },
] as const;

export const REPEAT_WITHIN_OPTIONS = [
  { value: '30', label: '30 Days' },
  { value: '60', label: '60 Days' },
  { value: '90', label: '90 Days' },
  { value: '180', label: '180 Days' },
] as const;

export const FUTURE_REPEAT_OPTIONS = [
  { value: '30d_plus_review', label: '30 Days + Admin Review' },
  { value: '60d_plus_review', label: '60 Days + Admin Review' },
  { value: 'hold_until_review', label: 'Hold Until Admin Review' },
  { value: 'manual_review_only', label: 'Manual Review Only' },
] as const;

export const FIRST_HOLD_OPTIONS = [
  { value: '24', label: '24 Hours' },
  { value: '72', label: '3 Days' },
  { value: '168', label: '7 Days' },
  { value: '336', label: '14 Days' },
] as const;

export const SECOND_HOLD_OPTIONS = [
  { value: '7', label: '7 Days' },
  { value: '14', label: '14 Days' },
  { value: '30', label: '30 Days' },
] as const;