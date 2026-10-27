export type RawDepositStatus = 0 | 1 | -1 | "0" | "1" | "-1";

export interface RawQuickDeposit {
  id: number;
  user_id: number;
  amount: string;
  source: string;
  transaction_id: string;
  status: RawDepositStatus;
  created_at: string;
  user: {
    unique_id: string;
    first_name: string;
    last_name: string;
    country_code: string;
    contact: string;
  };
}

// 👇 Exact match with the provided JSON response
export interface RawQuickDepositResponse {
  message: string;
  status: string;
  statusCode: number;
  total: string;          // Total Amount string
  today_total: string;
  monthly_total: string;
  total_records: number;  // Total records count
  total_pages: number;    // Last page
  current_page: number;
  per_page: number;
  has_more_pages: boolean;
  data: RawQuickDeposit[];
}

// Frontend Types
export type DepositStatus = 'accepted' | 'rejected' | 'pending';

export interface QuickDeposit {
  id: string;
  user_id: string;
  user_name: string;
  date_time: string;
  country_code: string; 
  contact: string; 
  amount: string;
  payment_method: string;
  transaction_id: string;
  status: DepositStatus;
}

export interface QuickDepositResponse {
  items: QuickDeposit[];
  page: number;
  perPage: number;
  total: number;
  lastPage: number;
  totals: {
    total: string;
    today: string;
    monthly: string;
  };
}