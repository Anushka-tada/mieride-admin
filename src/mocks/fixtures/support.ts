/**
 * The Helpdesk's mock data.
 *
 * It is the design document's own sample — SR-010428, Sidhu Patel, the longer-route refund — so a
 * screen can be held up against `Support-Helpdesk-Design.pdf` page by page. The references are
 * the real format, `SR-` plus six padded digits, which the design's five-digit examples are not.
 *
 * The rows cover every state the screens can be in: ELAYA mid-run, handed off, Direct, resolved,
 * waiting on the requester with the clock paused, breached, due soon, on time, mine, somebody
 * else's and unassigned. Nothing here is reachable in production — MSW is not in that bundle.
 */
import type {
  BookingContext,
  CaseContext,
  ConversationDetail,
  PersonContext,
  SupportCategory,
  SupportTeam,
  SupportTeamMember,
  ThreadPart,
} from '@/types/support.types';

/** The signed-in mock superadmin, so the Assigned to me tab has rows in development. */
export const MOCK_ME = 1;

const DAY = 24 * 60 * 60 * 1000;

/** Minutes ago, as an ISO instant, so the SLA chips and waiting times are always current. */
const minutesAgo = (minutes: number): string => new Date(Date.now() - minutes * 60_000).toISOString();
const minutesAhead = (minutes: number): string => new Date(Date.now() + minutes * 60_000).toISOString();

export interface MockConversation extends ConversationDetail {
  /** The transcript, kept beside the row rather than in a second table to look up. */
  thread: ThreadPart[];
  context: {
    booking: BookingContext | null;
    person: PersonContext;
    case: CaseContext;
  };
}

function base(over: Partial<MockConversation> & Pick<MockConversation, 'id' | 'subject'>): MockConversation {
  const reference = `SR-${String(over.id).padStart(6, '0')}`;
  // `...over` is spread last, so `id` and `subject` come from it and nothing is set twice.
  return {
    reference,
    // The server decides this; the mock answers the common case.
    composer: 'open',
    // Nobody is waiting on the desk by default; the fixtures below set it where they mean to.
    new_messages: 0,
    // The transcript now arrives WITH the case. `thread` below is what the fixture builds, and
    // it is the same list — kept so existing fixture overrides keep working.
    parts: [],
    channel: 'live_chat',
    requester_type: 'user',
    requester_id: 4400 + over.id,
    requester_name: 'Someone R.',
    requester_full_name: 'Someone Rider',
    category_name: 'My ride',
    status: 'open',
    handled_by: 'elaya',
    elaya_state: 'handed_off',
    reason: 'My ride',
    team_id: 1,
    team_name: 'General',
    assigned_to_id: null,
    assigned_to_name: null,
    waiting: '4m',
    sla: 'on_time',
    sla_label: 'On time',
    due_at: minutesAhead(120),
    resolution: null,
    last_activity_at: minutesAgo(4),
    opened_at: minutesAgo(4),
    opened_by: 'elaya',
    category_id: 1,
    quick_reply_category_id: 1,
    assigned_at: null,
    elaya_started_at: null,
    first_response_at: null,
    // The label the endpoint actually returns; `first_response_at` is the timestamp the
    // design asks for and the endpoint does not serve yet.
    first_response: null,
    resolution_amount: null,
    resolution_ref: null,
    resolved_by_name: null,
    resolved_at: null,
    reopened_at: null,
    booking_id: null,
    thread: [],
    context: {
      booking: null,
      person: {
        person_id: 4400 + over.id,
        rider_since: 'Mar 2025',
        rides: 48,
        past_requests: 2,
        past_requests_label: 'both resolved',
        refunds_given: '$0.00 in 12 months',
        rating: '4.8',
      },
      case: {
        opened_at: minutesAgo(4),
        first_response_label: null,
        first_response_within_target: null,
        category_name: 'My ride',
        team_name: 'General',
        due_at: minutesAhead(120),
        paused: false,
      },
    },
    ...over,
  };
}

