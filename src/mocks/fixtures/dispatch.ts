// src/mocks/fixtures/dispatch.ts
//
// Fixtures for the NEW dispatch (`/admin/ride-routes`, `/admin/ride-bookings`). They are shaped
// exactly like the real presenters — money as two-place TEXT, instants as ISO-8601, and the
// nullable fields genuinely null — so a screen that reads them reads the backend too.
import type {
  Cancellation,
  Route,
  RouteBooking,
  RouteStop,
  Settlement,
  WaitingBooking,
} from '@/types/ride-routes.types';

const DAY = 24 * 60 * 60 * 1000;
/** Fixed, so a snapshot of a list does not change with the clock. */
const BASE = Date.parse('2026-09-29T14:45:00.000Z');
const at = (offsetMinutes: number) => new Date(BASE + offsetMinutes * 60_000).toISOString();

const CITIES = [
  ['Brampton', 'Bolton'],
  ['Toronto', 'Mississauga'],
  ['Thunder Bay', 'Nipigon'],
] as const;

const RIDE_TYPES = [
  { name: 'Mie Sharing Assured', accent: '#2F7D32' },
  { name: 'Mie Sharing Saver', accent: '#C77700' },
  { name: 'Mie Personal Express', accent: '#1D4ED8' },
] as const;

/**
 * Driver level presets, cycled by `(id - 1) % 6` so every screen carries one of each.
 *
 *   0 — New (never rated, never placed)  → neutral shield, "New · 1st Ride · 100% AR"
 *   1 — Unplaced but rated               → neutral shield, "★ 4.50 · 41 Rides · 76% AR"
 *   2 — Silver   (position 1)            → silver badge
 *   3 — Gold     (position 2)            → gold badge
 *   4 — Platinum (position 3)            → platinum badge
 *   5 — Diamond  (position 4)            → diamond badge
 *
 * Route id → preset (id - 1) % 6:
 *   enroute   (31..34) → New, Unplaced+Rated, Silver, Gold
 *   accepted  (21..23) → Silver, Gold, Platinum
 *   offered   (11..15) → Platinum, Diamond, New, Unplaced+Rated, Silver
 *   completed (41..46) → Platinum, Diamond, New, Unplaced+Rated, Silver, Gold
 *   missed    (51..59) → New, Unplaced+Rated, Silver, Gold, Platinum, Diamond, New, ...
 */
const DRIVER_LEVEL_PRESETS: ReadonlyArray<{
  level: { id: number; name: string; position: number } | null;
  rating: string | null;
  routes_completed: number;
  acceptance_rate: number | null;
}> = [
  // 0 — New: nobody rated them, nobody placed them.
  { level: null,                                     rating: null,   routes_completed: 0,   acceptance_rate: 100 },
  // 1 — Unplaced but rated: has history, no rung assigned. Neutral shield, real stats.
  { level: null,                                     rating: '4.50', routes_completed: 41,  acceptance_rate: 76 },
  // 2 — Silver (position 1)
  { level: { id: 1, name: 'Silver',   position: 1 }, rating: '4.20', routes_completed: 15,  acceptance_rate: 88 },
  // 3 — Gold (position 2)
  { level: { id: 2, name: 'Gold',     position: 2 }, rating: '4.50', routes_completed: 89,  acceptance_rate: 92 },
  // 4 — Platinum (position 3)
  { level: { id: 3, name: 'Platinum', position: 3 }, rating: '4.80', routes_completed: 156, acceptance_rate: 95 },
  // 5 — Diamond (position 4)
  { level: { id: 4, name: 'Diamond',  position: 4 }, rating: '4.95', routes_completed: 342, acceptance_rate: 99 },
];

