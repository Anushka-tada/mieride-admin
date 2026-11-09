// src/pages/bookings/index.tsx
import { VisuallyHidden } from 'radix-ui';
import { generatePath, Navigate, useNavigate, useParams } from 'react-router';

//import { hasPermission, useSessionStore } from '@/auth';
import { BOOKING_TABS, DEFAULT_BOOKING_TAB } from '@/components/bookings/config/booking-tabs';
import { CancelledPanel } from '@/components/bookings/components/cancelled/cancelled-panel';
import { CompletedPanel } from '@/components/bookings/components/completed/completed-panel';
import { EnroutePanel } from '@/components/bookings/components/enroute/enroute-panel';
import { QueuePanel } from '@/components/bookings/components/ride-queue/queue-panel';
import { RoutePanel } from '@/components/bookings/components/ride-routes/route-panel';
import { ComingSoon } from '@/components/common/feedback/coming-soon';
import { NotFound } from '@/components/common/feedback/not-found';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/common/ui/tabs';
import { env } from '@/config/env';
import { paths } from '@/config/paths';

import { CurrentGroupPanel } from '@/components/bookings/components/current-group/current-group-panel';
import { AssignedPanel } from '@/components/bookings/components/assigned/assigned-panel';
import { AcceptedPanel } from '@/components/bookings/components/accepted/accepted-panel';

import { usePrefetchBookingsTabs } from '@/components/bookings/hooks/use-prefetch-bookings-tabs';


// src/pages/bookings/index.tsx
/**
 * Workspace → Bookings (/workspace/bookings/:tab). One tab per booking status, as Radix Tabs driven by
 * the URL. Upcoming Group is built; Current Group and the rest show "coming soon". 
 * Tabs the admin may not view are hidden.
 */
/**
 * Workspace → Bookings (/workspace/bookings/:tab). One tab per stage of a ride, as Radix Tabs
 * driven by the URL, so a tab can be linked to and Back works.
 *
 * Nine of the eleven tabs are the NEW dispatch: the queue, the four route states, Enroute,
 * Completed and Cancelled. AI Console and Hold are not built — see the note on each below.
 */
function panelFor(key: string) {
  switch (key) {
    case 'current-group':
      
      return <CurrentGroupPanel />;
    case 'upcoming-group':
      return <QueuePanel horizon="upcoming" />;
    case 'manual':
      return <RoutePanel state="manual" />;
    // The tab is called Assigned; the route's own state is `offered` — it is out with a driver.
    case 'assigned':
      return <AssignedPanel />;
    case 'accepted':
      return <AcceptedPanel />;
      //  return <RoutePanel state="accepted" />;
    case 'missed':
      return <RoutePanel state="missed" />;
    case 'enroute':
      return <EnroutePanel />;
    case 'completed':
      return <CompletedPanel />;
    case 'cancelled':
      return <CancelledPanel />;
    default:
      // AI Console has no endpoint, and nothing moves a route into `hold` — both are empty by
      // design rather than by omission. See BACKEND-NOTES.md.
      return null;
  }
}