/** The design's worked example, with the full transcript and the tool trace from page 12. */
const SR_10428 = base({
  id: 10428,
  subject: 'Longer route than quoted',
  requester_name: 'Sidhu P.',
  requester_full_name: 'Sidhu Patel',
  requester_id: 4412,
  category_id: 2,
  category_name: 'Refunds & charges',
  quick_reply_category_id: 1,
  reason: 'Refund decision',
  team_id: 2,
  team_name: 'Refunds',
  assigned_to_id: MOCK_ME,
  assigned_to_name: 'John Doe',
  assigned_at: minutesAgo(3),
  booking_id: 10428,
  waiting: '4m',
  first_response_at: minutesAgo(1),
  thread: [
    {
      key: 'm-1',
      kind: 'rider',
      sender_name: 'Sidhu Patel',
      occurred_at: minutesAgo(8),
      body: 'the driver took a longer route and I want money back',
      media_type: 'text',
      media_url: null,
      media_duration_seconds: null,
      trace: null,
    },
    {
      key: 'e-1',
      kind: 'elaya',
      sender_name: 'ELAYA',
      occurred_at: minutesAgo(8),
      body: 'I can see the trip was 31.4 km against the 24.0 km quoted. I am not able to decide a refund — that is a person’s call, and I will not guess at it.',
      media_type: 'text',
      media_url: null,
      media_duration_seconds: null,
      trace: {
        run_id: 901,
        tokens: 1940,
        latency_ms: 1900,
        cost_micro: 4000,
        tools: [
          {
            name: 'getBooking',
            args: '10428',
            result: 'BID-00001, quoted 24.0 km, $45.00 paid',
            failed: false,
          },
          {
            name: 'getRideTypePolicy',
            args: '2',
            result: 'Sharing Assured, refund multiplier 1.0',
            failed: false,
          },
        ],
      },
    },
    {
      key: 'e-2',
      kind: 'elaya',
      sender_name: 'ELAYA',
      occurred_at: minutesAgo(7),
      body: 'Handing this to a person. Reason: refund decision.',
      media_type: 'text',
      media_url: null,
      media_duration_seconds: null,
      trace: null,
    },
    {
      key: 's-1',
      kind: 'system',
      sender_name: null,
      occurred_at: minutesAgo(7),
      body: 'Escalated · handOff("refund decision") · queued',
      media_type: 'text',
      media_url: null,
      media_duration_seconds: null,
      trace: null,
    },
    {
      key: 'a-1',
      kind: 'agent',
      sender_name: 'Ravi Kumar',
      occurred_at: minutesAgo(2),
      body: 'Hi Sidhu — I have looked at the route. You are right that it ran long, and I am putting the difference back on your card now.',
      media_type: 'text',
      media_url: null,
      media_duration_seconds: null,
      trace: null,
    },
    {
      key: 'n-1',
      kind: 'note',
      sender_name: 'Ravi Kumar',
      occurred_at: minutesAgo(2),
      body: 'Driver took the 410 to avoid the Steeles closure. Not their fault; no coaching flag.',
      media_type: 'text',
      media_url: null,
      media_duration_seconds: null,
      trace: null,
    },
  ],
  context: {
    booking: {
      booking_id: 10428,
      booking_label: 'BID-00001',
      route: 'Brampton → Bolton',
      ride_type: 'Mie Sharing Assured',
      quoted_km: '24.0 km',
      driven_km: '31.4 km',
      overage_label: '+30.8%',
      paid: '$45.00',
      paid_method: 'card',
      paid_on: '10 Sep',
      driver_name: 'Harpreet S.',
      driver_rating: '4.9',
      // A policy, not a judgement.
      alert: 'Over the 15% Assured limit',
    },
    person: {
      person_id: 4412,
      rider_since: 'Mar 2025',
      rides: 48,
      past_requests: 2,
      past_requests_label: 'both resolved',
      refunds_given: '$0.00 in 12 months',
      rating: '4.8',
    },
    case: {
      opened_at: minutesAgo(8),
      first_response_label: '5m',
      first_response_within_target: true,
      category_name: 'Refunds & charges',
      team_name: 'Refunds',
      due_at: minutesAhead(220),
      paused: false,
    },
  },
});

