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
  payments: '/payments',
  paymentsUser: '/payments/user-payments',       
  paymentsDriver: '/payments/driver-payouts',
  directory: '/directory',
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
  administration: '/administration',

  notifications: '/notifications',
  profile: '/profile',
} as const;
