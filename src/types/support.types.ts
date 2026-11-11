/**
 * The Helpdesk on the wire.
 *
 * It lives in `src/types` rather than in `components/helpdesk` because the mock API is a second
 * consumer, and the linter keeps everything outside a page's own folder out of it — which is the
 * rule the README's "where does something go" table describes: a type moves here the moment a
 * second place needs it.
 *
 * Field names, letter case and nullability are the API's, not the screen's: `requester_type` is
 * `user` where the column says "rider", `cost_micro` is an integer of millionths, and a DECIMAL
 * arrives as a string. Nothing is renamed on the way in — a type that quietly camel-cases the
 * server is a type that stops telling you what the server actually sent.
 *
 * ============================================================================================
 * TWO HALVES, AND THE SECOND ONE IS NOT BUILT YET
 * ============================================================================================
 *
 * Everything down to `QuickReplyGroup` is served today by `/admin/support/**` and the ported
 * `/admin/quick-replies*` routes. Everything under "ONE CONVERSATION" is the shape asked of
 * phase 3 of `docs/support-desk-plan.md`; it is answered by `src/mocks/support.handlers.ts`
 * until the endpoints land. BACKEND-NOTES.md lists each one.
 */

// ==============================================================================================
// The vocabulary. The screen's words are in config/; these are the column's values.
// ==============================================================================================

export type ConversationTab = 'inbox' | 'assigned' | 'escalated' | 'resolved';
export type HandledFilter = 'needs-person' | 'all' | 'elaya' | 'direct';
export type SlaFilter = 'any' | 'breached' | 'due-soon' | 'on-time';

export type ConversationStatus = 'open' | 'action_required' | 'resolved';
export type HandledBy = 'elaya' | 'direct';
/** Independent of `status`: "answering now" and "handed off, waiting" are both `open`. */
export type ElayaState = 'none' | 'running' | 'handed_off' | 'resolved';
export type SlaChip = 'on_time' | 'due_soon' | 'breached' | 'paused' | 'none';
export type RequesterType = 'user' | 'driver';
export type ElayaGate = 'yes' | 'not_yet' | 'never';

// ==============================================================================================
// The list — GET /admin/support/conversations
// ==============================================================================================

/** One row of the Inbox. Nine columns, three of them derived by the server against one `now`. */
export interface ConversationRow {
  id: number;
  reference: string;
  requester_type: RequesterType | string;
  requester_id: number;
  /** "Maya R." — a first name and an initial. Never a full surname in a list. */
  requester_name: string | null;
  subject: string;
  category_name: string | null;
  status: ConversationStatus;
  handled_by: HandledBy;
  elaya_state: ElayaState;
  /** The handoff reason, or the category when the row was never handed off. Never blank. */
  reason: string | null;
  team_id: number | null;
  team_name: string | null;
  assigned_to_id: number | null;
  assigned_to_name: string | null;
  /** `26m`, then `2h 15m`, then `3d 4h`. Since the requester first typed. */
  waiting: string | null;
  sla: SlaChip;
  sla_label: string;
  due_at: string | null;
  /** The Resolved tab's Reason column: "Refunded", "No action needed". */
  resolution: string | null;
  last_activity_at: string;
  /**
   * Messages the requester has sent since the desk last answered.
   *
   * ZERO IS "WE HAVE THE LAST WORD", not "nobody is waiting". It is NOT an unread count —
   * nothing records that an agent read anything, so the server counts who spoke last, which
   * means it cannot be cleared by opening a thread and walking away.
   */
  new_messages: number;
}

export interface ConversationPageBody {
  rows: ConversationRow[];
  total: number;
  page: number;
  per_page: number;
  last_page: number;
}

/** The five tiles. `deflection_rate` is null rather than 0 when nothing closed today. */
export interface DeskMetrics {
  needs_person: number;
  unassigned: number;
  breaching_soon: number;
  elaya_handling: number;
  deflected_today: number;
  closed_today: number;
  deflection_rate: number | null;
}

/** What the list is asked for. Every field of it is in the URL. */
export interface ConversationFilters {
  tab: ConversationTab;
  handled: HandledFilter;
  reason: string;
  team: number | null;
  sla: SlaFilter;
  q: string;
  page: number;
}

// ==============================================================================================
// Settings — teams and routing
// ==============================================================================================