export const SUPPORT_CONVERSATIONS: MockConversation[] = [
  // ELAYA mid-run: tinted rows, counting in seconds, not claimable.
  base({
    id: 10441,
    subject: 'Where is my driver',
    requester_name: 'Dev P.',
    requester_full_name: 'Dev Patel',
    elaya_state: 'running',
    elaya_started_at: minutesAgo(0.2),
    reason: null,
    waiting: '8s',
    last_activity_at: minutesAgo(0.2),
    opened_at: minutesAgo(0.2),
  }),
  base({
    id: 10442,
    subject: 'Change my drop-off',
    requester_name: 'Ruth A.',
    requester_full_name: 'Ruth Adeyemi',
    elaya_state: 'running',
    elaya_started_at: minutesAgo(0.4),
    reason: null,
    waiting: '21s',
    last_activity_at: minutesAgo(0.4),
    opened_at: minutesAgo(0.4),
    // Two replies nobody has answered: the row the badge exists for.
    new_messages: 2,
  }),
  SR_10428,
  base({
    id: 10443,
    new_messages: 1,
    subject: 'When is my payout',
    requester_name: 'Ken O.',
    requester_full_name: 'Ken Osei',
    requester_type: 'driver',
    elaya_state: 'resolved',
    status: 'resolved',
    reason: null,
    resolution: 'No action needed',
    waiting: null,
    team_id: 5,
    team_name: 'Driver ops',
    category_name: 'My pay',
    resolved_at: minutesAgo(30),
    last_activity_at: minutesAgo(30),
  }),
  base({
    id: 10431,
    subject: '$18 deduction on 14 Sep',
    requester_name: 'Amrit K.',
    requester_full_name: 'Amrit Kaur',
    requester_type: 'driver',
    reason: 'Pay dispute',
    team_id: 5,
    team_name: 'Driver ops',
    category_name: 'My pay',
    assigned_to_id: 7,
    assigned_to_name: 'Priya Sharma',
    assigned_at: minutesAgo(9),
    sla: 'due_soon',
    sla_label: 'Due soon',
    due_at: minutesAhead(9),
    waiting: '11m',
    last_activity_at: minutesAgo(11),
    opened_at: minutesAgo(11),
  }),
  base({
    id: 10433,
    subject: 'Driver never arrived',
    requester_name: 'Maya R.',
    requester_full_name: 'Maya Rodrigues',
    reason: 'Safety',
    team_id: 4,
    team_name: 'Safety',
    category_name: 'Safety',
    sla: 'breached',
    sla_label: 'Breached',
    due_at: minutesAgo(21),
    waiting: '26m',
    last_activity_at: minutesAgo(26),
    opened_at: minutesAgo(26),
  }),
  base({
    id: 10434,
    subject: 'Change card on file',
    requester_name: 'Tom H.',
    requester_full_name: 'Tom Hughes',
    handled_by: 'direct',
    elaya_state: 'none',
    reason: 'Account & payment',
    team_id: 3,
    team_name: 'Billing',
    category_name: 'Account & payment',
    waiting: '2m',
    last_activity_at: minutesAgo(2),
    opened_at: minutesAgo(2),
    opened_by: 'direct',
  }),
  base({
    id: 10436,
    subject: 'Insurance document rejected',
    requester_name: 'Jas S.',
    requester_full_name: 'Jaswinder Singh',
    requester_type: 'driver',
    reason: 'Documents',
    team_id: 5,
    team_name: 'Driver ops',
    category_name: 'Documents',
    waiting: '8m',
    last_activity_at: minutesAgo(8),
    opened_at: minutesAgo(8),
  }),
  base({
    id: 10437,
    subject: 'Group never confirmed',
    requester_name: 'Nina B.',
    requester_full_name: 'Nina Barros',
    reason: 'Group & seats',
    category_name: 'Group & seats',
    assigned_to_id: MOCK_ME,
    assigned_to_name: 'John Doe',
    assigned_at: minutesAgo(12),
    sla: 'due_soon',
    sla_label: 'Due soon',
    due_at: minutesAhead(12),
    waiting: '15m',
    last_activity_at: minutesAgo(15),
    opened_at: minutesAgo(15),
  }),
  // Waiting on the requester: the clock is paused, so there is no chip at all.
  base({
    id: 10438,
    subject: 'Cannot see my receipt',
    requester_name: 'Omar D.',
    requester_full_name: 'Omar Diallo',
    status: 'action_required',
    reason: 'Refund decision',
    team_id: 2,
    team_name: 'Refunds',
    category_name: 'Refunds & charges',
    assigned_to_id: MOCK_ME,
    assigned_to_name: 'John Doe',
    assigned_at: minutesAgo(90),
    sla: 'paused',
    sla_label: 'Paused',
    waiting: '1h 30m',
    last_activity_at: minutesAgo(90),
    opened_at: minutesAgo(95),
  }),
  base({
    id: 10402,
    subject: 'Wrong pickup point',
    requester_name: 'Iris N.',
    requester_full_name: 'Iris Nwosu',
    status: 'resolved',
    elaya_state: 'handed_off',
    reason: 'Refund decision',
    resolution: 'Refunded',
    resolution_amount: '8.20',
    resolution_ref: 'RFN-00198',
    resolved_by_name: 'John Doe',
    resolved_at: new Date(Date.now() - 2 * DAY).toISOString(),
    assigned_to_id: MOCK_ME,
    assigned_to_name: 'John Doe',
    team_id: 2,
    team_name: 'Refunds',
    category_name: 'Refunds & charges',
    waiting: null,
    sla: 'none',
    sla_label: '—',
    due_at: null,
    last_activity_at: new Date(Date.now() - 2 * DAY).toISOString(),
    opened_at: new Date(Date.now() - 2 * DAY - 3600_000).toISOString(),
  }),
  base({
    id: 10399,
    subject: 'Offer disappeared',
    requester_name: 'Sam T.',
    requester_full_name: 'Sam Tremblay',
    requester_type: 'driver',
    status: 'resolved',
    handled_by: 'direct',
    elaya_state: 'none',
    reason: 'Rides & offers',
    resolution: 'No action needed',
    resolved_by_name: 'Priya Sharma',
    resolved_at: new Date(Date.now() - 3 * DAY).toISOString(),
    assigned_to_id: 7,
    assigned_to_name: 'Priya Sharma',
    team_id: 5,
    team_name: 'Driver ops',
    category_name: 'Rides & offers',
    waiting: null,
    sla: 'none',
    sla_label: '—',
    due_at: null,
    last_activity_at: new Date(Date.now() - 3 * DAY).toISOString(),
    opened_at: new Date(Date.now() - 3 * DAY - 3600_000).toISOString(),
  }),
];

