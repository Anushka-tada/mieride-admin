export interface WeeklyPayout {
  id: number;
  driver_id: number;
  driver_unique_id: string | null;
  driver_name: string;
  country_code: string;
  contact: string;
  payable_amount: string;
  wallet_balance: string;
  period_start: string;
  period_end: string;
  period: string;
  captured_at: string;
  has_bank_account: boolean;
  bank_last4: string | null;
}

export interface WeeklyPayoutResponse {
  data: WeeklyPayout[];
  meta: {
    page: number;
    perPage: number;
    total: number;
    summary: {
      total_payout_amount: string;
    };
  };
}