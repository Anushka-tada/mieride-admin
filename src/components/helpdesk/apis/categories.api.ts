/**
 * The routing table — pages 19 and 20. Both calls are live.
 *
 * THERE IS NO CREATE AND NO DELETE HERE. A category is created by the ported route the rider
 * app's picker reads, and a category with history is archived rather than deleted: `archived`
 * hides it from the picker and leaves every conversation and quick reply pointing at it intact.
 */
import { queryOptions } from '@tanstack/react-query';

import { http, type ApiEnvelope } from '@/apis/client';
import { queryKeys } from '@/config/query-keys';

import type { ElayaGate, QuickReplyCategory, SupportCategory } from '@/types/support.types';

export async function listCategories(signal?: AbortSignal): Promise<SupportCategory[]> {
  const { data: body } = await http.get<ApiEnvelope<SupportCategory[]>>('/admin/support/categories', {
    signal,
    skipSuccessToast: true,
    skipErrorToast: true,
  });
  return body.data;
}

export async function listQuickReplyCategories(signal?: AbortSignal): Promise<QuickReplyCategory[]> {
  const { data: body } = await http.get<ApiEnvelope<QuickReplyCategory[]>>(
    '/admin/support/quick-reply-categories',
    { signal, skipSuccessToast: true, skipErrorToast: true },
  );
  return body.data;
}

/**
 * D6.
 *
 * ONLY WHAT IS SENT IS WRITTEN. `team_id: null` clears the team; leaving `team_id` out keeps it.
 * That is what stops a lead setting a target from clearing a gate.
 *
 * `gate_reason` is required only when the gate is moving off `never`.
 */
export interface UpdateCategoryInput {
  team_id?: number | null;
  sla_target_minutes?: number | null;
  elaya_gate?: ElayaGate;
  quick_reply_category_id?: number | null;
  archived?: boolean;
  gate_reason?: string;
}

export async function updateCategory(id: number, input: UpdateCategoryInput): Promise<SupportCategory> {
  const { data: body } = await http.patch<ApiEnvelope<SupportCategory>>(
    `/admin/support/categories/${id}`,
    input,
  );
  return body.data;
}

/**
 * "New category" on page 19 — the PORTED create, because the rider app's picker reads what it
 * writes. Routing (team, target, gate) is then set with `updateCategory` above.
 *
 * `user_type` is `user | driver | website`; the desk only ever creates the first two.
 */
export async function createSupportCategory(input: {
  name: string;
  user_type: 'user' | 'driver';
}): Promise<void> {
  await http.post('/admin/live-chat-categories', input);
}

export function categoriesQuery() {
  return queryOptions({
    queryKey: queryKeys.support.categories(),
    queryFn: ({ signal }: { signal: AbortSignal }) => listCategories(signal),
  });
}

export function quickReplyCategoriesQuery() {
  return queryOptions({
    queryKey: queryKeys.support.quickReplyCategories(),
    queryFn: ({ signal }: { signal: AbortSignal }) => listQuickReplyCategories(signal),
    staleTime: 5 * 60_000,
  });
}