export const SUPPORT_TEAMS: SupportTeam[] = [
  { id: 1, name: 'General', members: 6, open_now: 14, archived: false },
  { id: 2, name: 'Refunds', members: 3, open_now: 5, archived: false },
  { id: 3, name: 'Billing', members: 2, open_now: 2, archived: false },
  { id: 4, name: 'Safety', members: 4, open_now: 1, archived: false },
  { id: 5, name: 'Driver ops', members: 5, open_now: 9, archived: false },
];

/** Admins. A team groups existing accounts; it is not a new kind of user. */
export const SUPPORT_ADMINS: (SupportTeamMember & { teams: number[] })[] = [
  { admin_id: 1, name: 'John Doe', email: 'admin@mieride.test', photo: null, open_now: 3, teams: [1, 2] },
  { admin_id: 2, name: 'Olivia Tremblay', email: 'ops@mieride.test', photo: null, open_now: 0, teams: [1] },
  { admin_id: 7, name: 'Priya Sharma', email: 'priya@mieride.ca', photo: null, open_now: 2, teams: [2, 4] },
  { admin_id: 8, name: 'Ravi Kumar', email: 'ravi@mieride.ca', photo: null, open_now: 3, teams: [2] },
  { admin_id: 9, name: 'Asha Menon', email: 'asha@mieride.ca', photo: null, open_now: 1, teams: [5] },
  { admin_id: 10, name: 'Daniel Cruz', email: 'daniel@mieride.ca', photo: null, open_now: 0, teams: [] },
  { admin_id: 11, name: 'Mei Chen', email: 'mei@mieride.ca', photo: null, open_now: 4, teams: [1, 3] },
];

export const SUPPORT_CATEGORIES: SupportCategory[] = [
  cat(1, 'My ride', 'user', 1, 'General', 30, 'yes', 1, 'My ride', 9),
  cat(2, 'Refunds & charges', 'user', 2, 'Refunds', 240, 'yes', 2, 'Refunds & charges', 12),
  cat(3, 'Group & seats', 'user', 1, 'General', 30, 'yes', 3, 'Group & seats', 6),
  cat(4, 'Cancel or change', 'user', 1, 'General', 15, 'not_yet', null, null, 4),
  cat(5, 'Account & payment', 'user', 3, 'Billing', 240, 'not_yet', 4, 'Account & payment', 7),
  cat(6, 'Safety', 'user', 4, 'Safety', 5, 'never', 5, 'Safety', 4),
  cat(7, 'My pay', 'driver', 5, 'Driver ops', 240, 'not_yet', 6, 'Driver pay', 8),
  cat(8, 'Documents', 'driver', 5, 'Driver ops', 1440, 'not_yet', 7, 'Documents', 5),
  cat(9, 'Rides & offers', 'driver', 5, 'Driver ops', 60, 'yes', null, null, 6),
];

