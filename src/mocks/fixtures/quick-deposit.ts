import type { RawQuickDepositResponse } from '@/types/quick-deposit.types';

export const QUICK_DEPOSITS_FIXTURE: RawQuickDepositResponse = {
  message: "Fund list retrieved successfully",
  status: "success",
  statusCode: 200,
  total: "4739.14",
  today_total: "0.00",
  monthly_total: "122.00",
  total_records: 128,
  total_pages: 13,
  current_page: 1,
  per_page: 10,
  has_more_pages: true,
  data: Array.from({ length: 10 }).map((_, i) => ({
    id: 451 - i,
    user_id: 161,
    amount: "100.00",
    source: i % 2 === 0 ? "Card" : "Apple pay",
    transaction_id: `pi_3UPj40AA5ggPXqX10Xt83rx${i}`,
    status: "1",
    created_at: "2026-10-12T13:15:26.000000Z",
    user: {
      unique_id: "MIEUR1161",
      first_name: "Priyanshu",
      last_name: "New",
      country_code: "91",
      contact: "9060911045",
    }
  }))
};