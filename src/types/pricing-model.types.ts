// src/types/pricing-model.types.ts

export interface PricingColumn {
  id: string;
  label: string;
   isShared: boolean
}

export type PricingRowKind = 'rate' | 'money' | 'count' | 'percent';

export interface PricingRow {
  key: string;
  label: string;
  unit: string;
  kind: PricingRowKind;
  /** Column id → value. Mixed types: string for money/rate, number for count. */
  values: Record<string, string | number | null>;
}

export interface PricingModel {
  rides: PricingColumn[];
  byRideType: PricingRow[];
  sharedRules: PricingRow[];
  version: string;
}

export interface PricingModelUpdate {
  by_ride_type: Array<{ key: string; values: Record<string, string | number> }>;
  shared_rules: Array<{ key: string; values: Record<string, string | number> }>;
}