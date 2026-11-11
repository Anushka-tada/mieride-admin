/**
 * The queue and one conversation.
 *
 * ============================================================================================
 * READS TAKE THE REFERENCE; WRITES TAKE THE ID
 * ============================================================================================
 *
 * `SR-010428` is in the URL because it is the thing an agent reads out over the phone, so the
 * detail reads are by reference. Every write takes the numeric id, which the row and the detail
 * both carry — so Claim on a row works against the API exactly as it is deployed today, without
 * a lookup first.
 *
 * `GET /admin/support/conversations/:id` must therefore accept either. It takes a numeric id
 * today; see BACKEND-NOTES.md.
 *
 * ============================================================================================
 * WHAT IS SERVED AND WHAT IS NOT
 * ============================================================================================
 *
 * The list, the metrics, the reasons and Claim are live. The detail, the thread, the three
 * context cards and the five state writes are phase 3 of `docs/support-desk-plan.md` and are
 * answered by `src/mocks/support.handlers.ts` until they ship. Each is marked below.
 */
import { keepPreviousData, queryOptions } from '@tanstack/react-query';

import { getErrorMessage, http, isApiError, toFormData, type ApiEnvelope } from '@/apis/client';
import { queryKeys } from '@/config/query-keys';

import { ALL, CONVERSATIONS_REFRESH_MS } from '../config/filters.config';
import type {
  AssignInput,
  BookingContext,
  CaseContext,
  ConversationDetail,
  ConversationFilters,
  ConversationPageBody,
  ConversationRow,
  ContextCard,
  DeskMetrics,
  PersonContext,
  ResolveInput,
  SendMessageInput,
  ThreadPart,
  TranscriptPartBody,
  ConversationThreadBody,
} from '@/types/support.types';

const BASE = '/admin/support/conversations';

/** A filter set to "all", or empty, is not sent: the API's own default is the same thing. */
function listParams(filters: ConversationFilters): Record<string, string | number> {
  return {
    tab: filters.tab,
    handled: filters.handled,
    page: filters.page,
    ...(filters.reason !== ALL && filters.reason !== '' ? { reason: filters.reason } : {}),
    ...(filters.team !== null ? { team: filters.team } : {}),
    ...(filters.sla !== 'any' ? { sla: filters.sla } : {}),
    ...(filters.q !== '' ? { q: filters.q } : {}),
  };
}

// ── the list ──────────────────────────────────────────────────────────────────────────────────

export async function listConversations(
  filters: ConversationFilters,
  signal?: AbortSignal,
): Promise<ConversationPageBody> {
  const { data: body } = await http.get<ApiEnvelope<ConversationPageBody>>(BASE, {
    params: listParams(filters),
    signal,
    skipSuccessToast: true,
    skipErrorToast: true,
  });
  return body.data;
}

export async function readMetrics(signal?: AbortSignal): Promise<DeskMetrics> {
  const { data: body } = await http.get<ApiEnvelope<DeskMetrics>>('/admin/support/metrics', {
    signal,
    skipSuccessToast: true,
    skipErrorToast: true,
  });
  return body.data;
}

/** Served, not hard-coded: a new handoff reason needs no release. */
export async function listReasons(signal?: AbortSignal): Promise<string[]> {
  const { data: body } = await http.get<ApiEnvelope<string[]>>('/admin/support/reasons', {
    signal,
    skipSuccessToast: true,
    skipErrorToast: true,
  });
  return body.data;
}

// ── one conversation ──────────────────────────────────────────────────────────────────────────

/** NOT BUILT — phase 3. The header, the state and everything page 16 draws itself from. */
/**
 * One part, from the wire shape to the screen's.
 *
 * AN `event` IS A SYSTEM LINE, and its text is `label` — composed by the server from the names
 * stored with the event, so a transcript handed from Ravi to Meera still reads correctly. The
 * screen has no `event` kind of its own and should not grow one: to an agent reading the case,
 * "Assigned to Meera" and "ELAYA handed over" are the same kind of line.
 */
function toThreadPart(part: TranscriptPartBody): ThreadPart {
  return {
    key: part.key,
    kind: part.kind === 'event' ? 'system' : part.kind,
    sender_name: part.actor_name,
    occurred_at: part.occurred_at,
    body: part.kind === 'event' ? part.label : part.body,
    // The column is nullable and a message with no media is text.
    media_type: part.media_type === 'image' || part.media_type === 'voice' ? part.media_type : 'text',
    media_url: part.media_url,
    // Neither message table carries a duration yet; the player falls back to its own.
    media_duration_seconds: null,
    // Phase 5. `ai_run_id` is the join the trace will hang off.
    trace: null,
  };
}