function cat(
  id: number,
  name: string,
  audience: 'user' | 'driver',
  teamId: number | null,
  teamName: string | null,
  sla: number | null,
  gate: 'yes' | 'not_yet' | 'never',
  quickReplyCategoryId: number | null,
  quickReplyCategoryName: string | null,
  quickReplies: number,
): SupportCategory {
  const LABELS = { yes: 'On', not_yet: 'Classify only', never: 'Off' } as const;
  return {
    id,
    name,
    audience,
    audience_label: audience === 'user' ? 'rider' : 'driver',
    team_id: teamId,
    team_name: teamName,
    sla_target_minutes: sla,
    sla_target_label: sla === null ? null : slaLabel(sla),
    elaya_gate: gate,
    elaya_gate_label: LABELS[gate],
    quick_reply_category_id: quickReplyCategoryId,
    quick_reply_category_name: quickReplyCategoryName,
    quick_replies: quickReplies,
    archived: false,
  };
}

/** The same words the backend's presenter prints, so the mock cannot drift from it. */
function slaLabel(minutes: number): string {
  if (minutes % 1440 === 0) return `${minutes / 1440} day${minutes === 1440 ? '' : 's'}`;
  if (minutes % 60 === 0) return `${minutes / 60} hour${minutes === 60 ? '' : 's'}`;
  return `${minutes} min`;
}

export const QUICK_REPLY_CATEGORIES: { id: number; name: string; user_type: string }[] = [
  { id: 1, name: 'My ride', user_type: 'user' },
  { id: 2, name: 'Refunds & charges', user_type: 'user' },
  { id: 3, name: 'Group & seats', user_type: 'user' },
  { id: 4, name: 'Account & payment', user_type: 'user' },
  { id: 5, name: 'Safety', user_type: 'user' },
  { id: 6, name: 'Driver pay', user_type: 'driver' },
  { id: 7, name: 'Documents', user_type: 'driver' },
];

export const QUICK_REPLIES: {
  id: number;
  category_id: number;
  message: string;
  use_count: number;
}[] = [
  {
    id: 1,
    category_id: 2,
    message: 'Thanks — I can see the route ran long. I am putting the difference back on your card now.',
    use_count: 142,
  },
  {
    id: 2,
    category_id: 2,
    message: 'Could you tell us roughly where the driver turned off the usual route?',
    use_count: 98,
  },
  {
    id: 3,
    category_id: 2,
    message: 'Your refund is on its way and takes 3–5 working days to show on your statement.',
    use_count: 87,
  },
  {
    id: 4,
    category_id: 2,
    message: 'I have checked the fare against the quote and it is within what this ride type promises.',
    use_count: 61,
  },
  {
    id: 5,
    category_id: 1,
    message: 'Your driver is on the way. You can follow them on the map in the app.',
    use_count: 203,
  },
  {
    id: 6,
    category_id: 1,
    message: 'I can see the pickup time has moved. The app will show the new time within a minute.',
    use_count: 44,
  },
  {
    id: 7,
    category_id: 5,
    message: 'I have passed this to our safety team. Somebody will call you within the hour.',
    use_count: 19,
  },
  {
    id: 8,
    category_id: 3,
    message:
      'Your group is confirmed as soon as the last seat is taken. I will let you know the moment it is.',
    use_count: 33,
  },
  {
    id: 9,
    category_id: 4,
    message: 'You can change the card on file under Profile → Payment methods.',
    use_count: 57,
  },
  {
    id: 10,
    category_id: 6,
    message: 'Your payout runs on the next scheduled date. The breakdown is under Earnings.',
    use_count: 71,
  },
  {
    id: 11,
    category_id: 7,
    message: 'The document was not readable. Please upload a photo with all four corners visible.',
    use_count: 26,
  },
];
