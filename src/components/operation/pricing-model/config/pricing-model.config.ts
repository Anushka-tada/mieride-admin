// src/components/operation/pricing-model/config/pricing-model.config.ts

export const PRICING_MODEL_QUERY_KEYS = {
  all: ['pricing-model'] as const,
  detail: () => [...PRICING_MODEL_QUERY_KEYS.all, 'detail'] as const,
};

export const PRICING_MODEL_STALE_TIME = 5 * 60_000;

/** Decimal places for display per row kind. */
export const DECIMALS_BY_KIND: Record<string, number> = {
  rate: 2,
  money: 2,
  count: 0,
  percent: 0,
};

/** Input step per row kind. */
export const STEP_BY_KIND: Record<string, string> = {
  rate: '0.01',
  money: '0.01',
  count: '1',
  percent: '1',
};