/**
 * The conversation screen, in ONE call.
 *
 * ============================================================================================
 * THE ROW IS NESTED AND THE TRANSCRIPT COMES WITH IT
 * ============================================================================================
 *
 * The endpoint answers `{ conversation, composer, …, parts }`, not a flat row — it is, in the
 * server's words, "a superset of the phase-2 row, so nothing that read it has to change". This
 * flattens it back to what the screen reads, which is also why the separate `/thread` fetch is
 * gone: there was never such an endpoint, and the parts were in this response all along.
 */
export async function readConversation(reference: string, signal?: AbortSignal): Promise<ConversationDetail> {
  const { data: body } = await http.get<ApiEnvelope<ConversationThreadBody>>(
    `${BASE}/${encodeURIComponent(reference)}`,
    { signal, skipSuccessToast: true, skipErrorToast: true },
  );
  const found = body.data;
  return {
    ...found.conversation,
    composer: found.composer,
    booking_id: found.booking_id,
    quick_reply_category_id: found.quick_reply_category_id,
    opened_at: found.opened_at,
    first_response: found.first_response,
    resolution_amount: found.resolution_amount,
    resolution_ref: found.resolution_ref,
    resolved_at: found.resolved_at,
    parts: found.parts.map(toThreadPart),
  };
}

/**
 * NOT BUILT — phase 3. One card.
 *
 * ONE CALL PER CARD, deliberately. A slow money query must not hold up the booking card, so each
 * card renders its own skeleton and fails to its own line without taking the rail with it.
 */
export async function readContext<C extends ContextCard>(
  reference: string,
  card: C,
  signal?: AbortSignal,
): Promise<(C extends 'booking' ? BookingContext : C extends 'person' ? PersonContext : CaseContext) | null> {
  const { data: body } = await http.get<ApiEnvelope<never>>(
    `${BASE}/${encodeURIComponent(reference)}/context/${card}`,
    { signal, skipSuccessToast: true, skipErrorToast: true },
  );
  return body.data ?? null;
}

// ── the writes ────────────────────────────────────────────────────────────────────────────────

/** LIVE. A 409 names whoever got there first. */
export async function claimConversation(id: number): Promise<ConversationRow> {
  const { data: body } = await http.post<ApiEnvelope<ConversationRow>>(`${BASE}/${id}/claim`);
  return body.data;
}

/** NOT BUILT — phase 3. D2: a new assignee, a system message and a private note. */
export async function assignConversation(id: number, input: AssignInput): Promise<ConversationRow> {
  const { data: body } = await http.post<ApiEnvelope<ConversationRow>>(`${BASE}/${id}/assign`, input);
  return body.data;
}

/**
 * Why a send was refused, in the server's own words.
 *
 * ============================================================================================
 * THE USEFUL SENTENCE IS IN `details`, AND `message` IS THE GENERIC HALF
 * ============================================================================================
 *
 * A field problem answers `{ error: { message: 'Some fields are invalid.', details: { image:
 * ['That photo is too large. 10 MB is the limit.'] } } }`. The shared client lifts field bags
 * out of `errors` and `data` — the two shapes the ported routes use — and not out of this
 * envelope, so an agent who attaches a PDF would be told only that something was invalid.
 *
 * `ApiError.body` is documented as the way out for "the rare screen that needs a route-specific
 * key", and the composer is one: the two refusals it can provoke are both about the file, and
 * neither is guessable from the generic line.
 */
