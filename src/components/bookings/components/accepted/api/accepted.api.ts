// src/components/bookings/accepted/api/accepted.api.ts
import { keepPreviousData, queryOptions } from '@tanstack/react-query';

import { http, type ApiEnvelope, type Paginated } from '@/apis/client';
import type { AcceptedFilters, AcceptedGroup } from '@/types/accepted.types';

interface AcceptedPage {
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
  has_more_pages: boolean;
  data: AcceptedGroup[];
}

export async function searchAcceptedGroups(
  filters: AcceptedFilters,
  signal?: AbortSignal,
): Promise<Paginated<AcceptedGroup>> {
  const { data: body } = await http.post<ApiEnvelope<AcceptedPage>>(
    '/admin/groups/accepted',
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

export function acceptedGroupsQuery(filters: AcceptedFilters) {
  return queryOptions({
    queryKey: ['accepted-groups', filters],
    queryFn: ({ signal }) => searchAcceptedGroups(filters, signal),
    placeholderData: keepPreviousData,
    refetchInterval: 30_000,
  });
}