//C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\config\query-keys.ts
/**
 * Every React Query key in the app, grouped by API resource.
 *
 * Pages build their queries on these keys, so one page can refresh another page's data after a change
 * without importing it:
 *
 *   queryClient.invalidateQueries({ queryKey: queryKeys.bookingGroups.lists() })
 *
 * All keys of a resource start with its name, so `queryKeys.bookingGroups.all` covers all of them.
 */

const BOOKING_GROUPS = 'booking-groups';
const PROVINCES = 'provinces';
/** The NEW dispatch. Separate from `booking-groups`, which is the retired desk's. */
const DISPATCH = 'dispatch';
/** The support desk: conversations, teams, routing, quick replies. */
const SUPPORT = 'support';
/** The ELAYA console: the provider, the catalogue, the roles, the agents, the spend. */
const AI = 'ai';

export const queryKeys = {
  bookingGroups: {
    all: [BOOKING_GROUPS] as const,
    lists: () => [BOOKING_GROUPS, 'list'] as const,
    list: (params: object) => [BOOKING_GROUPS, 'list', params] as const,
    dates: (groupType: string) => [BOOKING_GROUPS, 'dates', groupType] as const,
  },
  dispatch: {
    all: [DISPATCH] as const,
    queue: (horizon: string, params: object) => [DISPATCH, 'queue', horizon, params] as const,
    routeLists: () => [DISPATCH, 'routes'] as const,
    routes: (state: string, params: object) => [DISPATCH, 'routes', state, params] as const,
    route: (id: number) => [DISPATCH, 'route', id] as const,
    assignment: (id: number) => [DISPATCH, 'assignment', id] as const,
    settlement: (id: number) => [DISPATCH, 'settlement', id] as const,
    cancellations: (params: object) => [DISPATCH, 'cancellations', params] as const,
    booking: (id: number) => [DISPATCH, 'booking', id] as const,
    receipt: (scope: 'route' | 'booking', id: number, audience: string) =>
      [DISPATCH, 'receipt', scope, id, audience] as const,
    drivers: (params: object) => [DISPATCH, 'drivers', params] as const,
  },
  provinces: {
    all: [PROVINCES] as const,
  },
  /**
   * Helpdesk. `conversationLists()` is the prefix every tab, filter and page of the Inbox shares,
   * so one socket nudge refreshes all of them without knowing which one is on screen.
   */
  support: {
    all: [SUPPORT] as const,
    conversationLists: () => [SUPPORT, 'conversations'] as const,
    conversations: (params: object) => [SUPPORT, 'conversations', params] as const,
    conversation: (reference: string) => [SUPPORT, 'conversation', reference] as const,
    thread: (reference: string) => [SUPPORT, 'thread', reference] as const,
    context: (reference: string, card: string) => [SUPPORT, 'context', reference, card] as const,
    metrics: () => [SUPPORT, 'metrics'] as const,
    reasons: () => [SUPPORT, 'reasons'] as const,
    teams: (archived: boolean) => [SUPPORT, 'teams', archived] as const,
    teamMembers: (teamId: number) => [SUPPORT, 'team-members', teamId] as const,
    teamDirectory: (teamId: number, q: string) => [SUPPORT, 'team-directory', teamId, q] as const,
    categories: () => [SUPPORT, 'categories'] as const,
    quickReplyCategories: () => [SUPPORT, 'quick-reply-categories'] as const,
    quickReplyGroups: () => [SUPPORT, 'quick-reply-groups'] as const,
    quickReplies: (params: object) => [SUPPORT, 'quick-replies', params] as const,
  },
  /**
   * ELAYA. Flat, because there is one of each: one provider, one catalogue, one set of roles.
   * `queryKeys.ai.all` covers them, which is what a sync invalidates against.
   */
  ai: {
    all: [AI] as const,
    provider: () => [AI, 'provider'] as const,
    spend: () => [AI, 'spend'] as const,
    runs: () => [AI, 'runs'] as const,
    models: () => [AI, 'models'] as const,
    roles: () => [AI, 'roles'] as const,
    agents: () => [AI, 'agents'] as const,
  },
};
