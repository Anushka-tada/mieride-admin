import { redirect, type RouteObject } from 'react-router';

import { RequireAuth, RequireGuest, requirePermission,
 //  requirePermission
   } from '@/auth';
import { PageLoader } from '@/components/common/feedback/page-loader';
import { RouteError } from '@/components/common/feedback/route-error';
import { paths } from '@/config/paths';

import { RootLayout } from './root-layout';

/** A route whose screen isn't built yet: the coming-soon page, titled `title`. */
function comingSoon(path: string, title: string): RouteObject {
  return {
    path,
    handle: { title },
    lazy: { Component: async () => (await import('@/pages/coming-soon')).ComingSoonPage },
  };
}

/**
 * Every page behind the login: its path, the permission it needs, and its page (src/pages/<page>).
 * Pages load lazily — a page's code downloads the first time someone opens it. Order doesn't matter;
 * React Router ranks the paths itself.
 */
const pages = (): RouteObject[] => [
  { index: true, loader: () => redirect(paths.bookings) },
  { path: paths.workspace, loader: () => redirect(paths.bookings) },
  {
    path: paths.bookingsTab,
   // middleware: [requirePermission('booking.dashboard.sharing_ride.view')],
    lazy: { Component: async () => (await import('@/pages/bookings')).BookingsPage },
  },
  comingSoon(paths.bookingDetails, 'Booking details'),
  {
    path: paths.routeAssign,
  //  middleware: [requirePermission('dispatch.routes.update')],
    lazy: { Component: async () => (await import('@/pages/bookings/route-assign')).RouteAssignPage },
  },
  {
    path: paths.routeEnroute,
   // middleware: [requirePermission('dispatch.routes.read')],
    lazy: { Component: async () => (await import('@/pages/bookings/route-enroute')).RouteEnroutePage },
  },
  {
    path: paths.routeSettlement,
  //  middleware: [requirePermission('dispatch.routes.read')],
    lazy: {
      Component: async () => (await import('@/pages/bookings/route-settlement')).RouteSettlementPage,
    },
  },
   comingSoon(paths.driverAvailability, 'Driver Availability'),
  //   {
  //   path: paths.driverAvailability,
  //   lazy: { Component: async () => (await import('@/pages/driver-availability')).DriverAvailabilityPage },
  // },
   comingSoon(paths.outOfArea, 'Out of Area'),
  //   {
  //   path: paths.outOfArea,
  //   lazy: { Component: async () => (await import('@/pages/out-of-area')).OutOfAreaPage },
  // },
  comingSoon(paths.dashboard, 'Dashboard'),
  { path: paths.helpdesk, loader: () => redirect(paths.helpdeskInbox) },
  { path: paths.helpdeskSettings, loader: () => redirect(paths.helpdeskCategories) },
  /**
   * Helpdesk. Five routes, one page: the sub-menu and the tabs do the navigating, and the page
   * swaps its panel on the URL — the shape Operation and Payments already use.
   *
   * `paths.helpdeskConversations` is registered and `paths.helpdeskConversation` is NOT, because
   * `/conversations/:tab` and `/conversations/:reference` are the same pattern to the router: they
   * score equally and the winner would be whichever was declared first. The page reads the one
   * segment and decides — `inbox` is a tab, `SR-000123` is a conversation — which is a rule about
   * the value, not about the order of this list.
   */
  {
    path: paths.helpdeskConversations,
  //  middleware: [requirePermission('support.conversation.view')],
    lazy: { Component: async () => (await import('@/pages/helpdesk')).HelpdeskPage },
  },
  {
    path: paths.helpdeskQuickReplies,
  //  middleware: [requirePermission('support.quick_reply.manage')],
    lazy: { Component: async () => (await import('@/pages/helpdesk')).HelpdeskPage },
  },
  {
    path: paths.helpdeskCategories,
 //   middleware: [requirePermission('support.settings.manage')],
    lazy: { Component: async () => (await import('@/pages/helpdesk')).HelpdeskPage },
  },
  {
    path: paths.helpdeskTeams,
 //   middleware: [requirePermission('support.settings.manage')],
    lazy: { Component: async () => (await import('@/pages/helpdesk')).HelpdeskPage },
  },
  {
    path: paths.helpdeskSla,
 //   middleware: [requirePermission('support.settings.manage')],
    lazy: { Component: async () => (await import('@/pages/helpdesk')).HelpdeskPage },
  },
  {
    path: paths.payments,
    loader: () => redirect(paths.paymentsUser),
  },
  {
    path: paths.paymentsUser,
    lazy: { Component: async () => (await import('@/pages/payments')).PaymentsPage },
  },
  // {
  //   path: paths.paymentsDriver,
  //   lazy: { Component: async () => (await import('@/pages/payments')).PaymentsPage },
  // },
  comingSoon(paths.paymentsDriver, 'Driver payouts'),

  //  {
  //   path: paths.directoryUserAnalytics,
  //   lazy: { Component: async () => (await import('@/pages/directory')).DirectoryPage },
  // },
  // {
  //   path: paths.directoryUserDirectory,
  //   lazy: { Component: async () => (await import('@/pages/directory')).DirectoryPage },
  // },
  // {
  //   path: paths.directoryDriverDirectory,
  //   lazy: { Component: async () => (await import('@/pages/directory')).DirectoryPage },
  // },

    // Directory routes temporarily disabled
  comingSoon(paths.directoryUserAnalytics, 'User Analytics'),
  comingSoon(paths.directoryUserDirectory, 'User Directory'),
  comingSoon(paths.directoryDriverDirectory, 'Driver Directory'),
  comingSoon(paths.outreach, 'Outreach'),
  {
    path: paths.growth,
    loader: () => redirect(paths.growthGeoDeals),
  },

  {
    path: paths.growthGeoDeals,
    lazy: { Component: async () => (await import('@/pages/growth')).GrowthPage },
  },
  {
    path: paths.growthGeoDealsCreate,
    lazy: { Component: async () => (await import('@/pages/growth')).GrowthPage },
  },
  {
    path: paths.growthGeoDealsDetails,
    lazy: { Component: async () => (await import('@/pages/growth')).GrowthPage },
  },
  {
    path: paths.growthRewards,
    lazy: { Component: async () => (await import('@/pages/growth')).GrowthPage },
  },
  {
    path: paths.growthBlogUploads,
    lazy: { Component: async () => (await import('@/pages/growth')).GrowthPage },
  },
  /**
   * ELAYA. Two routes, one page, and NO permission middleware — deliberately: `ai.settings.*` is
   * enforced on the API, and a permission row that does not exist yet would make the console
   * invisible to the person who has to turn the agent on.
   */
  { path: paths.elaya, loader: () => redirect(paths.elayaUsage) },
  {
    path: paths.elayaUsage,
    lazy: { Component: async () => (await import('@/pages/elaya')).ElayaPage },
  },
  {
    path: paths.elayaSettings,
    lazy: { Component: async () => (await import('@/pages/elaya')).ElayaPage },
  },
  comingSoon(paths.administration, 'Administration'),
  comingSoon(paths.notifications, 'Notifications'),
  comingSoon(paths.profile, 'Profile'),
  {
    path: paths.operation,
    loader: () => redirect(paths.operationRideCategories),
  },
 {
    path: paths.operationRideCategories,
    middleware: [requirePermission('content.services.read')], 
    lazy: { Component: async () => (await import('@/pages/operation')).OperationPage },
  },
  {
    path: paths.operationPricingModel,
       middleware: [requirePermission('pricing.rates.read')], 
    lazy: { Component: async () => (await import('@/pages/operation')).OperationPage },
  },
  {
    path: paths.operationServiceAreas,
      middleware: [requirePermission('pricing.provinces.read')],
    lazy: { Component: async () => (await import('@/pages/operation')).OperationPage },
  },

  {
    path: paths.operationDriverSettings,
    middleware: [requirePermission('drivers.settings.read')],
    lazy: { Component: async () => (await import('@/pages/operation')).OperationPage },
  },
  {
    path: paths.operationCancellation,
     middleware: [requirePermission('operations.cancellation-policy.read')],
    lazy: { Component: async () => (await import('@/pages/operation')).OperationPage },
  },
  {
    path: '*',
    lazy: { Component: async () => (await import('@/pages/not-found')).NotFoundPage },
  },
];

