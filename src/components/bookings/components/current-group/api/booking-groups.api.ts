// src/components/bookings/components/current-group/api/booking-groups.api.ts
import { keepPreviousData, queryOptions } from '@tanstack/react-query';

import { http, type ApiEnvelope, type Paginated } from '@/apis/client';
import { queryKeys } from '@/config/query-keys';
import type { BookingGroup, GroupDate, CurrentGroupFilters } from '@/types/current-group.types';

import { CURRENT_GROUP_REFRESH_MS } from '../config/current-group.config';

type GroupType = 'current' | 'upcoming';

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

export function currentGroupsQuery(filters: CurrentGroupFilters) {
  return queryOptions({
    queryKey: queryKeys.bookingGroups.list({ groupType: 'current', ...filters }),
    queryFn: ({ signal }) => searchBookingGroups('current', filters, signal),
    placeholderData: keepPreviousData,
    refetchInterval: CURRENT_GROUP_REFRESH_MS,
  });
}

export function currentGroupDatesQuery() {
  return queryOptions({
    queryKey: queryKeys.bookingGroups.dates('current'),
    queryFn: ({ signal }) => listGroupDates('current', signal),
    staleTime: 5 * 60_000,
  });
}
