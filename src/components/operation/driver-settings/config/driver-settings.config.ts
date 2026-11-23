export const DRIVER_SETTINGS_QUERY_KEY = ['driver-settings'] as const;
export const DRIVER_SETTINGS_STALE_TIME = 5 * 60_000;

export const PAY_RULE_OPTIONS = [
  { value: 'fare_percentage', label: 'Fare Percentage (%)' },
  { value: 'per_kilometre', label: 'Per Kilometre ($/Km)' },
] as const;

export const PAYOUT_CYCLE_OPTIONS = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'fortnightly', label: 'Every Two Weeks' },
  { value: 'monthly', label: 'Monthly' },
] as const;

export const PAYOUT_DAY_OPTIONS = [
  { value: 'monday', label: 'Monday' },
  { value: 'tuesday', label: 'Tuesday' },
  { value: 'wednesday', label: 'Wednesday' },
  { value: 'thursday', label: 'Thursday' },
  { value: 'friday', label: 'Friday' },
  { value: 'saturday', label: 'Saturday' },
  { value: 'sunday', label: 'Sunday' },
] as const;

// --- Instant Rules ---
export const INSTANT_METHOD_OPTIONS = [
  { value: 'direct_offer', label: 'Direct Offer', description: 'Send to the best-matched driver.' },
  { value: 'sequential_offer', label: 'Sequential Offer', description: 'Offer to drivers one at a time.' },
  { value: 'broadcast_offer', label: 'Broadcast Offer', description: 'Send to multiple drivers at once.' },
  { value: 'manual', label: 'Manual Assignment', description: 'Let an admin select the driver.' },
] as const;

export const RESPONSE_TIME_OPTIONS = [
  { value: '60', label: '60 sec' },
  { value: '90', label: '90 sec' },
  { value: '120', label: '2 min' },
  { value: '300', label: '5 min' },
] as const;

export const RETRY_DELAY_OPTIONS = [
  { value: '10', label: '10 sec' },
  { value: '30', label: '30 sec' },
  { value: '60', label: '60 sec' },
  { value: '90', label: '90 sec' },
  { value: '120', label: '2 min' },
  { value: '300', label: '5 min' },
] as const;

export const FAILED_ATTEMPT_OPTIONS = [
  { value: 'move_to_manual', label: 'Move to Manual' },
  { value: 'post_to_ride_board', label: 'Post to Ride Board' },
  { value: 'increase_pay_and_retry', label: 'Increase Pay & Retry' },
] as const;

// --- Scheduled Rules ---
export const SCHEDULED_METHOD_OPTIONS = [
  { value: 'ride_board', label: 'Ride Board', description: 'Let eligible drivers claim the ride.' },
  { value: 'direct_offer', label: 'Direct Offer', description: 'Send to a selected driver.' },
  { value: 'auto_assign', label: 'Auto-Assign', description: 'Assign the best available driver automatically.' },
  { value: 'manual', label: 'Manual Assignment', description: 'Let an admin select the driver.' },
] as const;

export const KEEP_ON_BOARD_OPTIONS = [
  { value: 'claimed', label: 'Until Claimed' },
  { value: '30', label: 'Until 30 min Before Pickup' },
  { value: '60', label: 'Until 1 hr Before Pickup' },
  { value: '120', label: 'Until 2 hrs Before Pickup' },
  { value: '240', label: 'Until 4 hrs Before Pickup' },
  { value: '720', label: 'Until 12 hrs Before Pickup' },
  { value: 'custom', label: 'Custom Cutoff' },
] as const;

export const AFTER_BOARD_EXPIRY_OPTIONS = [
  { value: 'auto_assign', label: 'Auto-Assign Best Driver' },
  { value: 'direct_offer', label: 'Send Direct Offer' },
  { value: 'move_to_manual', label: 'Move to Manual Assignment' },
  { value: 'increase_pay_repost', label: 'Increase Pay & Repost' },
  { value: 'keep_unassigned', label: 'Keep Ride Unassigned' },
] as const;

export const REPOST_INTERVAL_OPTIONS = [
  { value: '15', label: '15 min' },
  { value: '30', label: '30 min' },
  { value: '60', label: '60 min' },
  { value: '120', label: '2 hrs' },
] as const;

export const RECONFIRMATION_OPTIONS = [
  { value: '15', label: '15 min before pickup' },
  { value: '30', label: '30 min before pickup' },
  { value: '60', label: '60 min before pickup' },
  { value: '120', label: '2 hours before pickup' },
  { value: 'not_required', label: 'Not Required' },
] as const;

export const CONFIRMATION_LIMIT_OPTIONS = [
  { value: '3', label: '3 min' },
  { value: '5', label: '5 min' },
  { value: '10', label: '10 min' },
  { value: '15', label: '15 min' },
] as const;


// for driver level

export const REVIEW_FREQUENCY_OPTIONS = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'every_two_weeks', label: 'Every Two Weeks' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'manual_only', label: 'Manual Only' },
];

export const PERFORMANCE_PERIOD_OPTIONS = [
  { value: 'prev_7_days', label: 'Previous 7 Days' },
  { value: 'prev_30_days', label: 'Previous 30 Days' },
  { value: 'prev_60_days', label: 'Previous 60 Days' },
  { value: 'prev_90_days', label: 'Previous 90 Days' },
  { value: 'since_last_review', label: 'Since Last Review' },
];

export const APPROVAL_METHOD_OPTIONS = [
  { value: 'automatic', label: 'Automatic' },
  { value: 'auto_with_admin', label: 'Automatic with Admin Review' },
  { value: 'manual', label: 'Manual Approval' },
];

export const MIN_ELIGIBLE_RIDES_OPTIONS = [
  { value: '10', label: '10 Rides' },
  { value: '20', label: '20 Rides' },
  { value: '30', label: '30 Rides' },
  { value: '50', label: '50 Rides' },
  { value: 'custom', label: 'Custom' },
];

export const MIN_RATED_RIDES_OPTIONS = [
  { value: '5', label: '5 Rides' },
  { value: '10', label: '10 Rides' },
  { value: '20', label: '20 Rides' },
  { value: '30', label: '30 Rides' },
  { value: 'custom', label: 'Custom' },
];

export const NO_SHOW_TREATMENT_OPTIONS = [
  { value: 'count_against_driver', label: 'Count Against Driver' },
  { value: 'exclude_verified', label: 'Exclude Verified No-Fault' },
  { value: 'exclude_all', label: 'Exclude All No-Shows' },
  { value: 'manual_review', label: 'Send for Manual Review' },
];

export const THIRD_PARTY_RIDES_OPTIONS = [
  { value: 'include', label: 'Include' },
  { value: 'include_completed', label: 'Include Completed Rides Only' },
  { value: 'exclude', label: 'Exclude' },
];

export const INSUFFICIENT_ACTIVITY_OPTIONS = [
  { value: 'keep_current', label: 'Keep Current Level' },
  { value: 'extend_period', label: 'Extend Review Period' },
  { value: 'not_enough_data', label: 'Mark as Not Enough Data' },
  { value: 'manual_review', label: 'Send for Manual Review' },
];

export const LEVEL_CHANGE_EFFECT_OPTIONS = [
  { value: 'immediately', label: 'Immediately' },
  { value: 'next_payout', label: 'Next Payout Cycle' },
  { value: 'next_review', label: 'Next Review Cycle' },
  { value: 'custom_date', label: 'Custom Date' },
];