// Long enough that Current Group runs to a second page, which is what the desk sees.
export const QUEUE_FIXTURE: WaitingBooking[] = Array.from({ length: 48 }, (_, i) => {
  const [from, to] = CITIES[i % CITIES.length]!;
  const ride = RIDE_TYPES[i % RIDE_TYPES.length]!;
  return {
    booking_id: 1000 + i,
    group_id: i % 4 === 3 ? null : 1200 + (i % 6),
    from_city: from,
    to_city: to,
    pickup_address: `${9 + i} Iguana Trail, ${from}, ON`,
    dropoff_address: `122${i} Coleraine Dr, ${to}, ON`,
    category: i % 3 === 0 ? 'Standard' : i % 3 === 1 ? 'Corporate' : 'Special Deals',
    ride_type: ride.name,
    seats: ride.name.includes('Personal') ? 4 : null,
    accent: ride.accent,
    passengers: (i % 3) + 1,
    // Every fourth booking is ASAP, which has no departure at all.
    depart_at: i % 4 === 0 ? null : at(60 + i * 15),
    time_choice: i % 5 === 0 ? 'dropoff_by' : 'pickup_at',
    ai_confidence: null,
  };
});

function stopsFor(routeId: number, bookings: number[]): RouteStop[] {
  const pickups = bookings.map<RouteStop>((bookingId, i) => ({
    id: routeId * 100 + i,
    booking_id: bookingId,
    kind: 'pickup',
    position: i + 1,
    address: `${9 + i} Iguana Trail, Brampton, ON`,
    scheduled_at: at(30 + i * 10),
    driver_state: 'upcoming',
    rider_state: 'waiting',
    arrived_at: null,
    completed_at: null,
    rider_id: 1 + i,
    rider_name: 'john',
    rider_image: null,
    passengers: 1,
  }));

  const dropoffs = bookings.map<RouteStop>((bookingId, i) => ({
    id: routeId * 100 + 50 + i,
    booking_id: bookingId,
    kind: 'dropoff',
    position: i + 1,
    address: `122${i}8 Coleraine Dr, Bolton, ON`,
    scheduled_at: null,
    driver_state: 'upcoming',
    rider_state: 'waiting',
    arrived_at: null,
    completed_at: null,
    rider_id: 1 + i,
    rider_name: 'john',
    rider_image: null,
    passengers: 1,
  }));

  // The repository orders by (route_id, kind, position), and 'dropoff' sorts before 'pickup' —
  // so the real API hands back drop-offs first. The mock does the same, or a screen that happened
  // to read the array in order would pass here and break against the backend.
  return [...dropoffs, ...pickups];
}

const BOOKING_RIDER = {
  id: 700,
  unique_id: 'MIEDR1001',
  name: 'John Doe',
  image: null,
  rider_image: null,
};

const srcB = (
  id: number,
  ride_type: string,
  sub: string,
  opts: { time?: string | null; passengers?: number | null } = {},
): RouteBooking => ({
  id,
  rider_id: BOOKING_RIDER.id,
  booking_code: `BID${String(id).padStart(5, '0')}`,
  rider: BOOKING_RIDER,
  source: '9 Iguana Trail, Brampton, ON',
  destination: '',
  ride_type,
  ride_sub_type: sub,
  scheduled_time: opts.time ?? null,
  passengers: opts.passengers ?? null,
});

const dstB = (
  id: number,
  ride_type: string,
  sub: string,
  opts: { time?: string | null; passengers?: number | null } = {},
): RouteBooking => ({
  ...srcB(id, ride_type, sub, opts),
  source: '',
  destination: '12258 Coleraine Dr, Bolton, ON',
});

const multiB = (
  id: number,
  ride_type: string,
  stopCount: number,
  opts: { time?: string | null } = {},
): RouteBooking => ({
  id,
  rider_id: BOOKING_RIDER.id,
  booking_code: `BID${String(id).padStart(5, '0')}`,
  rider: BOOKING_RIDER,
  source: '',
  destination: '',
  ride_type,
  ride_sub_type: 'Multi-Stop',
  scheduled_time: opts.time ?? null,
  passengers: null,
  stops: Array.from({ length: stopCount + 1 }, (_, i) => ({
    order: i,
    address: '9 Iguana Trail, Brampton, ON',
  })),
});

