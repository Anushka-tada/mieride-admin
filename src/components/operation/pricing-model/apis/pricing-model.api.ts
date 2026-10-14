// src/components/operation/pricing-model/apis/pricing-model.api.ts
import { http } from '@/apis/client';
import type {
  PricingColumn,
  PricingModel,
  PricingModelUpdate,
  PricingRow,
  PricingRowKind,
} from '@/types/pricing-model.types';

interface ApiRide {
  id: number;
  name: string;
  label: string;
  seats: number | null;
  is_shared: boolean;
}

interface ApiPricingRow {
  key: string;
  label: string;
  unit: string;
  kind: string;
  values: Record<string, string | number | null>;
}

interface ApiPricingResponse {
  data: {
    rides: ApiRide[];
    by_ride_type: ApiPricingRow[];
    shared_rules: ApiPricingRow[];
  };
  meta: {
    version: string;
  };
}

function mapRow(row: ApiPricingRow): PricingRow {
  return {
    key: row.key,
    label: row.label,
    unit: row.unit,
    kind: row.kind as PricingRowKind,
    values: row.values,
  };
}

function mapResponse(body: ApiPricingResponse): PricingModel {
  const rides: PricingColumn[] = body.data.rides.map((r) => ({
    id: String(r.id),
    label: r.label,
     isShared: r.is_shared,
  }));

  return {
    rides,
    byRideType: body.data.by_ride_type.map(mapRow),
    sharedRules: body.data.shared_rules.map(mapRow),
    version: body.meta.version,
  };
}

export async function fetchPricingModel(signal?: AbortSignal): Promise<PricingModel> {
  const { data: body } = await http.get<ApiPricingResponse>('/admin/pricing', { signal });
  return mapResponse(body);
}

export async function updatePricingModel(
  payload: PricingModelUpdate,
  version: string,
  signal?: AbortSignal,
): Promise<PricingModel> {
  const { data: body } = await http.patch<ApiPricingResponse>(
    '/admin/pricing',
    payload,
    {
      signal,
      headers: { 'If-Match': version },
    },
  );
  return mapResponse(body);
}