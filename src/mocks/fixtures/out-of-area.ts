import type { OutOfAreaRecord, OutOfAreaSummary } from '@/types/out-of-area.types';

export const OUT_OF_AREA_SUMMARY: OutOfAreaSummary[] = [
  { from_city: 'Brampton', to_city: 'Bolton', from_city_id: 1, to_city_id: 2, count: 50 },
  { from_city: 'Brampton', to_city: 'Mississauga', from_city_id: 1, to_city_id: 3, count: 20 },
  { from_city: 'Brampton', to_city: 'Newmarket', from_city_id: 1, to_city_id: null, count: 47 },
  { from_city: 'Waterloo', to_city: 'Bolton', from_city_id: 4, to_city_id: 2, count: 54 },
  { from_city: 'Waterloo', to_city: 'Mississauga', from_city_id: 4, to_city_id: 3, count: 15 },
];

export const OUT_OF_AREA_RECORDS: OutOfAreaRecord[] = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  rider_id: 100 + i,
  rider: {
    id: 100 + i,
    unique_id: `MIEUR000${i + 1}`,
    first_name: 'John',
    last_name: 'Doe',
    country_code: '+1',
    contact: '5671234980',
  },
  source: '9 Iguana Trail, Brampton, ON',
  destination: '12258 Coleraine Dr, Bolton, ON',
  from_city: 'Brampton',
  to_city: i % 3 === 0 ? 'Newmarket' : 'Mississauga',
  from_city_id: 1,
  to_city_id: i % 3 === 0 ? null : 3,
  travel_days: i % 4 === 0 ? [] : [1, 2, 3, 4, 5],
  ride_id: i % 5 === 0 ? null : 1,
  ride_name: i % 5 === 0 ? null : 'Mie Sharing Saver',
  attempts: 1,
  on_date: '2026-11-09',
  requested_at: '2026-11-09T14:05:00-05:00',
  created_at: '2026-11-09T09:49:00-05:00',
}));