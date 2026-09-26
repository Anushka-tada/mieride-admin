import { keepPreviousData, queryOptions } from '@tanstack/react-query';

import { http, type ApiEnvelope, type Paginated } from '@/apis/client';
import { queryKeys } from '@/config/query-keys';

import type { BookingGroup, GroupDate } from '@/types/booking-group.types';

import type { CurrentGroupFilters } from '../bookings.types';
import { CURRENT_GROUP_REFRESH_MS } from '../config/current-group.config';

/**
 * The API calls of the Bookings page (Laravel `get-sharing-booking-group` and
 * `get-sharing-upcoming-group-dates`, ported as POST /admin/groups/search and /upcoming-dates).
 * `groupType` is "current" (today and tomorrow, Toronto time) or "upcoming" (later).
 */
type GroupType = 'current' | 'upcoming';

/** The paging keys sit inside `data`, with the groups under `data.data`. */
interface GroupPage {
  total_records: number;
  current_page: number;
  total_pages: number;
  last_page: number;
  has_more_pages: boolean;
  data: BookingGroup[];
}

export async function searchBookingGroups(
  groupType: GroupType,
  filters: CurrentGroupFilters,
  signal?: AbortSignal,
): Promise<Paginated<BookingGroup>> {
  const { data: body } = await http.post<ApiEnvelope<GroupPage>>(
    '/admin/groups/search',
    {
      group_type: groupType,
      page_no: filters.page,
      per_page: filters.perPage,
      booking_date: filters.date || undefined,
      // Part of the endpoint's contract, but the API validates it without filtering by it yet, so
      // the page also filters the loaded groups by region itself (utils/booking-groups.ts).
      booking_city: filters.region || undefined,
    },
    { signal },
  );
  return {
    items: body.data.data,
    page: body.data.current_page,
    perPage: filters.perPage,
    total: body.data.total_records,
    lastPage: body.data.last_page,
  };
}

export async function listGroupDates(groupType: GroupType, signal?: AbortSignal): Promise<GroupDate[]> {
  const { data: body } = await http.post<ApiEnvelope<GroupDate[]>>(
    '/admin/groups/upcoming-dates',
    { group_type: groupType },
    { signal },
  );
  return body.data;
}

/** One page of today's and tomorrow's groups. Refreshes itself while the tab is visible. */
export function currentGroupsQuery(filters: CurrentGroupFilters) {
  return queryOptions({
    queryKey: queryKeys.bookingGroups.list({ groupType: 'current', ...filters }),
    queryFn: ({ signal }) => searchBookingGroups('current', filters, signal),
    // Keep the current page on screen while the next one loads.
    placeholderData: keepPreviousData,
    refetchInterval: CURRENT_GROUP_REFRESH_MS,
  });
}

/** The dates that have current groups, for the pickup-date filter. */
export function currentGroupDatesQuery() {
  return queryOptions({
    queryKey: queryKeys.bookingGroups.dates('current'),
    queryFn: ({ signal }) => listGroupDates('current', signal),
    staleTime: 5 * 60_000,
  });
}