/** 9 patterns matching Figma's group rows. Index cycles on routeId. */
const BOOKING_PATTERNS: ((b: number) => RouteBooking[])[] = [
  // 0 — 2 Categories
  (b) => [
    srcB(b + 1, 'Sharing Assured', 'Special Deals', { time: '02:45 PM', passengers: 1 }),
    srcB(b + 2, 'Sharing Saver', 'Standard', { time: '02:45 PM', passengers: 1 }),
    dstB(b + 3, 'Sharing Assured', 'Special Deals'),
    dstB(b + 4, 'Sharing Saver', 'Standard'),
  ],
  // 1 — 4 Categories
  (b) => [
    srcB(b + 1, 'Sharing Assured', 'MieWeek', { passengers: 1 }),
    srcB(b + 2, 'Sharing Assured', 'Corporate', { passengers: 1 }),
    srcB(b + 3, 'Sharing Saver', 'MieWeek', { passengers: 1 }),
    srcB(b + 4, 'Sharing Assured', 'Special Deals', { passengers: 1 }),
    dstB(b + 5, 'Sharing Assured', 'MieWeek', { time: '02:45 PM' }),
    dstB(b + 6, 'Sharing Assured', 'Corporate', { time: '02:45 PM' }),
    dstB(b + 7, 'Sharing Assured', 'MieWeek', { time: '02:45 PM' }),
    dstB(b + 8, 'Sharing Assured', 'Special Deals', { time: '02:45 PM' }),
  ],
  // 2 — Standard / Sharing Saver
  (b) => [
    srcB(b + 1, 'Sharing Saver', 'Standard', { time: '02:45 PM', passengers: 1 }),
    srcB(b + 2, 'Sharing Saver', 'Standard', { time: '02:45 PM', passengers: 1 }),
    srcB(b + 3, 'Sharing Saver', 'Standard', { time: '02:45 PM', passengers: 1 }),
    dstB(b + 4, 'Sharing Saver', 'Standard'),
    dstB(b + 5, 'Sharing Saver', 'Standard'),
    dstB(b + 6, 'Sharing Saver', 'Standard'),
  ],
  // 3 — Multi-Stop / Personal Express 6-Seater
  (b) => [multiB(b + 1, 'Personal Express', 5)],
  // 4 — Multi-Stop / Personal Saver 4-Seater
  (b) => [multiB(b + 1, 'Personal Saver', 3, { time: '02:45 PM' })],
  // 5 — 3 Categories
  (b) => [
    srcB(b + 1, 'Sharing Assured', 'Special Deals', { time: '02:45 PM', passengers: 1 }),
    srcB(b + 2, 'Sharing Assured', 'Standard', { time: '02:45 PM', passengers: 1 }),
    srcB(b + 3, 'Sharing Assured', 'MieWeek', { time: '02:45 PM', passengers: 1 }),
    dstB(b + 4, 'Sharing Assured', 'Special Deals'),
    dstB(b + 5, 'Sharing Assured', 'Standard'),
    dstB(b + 6, 'Sharing Assured', 'MieWeek'),
  ],
  // 6 — Standard / 2 Ride Type
  (b) => [
    srcB(b + 1, 'Sharing Assured', 'Standard', { passengers: 1 }),
    srcB(b + 2, 'Sharing Saver', 'Standard', { passengers: 1 }),
    dstB(b + 3, 'Sharing Assured', 'Standard', { time: '02:45 PM' }),
    dstB(b + 4, 'Sharing Saver', 'Standard', { time: '02:45 PM' }),
  ],
  // 7 — Standard / Premium
  (b) => [
    srcB(b + 1, 'Premium', 'Standard', { time: '02:45 PM' }),
    dstB(b + 2, 'Premium', 'Standard'),
  ],
  // 8 — Corporate
  (b) => [
    srcB(b + 1, 'Sharing Assured', 'Corporate', { passengers: 1 }),
    srcB(b + 2, 'Sharing Assured', 'Corporate', { passengers: 1 }),
    srcB(b + 3, 'Sharing Assured', 'Corporate', { passengers: 1 }),
    dstB(b + 4, 'Sharing Assured', 'Corporate', { time: '02:45 PM' }),
    dstB(b + 5, 'Sharing Assured', 'Corporate', { time: '02:45 PM' }),
    dstB(b + 6, 'Sharing Assured', 'Corporate', { time: '02:45 PM' }),
  ],
];

function bookingsFor(routeId: number): RouteBooking[] {
  const idx = (routeId - 1) % BOOKING_PATTERNS.length;
  const pattern = BOOKING_PATTERNS[idx];
  return pattern ? pattern(routeId * 100) : [];
}

