/**
 * Every route in the app, as a React Router path pattern. Use these instead of string literals:
 *
 *   route definition:  { path: paths.bookingsTab, ... }
 *   link:              <Link to={generatePath(paths.bookingsTab, { tab: 'current-group' })}>
 *
 * `generatePath` (from react-router) type-checks the params against the pattern.
 */
export const paths = {
  root: '/',
  login: '/login',

  dashboard: '/dashboard',

  workspace: '/workspace',
  bookings: '/workspace/bookings',
  bookingsTab: '/workspace/bookings/:tab?',
  bookingDetails: '/workspace/bookings/details/:bookingId',
  /** The three screens a route opens into. Static `routes/` outranks the `:tab?` pattern above. */
  routeAssign: '/workspace/bookings/routes/:routeId/assign',
  routeEnroute: '/workspace/bookings/routes/:routeId/enroute',
  routeSettlement: '/workspace/bookings/routes/:routeId/complete',
  driverAvailability: '/workspace/driver-availability',
  outOfArea: '/workspace/out-of-area',

  helpdesk: '/helpdesk',
  /**
   * The four queues are one table under four presets, so they are TABS inside one route rather
   * than four routes. `helpdeskInbox` is that route's default, spelled out because the redirect
   * off `/helpdesk` and the sub-menu both link to it.
   */
  helpdeskInbox: '/helpdesk/conversations/inbox',
  helpdeskConversations: '/helpdesk/conversations/:tab',
  /**
   * The same PATTERN as `helpdeskConversations`, with the segment read as a reference —
   * `/helpdesk/conversations/SR-000123`. Only one of the two is registered as a route (see
   * `routes.ts`): two identical patterns would rank equally and resolve by declaration order.
   * Both entries exist so a link is still built with `generatePath` rather than a template string.
   */
  helpdeskConversation: '/helpdesk/conversations/:reference',
  helpdeskQuickReplies: '/helpdesk/quick-replies',
  helpdeskSettings: '/helpdesk/settings',
  helpdeskCategories: '/helpdesk/settings/categories',
  helpdeskTeams: '/helpdesk/settings/teams',
  helpdeskSla: '/helpdesk/settings/sla',

  payments: '/payments',
  paymentsUser: '/payments/user-payments',
  paymentsDriver: '/payments/driver-payouts',
  directory: '/directory',
  directoryUserAnalytics: '/directory/user-analytics',
  directoryUserDirectory: '/directory/user-directory',
  directoryDriverDirectory: '/directory/driver-directory',
  outreach: '/outreach',
  growth: '/growth',
  growthGeoDealsCreate: '/growth/geo-deals/create',
  growthGeoDealsDetails: '/growth/geo-deals/:id',
  growthRewards: '/growth/rewards',
  growthGeoDeals: '/growth/geo-deals',
  growthBlogUploads: '/growth/blog-uploads',
  operation: '/operation',
  operationRideCategories: '/operation/ride-categories',
  operationPricingModel: '/operation/pricing-model',
  operationServiceAreas: '/operation/service-areas',
  operationDriverSettings: '/operation/driver-settings',
  operationCancellation: '/operation/cancellation',
  /**
   * ELAYA. Two rows, one page — the shape Helpdesk and Operation use.
   *
   * `elaya` is the section base the rail matches on; it redirects to Usage, because what somebody
   * opens this section to see is what the agent has cost, not how it is configured.
   */
  elaya: '/elaya',
  elayaUsage: '/elaya/usage',
  elayaSettings: '/elaya/settings',

  administration: '/administration',

  notifications: '/notifications',
  profile: '/profile',
} as const;
