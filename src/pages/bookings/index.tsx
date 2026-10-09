// src/pages/bookings/index.tsx
import { generatePath, Navigate, useNavigate, useParams } from 'react-router';
import { VisuallyHidden } from 'radix-ui';

import { hasPermission, useSessionStore } from '@/auth';
import { ComingSoon } from '@/components/common/feedback/coming-soon';
import { NotFound } from '@/components/common/feedback/not-found';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/common/ui/tabs';
import { env } from '@/config/env';
import { paths } from '@/config/paths';

import { BOOKING_TABS, DEFAULT_BOOKING_TAB } from '@/components/bookings/config/booking-tabs';
// 👇 Purana import hata kar naya import lagao
// src/pages/bookings/index.tsx
import { CurrentGroupPanel } from '@/components/bookings/components/current-group/current-group-panel';
import { UpcomingGroupPanel } from '@/components/bookings/components/upcoming-group/upcoming-group-panel';

/**
 * Workspace → Bookings (/workspace/bookings/:tab). One tab per booking status, as Radix Tabs driven by
 * the URL. Upcoming Group is built; Current Group and the rest show "coming soon". 
 * Tabs the admin may not view are hidden.
 */
export function BookingsPage() {
  const { tab } = useParams();
  const navigate = useNavigate();
  const session = useSessionStore((state) => state.session);

  if (!tab) return <Navigate to={generatePath(paths.bookingsTab, { tab: DEFAULT_BOOKING_TAB })} replace />;

  const tabs = BOOKING_TABS.filter((item) => !item.permission || hasPermission(session, item.permission));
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
        {tabs.map((item) => (
         <TabsContent key={item.key} value={item.key}>
  {item.key === 'upcoming-group' ? (
    <UpcomingGroupPanel />
  ) : item.key === 'current-group' ? (
    <CurrentGroupPanel /> 
  ) : (
    <ComingSoon title={item.label} embedded />
  )}
</TabsContent>
        ))}
      </Tabs>
    </>
  );
}