export function BookingsPage() {

  const { tab } = useParams();
  const navigate = useNavigate();

   usePrefetchBookingsTabs();

 // const session = useSessionStore((state) => state.session);

  if (!tab) {
    return <Navigate to={generatePath(paths.bookingsTab, { tab: DEFAULT_BOOKING_TAB })} replace />;
  }

  // const tabs = BOOKING_TABS.filter((item) => !item.permission || hasPermission(session, item.permission));
  const tabs = BOOKING_TABS; 

  const current = tabs.find((item) => item.key === tab);
  if (!current) return <NotFound />;

  return (
    <>
      <title>{`${current.label} · Bookings · ${env.VITE_APP_NAME}`}</title>
      <VisuallyHidden.Root asChild>
        <h1>Bookings</h1>
      </VisuallyHidden.Root>
      <Tabs
        value={current.key}
        onValueChange={(key) => void navigate(generatePath(paths.bookingsTab, { tab: key }))}
      >
        <TabsList aria-label="Booking status">
          {tabs.map((item) => (
            <TabsTrigger key={item.key} value={item.key}>
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {/* {tabs.map((item) => (
         <TabsContent key={item.key} value={item.key}>
  {item.key === 'upcoming-group' ? (
    <UpcomingGroupPanel />
  ) : item.key === 'current-group' ? (
    <CurrentGroupPanel /> 
  ) : item.key === 'assigned' ? (
    <AssignedPanel /> 
  ): item.key === 'accepted' ? (
    <AcceptedPanel /> 
  ): (
    <ComingSoon title={item.label} embedded />
  )}
</TabsContent>
        ))} */}
        {/* Only the open tab is mounted, so the nine panels do not all fetch at once. */}
        <TabsContent key={current.key} value={current.key}>
          {panelFor(current.key) ?? <ComingSoon title={current.label} embedded />}
        </TabsContent>
      </Tabs>
    </>
  );
}


// // src/pages/bookings/index.tsx
// import { VisuallyHidden } from 'radix-ui';
// import { generatePath, Navigate, useNavigate, useParams } from 'react-router';

// import { hasPermission, useSessionStore } from '@/auth';
// import { BOOKING_TABS, DEFAULT_BOOKING_TAB } from '@/components/bookings/config/booking-tabs';
// import { CancelledPanel } from '@/components/bookings/components/cancelled/cancelled-panel';
// import { CompletedPanel } from '@/components/bookings/components/completed/completed-panel';
// import { EnroutePanel } from '@/components/bookings/components/enroute/enroute-panel';
// import { QueuePanel } from '@/components/bookings/components/ride-queue/queue-panel';
// import { RoutePanel } from '@/components/bookings/components/ride-routes/route-panel';
// import { ComingSoon } from '@/components/common/feedback/coming-soon';
// import { NotFound } from '@/components/common/feedback/not-found';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/common/ui/tabs';
// import { env } from '@/config/env';
// import { paths } from '@/config/paths';

// /**
//  * Workspace → Bookings (/workspace/bookings/:tab). One tab per stage of a ride, as Radix Tabs
//  * driven by the URL, so a tab can be linked to and Back works.
//  *
//  * Nine of the eleven tabs are the NEW dispatch: the queue, the four route states, Enroute,
//  * Completed and Cancelled. AI Console and Hold are not built — see the note on each below.
//  */
// function panelFor(key: string) {
//   switch (key) {
//     case 'current-group':
//       return <QueuePanel horizon="current" />;
//     case 'upcoming-group':
//       return <QueuePanel horizon="upcoming" />;
//     case 'manual':
//       return <RoutePanel state="manual" />;
//     // The tab is called Assigned; the route's own state is `offered` — it is out with a driver.
//     case 'assigned':
//       return <RoutePanel state="offered" />;
//     case 'accepted':
//       return <RoutePanel state="accepted" />;
//     case 'missed':
//       return <RoutePanel state="missed" />;
//     case 'enroute':
//       return <EnroutePanel />;
//     case 'completed':
//       return <CompletedPanel />;
//     case 'cancelled':
//       return <CancelledPanel />;
//     default:
//       // AI Console has no endpoint, and nothing moves a route into `hold` — both are empty by
//       // design rather than by omission. See BACKEND-NOTES.md.
//       return null;
//   }
// }

// export function BookingsPage() {
//   const { tab } = useParams();
//   const navigate = useNavigate();
//   const session = useSessionStore((state) => state.session);

//   if (!tab) {
//     return <Navigate to={generatePath(paths.bookingsTab, { tab: DEFAULT_BOOKING_TAB })} replace />;
//   }

//   const tabs = BOOKING_TABS.filter((item) => !item.permission || hasPermission(session, item.permission));
//   const current = tabs.find((item) => item.key === tab);
//   if (!current) return <NotFound />;

//   return (
//     <>
//       <title>{`${current.label} · Bookings · ${env.VITE_APP_NAME}`}</title>
//       <VisuallyHidden.Root asChild>
//         <h1>Bookings</h1>
//       </VisuallyHidden.Root>
//       <Tabs
//         value={current.key}
//         onValueChange={(key) => void navigate(generatePath(paths.bookingsTab, { tab: key }))}
//       >
//         <TabsList aria-label="Booking status">
//           {tabs.map((item) => (
//             <TabsTrigger key={item.key} value={item.key}>
//               {item.label}
//             </TabsTrigger>
//           ))}
//         </TabsList>
//         {/* Only the open tab is mounted, so the nine panels do not all fetch at once. */}
//         <TabsContent key={current.key} value={current.key}>
//           {panelFor(current.key) ?? <ComingSoon title={current.label} embedded />}
//         </TabsContent>
//       </Tabs>
//     </>
//   );
// }