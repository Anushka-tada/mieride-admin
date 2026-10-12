// src/mocks/dispatch.handlers.ts
//
// Mock of the NEW dispatch: /admin/ride-routes/** and /admin/ride-bookings/**.
//
// The collection endpoints answer the house envelope `{data, meta:{page, perPage, total}}` and the
// single-resource ones `{data}` — the same two shapes the real controllers return.
import { delay, http, HttpResponse } from 'msw';

import type { Route, RouteState } from '@/types/ride-routes.types';

import { authError } from './auth.handlers';
import {
  ALL_ROUTES,
  CANCELLATIONS_FIXTURE,
  QUEUE_FIXTURE,
  ROUTES_FIXTURE,
  settlementFor,
} from './fixtures/dispatch';
import { apiUrl } from './utils';

const PER_PAGE = 20;

function page<T>(rows: T[], url: URL) {
  const current = Math.max(1, Number(url.searchParams.get('page')) || 1);
  return HttpResponse.json({
    data: rows.slice((current - 1) * PER_PAGE, current * PER_PAGE),
    meta: { page: current, perPage: PER_PAGE, total: rows.length },
  });
}

const one = (data: unknown) => HttpResponse.json({ data });

/** The search box matches the two city names and the row's own id, as the backend's does. */
function matches(haystack: string[], q: string | null): boolean {
  if (!q) return true;
  const needle = q.toLowerCase();
  return haystack.some((value) => value.toLowerCase().includes(needle));
}

