export type PaymentStatus = 'pending' | 'approved' | 'rejected' | 'succeeded' | 'failed';

// Backend se aane wala raw data (New Flow Envelope)
export interface RawInteracRequest {
  id: number;
  rider_name: string | null;
  rider_unique_id: string | null;
  requested_at: string;
  amount: string;
  receipt_url: string | null;
  state: PaymentStatus;
  reviewed_at: string | null;
  reviewed_by_name: string | null;
  review_note: string | null;
  elaya_check_status?: string | null;
}

export interface RawInteracResponse {
  data: {
    items: RawInteracRequest[];
    total: number;
    page: number;
    limit: number;
  };
}

// Frontend Types
export interface InteracRequest {
  id: string;
  request_id: string;
  user_name: string;
  user_unique_id: string;
  submitted_at: string;
  amount: string;
  proof_url: string | null;
  status: PaymentStatus;
  reviewed_at: string | null;
  reviewed_by: string | null;
  reject_reason: string | null;
  elaya_check_status?: string | null;
}

export interface InteracResponse {
  items: InteracRequest[];
  page: number;
  perPage: number;
  total: number;
  lastPage: number;
}