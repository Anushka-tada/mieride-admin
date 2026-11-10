//C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\components\bookings\config\booking-tabs.ts
/** A tab of the Bookings page. `permission` hides it from admins without it. */
export interface BookingTab {
  key: string;
  label: string;
  permission?: string;
}

/** The Bookings page's tabs, in the design's order. Only Current Group is built; the rest are coming soon. */
export const BOOKING_TABS: readonly BookingTab[] = [
  {
    key: 'ai-console',
    label: 'AI Console',
    permission: 'booking.dashboard.ai_console.view',
  },
 
  {
    key: 'upcoming-group',
    label: 'Upcoming Group',
    permission: 'booking.dashboard.sharing_ride.upcoming_group.view',
  },
   {
    key: 'current-group',
    label: 'Current Group',
    permission: 'booking.dashboard.sharing_ride.current_group.view',
  },
  { key: 'assigned', label: 'Assigned', permission: 'booking.dashboard.sharing_ride.assigned.view' },
  { key: 'accepted', label: 'Accepted', permission: 'booking.dashboard.sharing_ride.accepted.view' },
  { key: 'manual', label: 'Manual', permission: 'booking.dashboard.sharing_ride.manual.view' },
  { key: 'missed', label: 'Missed', permission: 'booking.dashboard.sharing_ride.missed.view' },
  { key: 'enroute', label: 'Enroute', permission: 'booking.dashboard.sharing_ride.enroute.view' },
  // New in the design: no permission and no booking status exist for it yet.
  { key: 'hold', label: 'Hold' },
  { key: 'completed', label: 'Completed', permission: 'booking.dashboard.sharing_ride.completed.view' },
  { key: 'cancelled', label: 'Cancelled', permission: 'booking.dashboard.sharing_ride.cancelled.view' },
];

export const DEFAULT_BOOKING_TAB = 'current-group';