/**
 * The route tree. Layouts (src/layouts/<layout>) wrap groups of pages:
 *
 *   RootLayout                        error screen for anything below, fallback while the first page loads
 *   ├─ RequireGuest                   signed-out only
 *   │  └─ auth layout                 brand panel + the page
 *   │     └─ /login
 *   └─ RequireAuth                    signed-in only
 *      └─ app layout                  top bar, main menu, sub menu
 *         └─ (error boundary)         so an error in a page keeps the menus
 *            └─ pages                 (above)
 */
export function createRoutes(): RouteObject[] {
  // A fresh tree per router: React Router writes resolved `lazy` results back onto the route objects.
  return [
    {
      Component: RootLayout,
      ErrorBoundary: RouteError,
      HydrateFallback: PageLoader,
      children: [
        {
          Component: RequireGuest,
          children: [
            {
              lazy: { Component: async () => (await import('@/layouts/auth-layout')).AuthLayout },
              children: [
                {
                  path: paths.login,
                  lazy: { Component: async () => (await import('@/pages/login')).LoginPage },
                },
              ],
            },
          ],
        },
        {
          Component: RequireAuth,
          children: [
            {
              lazy: { Component: async () => (await import('@/layouts/app-layout')).AppLayout },
              children: [{ ErrorBoundary: RouteError, children: pages() }],
            },
          ],
        },
      ],
    },
  ];
}
