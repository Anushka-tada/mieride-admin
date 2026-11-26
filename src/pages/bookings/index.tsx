/* eslint-disable @typescript-eslint/no-explicit-any */
// src/pages/bookings/index.tsx
import React from 'react'; // React import zaroori hai ErrorBoundary ke liye
import { VisuallyHidden } from 'radix-ui';
import { generatePath, Navigate, useNavigate, useParams } from 'react-router';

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

// ✅ ERROR BOUNDARY COMPONENT
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: any }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  // ✅ Yahan 'override' add kiya
  override componentDidCatch(error: any, errorInfo: any) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  // ✅ Yahan bhi 'override' add kiya
  override render() {
    if (this.state.hasError) {
      return (
        <div className="p-10 bg-red-50 text-red-900 h-screen overflow-auto">
          <h1 className="text-2xl font-bold mb-4">Oops! Kuch error aaya hai</h1>
          <p className="mb-2 font-semibold">Error Message:</p>
          <pre className="bg-white p-4 rounded border border-red-200 overflow-auto mb-4">
            {this.state.error?.toString()}
          </pre>
          <p className="mb-2 font-semibold">Stack Trace:</p>
          <pre className="bg-white p-4 rounded border border-red-200 overflow-auto">
            {this.state.error?.stack}
          </pre>
        </div>
      );
    }
    
    // ✅ Ye line missing thi, iske bina UI render nahi hoga
    return this.props.children;
  }
}

function panelFor(key: string) {
  switch (key) {
    case 'current-group':
      return <CurrentGroupPanel />;
    case 'upcoming-group':
      return <QueuePanel horizon="upcoming" />;
    case 'manual':
      return <RoutePanel state="manual" />;
    case 'assigned':
      return <AssignedPanel />;
    case 'accepted':
      return <AcceptedPanel />;
    case 'missed':
      return <RoutePanel state="missed" />;
    case 'enroute':
      return <EnroutePanel />;
    case 'completed':
      return <CompletedPanel />;
    case 'cancelled':
      return <CancelledPanel />;
    default:
      return null;
  }
}

export function BookingsPage() {
  const { tab } = useParams();
  const navigate = useNavigate();

  usePrefetchBookingsTabs();

  if (!tab) {
    return <Navigate to={generatePath(paths.bookingsTab, { tab: DEFAULT_BOOKING_TAB })} replace />;
  }

  const tabs = BOOKING_TABS; 
  const current = tabs.find((item) => item.key === tab);
  
  if (!current) return <NotFound />;

  return (
    // ✅ Yahan ErrorBoundary wrap kar diya
    <ErrorBoundary>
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
        
        <TabsContent key={current.key} value={current.key}>
          {panelFor(current.key) ?? <ComingSoon title={current.label} embedded />}
        </TabsContent>
      </Tabs>
    </ErrorBoundary>
  );
}