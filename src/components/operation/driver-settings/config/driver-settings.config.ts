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

export const INSTANT_METHOD_OPTIONS = [
  { value: 'direct_offer', label: 'Direct Offer', description: 'Send to the best-matched driver.' },
  { value: 'sequential_offer', label: 'Sequential Offer', description: 'Offer to drivers one at a time.' },
  { value: 'broadcast_offer', label: 'Broadcast Offer', description: 'Send to multiple drivers at once.' },
  { value: 'manual', label: 'Manual Assignment', description: 'Let an admin select the driver.' },
] as const;

export const SCHEDULED_METHOD_OPTIONS = [
  { value: 'ride_board', label: 'Ride Board', description: 'Let eligible drivers claim the ride.' },
  { value: 'direct_offer', label: 'Direct Offer', description: 'Send to a selected driver.' },
  { value: 'auto_assign', label: 'Auto-Assign', description: 'Assign the best available driver automatically.' },
  { value: 'manual', label: 'Manual Assignment', description: 'Let an admin select the driver.' },
] as const;

export const RECONFIRMATION_OPTIONS = [
  { value: '15', label: '15 min before' },
  { value: '30', label: '30 min before' },
  { value: '60', label: '60 min before' },
  { value: '120', label: '2 hours before' },
  { value: 'not_required', label: 'Not Required' },
] as const;

export const CONFIRMATION_LIMIT_OPTIONS = [
  { value: '3', label: '3 min' },
  { value: '5', label: '5 min' },
  { value: '10', label: '10 min' },
  { value: '15', label: '15 min' },
] as const;

export const RESPONSE_TIME_OPTIONS = [
  { value: '60', label: '60 Sec' },
  { value: '90', label: '90 Sec' },
  { value: '120', label: '2 min' },
  { value: '300', label: '5 min' },
] as const;

export const FAILED_ATTEMPT_OPTIONS = [
  { value: 'move_to_manual', label: 'Move to Manual' },
  { value: 'post_to_ride_board', label: 'Post to Ride Board' },
  { value: 'increase_pay_and_retry', label: 'Increase Pay & Retry' },
] as const;