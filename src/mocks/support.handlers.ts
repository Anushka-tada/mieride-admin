/**
 * The Helpdesk's mock API.
 *
 * It answers like the real backend, INCLUDING ITS GAPS. Two of them matter:
 *
 * - `use_count` is sent here but not by the real ported route, whose shape is frozen. The Used
 *   column therefore shows numbers in development and an em dash against the API. That is the
 *   truth about the column, and hiding it in the mock would hide the gap until release day.
 * - `GET /admin/support/conversations/:id` resolves a reference here as well as an id, and so
 *   does the real route now: `idFromReference` is the inverse of the function that writes the
 *   column. There is NO `/thread` endpoint — the transcript comes back with the case as `parts`.
 *
 * Everything under "PHASE 3" has no endpoint at all yet. It is written to the shape
 * `docs/support-desk-plan.md` §6 specifies, so wiring the real thing is a delete of this block.
 *
 * The writes MUTATE the fixtures, so claiming a case really does assign it and sending a reply
 * really does appear in the transcript. A mock that answers 200 and changes nothing teaches the
 * screen nothing.
 */
import { delay, http, HttpResponse } from 'msw';

import type { ApiEnvelope } from '@/apis/client';
import type {
  ConversationPageBody,
  ConversationRow,
  DeskMetrics,
  SupportCategory,
  SupportDirectoryEntry,
  SupportTeam,
  SupportTeamMember,
  ThreadPart,
} from '@/types/support.types';

import { authError } from './auth.handlers';
import {
  MOCK_ME,
  QUICK_REPLIES,
  QUICK_REPLY_CATEGORIES,
  SUPPORT_ADMINS,
  SUPPORT_CATEGORIES,
  SUPPORT_CONVERSATIONS,
  SUPPORT_TEAMS,
  type MockConversation,
} from './fixtures/support';
import { apiUrl, readBody } from './utils';

const PAGE_SIZE = 25;

let conversations = structuredClone(SUPPORT_CONVERSATIONS);
let teams = structuredClone(SUPPORT_TEAMS);
let admins = structuredClone(SUPPORT_ADMINS);
let categories = structuredClone(SUPPORT_CATEGORIES);
let quickReplyCategories = structuredClone(QUICK_REPLY_CATEGORIES);
let quickReplies = structuredClone(QUICK_REPLIES);
let nextId = 900;

export function resetSupportMocks(): void {
  conversations = structuredClone(SUPPORT_CONVERSATIONS);
  teams = structuredClone(SUPPORT_TEAMS);
  admins = structuredClone(SUPPORT_ADMINS);
  categories = structuredClone(SUPPORT_CATEGORIES);
  quickReplyCategories = structuredClone(QUICK_REPLY_CATEGORIES);
  quickReplies = structuredClone(QUICK_REPLIES);
  nextId = 900;
}

const ok = <T>(data: T, message = 'Done') =>
  HttpResponse.json<ApiEnvelope<T>>({ status: 'success', statusCode: '200', message, data });

/** The row, without the fields only the detail read sends. */
function toRow(c: MockConversation): ConversationRow {
  return {
    id: c.id,
    reference: c.reference,
    requester_type: c.requester_type,
    requester_id: c.requester_id,
    requester_name: c.requester_name,
    subject: c.subject,
    category_name: c.category_name,
    status: c.status,
    handled_by: c.handled_by,
    elaya_state: c.elaya_state,
    reason: c.reason ?? c.category_name,
    team_id: c.team_id,
    team_name: c.team_name,
    assigned_to_id: c.assigned_to_id,
    assigned_to_name: c.assigned_to_name,
    waiting: c.waiting,
    sla: c.sla,
    sla_label: c.sla_label,
    due_at: c.due_at,
    resolution: c.resolution,
    last_activity_at: c.last_activity_at,
    new_messages: c.new_messages,
  };
}

function find(segment: string): MockConversation | undefined {
  // Either an id or a reference, which is the one thing this mock is ahead of the API on.
  return conversations.find((c) => c.reference === segment || String(c.id) === segment);
}

