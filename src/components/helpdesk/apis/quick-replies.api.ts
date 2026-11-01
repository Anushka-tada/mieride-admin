/**
 * Quick replies — pages 17 and 18. Every call here already exists, and every one of them is
 * Laravel-shaped: POST to search, POST to delete, the whole body on each.
 *
 * ============================================================================================
 * THREE THINGS THE PORTED SHAPE CANNOT DO, AND WHAT THIS DOES INSTEAD
 * ============================================================================================
 *
 * 1. `use_count` is on the table but is not selected by the reply read, whose shape is frozen by
 *    the port. The Used column prints an em dash against the real API and the real number
 *    against the mock. A hard-coded figure would be believed.
 * 2. A quick-reply category's `user_type` is ONE of `user | driver | website | ticket | admin`.
 *    There is no "both", so D5 offers the two values the column holds.
 * 3. `update-support-quick-reply` takes `quick_reply_id` and `message` only. A reply cannot
 *    change category, so the editor shows its category and does not let it be edited. Duplicate
 *    is a create and may pick any.
 *
 * All three are in BACKEND-NOTES.md.
 */
import { queryOptions } from '@tanstack/react-query';

import { http, type ApiEnvelope } from '@/apis/client';
import { queryKeys } from '@/config/query-keys';

import type { QuickReply, QuickReplyCategory, QuickReplyGroup } from '@/types/support.types';

/** Laravel-era paging keys, beside `data` rather than inside it, and sometimes strings. */
interface PagedBeside {
  per_page?: number | string;
  current_page?: number | string;
  total?: number | string;
  last_page?: number | string;
  has_more_pages?: boolean;
}

/** The grouped read's own row shape: the group carries the category, the items carry the words. */
interface GroupedRow {
  category_id: number | null;
  category_name: string | null;
  category_user_type: string | null;
  quick_replies: { id: number; message: string; use_count?: number | null }[];
}

/** One reply as the flat read sends it. */
interface ReplyRow {
  id: number;
  message: string;
  category_id: number | null;
  category_name: string | null;
  category_user_type: string | null;
  use_count?: number | null;
}

interface CategoryRow {
  id: number;
  name: string | null;
  user_type: string | null;
}

// ── reads ─────────────────────────────────────────────────────────────────────────────────────

/**
 * The two panes of page 17, from the grouped search.
 *
 * `per_page` defaults to 10,000 on this route, which is the desk's whole vocabulary in one call —
 * and the right call, because the left pane is a count of every category and the right pane is
 * every reply under the ones that match.
 */
export async function searchQuickReplyGroups(
  search: string,
  signal?: AbortSignal,
): Promise<QuickReplyGroup[]> {
  const { data: body } = await http.post<ApiEnvelope<GroupedRow[]> & PagedBeside>(
    '/admin/quick-replies/grouped/search',
    { ...(search === '' ? {} : { search_key: search }) },
    { signal, skipSuccessToast: true, skipErrorToast: true },
  );
  return body.data.map((group) => ({
    category_id: group.category_id,
    category_name: group.category_name,
    category_user_type: group.category_user_type,
    replies: group.quick_replies.map((reply) => ({
      id: reply.id,
      message: reply.message,
      category_id: group.category_id,
      category_name: group.category_name,
      category_user_type: group.category_user_type,
      use_count: reply.use_count ?? null,
    })),
  }));
}

/**
 * The replies the composer offers: the case's own quick-reply group, newest first, five at most.
 *
 * The cap is applied here and not by the screen, so the composer cannot grow a sixth chip by
 * accident and the request stays small.
 */
export const COMPOSER_QUICK_REPLIES = 5;

export async function listQuickRepliesFor(categoryId: number, signal?: AbortSignal): Promise<QuickReply[]> {
  const { data: body } = await http.post<ApiEnvelope<ReplyRow[]> & PagedBeside>(
    '/admin/quick-replies/search',
    { category_id: String(categoryId), per_page: String(COMPOSER_QUICK_REPLIES), page_no: '1' },
    { signal, skipSuccessToast: true, skipErrorToast: true },
  );
  return body.data.map(toReply);
}

/** Every quick-reply category, including the ones with no replies in them. */
export async function searchQuickReplyCategories(signal?: AbortSignal): Promise<QuickReplyCategory[]> {
  const { data: body } = await http.post<ApiEnvelope<CategoryRow[]> & PagedBeside>(
    '/admin/quick-reply-categories/search',
    { per_page: '100', page_no: '1' },
    { signal, skipSuccessToast: true, skipErrorToast: true },
  );
  return body.data.map((row) => ({ id: row.id, name: row.name ?? '', audience: row.user_type }));
}

function toReply(row: ReplyRow): QuickReply {
  return {
    id: row.id,
    message: row.message,
    category_id: row.category_id,
    category_name: row.category_name,
    category_user_type: row.category_user_type,
    use_count: row.use_count ?? null,
  };
}

// ── writes ────────────────────────────────────────────────────────────────────────────────────

/** D4, creating. `user_type` comes from the category — the editor has no audience field. */
export async function createQuickReply(input: {
  category_id: number;
  user_type: string;
  message: string;
}): Promise<void> {
  await http.post('/admin/quick-replies', {
    category_id: String(input.category_id),
    user_type: input.user_type,
    message: input.message,
  });
}

/** D4, editing. The message and nothing else: the ported route takes nothing else. */
export async function updateQuickReply(id: number, message: string): Promise<void> {
  await http.patch('/admin/quick-replies', { quick_reply_id: String(id), message });
}

/** Deleting never rewrites history: a reply is copied into the message when it is inserted. */
export async function deleteQuickReply(id: number): Promise<void> {
  await http.post('/admin/quick-replies/delete', { quick_reply_id: String(id) });
}

/** D5. */
export async function createQuickReplyCategory(input: { name: string; user_type: string }): Promise<void> {
  await http.post('/admin/quick-reply-categories', input);
}

export async function renameQuickReplyCategory(id: number, name: string): Promise<void> {
  await http.patch('/admin/quick-reply-categories', { category_id: String(id), name });
}

export async function deleteQuickReplyCategory(id: number): Promise<void> {
  await http.post('/admin/quick-reply-categories/delete', { category_id: String(id) });
}

// ── queries ───────────────────────────────────────────────────────────────────────────────────

export function quickReplyGroupsQuery(search: string) {
  return queryOptions({
    queryKey: queryKeys.support.quickReplies({ search }),
    queryFn: ({ signal }: { signal: AbortSignal }) => searchQuickReplyGroups(search, signal),
  });
}

export function quickReplyCategoryListQuery() {
  return queryOptions({
    queryKey: queryKeys.support.quickReplyGroups(),
    queryFn: ({ signal }: { signal: AbortSignal }) => searchQuickReplyCategories(signal),
    staleTime: 5 * 60_000,
  });
}

/** The composer's chips. Nothing is fetched until the conversation says which group to draw from. */
export function composerQuickRepliesQuery(categoryId: number | null) {
  return queryOptions({
    queryKey: queryKeys.support.quickReplies({ composer: categoryId }),
    queryFn: ({ signal }: { signal: AbortSignal }) => listQuickRepliesFor(categoryId ?? 0, signal),
    enabled: categoryId !== null,
    staleTime: 5 * 60_000,
  });
}
