// src/mocks/fixtures/assigned.ts
import type {
  AssignedBooking,
  AssignedDriver,
  AssignedGroup,
  DriverAssignmentStatus,
} from '@/types/assigned.types';
import type { DriverLevel } from '@/types/ride-routes.types';

/* ─────── helpers ─────── */

const RIDER = { id: 1, unique_id: 'MIEDR1001', name: 'John Doe', image: null };

/**
 * Six-preset cycle so every expanded group tests all four rungs AND the empty case.
 *   0 — Silver   (position 1)   → grey-blue gradient
 *   1 — Gold     (position 2)   → yellow-gold gradient
 *   2 — Platinum (position 3)   → purple gradient
 *   3 — Diamond  (position 4)   → cyan gradient
 *   4 — null                    → neutral grey, label "--" (nobody placed them)
 */
const DRIVER_LEVEL_PRESETS: ReadonlyArray<DriverLevel | null> = [
  { id: 1, name: 'Silver',   position: 1 },
  { id: 2, name: 'Gold',     position: 2 },
  { id: 3, name: 'Platinum', position: 3 },
  { id: 4, name: 'Diamond',  position: 4 },
  null,
];

const DRIVERS = (statuses: DriverAssignmentStatus[]): AssignedDriver[] =>
  statuses.map((status, i) => ({
    id: i + 1,
    name: 'John Doe',
    vehicle_number: 'MH01M37',
    status,
    level: DRIVER_LEVEL_PRESETS[i % DRIVER_LEVEL_PRESETS.length]!,
  }));

let BOOKING_ID = 100;
const nextId = () => ++BOOKING_ID;

const srcBooking = (
  ride_type: string,
  ride_sub_type: string,
  opts: { time?: string | null; passengers?: number | null; address?: string } = {},
): AssignedBooking => ({
  id: nextId(),
  booking_code: 'BID00001',
  rider: RIDER,
  source: opts.address ?? '9 Iguana Trail, Brampton, ON',
  destination: '',
  ride_type,
  ride_sub_type,
  scheduled_time: opts.time ?? null,
  passengers: opts.passengers ?? null,
});

const dstBooking = (
  ride_type: string,
  ride_sub_type: string,
  opts: { time?: string | null; passengers?: number | null; address?: string } = {},
): AssignedBooking => ({
  id: nextId(),
  booking_code: 'BID00001',
  rider: RIDER,
  source: '',
  destination: opts.address ?? '12258 Coleraine Dr, Bolton, ON',
  ride_type,
  ride_sub_type,
  scheduled_time: opts.time ?? null,
  passengers: opts.passengers ?? null,
});

const multiStopBooking = (
  ride_type: string,
  ride_sub_type: string,
  stopCount: number,
  opts: { time?: string | null } = {},
): AssignedBooking => ({
  id: nextId(),
  booking_code: 'BID00001',
  rider: RIDER,
  source: '',
  destination: '',
  ride_type,
  ride_sub_type,
  scheduled_time: opts.time ?? null,
  passengers: null,
  stops: Array.from({ length: stopCount + 1 }, (_, i) => ({
    order: i,
    address: '9 Iguana Trail, Brampton, ON',
  })),
});

/* ─────── fixture ─────── */

