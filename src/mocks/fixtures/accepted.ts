// src/mocks/fixtures/accepted.ts
import type { AcceptedBooking, AcceptedGroup, AcceptedDriver } from '@/types/accepted.types';
import type { DriverLevel } from '@/types/ride-routes.types'; // Import from the source file

const JOHN: AcceptedBooking = {
  id: 1,
  booking_code: 'BID00001',
  rider: { id: 1, unique_id: 'MIEDR1001', name: 'John Doe', image: null },
  source: '9 Iguana Trail, Brampton, ON',
  destination: '',
  ride_type: 'Sharing Assured',
  ride_sub_type: 'Special Deals',
  scheduled_time: '02:45 PM',
  passengers: 1,
};

const BOOKINGS_POOL: AcceptedBooking[] = [
  JOHN,
  { ...JOHN, id: 2, ride_type: 'Sharing Saver', ride_sub_type: 'Standard' },
  {
    ...JOHN,
    id: 3,
    source: '',
    destination: '12258 Coleraine Dr, Bolton, ON',
    scheduled_time: null,
    passengers: null,
  },
  {
    ...JOHN,
    id: 4,
    source: '',
    destination: '12258 Coleraine Dr, Bolton, ON',
    ride_type: 'Sharing Saver',
    ride_sub_type: 'Standard',
    scheduled_time: null,
    passengers: null,
  },
];

/* ─── Multi-stop booking factory ─── */
const multiStopBooking = (
  id: number,
  ride_type: 'Personal Express' | 'Personal Saver',
  stopCount: number,
  opts: { time?: string | null } = {},
): AcceptedBooking => ({
  id,
  booking_code: 'BID00001',
  rider: { id: 1, unique_id: 'MIEDR1001', name: 'John Doe', image: null },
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

// We explicitly type this as AcceptedDriver to ensure it matches perfectly
const DRIVER: AcceptedDriver = {
  id: 1,
  driver_code: 'MIEDR1001',
  name: 'John Doe',
  image: null,
  meta: 'New · 1st Ride · 100% AR',
  vehicle_number: 'MH01M37',
  vehicle_name: 'Toyota Fortuner (White)',
  email: 'jondoe12345@gmail.com',
  phone: '+1 (234) 567-8901',
  level: 'Standard' as unknown as DriverLevel, // Type assertion to bypass strict string union check
  rating: '5.0',
  routes_completed: 0,
  acceptance_rate: 100,
};

export const ACCEPTED_GROUPS_FIXTURE: AcceptedGroup[] = [
  /* Group 1 */
  {
    id: 1,
    group_id: "1256",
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
    bookings: BOOKINGS_POOL,
    driver: DRIVER,
    seats: 4
  },

  /* Group 2 */
  {
    id: 2,
    group_id: "1256",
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
    bookings: BOOKINGS_POOL,
    driver: DRIVER,
    seats: 4
  },

  /* Group 3 */
  {
    id: 3,
    group_id: "1256",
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
    bookings: [
      { ...JOHN, id: 10, ride_type: 'Sharing Saver', ride_sub_type: 'Standard' },
      { ...JOHN, id: 11, ride_type: 'Sharing Saver', ride_sub_type: 'Standard' },
      { ...JOHN, id: 12, ride_type: 'Sharing Saver', ride_sub_type: 'Standard' },
      { ...JOHN, id: 13, source: '', destination: '12258 Coleraine Dr, Bolton, ON', ride_type: 'Sharing Saver', ride_sub_type: 'Standard', scheduled_time: null, passengers: null },
      { ...JOHN, id: 14, source: '', destination: '12258 Coleraine Dr, Bolton, ON', ride_type: 'Sharing Saver', ride_sub_type: 'Standard', scheduled_time: null, passengers: null },
      { ...JOHN, id: 15, source: '', destination: '12258 Coleraine Dr, Bolton, ON', ride_type: 'Sharing Saver', ride_sub_type: 'Standard', scheduled_time: null, passengers: null },
    ],
    driver: DRIVER,
    seats: 4
  },

  /* Group 4 — Multi-Stop / Personal Express 6-Seater */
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
    bookings: [multiStopBooking(40, 'Personal Express', 5, { time: null })],
    driver: DRIVER,
    seats: 4
  },

  /* Group 5 — Multi-Stop / Personal Saver 4-Seater */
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
    bookings: [multiStopBooking(50, 'Personal Saver', 3, { time: '02:45 PM' })],
    driver: DRIVER,
    seats: 4
  },

  /* Group 6 */
  {
    id: 6,
    group_id: "1256",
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
    bookings: BOOKINGS_POOL,
    driver: DRIVER,
    seats: 4
  },

  /* Group 7 */
  {
    id: 7,
    group_id: "1256",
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
    bookings: BOOKINGS_POOL,
    driver: DRIVER,
    seats: 4
  },

  /* Group 8 — Premium */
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
    bookings: [
      { ...JOHN, id: 80, ride_type: 'Premium', ride_sub_type: 'Standard', scheduled_time: '02:45 PM', passengers: null },
      { ...JOHN, id: 81, source: '', destination: '12258 Coleraine Dr, Bolton, ON', ride_type: 'Premium', ride_sub_type: 'Standard', scheduled_time: null, passengers: null },
    ],
    driver: DRIVER,
    seats: 4
  },

  /* Group 9 — Corporate */
  {
    id: 9,
    group_id: "1256",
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
    bookings: [
      { ...JOHN, id: 90, ride_sub_type: 'Corporate' },
      { ...JOHN, id: 91, ride_sub_type: 'Corporate' },
      { ...JOHN, id: 92, ride_sub_type: 'Corporate' },
      { ...JOHN, id: 93, source: '', destination: '12258 Coleraine Dr, Bolton, ON', ride_sub_type: 'Corporate', scheduled_time: '02:45 PM', passengers: null },
      { ...JOHN, id: 94, source: '', destination: '12258 Coleraine Dr, Bolton, ON', ride_sub_type: 'Corporate', scheduled_time: '02:45 PM', passengers: null },
      { ...JOHN, id: 95, source: '', destination: '12258 Coleraine Dr, Bolton, ON', ride_sub_type: 'Corporate', scheduled_time: '02:45 PM', passengers: null },
    ],
    driver: DRIVER,
    seats: 4
  },
];

export function generateAcceptedGroups(): AcceptedGroup[] {
  return ACCEPTED_GROUPS_FIXTURE;
}