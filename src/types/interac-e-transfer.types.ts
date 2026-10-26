export type PaymentStatus = 'pending' | 'accepted' | 'rejected';

export interface InteracRequest {
  id: number;
  request_id: string;
  user_name: string;
  user_unique_id: string;
  submitted_at: string; 
  amount: string;
  proof_url: string;
  status: PaymentStatus;
  reject_reason?: string | null;
  reviewed_on?: string | null;
  reviewed_by?: string | null;
}