function routeFor(id: number, state: Route['state']): Route {
  const [from, to] = CITIES[id % CITIES.length]!;
  const bookings = [1000 + id, 1001 + id, 1002 + id];
  const stops = stopsFor(id, bookings);
  const running = state === 'enroute' || state === 'completed';
  const done = state === 'completed';

  if (running) {
    for (const [i, stop] of stops.entries()) {
      const finished = done || stop.kind === 'pickup' || i === stops.length - 2;
      if (!finished) continue;
      stop.driver_state = 'arrived';
      stop.rider_state = stop.kind === 'pickup' ? 'picked_up' : 'dropped';
      stop.arrived_at = at(20 + i * 5);
      stop.completed_at = at(25 + i * 5);
    }
  }

  // Each route id lands on one of the six presets, so every tab carries a mix.
  const preset = DRIVER_LEVEL_PRESETS[(id - 1) % DRIVER_LEVEL_PRESETS.length]!;

  const driver =
    state === 'manual'
      ? null
      : {
          id: 400 + id,
          unique_id: `MIEDR10${id}`,
          name: 'John Doe',
          email: 'john.doe@mieride.test',
          phone: '+1 416 555 01' + String(id).padStart(2, '0'),
          image: null,
          vehicle_no: 'MH 01 M37',
          vehicle_name: 'Toyota Fortuner',
          vehicle_colour: 'White',
          routes_completed: preset.routes_completed,
          acceptance_rate: preset.acceptance_rate,
          // Point 7 — new fields, both nullable by design.
          rating: preset.rating,
          level: preset.level,
        };

  return {
    id,
    group_id: `GRP${String(id).padStart(5, '0')}`,
    // ride_group_id: `GRP${String(id).padStart(5, '0')}`,
    from_city: from,
    to_city: to,
    first_pickup_at: at(30 + id * 20),
    pickup_extension_minutes: 20,
    route_minutes: id % 5 === 0 ? null : 39 + id,
    distance_km: id % 5 === 0 ? null : `${15 + id}.00`,
    passengers: id % 4 === 3 ? null : 3,
    category: id % 2 === 0 ? 'Standard' : '2 Categories',
    ride_type: id % 2 === 0 ? 'Mie Sharing Assured' : '2 Ride Types',
    state,
    // A third of the offered routes went to the board instead of to one driver.
    offer_mode: state === 'offered' ? (id % 3 === 0 ? 'board' : 'direct') : null,
    attempt: state === 'missed' ? 3 : state === 'offered' ? (id % 3) + 1 : 0,
    offer_expires_at:
      state === 'offered' && id % 3 !== 0 ? new Date(Date.now() + 289_000).toISOString() : null,
    driver_id: driver?.id ?? null,
    driver,
    driver_pay: state === 'manual' ? null : '65.00',
    waiting_charge: '0.00',
    driver_bonus: '0.00',
    driver_hst: '0.00',
    adjustment: '0.00',
    mie_reserve: id % 4 === 0 ? null : '18.00',
    progress: {
      pickups_done: stops.filter((s) => s.kind === 'pickup' && s.completed_at !== null).length,
      pickups: bookings.length,
      dropoffs_done: stops.filter((s) => s.kind === 'dropoff' && s.completed_at !== null).length,
      dropoffs: bookings.length,
    },
    all_delivered: stops.every((s) => s.completed_at !== null),
    stops,
    bookings: bookingsFor(id),
    seats: 4,
    user_total: '85.00',
    level_pay: [
      { driver_level_id: 1, driver_level_name: 'Silver', position: 1, amount: '77.00', margin: '8.00' },
      { driver_level_id: 2, driver_level_name: 'Gold', position: 2, amount: '81.00', margin: '4.00', accepted: true },
      { driver_level_id: 3, driver_level_name: 'Platinum', position: 3, amount: '85.00', margin: '0.00' },
      { driver_level_id: 4, driver_level_name: 'Diamond', position: 4, amount: '87.00', margin: '-2.00' },
    ],
    score:
      state === 'completed'
        ? {
            verdict: id % 3 === 0 ? 'break_even' : id % 3 === 1 ? 'profit' : 'loss',
            margin: id % 3 === 0 ? '0.00' : id % 3 === 1 ? '10.00' : '-10.00',
            note: 'Rider total less the fixed cost and the payout.',
          }
        : null,
  };
}

