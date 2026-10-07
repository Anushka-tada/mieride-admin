// src/components/operation/pricing-model/hooks/use-pricing-model.ts
import { queryOptions, useMutation, useQueryClient } from '@tanstack/react-query';

import { fetchPricingModel, updatePricingModel } from '../apis/pricing-model.api';
import {
  PRICING_MODEL_QUERY_KEYS,
  PRICING_MODEL_STALE_TIME,
} from '../config/pricing-model.config';
import type { PricingModelUpdate } from '@/types/pricing-model.types';

export function pricingModelQuery() {
  return queryOptions({
    queryKey: PRICING_MODEL_QUERY_KEYS.detail(),
    queryFn: ({ signal }) => fetchPricingModel(signal),
    staleTime: PRICING_MODEL_STALE_TIME,
  });
}

export function useUpdatePricingModel() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ payload, version }: { payload: PricingModelUpdate; version: string }) =>
      updatePricingModel(payload, version),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: PRICING_MODEL_QUERY_KEYS.all });
    },
  });
}