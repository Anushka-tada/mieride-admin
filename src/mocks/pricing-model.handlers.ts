// src/mocks/pricing-model.handlers.ts
import { http, HttpResponse } from 'msw';

import {
  INITIAL_PRICING_MODEL_VERSION,
  PRICING_MODEL_FIXTURE,
} from './fixtures/pricing-model';
import { apiUrl } from './utils';

let model = structuredClone(PRICING_MODEL_FIXTURE);
let version = INITIAL_PRICING_MODEL_VERSION;

interface PatchBody {
  by_ride_type: Array<{ key: string; values: Record<string, string> }>;
  shared_rules: Array<{ key: string; values: Record<string, string> }>;
}

export const pricingModelHandlers = [
  http.get(apiUrl('/admin/pricing'), () => {
    return HttpResponse.json({ data: model, meta: { version } });
  }),

  http.patch(apiUrl('/admin/pricing'), async ({ request }) => {
    const ifMatch = request.headers.get('If-Match');

    if (ifMatch !== version) {
      return HttpResponse.json(
        {
          error: {
            code: 'STALE_VERSION',
            message: 'Another admin saved changes since this page loaded.',
          },
        },
        { status: 409 },
      );
    }

    const body = (await request.json()) as PatchBody;

    model = {
      ...model,
      by_ride_type: model.by_ride_type.map((row) => {
        const incoming = body.by_ride_type.find((r) => r.key === row.key);
        if (!incoming) return row;
        return { ...row, values: { ...row.values, ...incoming.values } };
      }),
      shared_rules: model.shared_rules.map((row) => {
        const incoming = body.shared_rules.find((r) => r.key === row.key);
        if (!incoming) return row;
        return { ...row, values: { ...row.values, ...incoming.values } };
      }),
    };

    version = String(Number(version) + 1);

    return HttpResponse.json({ data: model, meta: { version } });
  }),
];

export function resetPricingModelMocks() {
  model = structuredClone(PRICING_MODEL_FIXTURE);
  version = INITIAL_PRICING_MODEL_VERSION;
}