// src/mocks/fixtures/driver-payouts.ts
import type { WeeklyPayout } from '@/types/driver-payouts.types';

export const WEEKLY_PAYOUTS_FIXTURE: WeeklyPayout[] = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  driver_id: 12,
  driver_unique_id: 'MIEDR0001',
  driver_name: 'John Doe',
  country_code: '+1',
  contact: '4165550199',
  payable_amount: '150.00',
  wallet_balance: '200.00',
  period_start: '2026-11-02',
  period_end: '2026-11-08',
  period: '2-8 Nov',
  captured_at: '2026-11-09T00:00:00-05:00',
  has_bank_account: i % 3 !== 0, 
  bank_last4: i % 3 !== 0 ? '6789' : null,
}));