export interface SupportTeam {
  id: number;
  name: string;
  members: number;
  /** Conversations in its queue nobody has resolved. Why the teams screen is worth opening. */
  open_now: number;
  archived: boolean;
}

export interface SupportTeamMember {
  admin_id: number;
  name: string;
  email: string | null;
  photo: string | null;
  /** Open conversations assigned to this person in ANY team. Read before removing them. */
  open_now: number;
}

export interface SupportDirectoryEntry {
  admin_id: number;
  name: string;
  email: string | null;
  /** Already a member: listed and disabled, never dropped from the results. */
  in_team: boolean;
}

/** One row of the routing table. It carries both the value and its label — see the presenter. */
export interface SupportCategory {
  id: number;
  name: string;
  audience: string | null;
  audience_label: string | null;
  team_id: number | null;
  team_name: string | null;
  sla_target_minutes: number | null;
  sla_target_label: string | null;
  elaya_gate: ElayaGate;
  elaya_gate_label: string;
  quick_reply_category_id: number | null;
  quick_reply_category_name: string | null;
  quick_replies: number;
  archived: boolean;
}

/** What a category may point at. A SEPARATE table from the case categories above. */
export interface QuickReplyCategory {
  id: number;
  name: string;
  audience: string | null;
}

// ==============================================================================================
// Quick replies — the ported Laravel-shaped routes
// ==============================================================================================

/**
 * `support_quick_replies`, as the ported route sends it.
 *
 * `use_count` IS NULLABLE BECAUSE THE PORTED READ DOES NOT SELECT IT. The column exists; the
 * frozen Laravel response shape does not carry it, so the Used column prints an em dash against
 * the real API. See `apis/quick-replies.api.ts`.
 */
export interface QuickReply {
  id: number;
  message: string;
  category_id: number | null;
  category_name: string | null;
  /** `user | driver | website | ticket` — the audience the ported column holds. */
  category_user_type: string | null;
  use_count: number | null;
}

/** `POST /admin/quick-replies/grouped/search` — by category name, which is the two-pane layout. */
export interface QuickReplyGroup {
  category_id: number | null;
  category_name: string | null;
  category_user_type: string | null;
  replies: QuickReply[];
}

// ==============================================================================================
// ONE CONVERSATION — phase 3. Shapes asked for, answered by the mock until then.
// ==============================================================================================

/** Who spoke. The sender decides the chrome; the body is identical every time. */
export type ThreadPartKind = 'rider' | 'driver' | 'agent' | 'elaya' | 'note' | 'system';

/** One tool ELAYA called. A failed call is shown in red and never hidden. */
export interface ToolCall {
  name: string;
  /** `getBooking(10428)` — the arguments as the trace prints them, already joined. */
  args: string;
  /** One line, summarised. The raw payload belongs in ELAYA's own console. */
  result: string;
  failed: boolean;
}

/** The collapsible block under an ELAYA message. A run that called no tools has no trace. */
export interface ToolTrace {
  run_id: number;
  tools: ToolCall[];
  tokens: number;
  latency_ms: number;
  /** The provider's own billed figure, in millionths. Never tokens × a rate table of ours. */
  cost_micro: number;
}

export interface ThreadPart {
  /** Unique across the merge: the parts come from three tables, so ids alone would collide. */
  key: string;
  kind: ThreadPartKind;
  sender_name: string | null;
  occurred_at: string;
  body: string | null;
  media_type: 'text' | 'image' | 'voice';
  media_url: string | null;
  media_duration_seconds: number | null;
  /** Only ever on an `elaya` part. */
  trace: ToolTrace | null;
}

/**
 * One part EXACTLY as `GET /admin/support/conversations/:id` returns it.
 *
 * The wire shape, not the screen's: `actor_name` rather than `sender_name`, a nullable
 * `media_type`, and a seventh kind — `event` — that the screen draws as a system line.
 * `toThreadPart` in `conversations.api.ts` is the one place that translates.
 */
export interface TranscriptPartBody {
  key: string;
  kind: ThreadPartKind | 'event';
  actor_id: number | null;
  actor_name: string | null;
  body: string | null;
  components: unknown;
  media_type: string | null;
  media_url: string | null;
  read_at: string | null;
  event_kind: string | null;
  /** What an event reads as, composed by the server from the names stored WITH it. */
  label: string | null;
  ai_run_id: number | null;
  occurred_at: string;
}