/** The four tab presets, then the six filters on top of them. */
function matches(c: MockConversation, params: URLSearchParams): boolean {
  const tab = params.get('tab') ?? 'inbox';
  if (tab === 'inbox' && c.status === 'resolved') return false;
  if (tab === 'assigned' && (c.assigned_to_id !== MOCK_ME || c.status === 'resolved')) return false;
  if (tab === 'escalated' && c.elaya_state !== 'handed_off') return false;
  if (tab === 'resolved' && c.status !== 'resolved') return false;

  const handled = params.get('handled') ?? 'needs-person';
  if (handled === 'needs-person' && (c.elaya_state === 'running' || c.status === 'resolved')) return false;
  if (handled === 'elaya' && c.handled_by !== 'elaya') return false;
  if (handled === 'direct' && c.handled_by !== 'direct') return false;

  const reason = params.get('reason');
  if (reason !== null && (c.reason ?? '') !== reason) return false;

  const team = params.get('team');
  if (team !== null && String(c.team_id) !== team) return false;

  const sla = params.get('sla');
  if (sla === 'breached' && c.sla !== 'breached') return false;
  if (sla === 'due-soon' && c.sla !== 'due_soon') return false;
  if (sla === 'on-time' && c.sla !== 'on_time') return false;

  const q = (params.get('q') ?? '').trim().toLowerCase();
  if (q !== '') {
    const haystack = `${c.reference} ${c.requester_name ?? ''} ${c.subject}`.toLowerCase();
    if (!haystack.includes(q)) return false;
  }
  return true;
}

function metrics(): DeskMetrics {
  const open = conversations.filter((c) => c.status !== 'resolved');
  const needsPerson = open.filter((c) => c.elaya_state !== 'running');
  const closedToday = conversations.filter((c) => c.status === 'resolved');
  const deflected = closedToday.filter((c) => c.resolved_by_name === null);
  return {
    needs_person: needsPerson.length,
    unassigned: needsPerson.filter((c) => c.assigned_to_id === null).length,
    breaching_soon: open.filter((c) => c.sla === 'due_soon').length,
    elaya_handling: conversations.filter((c) => c.elaya_state === 'running').length,
    deflected_today: deflected.length,
    closed_today: closedToday.length,
    deflection_rate:
      closedToday.length === 0 ? null : Math.round((deflected.length / closedToday.length) * 100),
  };
}

function membersOf(teamId: number): SupportTeamMember[] {
  return admins
    .filter((a) => a.teams.includes(teamId))
    .map(({ admin_id, name, email, photo, open_now }) => ({ admin_id, name, email, photo, open_now }));
}

