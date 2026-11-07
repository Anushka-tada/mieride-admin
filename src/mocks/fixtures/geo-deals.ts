// src/mocks/fixtures/geo-deals.ts
import type { GeoDeal, GeoDealDetail, Corridor, GeoCity } from '@/types/geo-deals.types';

// 1. List View Fixture (Based on GET /admin/geo-deals)
export const GEO_DEALS_FIXTURE: GeoDeal[] = [
  {
    id: 1,
    title: 'Chauphera Sahib rides',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
    location: 'Toronto Pearson international airport',
    discount_percent: '50.00',
    days_of_week: ['sat', 'sun'],  
    schedule_label: 'Saturday & Sunday',
    start_date: '2026-10-24',
    end_date: '2026-11-18',
    status: 'active',
  },
  {
    id: 2,
    title: 'Sheridan Campus rides',
    image: null,
    location: '9 Iguana Trail, Brampton, Ontario',
    discount_percent: '10.00',
    days_of_week: ['mon', 'tue', 'wed', 'thu', 'fri'],
    schedule_label: 'Monday to Friday',
    start_date: '2026-10-10',
    end_date: '2026-11-10',
    status: 'paused',
  },
  {
    id: 3,
    title: 'Airport rides',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
    location: 'Toronto Pearson international airport',
    discount_percent: '25.00',
    days_of_week: ['mon', 'tue', 'wed', 'thu', 'fri'],
    schedule_label: 'Monday to Friday',
    start_date: '2026-10-10',
    end_date: '2026-11-10',
    status: 'active',
  },
  {
    id: 4,
    title: 'Weekend Getaway',
    image: null,
    location: 'Niagara Falls',
    discount_percent: '30.00',
    days_of_week: ['sat', 'sun'],
    schedule_label: 'Saturday & Sunday',
    start_date: '2026-10-10',
    end_date: '2026-11-10',
    status: 'expired',
  },
];

// 2. Detail View Fixture (Based on GET /admin/geo-deals/{id})
export const GEO_DEAL_DETAIL_FIXTURE: GeoDealDetail = {
  id: 17,
  title: 'Chauphera Sahib rides',
  image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
  location: '9 Iguana Trail, Brampton, Ontario',
  discount_percent: '50.00',
  days_of_week: ['sat', 'sun'],
  schedule_label: 'Saturday & Sunday',
  start_date: '2026-11-01',
  end_date: '2026-11-30',
  status: 'active',
  max_discount_amount: '20.00',
  lat: '43.6845000',
  long: '-79.7619000',
  province: 'Ontario',
  applies_when: 'either',
  repeat_weekly: true,
  ride_id: 2,
  corridor_id: 5, // Tri-City Express
  where_it_applies: ['Brampton', 'Mississauga', 'Etobicoke'],
  rider_title: '50% OFF your next Sharing ride',
  rider_subtitle: 'Save up to $20 per ride.',
  when_to_use: 'Saturday and Sunday',
  offer_terms: 'Discount applies to the ride fare only. Taxes, tolls, tips and other fees are excluded.',
  slots: [
    { weekday: 'sat', time_type: 'pickup', time: '09:00', seats: 5 },
    { weekday: 'sat', time_type: 'pickup', time: '07:00', seats: 6 },
    { weekday: 'sun', time_type: 'pickup', time: '07:00', seats: 3 },
    { weekday: 'sat', time_type: 'dropoff', time: '07:00', seats: 2 },
    { weekday: 'sun', time_type: 'dropoff', time: '09:00', seats: 2 },
  ],
  dates: [
    '2026-11-01', '2026-11-07', '2026-11-08', '2026-11-14', '2026-11-15',
    '2026-11-21', '2026-11-22', '2026-11-28', '2026-11-29'
  ]
};

// 3. Corridors Fixture (Based on GET /admin/corridors)
export const CORRIDORS_FIXTURE: Corridor[] = [
  {
    id: 5,
    code: 'CRD-0005',
    name: 'Tri-City Express',
    provinces: ['Ontario'],
    pricing_model_id: 2,
    pricing_model: 'Mie Standard',
    ride_frequency_minutes: 60,
    direction: 'two_way',
    status: 'active',
    display_status: 'active',
    route_count: 6,
    cities: [
      { id: 12, name: 'Kitchener', province_id: 4, province: 'Ontario', position: 1 },
      { id: 13, name: 'Waterloo', province_id: 4, province: 'Ontario', position: 2 },
      { id: 14, name: 'Guelph', province_id: 4, province: 'Ontario', position: 3 },
    ],
  },
  {
    id: 4,
    code: 'CRD-0004',
    name: 'Halton Commuter',
    provinces: ['Ontario'],
    pricing_model_id: 1,
    pricing_model: 'Mie Flow',
    ride_frequency_minutes: 30,
    direction: 'two_way',
    status: 'active',
    display_status: 'active',
    route_count: 6,
    cities: [
      { id: 8, name: 'Hamilton', province_id: 4, province: 'Ontario', position: 1 },
      { id: 9, name: 'Burlington', province_id: 4, province: 'Ontario', position: 2 },
      { id: 10, name: 'Oakville', province_id: 4, province: 'Ontario', position: 3 },
      { id: 11, name: 'Milton', province_id: 4, province: 'Ontario', position: 4 },
    ],
  },
];

// 4. Cities Fixture (For Step 2 Address Picker)
export const CITIES_FIXTURE: GeoCity[] = [
   { id: null, name: 'Hamilton',  province: 'Ontario',  lat: '43.2557000', long: '-79.8711000' },
    { id: null, name: 'Hamilton',  province: 'Ontario',  lat: '43.2557000', long: '-79.8711000' },
      { id: null, name: 'Hamilton',  province: 'Ontario',  lat: '43.2557000', long: '-79.8711000' },
        { id: null, name: 'Hamilton',  province: 'Ontario',  lat: '43.2557000', long: '-79.8711000' },
];