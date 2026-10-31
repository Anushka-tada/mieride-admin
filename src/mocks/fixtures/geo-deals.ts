// src/mocks/fixtures/geo-deals.ts
import type { GeoDeal } from '@/types/geo-deals.types';

export const GEO_DEALS_FIXTURE: GeoDeal[] = [
  {
    id: '1',
    name: 'Chauphera Sahib rides',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
    lockedAddress: 'Toronto Pearson international airport',
    discount: '50%',
    activeSchedule: 'Sat & Sun • 10 Oct - 10 Nov',
    status: 'Active',
    // Step 1
    fileName: 'IMG00630174.jpg',
    startDate: '2026-10-24',
    endDate: '2026-11-18',
    selectedDays: ['Sat', 'Sun'],
    repeatWeekly: true,
    // Step 2
    appliesWhen: 'either',
    // Step 3
    riderTitle: '50% OFF your next Sharing ride',
    riderSubtitle: 'Save up to $20 per ride.',
    whenToUse: 'Saturday and Sunday',
    whereItApplies: 'Brampton → Mississauga → Etobicoke',
    offerTerms: 'Discount applies to the ride fare only. Taxes, tolls, tips and other fees are excluded. Cannot be combined with another offer.',
  },
  {
    id: '2',
    name: 'Sheridan Campus rides',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
    lockedAddress: 'Toronto Pearson international airport',
    discount: '10%',
    activeSchedule: 'Mon - Sun • 10 Oct - 10 Nov',
    status: 'Paused',
    // Step 1
    fileName: 'campus_ride.jpg',
    startDate: '2026-10-10',
    endDate: '2026-11-10',
    selectedDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    repeatWeekly: false,
    // Step 2
    appliesWhen: 'pickup',
    // Step 3
    riderTitle: '10% OFF Campus Rides',
    riderSubtitle: 'Valid for students and staff.',
    whenToUse: 'Monday to Friday',
    whereItApplies: 'Brampton → Bolton',
    offerTerms: 'Valid ID required at the time of pickup.',
  },
  {
    id: '3',
    name: 'Airport rides',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
    lockedAddress: 'Toronto Pearson international airport',
    discount: '25%',
    activeSchedule: 'Mon - Fri • 10 Oct - 10 Nov',
    status: 'Active',
    // Step 1
    fileName: 'airport.jpg',
    startDate: '2026-10-10',
    endDate: '2026-11-10',
    selectedDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    repeatWeekly: true,
    // Step 2
    appliesWhen: 'dropoff',
    // Step 3
    riderTitle: 'Save 25% on Airport Drop-offs',
    riderSubtitle: 'Skip the traffic, save the cash.',
    whenToUse: 'Weekdays',
    whereItApplies: 'Caledon → Bolton → Woodbridge → Vaughan',
    offerTerms: 'Valid for drop-offs at YYZ only.',
  },
  // Baaki items (Short version for pagination)
  { id: '4', name: 'Chauphera Sahib rides', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80', lockedAddress: 'Toronto Pearson international airport', discount: '25%', activeSchedule: 'Mon - Fri • 10 Oct - 10 Nov', status: 'Expired' },
  { id: '5', name: 'Chauphera Sahib rides', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80', lockedAddress: 'Toronto Pearson international airport', discount: '50%', activeSchedule: 'Sat & Sun • 10 Oct - 10 Nov', status: 'Active' },
  { id: '6', name: 'Sheridan Campus rides', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80', lockedAddress: 'Toronto Pearson international airport', discount: '10%', activeSchedule: 'Mon - Sun • 10 Oct - 10 Nov', status: 'Paused' },
  { id: '7', name: 'Airport rides', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80', lockedAddress: 'Toronto Pearson international airport', discount: '25%', activeSchedule: 'Mon - Fri • 10 Oct - 10 Nov', status: 'Active' },
  { id: '8', name: 'Chauphera Sahib rides', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80', lockedAddress: 'Toronto Pearson international airport', discount: '25%', activeSchedule: 'Mon - Fri • 10 Oct - 10 Nov', status: 'Expired' },
  { id: '9', name: 'Sheridan Campus rides', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80', lockedAddress: 'Toronto Pearson international airport', discount: '10%', activeSchedule: 'Mon - Sun • 10 Oct - 10 Nov', status: 'Paused' },
  { id: '10', name: 'Airport rides', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80', lockedAddress: 'Toronto Pearson international airport', discount: '25%', activeSchedule: 'Mon - Fri • 10 Oct - 10 Nov', status: 'Active' },
  { id: '11', name: 'Downtown Express', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80', lockedAddress: 'Union Station', discount: '15%', activeSchedule: 'Mon - Fri • 10 Oct - 10 Nov', status: 'Active' },
  { id: '12', name: 'Weekend Getaway', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80', lockedAddress: 'Niagara Falls', discount: '30%', activeSchedule: 'Sat & Sun • 10 Oct - 10 Nov', status: 'Paused' },
];