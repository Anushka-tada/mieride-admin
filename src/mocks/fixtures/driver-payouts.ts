// src/mocks/fixtures/driver-payouts.ts
import type { WeeklyPayout } from '@/types/driver-payouts.types';

export const WEEKLY_PAYOUTS_FIXTURE: WeeklyPayout[] = Array.from({ length: 12 }).map((_, i) => ({
  id: String(i + 1),
  driverId: 'MIEDR0001',
  driverName: 'John Doe',
  date: '11 Nov 2026',
  time: '09:10 AM',
  contact: '(416) 555 0199',
  countryCode: '1',
  walletBalance: '200.00',
  payableAmount: '150',
}));