// src/mocks/fixtures/booking-groups.ts
import { BUSINESS_TIME_ZONE } from '@/config/locale';
import type { BookingGroup, GroupBooking } from '@/types/booking-group.types';

/**
 * Pooled booking groups for the mock API, shaped like POST /admin/groups/search's rows. Generated
 * from a fixed seed, around today's date in Toronto, so "current" (today and tomorrow) and "upcoming"
 * (later) always have groups.
 */

type NonEmpty<T> = readonly [T, ...T[]];

interface Place {
  address: string;
  city: string;
}

const FIRST_NAMES: NonEmpty<string> = [
  'John',
  'Olivia',
  'Liam',
  'Emma',
  'Noah',
  'Ava',
  'Arjun',
  'Chloe',
  'Mateo',
];
const LAST_NAMES: NonEmpty<string> = [
  'Doe',
  'Tremblay',
  'Singh',
  'Nguyen',
  'Martin',
  'Roy',
  'Khan',
  'Gagnon',
  'Chen',
];
const CATEGORIES: NonEmpty<{ id: number; name: string }> = [
  { id: 1, name: 'Standard' },
  { id: 2, name: 'Corporate' },
  { id: 3, name: 'MieWeek' },
];
const GTA: NonEmpty<Place> = [
  { address: '9 Iguana Trail, Brampton, ON', city: 'Brampton' },
  { address: '12258 Coleraine Dr, Bolton, ON', city: 'Bolton' },
  { address: '100 City Centre Dr, Mississauga, ON', city: 'Mississauga' },
  { address: '290 Bremner Blvd, Toronto, ON', city: 'Toronto' },
  { address: '6301 Silver Dart Dr, Mississauga, ON', city: 'Mississauga' },
  { address: '1 Blue Jays Way, Toronto, ON', city: 'Toronto' },
];
const THUNDER_BAY: NonEmpty<Place> = [
  { address: '425 Red River Rd, Thunder Bay, ON', city: 'Thunder Bay' },
  { address: '100 Princess St, Thunder Bay, ON', city: 'Thunder Bay' },
];

/** A tiny seeded random number generator (mulberry32). */
function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** "2026-09-25", `offset` days from today in Toronto. */
export function torontoDate(offset = 0, now = new Date()): string {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: BUSINESS_TIME_ZONE })
    .format(now)
    .split('-')
    .map(Number) as [number, number, number];
  return new Date(Date.UTC(y, m - 1, d + offset)).toISOString().slice(0, 10);
}

/** 60 groups: 48 today or tomorrow, 12 over the next three days. */
export function generateBookingGroups(now = new Date()): BookingGroup[] {
  const random = seededRandom(2026);
  const pick = <T>(items: readonly [T, ...T[]]): T => items[Math.floor(random() * items.length)] ?? items[0];
  let bookingId = 0;

  return Array.from({ length: 60 }, (_, index) => {
    const groupId = 1201 + index;
    const date = torontoDate(index < 48 ? index % 2 : 2 + (index % 3), now);
    const minutes = 6 * 60 + Math.floor(random() * 64) * 15;
    const time = `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
    const places = random() < 0.15 ? THUNDER_BAY : GTA;
    const source = pick(places);
    const destination = pick(places);
    const size = 1 + Math.floor(random() * 3);

    return Array.from({ length: size }, (): GroupBooking => {
      bookingId += 1;
      const first = pick(FIRST_NAMES);
      const last = pick(LAST_NAMES);
      const riderId = 1000 + bookingId;
      return {
        id: bookingId,
        custom_booking_id: `BID${String(bookingId).padStart(5, '0')}`,
        group_id: groupId,
        source: source.address,
        destination: destination.address,
        source_city: source.city,
        destination_city: destination.city,
        booking_date: date,
        booking_time: time,
        time_choice: random() < 0.75 ? 'pickupat' : 'dropoffat',
        number_of_people: String(1 + Math.floor(random() * 3)),
        trip_guarantee: random() < 0.5 ? 1 : 0,
        unique_id: `MIEUS${riderId}`,
        username: `${first} ${last}`,
        user_details: {
          id: riderId,
          unique_id: `MIEUS${riderId}`,
          first_name: first,
          last_name: last,
          image: null,
        },
        category_details: pick(CATEGORIES),
      };
    });
  });
}