/**
 * The detail endpoint's envelope.
 *
 * THE ROW IS NESTED under `conversation` — the server calls it "a superset of the phase-2 row,
 * so nothing that read it has to change" — and the transcript comes back in the SAME call as
 * `parts`. There is no `/thread` endpoint; a client that fetched one got a 404.
 */
export interface ConversationThreadBody {
  conversation: ConversationRow;
  composer: string;
  booking_id: number | null;
  quick_reply_category_id: number | null;
  opened_at: string;
  first_response: string | null;
  resolution_amount: string | null;
  resolution_ref: string | null;
  resolved_at: string | null;
  parts: TranscriptPartBody[];
}

/** The case header and everything the four states on page 16 need to draw themselves. */
export interface ConversationDetail extends ConversationRow {
  /** Which of the five states the composer is in, decided by the server (design page 14). */
  composer: string;
  opened_at: string;
  /** The group the composer's chips come from. */
  quick_reply_category_id: number | null;
  /** `5m` — already a label. Against a person, never against ELAYA. */
  first_response: string | null;
  resolution_amount: string | null;
  resolution_ref: string | null;
  resolved_at: string | null;
  /** Null when the conversation has no booking — Profile → Help has none. */
  booking_id: number | null;
  /** The merged transcript, from the same call. */
  parts: ThreadPart[];

  // ---- drawn by the design, not returned by this endpoint yet -------------------------------
  // Optional so the screen can read them the day they arrive without a second type.
  channel?: string;
  /** The whole name. The list shows an initial; an agent working the case sees all of it. */
  requester_full_name?: string | null;
  /** Who the thread was opened by — "opened by ELAYA 4 minutes ago". */
  opened_by?: HandledBy;
  category_id?: number | null;
  assigned_at?: string | null;
  /** Set while `elaya_state` is `running`: "ELAYA is answering · started 8s ago". */
  elaya_started_at?: string | null;
  first_response_at?: string | null;
  resolved_by_name?: string | null;
  reopened_at?: string | null;
}

/** THE BOOKING. Not rendered at all when the conversation has no booking. */
export interface BookingContext {
  booking_id: number;
  booking_label: string;
  route: string;
  ride_type: string | null;
  quoted_km: string | null;
  driven_km: string | null;
  /** `+30.8%`, already computed: the client must not disagree with the policy line. */
  overage_label: string | null;
  paid: string | null;
  paid_method: string | null;
  paid_on: string | null;
  driver_name: string | null;
  driver_rating: string | null;
  /** A policy, never a judgement: "Over the 15% Assured limit". Null inside the limit. */
  alert: string | null;
}

/** THIS PERSON. Always renders — there is always a person. */
export interface PersonContext {
  person_id: number;
  rider_since: string | null;
  rides: number | null;
  past_requests: number;
  past_requests_label: string | null;
  refunds_given: string | null;
  rating: string | null;
}

/** THIS CASE. Always renders. */
export interface CaseContext {
  opened_at: string;
  first_response_label: string | null;
  first_response_within_target: boolean | null;
  category_name: string | null;
  team_name: string | null;
  due_at: string | null;
  paused: boolean;
}

/** Which card the one context endpoint is being asked for. */
export type ContextCard = 'booking' | 'person' | 'case';

/** What the composer sends. `internal: true` writes a note and nothing the rider can read. */
export interface SendMessageInput {
  body: string;
  internal: boolean;
  /** The quick reply the text came from, so its `use_count` can be incremented. */
  quick_reply_id?: number;
  /**
   * One photo, sent WITH the message — the request becomes multipart.
   *
   * A PHOTO IS A REPLY, so `body` may be empty when this is set; the thread already renders an
   * image a rider sent, and this is the half of it the agent never had. Never on a note: a note
   * is a row in the events table, which has nowhere to put a file.
   */
  image?: File | null;
}

export type Resolution = 'refunded' | 'adjusted' | 'declined' | 'none';

export interface ResolveInput {
  resolution: Resolution;
  /** Refunded only. A string because the API's DECIMAL is one. */
  amount?: string;
  /** Refunded only, and picked from the refunds the case links to — never free text. */
  ref?: string;
}

export interface AssignInput {
  assignee_id: number;
  /** Required, internal, and shown to the rider on no screen. */
  reason: string;
}
