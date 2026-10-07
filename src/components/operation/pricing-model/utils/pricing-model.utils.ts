// src/components/operation/pricing-model/utils/pricing-model.utils.ts
import { DECIMALS_BY_KIND } from '../config/pricing-model.config';
import type { PricingRow } from '@/types/pricing-model.types';

/** Normalize any value to a string for comparison / editing. */
export function normalizeValue(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return '';
  return String(value);
}

/** Format a value for display — respects the row's kind. */
export function formatValue(row: PricingRow, value: string | number | null): string {
  if (value === null || value === '') return '';
  const num = Number(value);
  if (!Number.isFinite(num)) return String(value);
  const decimals = DECIMALS_BY_KIND[row.kind] ?? 2;
  return num.toFixed(decimals);
}

/** True if any cell differs from the original. */
export function hasChanges(
  original: PricingRow[],
  draft: Record<string, Record<string, string>>,
): boolean {
  for (const row of original) {
    const next = draft[row.key];
    if (!next) continue;
    for (const [columnId, value] of Object.entries(next)) {
      const orig = normalizeValue(row.values[columnId]);
      if (orig !== value) return true;
    }
  }
  return false;
}