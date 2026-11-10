// src/mocks/fixtures/out-of-area.ts
import type { OutOfAreaRecord, OutOfAreaSummary } from '@/types/out-of-area.types';

export const OUT_OF_AREA_SUMMARY: OutOfAreaSummary[] = [
  { route: 'Brampton → Bolton', count: 50 },
  { route: 'Brampton → Mississauga', count: 20 },
  { route: 'Brampton → Newmarket', count: 47 },
  { route: 'WaterLoo → Bolton', count: 54 },
  { route: 'Waterloo → Mississauga', count: 15 },
];

export const OUT_OF_AREA_RECORDS: OutOfAreaRecord[] = Array.from({ length: 12 }).map((_, i) => ({
  id: String(i + 1),
  userId: 'MIEURO001',
  userName: 'John Doe',
  source: '9 Iguana Trail, Brampton, ON',
  destination: '12258 Coleraine Dr, Bolton, ON',
  phone: '(567) 123 4980',
  requestedRoute: i % 3 === 0 ? null : 'Brampton → Mississauga',
  travelPreferences: i % 4 === 0 ? null : 'Mon-Fri',
  rideOption: i % 5 === 0 ? null : 'Sharing Saver',
}));