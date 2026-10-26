import type { InteracRequest } from '@/types/interac-e-transfer.types';

export const INTERAC_REQUESTS_FIXTURE: InteracRequest[] = Array.from({ length: 9 }).map((_, i) => ({
  id: i + 1,
  request_id: `REQ-0000${i + 5}`,
  user_name: 'John Doe',
  user_unique_id: 'MIEUR00001',
  submitted_at: new Date(2026, 9, 24, 15, 40).toISOString(),
  // 👇 Fallback `|| '50.00'` add kiya hai
  amount: ['50.00', '100.00', '150.00'][i % 3] || '50.00',
  proof_url: '#',
  status: 'pending',
}));

export const INTERAC_HISTORY_FIXTURE: InteracRequest[] = Array.from({ length: 10 }).map((_, i) => ({
  id: i + 1,
  request_id: `REQ-0000${i + 5}`,
  user_name: 'John Doe',
  user_unique_id: 'MIEUR00001',
  submitted_at: new Date(2026, 9, 24, 15, 40).toISOString(),
  // 👇 Fallback add kiya hai
  amount: ['50.00', '100.00', '150.00'][i % 3] || '50.00',
  proof_url: '#',
  status: i % 3 === 0 ? 'rejected' : 'accepted',
  reject_reason: i % 3 === 0 ? 'Your payment.' : null,
  reviewed_on: new Date(2026, 9, 24, 16, 0).toISOString(),
  // 👇 Fallback add kiya hai
  reviewed_by: ['Admin', 'User', 'Manger'][i % 3] || 'Admin',
}));