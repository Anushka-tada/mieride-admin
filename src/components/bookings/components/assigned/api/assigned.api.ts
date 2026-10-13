// src/components/bookings/assigned/api/assigned.api.ts
import { keepPreviousData, queryOptions } from '@tanstack/react-query';

import { http, type ApiEnvelope, type Paginated } from '@/apis/client';
import type { AssignedFilters, AssignedGroup } from '@/types/assigned.types';

interface AssignedPage {
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
  has_more_pages: boolean;
  data: AssignedGroup[];
}

export async function searchAssignedGroups(
  filters: AssignedFilters,
  signal?: AbortSignal,
): Promise<Paginated<AssignedGroup>> {
  const { data: body } = await http.post<ApiEnvelope<AssignedPage>>(
    '/admin/groups/assigned',
    {
      page_no: filters.page,
      per_page: filters.perPage,
      booking_city: filters.region || undefined,
    },
    { signal },
  );
  return {
    items: body.data.data,
    page: body.data.current_page,
    perPage: body.data.per_page,
    total: body.data.total,
    lastPage: body.data.last_page,
  };
}

export function assignedGroupsQuery(filters: AssignedFilters) {
  return queryOptions({
    queryKey: ['assigned-groups', filters],
    queryFn: ({ signal }) => searchAssignedGroups(filters, signal),
    placeholderData: keepPreviousData,
    refetchInterval: 30_000,
  });
}