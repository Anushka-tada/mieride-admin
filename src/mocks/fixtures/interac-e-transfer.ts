import type { InteracRequest } from '@/types/interac-e-transfer.types';

// Ek array banaya jisme chaaro statuses hain
const elayaStatuses = ['matched', 'partial', 'mismatch', 'unverified'] as const;

export const INTERAC_REQUESTS_FIXTURE: InteracRequest[] = Array.from({ length: 9 }).map((_, i) => ({
  id: String(i + 1), 
  request_id: `REQ-0000${i + 5}`,
  user_name: 'John Doe',
  user_unique_id: 'MIEUR00001',
  submitted_at: new Date(2026, 9, 24, 15, 40).toISOString(),
  amount: ['50.00', '100.00', '150.00'][i % 3] || '50.00',
  proof_url: '#',
  status: 'pending',
  reviewed_at: null,
  reviewed_by: null,
  reject_reason: null,
  // Naya field add kiya (i % 4 se har row me alag status aayega)
  elaya_check_status: elayaStatuses[i % 4], 
}));

export const INTERAC_HISTORY_FIXTURE: InteracRequest[] = Array.from({ length: 10 }).map((_, i) => ({
  id: String(i + 1), 
  request_id: `REQ-0000${i + 5}`,
  user_name: 'John Doe',
  user_unique_id: 'MIEUR00001',
  submitted_at: new Date(2026, 9, 24, 15, 40).toISOString(),
  amount: ['50.00', '100.00', '150.00'][i % 3] || '50.00',
  proof_url: '#',
  status: i % 3 === 0 ? 'rejected' : 'approved', 
  reject_reason: i % 3 === 0 ? 'Your payment.' : null,
  reviewed_at: new Date(2026, 9, 24, 16, 0).toISOString(), 
  reviewed_by: ['Admin', 'User', 'Manger'][i % 3] || 'Admin',
  // History me bhi add kar sakte hain agar wahan bhi column aayega
  elaya_check_status: elayaStatuses[i % 4], 
}));