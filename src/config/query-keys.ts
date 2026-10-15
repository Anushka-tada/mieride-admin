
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
};
