// src/types/driver-payouts.types.ts

export interface WeeklyPayout {
  id: string;
  driverId: string;
  driverName: string;
  date: string;
  time: string;
  contact: string;
  countryCode: string;
  walletBalance: string;
  payableAmount: string;
}

export interface WeeklyPayoutResponse {
  data: WeeklyPayout[];
  total_payout_amount: string;
  meta: {
    page: number;
    per_page: number;
    total: number;
    last_page: number;
  };
}