export const ASSIGNED_GROUPS_FIXTURE: AssignedGroup[] = [
  /* ── Group 1: 2 Categories ── */
  {
    id: 1,
    group_id: '1256',
    source_city: 'Brampton',
    destination_city: 'Bolton',
    categories_label: '2 Categories',
    ride_types_label: '2 Ride Types',
    ride_type_badge: null,
    ride_type_badge_variant: null,
    ride_type_badge_sub: null,
    first_pickup_time: '02:45 PM',
    passengers: 3,
    total_route_time: '00 Hr 39 Mins',
    schedule: { kind: 'scheduled', label: '04:49' },
    bookings: [
      srcBooking('Sharing Assured', 'Special Deals', { time: '02:45 PM', passengers: 1 }),
      srcBooking('Sharing Saver', 'Standard', { time: '02:45 PM', passengers: 1 }),
      dstBooking('Sharing Assured', 'Special Deals'),
      dstBooking('Sharing Saver', 'Standard'),
    ],
    drivers: DRIVERS(['sent', 'sent', 'failed', 'rejected', 'sent', 'rejected']),
    seats: 4,
  },

  /* ── Group 2: 4 Categories ── */
  {
    id: 2,
    group_id: '1256',
    source_city: 'Brampton',
    destination_city: 'Bolton',
    categories_label: '4 Categories',
    ride_types_label: '2 Ride Types',
    ride_type_badge: null,
    ride_type_badge_variant: null,
    ride_type_badge_sub: null,
    first_pickup_time: '02:45 PM',
    passengers: 3,
    total_route_time: '00 Hr 39 Mins',
    schedule: { kind: 'open', label: 'Open for Claim' },
    bookings: [
      srcBooking('Sharing Assured', 'MieWeek', { passengers: 1 }),
      srcBooking('Sharing Assured', 'Corporate', { passengers: 1 }),
      srcBooking('Sharing Assured', 'MieWeek', { passengers: 1 }),
      srcBooking('Sharing Assured', 'Special Deals', { passengers: 1 }),
      dstBooking('Sharing Assured', 'MieWeek', { time: '02:45 PM' }),
      dstBooking('Sharing Assured', 'Corporate', { time: '02:45 PM' }),
      dstBooking('Sharing Assured', 'MieWeek', { time: '02:45 PM' }),
      dstBooking('Sharing Assured', 'Special Deals', { time: '02:45 PM' }),
    ],
    drivers: DRIVERS(['sent', 'sent', 'failed', 'rejected', 'sent', 'failed', 'sent', 'rejected']),
    seats: 4,
  },

  /* ── Group 3: Standard / Attempt 1 of 3 ── */
  {
    id: 3,
    group_id: '1256',
    source_city: 'Brampton',
    destination_city: 'Bolton',
    categories_label: 'Standard',
    ride_types_label: null,
    ride_type_badge: 'Sharing Saver',
    ride_type_badge_variant: 'saver',
    ride_type_badge_sub: null,
    first_pickup_time: '02:45 PM',
    passengers: 3,
    total_route_time: '00 Hr 39 Mins',
    schedule: { kind: 'attempt', label: 'Attempt 1 of 3' },
    bookings: [
      srcBooking('Sharing Saver', 'Standard', { time: '02:45 PM', passengers: 1 }),
      srcBooking('Sharing Saver', 'Standard', { time: '02:45 PM', passengers: 1 }),
      srcBooking('Sharing Saver', 'Standard', { time: '02:45 PM', passengers: 1 }),
      dstBooking('Sharing Saver', 'Standard', { time: '02:45 PM' }),
      dstBooking('Sharing Saver', 'Standard', { time: '02:45 PM' }),
      dstBooking('Sharing Saver', 'Standard', { time: '02:45 PM' }),
    ],
    drivers: DRIVERS(['sent', 'sent', 'failed', 'rejected', 'sent', 'failed', 'sent', 'rejected', 'rejected']),
    seats: 4,
  },

  /* ── Group 4: Multi-Stop / Personal Express 6-Seater ── */
  {
    id: 4,
    group_id: null,
    source_city: 'Brampton',
    destination_city: 'Bolton',
    categories_label: 'Multi-Stop',
    ride_types_label: null,
    ride_type_badge: 'Personal Express',
    ride_type_badge_variant: 'express',
    ride_type_badge_sub: '6-Seater',
    first_pickup_time: '02:45 PM',
    passengers: null,
    total_route_time: '00 Hr 39 Mins',
    schedule: { kind: 'scheduled', label: '04:49' },
    bookings: [multiStopBooking('Personal Express', 'Multi-Stop', 5)],
    drivers: DRIVERS(['sent', 'sent', 'failed', 'rejected', 'sent']),
    seats: 4,
  },

  /* ── Group 5: Multi-Stop / Personal Saver 4-Seater ── */
  {
    id: 5,
    group_id: null,
    source_city: 'Brampton',
    destination_city: 'Bolton',
    categories_label: 'Multi-Stop',
    ride_types_label: null,
    ride_type_badge: 'Personal Saver',
    ride_type_badge_variant: 'personalSaver',
    ride_type_badge_sub: '4-Seater',
    first_pickup_time: '02:45 PM',
    passengers: null,
    total_route_time: '00 Hr 39 Mins',
    schedule: { kind: 'attempt', label: 'Attempt 2 of 3' },
    bookings: [multiStopBooking('Personal Saver', 'Multi-Stop', 3, { time: '02:45 PM' })],
    drivers: DRIVERS(['sent', 'sent', 'failed']),
    seats: 4,
  },

  /* ── Group 6: 3 Categories ── */
  {
    id: 6,
    group_id: '1256',
    source_city: 'Brampton',
    destination_city: 'Bolton',
    categories_label: '3 Categories',
    ride_types_label: null,
    ride_type_badge: 'Sharing Assured',
    ride_type_badge_variant: 'assured',
    ride_type_badge_sub: null,
    first_pickup_time: '02:45 PM',
    passengers: 3,
    total_route_time: '00 Hr 39 Mins',
    schedule: { kind: 'open', label: 'Open for Claim' },
    bookings: [
      srcBooking('Sharing Assured', 'Special Deals', { time: '02:45 PM', passengers: 1 }),
      srcBooking('Sharing Assured', 'Standard', { time: '02:45 PM', passengers: 1 }),
      srcBooking('Sharing Assured', 'MieWeek', { time: '02:45 PM', passengers: 1 }),
      dstBooking('Sharing Assured', 'Special Deals'),
      dstBooking('Sharing Assured', 'Standard'),
      dstBooking('Sharing Assured', 'MieWeek'),
    ],
    drivers: DRIVERS(['sent', 'sent', 'failed', 'rejected', 'sent', 'failed', 'sent', 'rejected']),
    seats: 4,
  },

  /* ── Group 7: Standard / 2 Ride Type ── */
  {
    id: 7,
    group_id: '1256',
    source_city: 'Brampton',
    destination_city: 'Bolton',
    categories_label: 'Standard',
    ride_types_label: '2 Ride Type',
    ride_type_badge: null,
    ride_type_badge_variant: null,
    ride_type_badge_sub: null,
    first_pickup_time: '02:45 PM',
    passengers: 3,
    total_route_time: '00 Hr 39 Mins',
    schedule: { kind: 'scheduled', label: '04:49' },
    bookings: [
      srcBooking('Sharing Assured', 'Standard', { passengers: 1 }),
      srcBooking('Sharing Saver', 'Standard', { passengers: 1 }),
      dstBooking('Sharing Assured', 'Standard', { time: '02:45 PM' }),
      dstBooking('Sharing Saver', 'Standard', { time: '02:45 PM' }),
    ],
    drivers: DRIVERS(['sent', 'sent', 'failed', 'rejected', 'sent', 'rejected']),
    seats: 4,
  },

  /* ── Group 8: Standard / Premium ── */
  {
    id: 8,
    group_id: null,
    source_city: 'Brampton',
    destination_city: 'Bolton',
    categories_label: 'Standard',
    ride_types_label: null,
    ride_type_badge: 'Premium',
    ride_type_badge_variant: 'premium',
    ride_type_badge_sub: null,
    first_pickup_time: '02:45 PM',
    passengers: null,
    total_route_time: '00 Hr 39 Mins',
    schedule: { kind: 'open', label: 'Open for Claim' },
    bookings: [
      srcBooking('Premium', 'Standard', { time: '02:45 PM' }),
      dstBooking('Premium', 'Standard'),
    ],
    drivers: DRIVERS(['sent', 'sent', 'failed']),
    seats: 4,
  },

  /* ── Group 9: Corporate / Attempt 3 of 3 ── */
  {
    id: 9,
    group_id: '1256',
    source_city: 'Brampton',
    destination_city: 'Bolton',
    categories_label: 'Corporate',
    ride_types_label: null,
    ride_type_badge: 'Sharing Assured',
    ride_type_badge_variant: 'assured',
    ride_type_badge_sub: null,
    first_pickup_time: '02:45 PM',
    passengers: 3,
    total_route_time: '00 Hr 39 Mins',
    schedule: { kind: 'attempt', label: 'Attempt 3 of 3' },
    bookings: [
      srcBooking('Sharing Assured', 'Corporate', { passengers: 1 }),
      srcBooking('Sharing Assured', 'Corporate', { passengers: 1 }),
      srcBooking('Sharing Assured', 'Corporate', { passengers: 1 }),
      dstBooking('Sharing Assured', 'Corporate', { time: '02:45 PM' }),
      dstBooking('Sharing Assured', 'Corporate', { time: '02:45 PM' }),
      dstBooking('Sharing Assured', 'Corporate', { time: '02:45 PM' }),
    ],
    drivers: DRIVERS(['sent', 'sent', 'failed', 'rejected', 'sent', 'failed', 'sent', 'rejected']),
    seats: 4,
  },
];

export function generateAssignedGroups(): AssignedGroup[] {
  return ASSIGNED_GROUPS_FIXTURE;
}