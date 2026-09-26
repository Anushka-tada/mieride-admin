import { queryOptions } from '@tanstack/react-query';

import { http, type ApiEnvelope } from '@/apis/client';
import { queryKeys } from '@/config/query-keys';

/** A row of GET /admin/provinces (Laravel `list-province`). DECIMAL columns arrive as strings. */
export interface Province {
  id: number;
  name: string;
  hst_percent: string | null;
}

export async function listProvinces(signal?: AbortSignal): Promise<Province[]> {
  const { data: body } = await http.get<ApiEnvelope<Province[]>>('/admin/provinces', { signal });
  return body.data;
}

/** Provinces rarely change: fetched once an hour at most. */
export function provincesQuery() {
  return queryOptions({
    queryKey: queryKeys.provinces.all,
    queryFn: ({ signal }) => listProvinces(signal),
    staleTime: 60 * 60_000,
  });
}