export const ROUTES_FIXTURE: Record<Route['state'], Route[]> = {
  manual: [1, 2, 3, 4, 5, 6, 7].map((id) => routeFor(id, 'manual')),
  offered: [11, 12, 13, 14, 15].map((id) => routeFor(id, 'offered')),
  accepted: [21, 22, 23].map((id) => routeFor(id, 'accepted')),
  enroute: [31, 32, 33, 34].map((id) => routeFor(id, 'enroute')),
  completed: [41, 42, 43, 44, 45, 46].map((id) => routeFor(id, 'completed')),
  missed: [51, 52, 53, 54, 55, 56, 57, 58, 59].map((id) => routeFor(id, 'missed')),
  hold: [],
  cancelled: [],
};

export const ALL_ROUTES: Route[] = Object.values(ROUTES_FIXTURE).flat();

export function settlementFor(route: Route): Settlement {
  const bookings = [...new Set(route.stops.map((s) => s.booking_id))].map((bookingId, i) => ({
    booking_id: bookingId,
    rider: 'John Doe',
    from_city: route.from_city,
    to_city: route.to_city,
    source: `${9 + i} Iguana Trail, ${route.from_city}, ON`,
    destination: `122${i}8 Coleraine Dr, ${route.to_city}, ON`,
    base_fare: '10.00',
    hst: '1.31',
    total: '11.31',
    passengers: 1,
    category: 'Standard',
    ride_type: RIDE_TYPES[i % RIDE_TYPES.length]!.name,
    accent: RIDE_TYPES[i % RIDE_TYPES.length]!.accent,
    paid_via: ['Apple Pay', 'Credit Card', 'Wallet'][i % 3]!,
    dropoff_time: at(90 + i * 10),
  }));
  const base = (bookings.length * 10).toFixed(2);
  const hst = (bookings.length * 1.31).toFixed(2);
  const total = (bookings.length * 11.31).toFixed(2);

  return {
    route,
    rider_total: total,
    rider_base: base,
    rider_hst: hst,
    payout: route.driver_pay ?? '0.00',
    net_collection: (Number(total) - Number(route.driver_pay ?? 0)).toFixed(2),
    score:
      route.mie_reserve === null
        ? { verdict: null, margin: null, note: 'The fixed operating cost is not configured.' }
        : {
            verdict: 'profit',
            margin: (Number(total) - Number(route.mie_reserve) - Number(route.driver_pay ?? 0)).toFixed(2),
            note: 'Net of the fixed operating cost.',
          },
    bookings,
  };
}

export const CANCELLATIONS_FIXTURE: Cancellation[] = Array.from({ length: 14 }, (_, i) => {
  const outcome = (['full', 'partial', 'none', 'double'] as const)[i % 4]!;
  const [from, to] = CITIES[i % CITIES.length]!;
  return {
    id: 900 + i,
    booking_id: 1000 + i,
    rider_id: 700 + i,
    cancelled_by: (['admin', 'rider', 'driver'] as const)[i % 3]!,
    reason: i % 3 === 0 ? 'Driver Not Available' : null,
    refund_outcome: outcome,
    refund_destination: outcome === 'none' ? 'none' : i % 2 === 0 ? 'gateway' : 'wallet',
    refunded_to: outcome === 'none' ? null : i % 2 === 0 ? 'Apple Pay' : 'Wallet',
    cancellation_fee: outcome === 'none' ? '30.00' : outcome === 'partial' ? '5.00' : '0.00',
    refund_amount: outcome === 'none' ? '0.00' : outcome === 'partial' ? '25.00' : '30.00',
    cancellation_stage: (['pending', 'manual', 'offered'] as const)[i % 3]!,
    cancelled_at: new Date(BASE - i * DAY).toISOString(),
    from_city: from,
    to_city: to,
    ride_type: RIDE_TYPES[i % RIDE_TYPES.length]!.name,
    fare_total: '30.00',
    passengers: (i % 3) + 1,
    is_guaranteed: i % 2 === 0,
  };
});