// src/components/bookings/hooks/use-prefetch-bookings-tabs.ts
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import type { CurrentGroupFilters } from '@/types/current-group.types';
import type { RouteFilters } from '@/types/ride-routes.types';

import {
  cancellationsQuery,
  queueQuery,
  routesQuery,
} from '../apis/ride-routes.api';
import { currentGroupsQuery } from '../components/current-group/api/booking-groups.api';

/** Matches the defaults each panel produces when the URL has no params. */
const ROUTE_FILTERS: RouteFilters = {
  page: 1,
  q: '',
  region: '',
  category: '',
  ride_type: '',
};
const GROUP_FILTERS: CurrentGroupFilters = {
  page: 1,
  perPage: 10,
  date: '',
  region: '',
  q: '',
  category: '',
  ride_type: '',
};

/**
 * Warms the React Query cache for every Bookings tab as soon as the workspace
 * mounts. Because "Current Group" is the default landing page, this fires the
 * moment the desk opens Bookings — so switching tabs never shows a spinner.
 *
 * Assigned and Accepted are NOT separate endpoints — they are `routesQuery`
 * with state=offered and state=accepted. Only their query KEY differs, so the
 * prefetch populates exactly the cache the tab panel reads.
 *
 * Failures are swallowed — prefetch is a warm-up, not a guarantee.
 */
export function usePrefetchBookingsTabs() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const prefetches = [
      // ── Current Group (default landing tab) ────────────────
      queryClient.prefetchQuery(currentGroupsQuery(GROUP_FILTERS)),

      // ── Upcoming Group ─────────────────────────────────────
      queryClient.prefetchQuery(queueQuery('upcoming', ROUTE_FILTERS)),

      // ── Assigned = state=offered ───────────────────────────
      queryClient.prefetchQuery(routesQuery('offered', ROUTE_FILTERS)),

      // ── Accepted = state=accepted ──────────────────────────
      queryClient.prefetchQuery(routesQuery('accepted', ROUTE_FILTERS)),

      // ── The remaining route tabs ───────────────────────────
      queryClient.prefetchQuery(routesQuery('manual', ROUTE_FILTERS)),
      queryClient.prefetchQuery(routesQuery('missed', ROUTE_FILTERS)),
      queryClient.prefetchQuery(routesQuery('enroute', ROUTE_FILTERS)),
      queryClient.prefetchQuery(routesQuery('completed', ROUTE_FILTERS)),

      // ── Cancelled — BOOKINGS endpoint, not routes ──────────
      queryClient.prefetchQuery(cancellationsQuery(ROUTE_FILTERS)),
    ];

    void Promise.allSettled(prefetches);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryClient]);
}