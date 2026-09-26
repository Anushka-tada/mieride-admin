import { describe, expect, it } from 'vitest';

import type { GroupBooking } from '@/types/booking-group.types';

import { formatPassengers, isAssured, matchesRegion, matchesSearch, riderName } from './booking-groups';

function booking(overrides: Partial<GroupBooking> = {}): GroupBooking {
  return {
    id: 7,
    custom_booking_id: 'BID00007',
    group_id: 1256,
    source: '9 Iguana Trail, Brampton, ON',
    destination: '12258 Coleraine Dr, Bolton, ON',
    source_city: 'Brampton',
    destination_city: 'Bolton',
    booking_date: '2026-09-17',
    booking_time: '14:45',
    time_choice: 'pickupat',
    number_of_people: '2',
    trip_guarantee: 0,
    unique_id: 'MIEUS1001',
    username: 'John Doe',
    user_details: { id: 1, unique_id: 'MIEUS1001', first_name: 'John', last_name: 'Doe', image: null },
    category_details: { id: 1, name: 'Standard' },
    ...overrides,
  };
}

describe('matchesRegion', () => {
  const ontario = [booking()];
  const thunderBay = [booking(), booking({ id: 8, destination_city: 'Thunder Bay' })];

  it('puts a group in Thunder Bay when any booking starts or ends there', () => {
    expect(matchesRegion(thunderBay, 'thunder_bay')).toBe(true);
    expect(matchesRegion(ontario, 'thunder_bay')).toBe(false);
    expect(matchesRegion(ontario, 'ontario')).toBe(true);
    expect(matchesRegion(thunderBay, '')).toBe(true);
  });
});

describe('matchesSearch', () => {
  it('finds a group by booking id, rider, group id or address', () => {
    const group = [booking()];
    expect(matchesSearch(group, 'bid00007')).toBe(true);
    expect(matchesSearch(group, 'john')).toBe(true);
    expect(matchesSearch(group, '1256')).toBe(true);
    expect(matchesSearch(group, 'coleraine')).toBe(true);
    expect(matchesSearch(group, 'nobody')).toBe(false);
    expect(matchesSearch(group, '  ')).toBe(true);
  });
});

describe('booking helpers', () => {
  it('reads the ride type from trip_guarantee', () => {
    expect(isAssured(booking({ trip_guarantee: 1 }))).toBe(true);
    expect(isAssured(booking({ trip_guarantee: '1' }))).toBe(true);
    expect(isAssured(booking({ trip_guarantee: 0 }))).toBe(false);
  });

  it('pads the passenger count', () => {
    expect(formatPassengers('2')).toBe('02');
    expect(formatPassengers(null)).toBe('--');
    expect(formatPassengers('')).toBe('--');
  });

  it("falls back to the rider's details for the name", () => {
    expect(riderName(booking({ username: ' ' }))).toBe('John Doe');
    expect(riderName(booking({ username: '', user_details: null }))).toBe('Unknown rider');
  });
});