export function sendFailureReason(error: unknown): string {
  if (isApiError(error) && isRecord(error.body)) {
    const envelope = error.body['error'];
    const details = isRecord(envelope) ? envelope['details'] : undefined;
    if (isRecord(details)) {
      for (const messages of Object.values(details)) {
        const first = Array.isArray(messages) ? messages[0] : messages;
        if (typeof first === 'string' && first.trim() !== '') return first;
      }
    }
  }
  return getErrorMessage(error);
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * The composer. `internal: true` writes an event and nothing else.
 *
 * MULTIPART ONLY WHEN THERE IS A FILE. Every route reads both, and a JSON body is the cheaper
 * and more readable of the two — so the encoding follows the message rather than the endpoint.
 */
export async function sendMessage(id: number, input: SendMessageInput): Promise<ThreadPart> {
  const { image, ...fields } = input;
  const payload = image === undefined || image === null ? fields : toFormData({ ...fields, image });
  const { data: body } = await http.post<ApiEnvelope<ThreadPart>>(`${BASE}/${id}/messages`, payload);
  return body.data;
}

/** NOT BUILT — phase 3. D3: `action_required`, and the clock stops. */
export async function askForMore(id: number, bodyText: string): Promise<ConversationRow> {
  const { data: body } = await http.post<ApiEnvelope<ConversationRow>>(`${BASE}/${id}/ask-for-more`, {
    body: bodyText,
  });
  return body.data;
}

/** NOT BUILT — phase 3. D1. */
export async function resolveConversation(id: number, input: ResolveInput): Promise<ConversationRow> {
  const { data: body } = await http.post<ApiEnvelope<ConversationRow>>(`${BASE}/${id}/resolve`, input);
  return body.data;
}

/** NOT BUILT — phase 3. H4-c. A closed case that silently accepted a reply would not be counted. */
export async function reopenConversation(id: number): Promise<ConversationRow> {
  const { data: body } = await http.post<ApiEnvelope<ConversationRow>>(`${BASE}/${id}/reopen`);
  return body.data;
}

/**
 * NOT BUILT — phase 4. C1.
 *
 * ONE CALL, NOT TWO. Cancelling the run and claiming the case must not be separately
 * interruptible: a cancel that succeeds and a claim that fails leaves a conversation nobody owns
 * and nothing answering.
 */
export async function takeOverConversation(id: number): Promise<ConversationRow> {
  const { data: body } = await http.post<ApiEnvelope<ConversationRow>>(`${BASE}/${id}/take-over`);
  return body.data;
}

// ── queries ───────────────────────────────────────────────────────────────────────────────────

export function conversationsQuery(filters: ConversationFilters) {
  return queryOptions({
    queryKey: queryKeys.support.conversations(filters),
    queryFn: ({ signal }: { signal: AbortSignal }) => listConversations(filters, signal),
    // The previous page stays on screen while the next one loads, so the table does not blink
    // back to a skeleton every time a filter moves.
    placeholderData: keepPreviousData,
    refetchInterval: CONVERSATIONS_REFRESH_MS,
  });
}

export function metricsQuery() {
  return queryOptions({
    queryKey: queryKeys.support.metrics(),
    queryFn: ({ signal }: { signal: AbortSignal }) => readMetrics(signal),
    refetchInterval: CONVERSATIONS_REFRESH_MS,
  });
}

export function reasonsQuery() {
  return queryOptions({
    queryKey: queryKeys.support.reasons(),
    queryFn: ({ signal }: { signal: AbortSignal }) => listReasons(signal),
    staleTime: 5 * 60_000,
  });
}

/**
 * The open conversation, re-read on the same timer as the queue.
 *
 * WITHOUT THE INTERVAL THIS QUERY HAD NO WAY TO LEARN ABOUT AN INCOMING MESSAGE. The desk room
 * publishes six conversation events and `support.message` is not among them — that one goes to
 * the requester's own room, because the desk is told about the queue rather than about one
 * message. So a rider replying into a case an agent is reading moved nothing: the panel refreshed
 * on the agent's own writes, which invalidate it, and otherwise only when the window regained
 * focus. "It updates when I switch tabs" is that, exactly.
 *
 * The list and the tiles have run on `CONVERSATIONS_REFRESH_MS` since phase 2. A conversation
 * somebody is reading has at least as much claim to it as a list nobody is looking at.
 */
export function conversationQuery(reference: string) {
  return queryOptions({
    queryKey: queryKeys.support.conversation(reference),
    queryFn: ({ signal }: { signal: AbortSignal }) => readConversation(reference, signal),
    refetchInterval: CONVERSATIONS_REFRESH_MS,
  });
}

export function contextQuery<C extends ContextCard>(reference: string, card: C) {
  return queryOptions({
    queryKey: queryKeys.support.context(reference, card),
    queryFn: ({ signal }: { signal: AbortSignal }) => readContext(reference, card, signal),
    staleTime: 60_000,
  });
}