export const dispatchHandlers = [
  http.get(apiUrl('/admin/ride-routes/queue'), async ({ request }) => {
    await delay();
    const error = authError(request);
    if (error) return error;
    const url = new URL(request.url);
    const horizon = url.searchParams.get('horizon') ?? 'current';
    const q = url.searchParams.get('q');
    // `current` reaches the end of tomorrow; `upcoming` is everything beyond it.
    const rows = QUEUE_FIXTURE.filter((_, i) => (horizon === 'current' ? i % 3 !== 2 : i % 3 === 2)).filter(
      (row) => matches([row.from_city, row.to_city, String(row.booking_id), row.ride_type], q),
    );
    return page(rows, url);
  }),

  http.get(apiUrl('/admin/ride-routes'), async ({ request }) => {
    await delay();
    const error = authError(request);
    if (error) return error;
    const url = new URL(request.url);
    const state = (url.searchParams.get('state') ?? 'manual') as RouteState;
    const q = url.searchParams.get('q');
    const rows = (ROUTES_FIXTURE[state] ?? []).filter((route) =>
      matches([route.from_city, route.to_city, route.group_id, route.driver?.name ?? ''], q),
    );
    return page(rows, url);
  }),

  http.get(apiUrl('/admin/ride-routes/:id/assignment'), async ({ params, request }) => {
    await delay();
    const error = authError(request);
    if (error) return error;
    const route = find(Number(params['id']));
    if (!route) return HttpResponse.json({ message: 'Route not found' }, { status: 404 });
    return one({
      route,
      rider_total: '90.00',
      mie_reserve: route.mie_reserve,
      mie_reserve_note: route.mie_reserve === null ? 'The fixed operating cost is not configured.' : null,
      suggestions: [
        {
          kind: 'standard',
          amount: '65.00',
          acceptance: null,
          margin: route.mie_reserve === null ? null : '7.00',
          note: 'Protects margin.',
        },
        {
          kind: 'break_even',
          amount: route.mie_reserve === null ? null : '72.00',
          acceptance: null,
          margin: route.mie_reserve === null ? null : '0.00',
          note:
            route.mie_reserve === null
              ? 'Needs the fixed operating cost, which is not configured.'
              : 'Higher acceptance, no loss.',
        },
        {
          kind: 'priority',
          amount: null,
          acceptance: null,
          margin: null,
          note: 'Needs the fixed operating cost and an urgency premium, neither configured.',
        },
      ],
      offer_response_seconds: 300,
      attempts_of: 3,
      after_failed_attempts: 'board',
      drivers: [],
    });
  }),

  http.get(apiUrl('/admin/ride-routes/:id/settlement'), async ({ params, request }) => {
    await delay();
    const error = authError(request);
    if (error) return error;
    const route = find(Number(params['id']));
    if (!route) return HttpResponse.json({ message: 'Route not found' }, { status: 404 });
    return one(settlementFor(route));
  }),

  http.get(apiUrl('/admin/ride-routes/:id/receipt'), async ({ params, request }) => {
    await delay();
    const error = authError(request);
    if (error) return error;
    const url = new URL(request.url);
    const audience = url.searchParams.get('audience') ?? 'admin';
    return one({
      title: audience === 'driver' ? 'Driver payout' : 'Route settlement',
      reference: `GRP${String(params['id']).padStart(5, '0')}`,
      issued_for: audience,
      sections: [
        {
          heading: 'Collected',
          lines: [
            { label: 'Rider total', value: '$33.93' },
            { label: 'HST', value: '$3.93' },
          ],
        },
        {
          heading: 'Paid',
          lines: [
            { label: 'Driver pay', value: '$65.00' },
            { label: 'Final paid to driver', value: '$65.00', emphasis: true },
          ],
        },
      ],
      notes: ['Figures come from the ledger, not from the booking rows.'],
    });
  }),

  http.get(apiUrl('/admin/ride-routes/:id'), async ({ params, request }) => {
    await delay();
    const error = authError(request);
    if (error) return error;
    const route = find(Number(params['id']));
    if (!route) return HttpResponse.json({ message: 'Route not found' }, { status: 404 });
    return one(route);
  }),

  // Every write answers with the route it changed, as the real endpoints do.
  ...(
    [
      'assign',
      'post-to-board',
      'withdraw',
      'reassign',
      'confirm-missed',
      'complete',
      'adjust',
      'stops',
    ] as const
  ).map((action) =>
    http.post(apiUrl(`/admin/ride-routes/:id/${action}`), async ({ params, request }) => {
      await delay();
      return authError(request) ?? one(find(Number(params['id'])) ?? ROUTES_FIXTURE.manual[0]);
    }),
  ),

  http.post(apiUrl('/admin/ride-routes/:id/stops/preview'), async ({ params, request }) => {
    await delay();
    const error = authError(request);
    if (error) return error;
    const route = find(Number(params['id'])) ?? ROUTES_FIXTURE.manual[0]!;
    const body = (await request.json()) as { booking_ids?: number[] };
    return one({
      route,
      added: (body.booking_ids ?? []).map((bookingId) => ({
        booking_id: bookingId,
        pickup_address: '21 Iguana Trail, Brampton, ON',
        dropoff_address: '312843 Coleraine Dr, Bolton, ON',
      })),
      impact: {
        pickup_shift: '+10 min',
        route_time: '+6 min',
        distance: '+3 Km',
        driver_payout: '+$4.00',
        breaks_route_hike: false,
      },
    });
  }),

  http.post(apiUrl('/admin/ride-routes/:id/stops/:stopId/:move'), async ({ params, request }) => {
    await delay();
    return authError(request) ?? one(find(Number(params['id'])) ?? ROUTES_FIXTURE.enroute[0]);
  }),

  http.post(apiUrl('/admin/ride-routes'), async ({ request }) => {
    await delay();
    return authError(request) ?? one(ROUTES_FIXTURE.manual[0]);
  }),

  http.patch(apiUrl('/admin/ride-routes/:id'), async ({ params, request }) => {
    await delay();
    return authError(request) ?? one(find(Number(params['id'])) ?? ROUTES_FIXTURE.manual[0]);
  }),

  http.get(apiUrl('/admin/ride-bookings/cancellations'), async ({ request }) => {
    await delay();
    const error = authError(request);
    if (error) return error;
    return page(CANCELLATIONS_FIXTURE, new URL(request.url));
  }),

  http.get(apiUrl('/admin/ride-bookings/:id/receipt'), async ({ params, request }) => {
    await delay();
    return (
      authError(request) ??
      one({
        title: 'Rider receipt',
        reference: `BID${String(params['id']).padStart(5, '0')}`,
        issued_for: 'rider',
        sections: [
          {
            heading: 'Charged',
            lines: [
              { label: 'Base fare', value: '$10.00' },
              { label: 'HST', value: '$1.31' },
              { label: 'Total', value: '$11.31', emphasis: true },
            ],
          },
        ],
        notes: [],
      })
    );
  }),

  http.get(apiUrl('/admin/ride-bookings/:id'), async ({ params, request }) => {
    await delay();
    const error = authError(request);
    if (error) return error;
    const id = Number(params['id']);
    const booking = QUEUE_FIXTURE.find((row) => row.booking_id === id) ?? QUEUE_FIXTURE[0]!;
    return one({
      ride: {
        id,
        ride_id: 4,
        ride_name: booking.ride_type,
        accent: booking.accent,
        category: booking.category,
        service_id: 1,
        is_guaranteed: true,
        seat_state: 'held',
        driver_state: 'waiting',
        from_city: booking.from_city,
        to_city: booking.to_city,
        pickup_address: booking.pickup_address,
        dropoff_address: booking.dropoff_address,
        distance_km: '15.00',
        base_fare: '10.00',
        hst: '1.31',
        fare_total: '11.31',
        passengers: booking.passengers,
        is_asap: booking.depart_at === null,
        depart_date: booking.depart_at === null ? null : '2026-09-29',
        depart_time: booking.depart_at === null ? null : '14:45:00',
        time_choice: booking.time_choice,
        payment_status: 'paid',
        payment_method: 'Apple Pay',
        group:
          booking.group_id === null
            ? null
            : { id: booking.group_id, joined: 2, min_to_confirm: 4, capacity: 6, confirmed: false },
        created_at: '2026-09-28T09:00:00.000Z',
      },
      payment_status: 'Paid',
      rider: {
        id: 700,
        unique_id: 'MIEUR1001',
        name: 'John Doe',
        email: 'john.doe@mieride.test',
        phone: '+1 416 555 0101',
        gender: 'male',
        image: null,
        wallet_balance: '42.50',
        total_rides: 12,
        completed: 10,
        cancelled: 2,
        last_completed_at: '2026-09-20T15:00:00.000Z',
        is_first_ride: false,
      },
      history: [
        {
          booking_id: 991,
          from_city: booking.from_city,
          to_city: booking.to_city,
          source: booking.pickup_address,
          destination: booking.dropoff_address,
          depart_at: '2026-09-20T13:00:00.000Z',
          passengers: 1,
          fare_amount: '11.31',
          refund_amount: null,
          status: 'completed',
        },
      ],
      ai_confidence: null,
    });
  }),

  ...(['cancel', 'refund', 'restore'] as const).map((action) =>
    http.post(apiUrl(`/admin/ride-bookings/:id/${action}`), async ({ request }) => {
      await delay();
      return authError(request) ?? one({ ok: true });
    }),
  ),

  http.post(apiUrl('/admin/drivers/search'), async ({ request }) => {
    await delay();
    const error = authError(request);
    if (error) return error;
    return HttpResponse.json({
      message: 'Drivers retrieved successfully',
      status: 'success',
      statusCode: '200',
      data: Array.from({ length: 12 }, (_, i) => ({
        id: 400 + i,
        unique_id: `MIEDR10${i}`,
        first_name: 'John',
        last_name: `Doe ${i + 1}`,
        driver_image: null,
        vehicle_no: `MH 01 M3${i % 10}`,
        vehicle_name: 'Toyota Fortuner',
        driver_city: ['Brampton', 'Mississauga', 'Bolton'][i % 3],
      })),
      beside: { total_records: 12, total_pages: 1 },
    });
  }),
];

function find(id: number): Route | undefined {
  return ALL_ROUTES.find((route) => route.id === id);
}
