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


export interface DriverAccountInfo {
  driver_id: number;
  driver_name: string;
  driver_unique_id: string;
  account_holder: string;
  institution_number: string;
  transit_number: string;
  account_number: string;
  bank_name: string;
  updated_at: string;
}

export interface AccountInfoResponse {
  message: string;
  status: string;
  statusCode: string;
  data: DriverAccountInfo;
}

export interface PayPayoutResponse {
  message: string;
  status: string;
  statusCode: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any; 
}