export const supportHandlers = [
  // ── the queue (LIVE) ────────────────────────────────────────────────────────────────────────
  http.get(apiUrl('/admin/support/metrics'), async ({ request }) => {
    await delay();
    return authError(request) ?? ok(metrics(), 'Metrics retrieved');
  }),

  http.get(apiUrl('/admin/support/reasons'), async ({ request }) => {
    await delay();
    const reasons = [...new Set(conversations.map((c) => c.reason).filter((r): r is string => r !== null))];
    return authError(request) ?? ok(reasons.sort(), 'Reasons retrieved');
  }),

  // PHASE 3 — the detail reads. Declared before the list so `/conversations/:segment` wins over
  // nothing: MSW matches in registration order, and the generic read is last.
  http.get(apiUrl('/admin/support/conversations/:segment/context/:card'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const found = find(String(params.segment));
    if (!found) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    const card = String(params.card) as 'booking' | 'person' | 'case';
    return ok(found.context[card] ?? null, 'Context retrieved');
  }),

  // ── the writes ─────────────────────────────────────────────────────────────────────────────
  http.post(apiUrl('/admin/support/conversations/:segment/claim'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const found = find(String(params.segment));
    if (!found) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    // A 409 names whoever got there first, which is the whole point of the race being on the row.
    if (found.assigned_to_id !== null && found.assigned_to_id !== MOCK_ME) {
      return HttpResponse.json(
        { message: `${found.assigned_to_name} already has this conversation.` },
        { status: 409 },
      );
    }
    found.assigned_to_id = MOCK_ME;
    found.assigned_to_name = 'John Doe';
    found.assigned_at = new Date().toISOString();
    return ok(toRow(found), 'Conversation claimed');
  }),

  // PHASE 3
  http.post(apiUrl('/admin/support/conversations/:segment/take-over'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const found = find(String(params.segment));
    if (!found) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    found.elaya_state = 'handed_off';
    found.elaya_started_at = null;
    found.assigned_to_id = MOCK_ME;
    found.assigned_to_name = 'John Doe';
    found.assigned_at = new Date().toISOString();
    found.reason = found.reason ?? 'Taken over';
    return ok(toRow(found), 'You have taken over');
  }),

  http.post(apiUrl('/admin/support/conversations/:segment/messages'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const found = find(String(params.segment));
    if (!found) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    const body = await readBody(request);
    const internal = body.internal === true;
    const part: ThreadPart = {
      key: `m-${(nextId += 1)}`,
      kind: internal ? 'note' : 'agent',
      sender_name: 'John Doe',
      occurred_at: new Date().toISOString(),
      body: String(body.body ?? ''),
      media_type: 'text',
      media_url: null,
      media_duration_seconds: null,
      trace: null,
    };
    found.thread.push(part);
    found.last_activity_at = part.occurred_at;
    // A note is private: it stops no clock and starts no first response.
    if (!internal && found.first_response_at === null) found.first_response_at = part.occurred_at;
    if (typeof body.quick_reply_id === 'number') {
      const reply = quickReplies.find((r) => r.id === body.quick_reply_id);
      if (reply) reply.use_count += 1;
    }
    return ok(part, internal ? 'Note saved' : 'Reply sent');
  }),

  http.post(apiUrl('/admin/support/conversations/:segment/assign'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const found = find(String(params.segment));
    if (!found) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    const body = await readBody(request);
    const admin = admins.find((a) => a.admin_id === Number(body.assignee_id));
    if (!admin) {
      return HttpResponse.json(
        { message: 'Validation failed', status: 'failure', data: { assignee_id: ['Unknown admin.'] } },
        { status: 400 },
      );
    }
    found.assigned_to_id = admin.admin_id;
    found.assigned_to_name = admin.name;
    found.assigned_at = new Date().toISOString();
    found.thread.push(systemPart(`Reassigned to ${admin.name}`, (nextId += 1)));
    return ok(toRow(found), 'Conversation reassigned');
  }),

  http.post(apiUrl('/admin/support/conversations/:segment/ask-for-more'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const found = find(String(params.segment));
    if (!found) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    const body = await readBody(request);
    found.status = 'action_required';
    // Pausing the clock is the point: no chip at all while it is paused.
    found.sla = 'paused';
    found.sla_label = 'Paused';
    found.thread.push({
      key: `m-${(nextId += 1)}`,
      kind: 'agent',
      sender_name: 'John Doe',
      occurred_at: new Date().toISOString(),
      body: String(body.body ?? ''),
      media_type: 'text',
      media_url: null,
      media_duration_seconds: null,
      trace: null,
    });
    found.thread.push(systemPart('We need more information from you', (nextId += 1)));
    return ok(toRow(found), 'Sent, and the clock is paused');
  }),

  http.post(apiUrl('/admin/support/conversations/:segment/resolve'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const found = find(String(params.segment));
    if (!found) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    const body = await readBody(request);
    const LABELS: Record<string, string> = {
      refunded: 'Refunded',
      adjusted: 'Adjusted',
      declined: 'Declined',
      none: 'No action needed',
    };
    const resolution = String(body.resolution ?? 'none');
    found.status = 'resolved';
    found.resolution = LABELS[resolution] ?? 'No action needed';
    found.resolution_amount = typeof body.amount === 'string' ? body.amount : null;
    found.resolution_ref = typeof body.ref === 'string' ? body.ref : null;
    found.resolved_by_name = 'John Doe';
    found.resolved_at = new Date().toISOString();
    found.sla = 'none';
    found.sla_label = '—';
    found.waiting = null;
    found.thread.push(
      systemPart(
        found.resolution_amount === null
          ? `Resolved — ${found.resolution}`
          : `Resolved — ${found.resolution} $${found.resolution_amount} · ${found.resolution_ref ?? ''}`,
        (nextId += 1),
      ),
    );
    return ok(toRow(found), 'Conversation resolved');
  }),

  http.post(apiUrl('/admin/support/conversations/:segment/reopen'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const found = find(String(params.segment));
    if (!found) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    found.status = 'open';
    found.resolved_at = null;
    found.resolved_by_name = null;
    found.reopened_at = new Date().toISOString();
    found.sla = 'on_time';
    found.sla_label = 'On time';
    found.thread.push(systemPart('Reopened', (nextId += 1)));
    return ok(toRow(found), 'Conversation reopened');
  }),

  // PHASE 3 — the detail read. Last of the `/conversations/...` group, so the paths above win.
  http.get(apiUrl('/admin/support/conversations/:segment'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const found = find(String(params.segment));
    if (!found) {
      return HttpResponse.json({ message: 'No conversation with that reference.' }, { status: 404 });
    }
    // THE REAL SHAPE: the row nested under `conversation`, the chrome beside it, and the
    // transcript in the same response as `parts`. A flat body here would teach the screen a
    // shape the API does not send.
    const { thread, context: _context, ...row } = found;
    return ok(
      {
        conversation: row,
        composer: row.composer,
        booking_id: row.booking_id,
        quick_reply_category_id: row.quick_reply_category_id,
        opened_at: row.opened_at,
        first_response: row.first_response,
        resolution_amount: row.resolution_amount,
        resolution_ref: row.resolution_ref,
        resolved_at: row.resolved_at,
        // The fixture keeps its parts under `thread`; the wire calls them `parts` and names the
        // sender `actor_name`.
        parts: thread.map((part) => ({
          key: part.key,
          kind: part.kind,
          actor_id: null,
          actor_name: part.sender_name,
          body: part.body,
          components: null,
          media_type: part.media_type,
          media_url: part.media_url,
          read_at: null,
          event_kind: null,
          label: null,
          ai_run_id: part.trace?.run_id ?? null,
          occurred_at: part.occurred_at,
        })),
      },
      'Conversation retrieved',
    );
  }),

  // The list. Registered after the paths above, because `/conversations` is the shortest of them.
  http.get(apiUrl('/admin/support/conversations'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const params = new URL(request.url).searchParams;
    const page = Math.max(1, Number(params.get('page') ?? 1));
    const all = conversations
      .filter((c) => matches(c, params))
      // Oldest activity first, always: the top row is what has waited longest.
      .sort((a, b) => a.last_activity_at.localeCompare(b.last_activity_at));
    const rows = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map(toRow);
    const body: ConversationPageBody = {
      rows,
      total: all.length,
      page,
      per_page: PAGE_SIZE,
      last_page: Math.max(1, Math.ceil(all.length / PAGE_SIZE)),
    };
    return ok(body, 'Conversations retrieved');
  }),

  // ── teams (LIVE) ───────────────────────────────────────────────────────────────────────────
  http.get(apiUrl('/admin/support/teams/:id/members'), async ({ request, params }) => {
    await delay();
    return authError(request) ?? ok(membersOf(Number(params.id)), 'Members retrieved');
  }),

  http.get(apiUrl('/admin/support/teams/:id/directory'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const teamId = Number(params.id);
    const q = (new URL(request.url).searchParams.get('q') ?? '').trim().toLowerCase();
    const rows: SupportDirectoryEntry[] = admins
      .filter(
        (a) => q === '' || a.name.toLowerCase().includes(q) || (a.email ?? '').toLowerCase().includes(q),
      )
      .map((a) => ({
        admin_id: a.admin_id,
        name: a.name,
        email: a.email,
        in_team: a.teams.includes(teamId),
      }));
    return ok(rows, 'Directory retrieved');
  }),

  http.post(apiUrl('/admin/support/teams/:id/members'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const teamId = Number(params.id);
    const body = await readBody(request);
    const admin = admins.find((a) => a.admin_id === Number(body.admin_id));
    // Idempotent: the second click of a double click is a no-op, not a 409.
    if (admin && !admin.teams.includes(teamId)) admin.teams.push(teamId);
    syncTeamCounts();
    return ok(membersOf(teamId), 'Member added');
  }),

  http.delete(apiUrl('/admin/support/teams/:id/members/:adminId'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const teamId = Number(params.id);
    const admin = admins.find((a) => a.admin_id === Number(params.adminId));
    if (admin) admin.teams = admin.teams.filter((t) => t !== teamId);
    syncTeamCounts();
    return ok(membersOf(teamId), 'Member removed');
  }),

  http.get(apiUrl('/admin/support/teams'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const archived = new URL(request.url).searchParams.get('archived') === 'true';
    return ok(
      teams.filter((t) => (archived ? true : !t.archived)),
      'Teams retrieved',
    );
  }),

  http.post(apiUrl('/admin/support/teams'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const body = await readBody(request);
    const name = String(body.name ?? '').trim();
    if (teams.some((t) => t.name.toLowerCase() === name.toLowerCase())) {
      return HttpResponse.json(
        {
          message: 'Validation failed',
          status: 'failure',
          data: { name: ['A team already has that name.'] },
        },
        { status: 400 },
      );
    }
    const team: SupportTeam = {
      id: (nextId += 1),
      name,
      members: 0,
      open_now: 0,
      archived: false,
    };
    teams.push(team);
    return ok(team, 'Team created');
  }),

  http.patch(apiUrl('/admin/support/teams/:id'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const team = teams.find((t) => t.id === Number(params.id));
    if (!team) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    const body = await readBody(request);
    if (typeof body.name === 'string') team.name = body.name;
    if (typeof body.archived === 'boolean') team.archived = body.archived;
    return ok(team, 'Team updated');
  }),

  http.delete(apiUrl('/admin/support/teams/:id'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const teamId = Number(params.id);
    // Refused while a category routes to it — and the refusal names them, because they are the
    // thing that has to move.
    const routed = categories.filter((c) => c.team_id === teamId);
    if (routed.length > 0) {
      return HttpResponse.json(
        { message: `${routed.map((c) => c.name).join(', ')} still route to this team.` },
        { status: 409 },
      );
    }
    teams = teams.filter((t) => t.id !== teamId);
    admins = admins.map((a) => ({ ...a, teams: a.teams.filter((t) => t !== teamId) }));
    return HttpResponse.json({ status: 'success', message: 'Team deleted', data: null });
  }),

  // ── routing (LIVE) ─────────────────────────────────────────────────────────────────────────
  http.get(apiUrl('/admin/support/quick-reply-categories'), async ({ request }) => {
    await delay();
    return (
      authError(request) ??
      ok(
        quickReplyCategories.map((c) => ({ id: c.id, name: c.name, audience: c.user_type })),
        'Groups retrieved',
      )
    );
  }),

  http.get(apiUrl('/admin/support/categories'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const archived = new URL(request.url).searchParams.get('archived') === 'true';
    return ok(
      categories.filter((c) => (archived ? true : !c.archived)),
      'Categories retrieved',
    );
  }),

  http.patch(apiUrl('/admin/support/categories/:id'), async ({ request, params }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const category = categories.find((c) => c.id === Number(params.id));
    if (!category) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    const body = await readBody(request);

    // Moving the gate off `never` needs a written reason. It is the one change here that lets a
    // machine start speaking to customers on a category somebody had closed.
    if (
      typeof body.elaya_gate === 'string' &&
      body.elaya_gate !== 'never' &&
      category.elaya_gate === 'never' &&
      String(body.gate_reason ?? '').trim() === ''
    ) {
      return HttpResponse.json(
        {
          message: 'Validation failed',
          status: 'failure',
          data: { gate_reason: ['Say why ELAYA may answer this category now.'] },
        },
        { status: 400 },
      );
    }

    // Only what is sent is written: `team_id: null` clears it, leaving it out keeps it.
    if ('team_id' in body) {
      const teamId = body.team_id === null ? null : Number(body.team_id);
      category.team_id = teamId;
      category.team_name = teams.find((t) => t.id === teamId)?.name ?? null;
    }
    if ('sla_target_minutes' in body) {
      const minutes = body.sla_target_minutes === null ? null : Number(body.sla_target_minutes);
      category.sla_target_minutes = minutes;
      category.sla_target_label = minutes === null ? null : slaLabel(minutes);
    }
    if (typeof body.elaya_gate === 'string') {
      const LABELS: Record<string, string> = { yes: 'On', not_yet: 'Classify only', never: 'Off' };
      category.elaya_gate = body.elaya_gate as SupportCategory['elaya_gate'];
      category.elaya_gate_label = LABELS[body.elaya_gate] ?? 'Off';
    }
    if ('quick_reply_category_id' in body) {
      const groupId = body.quick_reply_category_id === null ? null : Number(body.quick_reply_category_id);
      category.quick_reply_category_id = groupId;
      category.quick_reply_category_name = quickReplyCategories.find((g) => g.id === groupId)?.name ?? null;
      category.quick_replies = quickReplies.filter((r) => r.category_id === groupId).length;
    }
    if (typeof body.archived === 'boolean') category.archived = body.archived;
    return ok(category, 'Category updated');
  }),

  // The PORTED create, because the rider app's picker reads what it writes.
  http.post(apiUrl('/admin/live-chat-categories'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const body = await readBody(request);
    const audience = body.user_type === 'driver' ? 'driver' : 'user';
    categories.push({
      id: (nextId += 1),
      name: String(body.name ?? ''),
      audience,
      audience_label: audience === 'user' ? 'rider' : 'driver',
      team_id: null,
      team_name: null,
      sla_target_minutes: null,
      sla_target_label: null,
      // A category created today does not let a machine speak to a customer.
      elaya_gate: 'never',
      elaya_gate_label: 'Off',
      quick_reply_category_id: null,
      quick_reply_category_name: null,
      quick_replies: 0,
      archived: false,
    });
    return HttpResponse.json({
      status: 'success',
      statusCode: '200',
      message: 'Support category created successfully!',
      data: null,
    });
  }),

  // ── quick replies (PORTED, Laravel-shaped) ─────────────────────────────────────────────────
  http.post(apiUrl('/admin/quick-replies/grouped/search'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const body = await readBody(request);
    const search = String(body.search_key ?? '')
      .trim()
      .toLowerCase();
    const groups = quickReplyCategories
      .map((category) => ({
        category_id: category.id,
        category_name: category.name,
        category_user_type: category.user_type,
        quick_replies: quickReplies
          .filter((r) => r.category_id === category.id)
          .filter((r) => search === '' || r.message.toLowerCase().includes(search))
          .map((r) => ({ id: r.id, message: r.message, use_count: r.use_count })),
      }))
      .filter((group) => group.quick_replies.length > 0);
    return HttpResponse.json({
      status: 'success',
      message: 'Support quick replies fetched successfully!',
      data: groups,
      per_page: 10000,
      current_page: 1,
      total: groups.length,
      last_page: 1,
      has_more_pages: false,
    });
  }),

  http.post(apiUrl('/admin/quick-replies/search'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const body = await readBody(request);
    const categoryId = body.category_id === undefined ? null : Number(body.category_id);
    const perPage = Number(body.per_page ?? 10);
    const rows = quickReplies
      .filter((r) => categoryId === null || r.category_id === categoryId)
      .slice()
      .reverse()
      .slice(0, perPage)
      .map((r) => ({
        id: r.id,
        message: r.message,
        category_id: r.category_id,
        category_name: quickReplyCategories.find((c) => c.id === r.category_id)?.name ?? null,
        category_user_type: quickReplyCategories.find((c) => c.id === r.category_id)?.user_type ?? null,
        use_count: r.use_count,
      }));
    return HttpResponse.json({
      status: 'success',
      message: 'Support quick replies fetched successfully!',
      data: rows,
      per_page: perPage,
      current_page: 1,
      total: rows.length,
      last_page: 1,
      has_more_pages: false,
    });
  }),

  http.post(apiUrl('/admin/quick-replies'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const body = await readBody(request);
    quickReplies.push({
      id: (nextId += 1),
      category_id: Number(body.category_id),
      message: String(body.message ?? ''),
      use_count: 0,
    });
    return HttpResponse.json({
      status: 'success',
      message: 'Support quick reply created successfully!',
      data: null,
    });
  }),

  http.patch(apiUrl('/admin/quick-replies'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const body = await readBody(request);
    const reply = quickReplies.find((r) => r.id === Number(body.quick_reply_id));
    if (reply) reply.message = String(body.message ?? reply.message);
    return HttpResponse.json({
      status: 'success',
      message: 'Support quick reply updated successfully!',
      data: null,
    });
  }),

  http.post(apiUrl('/admin/quick-replies/delete'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const body = await readBody(request);
    quickReplies = quickReplies.filter((r) => r.id !== Number(body.quick_reply_id));
    return HttpResponse.json({
      status: 'success',
      message: 'Support quick reply deleted successfully!',
      data: null,
    });
  }),

  http.post(apiUrl('/admin/quick-reply-categories/search'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    return HttpResponse.json({
      status: 'success',
      message: 'Support quick reply categories fetched successfully!',
      data: quickReplyCategories,
      per_page: 100,
      current_page: 1,
      total: quickReplyCategories.length,
      last_page: 1,
      has_more_pages: false,
    });
  }),

  http.post(apiUrl('/admin/quick-reply-categories'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const body = await readBody(request);
    quickReplyCategories.push({
      id: (nextId += 1),
      name: String(body.name ?? ''),
      user_type: String(body.user_type ?? 'user'),
    });
    return HttpResponse.json({
      status: 'success',
      message: 'Support quick reply category created successfully!',
      data: null,
    });
  }),

  http.patch(apiUrl('/admin/quick-reply-categories'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const body = await readBody(request);
    const category = quickReplyCategories.find((c) => c.id === Number(body.category_id));
    if (category) category.name = String(body.name ?? category.name);
    return HttpResponse.json({
      status: 'success',
      message: 'Support quick reply category updated successfully!',
      data: null,
    });
  }),

  http.post(apiUrl('/admin/quick-reply-categories/delete'), async ({ request }) => {
    await delay();
    const guard = authError(request);
    if (guard) return guard;
    const body = await readBody(request);
    const id = Number(body.category_id);
    quickReplyCategories = quickReplyCategories.filter((c) => c.id !== id);
    quickReplies = quickReplies.filter((r) => r.category_id !== id);
    return HttpResponse.json({
      status: 'success',
      message: 'Support quick reply category deleted successfully!',
      data: null,
    });
  }),
];

function systemPart(body: string, key: number): ThreadPart {
  return {
    key: `s-${key}`,
    kind: 'system',
    sender_name: null,
    occurred_at: new Date().toISOString(),
    body,
    media_type: 'text',
    media_url: null,
    media_duration_seconds: null,
    trace: null,
  };
}

/** The teams page prints a member count, so adding somebody has to change it. */
function syncTeamCounts(): void {
  for (const team of teams) {
    team.members = admins.filter((a) => a.teams.includes(team.id)).length;
  }
}

function slaLabel(minutes: number): string {
  if (minutes % 1440 === 0) return `${minutes / 1440} day${minutes === 1440 ? '' : 's'}`;
  if (minutes % 60 === 0) return `${minutes / 60} hour${minutes === 60 ? '' : 's'}`;
  return `${minutes} min`;
}
