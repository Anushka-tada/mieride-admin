// src/mocks/service-areas.handlers.ts
import { http, HttpResponse } from 'msw';

import type {
  CityRoute,
  CityRoutePayload,
  Corridor,
  CorridorPayload,
  Province,
  ProvincePayload,
} from '@/types/service-areas.types';

import {
  CITIES_FIXTURE,
  CITY_ROUTES_FIXTURE,
  CORRIDORS_FIXTURE,
  PRICING_MODELS_FIXTURE,
  PROVINCES_FIXTURE,
} from './fixtures/service-areas';
import { apiUrl } from './utils';

let provinces: Province[] = [...PROVINCES_FIXTURE];
let corridors: Corridor[] = [...CORRIDORS_FIXTURE];
let cityRoutes: CityRoute[] = [...CITY_ROUTES_FIXTURE];

function provinceNameForId(id?: number): string {
  return PROVINCES_FIXTURE.find((p) => p.id === id)?.name ?? 'Ontario';
}

export const serviceAreaHandlers = [
  // ─────────────────────────── Provinces ───────────────────────────

  http.get(apiUrl('/admin/provinces'), ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page') ?? 1);
    const perPage = Number(url.searchParams.get('per_page') ?? 10);
    const q = (url.searchParams.get('q') ?? '').toLowerCase().trim();

    const filtered = q
      ? provinces.filter((p) => p.name.toLowerCase().includes(q))
      : provinces;

    const total = filtered.length;
    const lastPage = Math.max(Math.ceil(total / perPage), 1);
    const slice = filtered.slice((page - 1) * perPage, page * perPage);

    return HttpResponse.json({
      message: 'Provinces retrieved successfully',
      status: 'success',
      statusCode: '200',
      current_page: page,
      per_page: perPage,
      total,
      last_page: lastPage,
      has_more_pages: page < lastPage,
      data: slice,
    });
  }),

  http.post(apiUrl('/admin/provinces'), async ({ request }) => {
    const payload = (await request.json()) as ProvincePayload;
    const newProvince: Province = {
      id: Math.max(0, ...provinces.map((p) => p.id)) + 1,
      name: payload.name,
      hst_percent: Number(payload.hst_percent).toFixed(7),
    };
    provinces = [...provinces, newProvince];
    return HttpResponse.json(
      {
        message: 'Province created',
        status: 'success',
        statusCode: '201',
        data: newProvince,
      },
      { status: 201 },
    );
  }),

  http.patch(apiUrl('/admin/provinces'), async ({ request }) => {
    const payload = (await request.json()) as { id: number; hst_percent: string };
    const idx = provinces.findIndex((p) => p.id === payload.id);
    if (idx === -1) {
      return HttpResponse.json(
        { error: { code: 'NOT_FOUND', message: 'Province not found.' } },
        { status: 404 },
      );
    }
    const updated: Province = {
      ...provinces[idx]!,
      hst_percent: Number(payload.hst_percent).toFixed(7),
    };
    provinces = provinces.map((p) => (p.id === payload.id ? updated : p));
    return HttpResponse.json({
      message: 'Province updated',
      status: 'success',
      statusCode: '200',
      data: updated,
    });
  }),

  http.delete(apiUrl('/admin/provinces/:id'), ({ params }) => {
    const id = Number(params.id);
    const province = provinces.find((p) => p.id === id);

    if (!province) {
      return HttpResponse.json(
        { error: { code: 'NOT_FOUND', message: 'Province not found.' } },
        { status: 404 },
      );
    }

    const usedByCorridor = corridors.some((c) => c.province === province.name);
    const usedByCityRoute = cityRoutes.some((r) => r.province === province.name);

    if (usedByCorridor || usedByCityRoute) {
      return HttpResponse.json(
        {
          error: {
            code: 'RESOURCE_IN_USE',
            message: 'Cannot delete — province is still referenced.',
          },
        },
        { status: 409 },
      );
    }

    provinces = provinces.filter((p) => p.id !== id);
    return new HttpResponse(null, { status: 204 });
  }),

  // ─────────────────────────── Cities search ───────────────────────────

  http.get(apiUrl('/admin/cities'), ({ request }) => {
    const url = new URL(request.url);
    const q = (url.searchParams.get('q') ?? '').toLowerCase().trim();
    const limit = Number(url.searchParams.get('limit') ?? 50);

    const filtered = q
      ? CITIES_FIXTURE.filter((c) => c.name.toLowerCase().includes(q))
      : CITIES_FIXTURE;

    return HttpResponse.json({
      message: 'Cities retrieved',
      status: 'success',
      statusCode: '200',
      data: filtered.slice(0, limit),
      meta: {
        page: 1,
        perPage: filtered.length,
        total: filtered.length,
      },
    });
  }),

  // ─────────────────────────── Pricing models list ───────────────────────────

  http.get(apiUrl('/admin/pricing-models'), () => {
    return HttpResponse.json({
      message: 'Pricing models retrieved',
      status: 'success',
      statusCode: '200',
      data: PRICING_MODELS_FIXTURE,
    });
  }),

  // ─────────────────────────── Corridors ───────────────────────────

  http.get(apiUrl('/admin/corridors'), ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page') ?? 1);
    const perPage = Number(url.searchParams.get('per_page') ?? 10);
    const q = (url.searchParams.get('q') ?? '').toLowerCase().trim();
    const province = url.searchParams.get('province');

    let filtered = corridors;
    if (province && province !== 'all') {
      filtered = filtered.filter((c) => c.province === province);
    }
    if (q) {
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.cities.some((city) => city.name.toLowerCase().includes(q)),
      );
    }

    const total = filtered.length;
    const slice = filtered.slice((page - 1) * perPage, page * perPage);
    const allTotal = corridors.length;

    return HttpResponse.json({
      data: slice,
      meta: {
        page,
        perPage,
        total,
        summary: {
          total_all: allTotal,
          provinces: [
            {
              province: 'Ontario',
              count: corridors.filter((c) => c.province === 'Ontario').length,
            },
            {
              province: 'British Columbia',
              count: corridors.filter((c) => c.province === 'British Columbia').length,
            },
            {
              province: 'Nova Scotia',
              count: corridors.filter((c) => c.province === 'Nova Scotia').length,
            },
          ],
        },
      },
    });
  }),

  http.post(apiUrl('/admin/corridors'), async ({ request }) => {
    const payload = (await request.json()) as CorridorPayload;
    const model = PRICING_MODELS_FIXTURE.find((m) => m.id === payload.pricing_model_id);

    const newCorridor: Corridor = {
      id: Math.max(0, ...corridors.map((c) => c.id)) + 1,
      code: `CRD-${String(Math.floor(Math.random() * 9000) + 1000)}`,
      name: payload.name,
      province: payload.province,
      pricing_model_id: payload.pricing_model_id,
      pricing_model: model?.name ?? 'Unknown',
      direction: payload.direction,
      cities: payload.city_ids.map((item, idx) => {
        if (typeof item === 'number') {
          const city = CITIES_FIXTURE.find((c) => c.id === item);
          return {
            id: item,
            name: city?.name ?? 'Unknown',
            province: provinceNameForId(city?.province_id),
            position: idx,
          };
        }
        return {
          id: Math.floor(Math.random() * 1_000_000) + 1000,
          name: item.name,
          province: item.province,
          position: idx,
        };
      }),
      ride_frequency_minutes: payload.ride_frequency_minutes,
      status: 'active',
    };

    corridors = [...corridors, newCorridor];

    return HttpResponse.json(
      {
        message: 'Corridor created',
        status: 'success',
        statusCode: '201',
        data: newCorridor,
      },
      { status: 201 },
    );
  }),

  http.patch(apiUrl('/admin/corridors/:id'), async ({ params, request }) => {
    const id = Number(params.id);
    const payload = (await request.json()) as CorridorPayload;

    const index = corridors.findIndex((c) => c.id === id);
    if (index === -1) {
      return HttpResponse.json(
        { error: { code: 'NOT_FOUND', message: 'Corridor not found.' } },
        { status: 404 },
      );
    }

    const model = PRICING_MODELS_FIXTURE.find((m) => m.id === payload.pricing_model_id);

    const updated: Corridor = {
      ...corridors[index]!,
      name: payload.name,
      province: payload.province,
      pricing_model_id: payload.pricing_model_id,
      pricing_model: model?.name ?? corridors[index]!.pricing_model,
      direction: payload.direction,
      cities: payload.city_ids.map((item, pos) => {
        if (typeof item === 'number') {
          const city = CITIES_FIXTURE.find((c) => c.id === item);
          return {
            id: item,
            name: city?.name ?? 'Unknown',
            province: provinceNameForId(city?.province_id),
            position: pos,
          };
        }
        return {
          id: Math.floor(Math.random() * 1_000_000) + 1000,
          name: item.name,
          province: item.province,
          position: pos,
        };
      }),
      ride_frequency_minutes: payload.ride_frequency_minutes,
    };

    corridors = corridors.map((c) => (c.id === id ? updated : c));

    return HttpResponse.json({
      message: 'Corridor updated',
      status: 'success',
      statusCode: '200',
      data: updated,
    });
  }),

  http.patch(apiUrl('/admin/corridors/:id/status'), async ({ params, request }) => {
    const id = Number(params.id);
    const body = (await request.json()) as { status: 'active' | 'maintenance' };

    const idx = corridors.findIndex((c) => c.id === id);
    if (idx === -1) {
      return HttpResponse.json(
        { error: { code: 'NOT_FOUND', message: 'Corridor not found.' } },
        { status: 404 },
      );
    }

    const updated: Corridor = {
      ...corridors[idx]!,
      status: body.status,
      display_status: body.status,
    };
    corridors = corridors.map((c) => (c.id === id ? updated : c));

    return HttpResponse.json({
      message: 'Corridor status updated',
      status: 'success',
      statusCode: '200',
      data: updated,
    });
  }),

  http.delete(apiUrl('/admin/corridors/:id'), ({ params }) => {
    const id = Number(params.id);
    corridors = corridors.filter((c) => c.id !== id);
    return new HttpResponse(null, { status: 204 });
  }),

  // ─────────────────────────── City Routes ───────────────────────────

  http.get(apiUrl('/admin/city-routes'), ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page') ?? 1);
    const perPage = Number(url.searchParams.get('per_page') ?? 10);
    const q = (url.searchParams.get('q') ?? '').toLowerCase().trim();
    const province = url.searchParams.get('province');

    let filtered = cityRoutes;
    if (province && province !== 'all') {
      filtered = filtered.filter((r) => r.province === province);
    }
    if (q) {
      filtered = filtered.filter(
        (r) =>
          r.city.toLowerCase().includes(q) ||
          r.pricing_model.toLowerCase().includes(q),
      );
    }

    const total = filtered.length;
    const slice = filtered.slice((page - 1) * perPage, page * perPage);

    const allTotal = cityRoutes.length;

    return HttpResponse.json({
      data: slice,
      meta: {
        page,
        perPage,
        total,
        summary: {
          total_all: allTotal,
          provinces: [
            {
              province: 'Ontario',
              count: cityRoutes.filter((r) => r.province === 'Ontario').length,
            },
            {
              province: 'British Columbia',
              count: cityRoutes.filter((r) => r.province === 'British Columbia').length,
            },
            {
              province: 'Nova Scotia',
              count: cityRoutes.filter((r) => r.province === 'Nova Scotia').length,
            },
          ],
        },
      },
    });
  }),

  http.post(apiUrl('/admin/city-routes'), async ({ request }) => {
    const payload = (await request.json()) as CityRoutePayload;
    const city = CITIES_FIXTURE.find((c) => c.id === payload.city_id);
    const model = PRICING_MODELS_FIXTURE.find((m) => m.id === payload.pricing_model_id);

    const time_option =
      payload.pickup_at && payload.dropoff_by
        ? 'both'
        : payload.pickup_at
          ? 'pickup_at'
          : 'dropoff_by';

    const newRoute: CityRoute = {
      id: Math.max(0, ...cityRoutes.map((r) => r.id)) + 1,
      city_id: payload.city_id,
      city: city?.name ?? 'Unknown',
      province: provinceNameForId(city?.province_id),
      pricing_model_id: payload.pricing_model_id,
      pricing_model: model?.name ?? 'Unknown',
      ride_frequency_minutes: payload.ride_frequency_minutes,
      time_option,
      pickup_at: payload.pickup_at,
      dropoff_by: payload.dropoff_by,
      status: 'active',
      corridor_id: null,
    };

    cityRoutes = [...cityRoutes, newRoute];

    return HttpResponse.json(
      {
        message: 'City route created',
        status: 'success',
        statusCode: '201',
        data: newRoute,
      },
      { status: 201 },
    );
  }),

  http.patch(apiUrl('/admin/city-routes/:id/status'), async ({ params, request }) => {
    const id = Number(params.id);
    const body = (await request.json()) as { status: 'active' | 'maintenance' };

    const idx = cityRoutes.findIndex((r) => r.id === id);
    if (idx === -1) {
      return HttpResponse.json(
        { error: { code: 'NOT_FOUND', message: 'City route not found.' } },
        { status: 404 },
      );
    }

    const updated: CityRoute = {
      ...cityRoutes[idx]!,
      status: body.status,
    };
    cityRoutes = cityRoutes.map((r) => (r.id === id ? updated : r));

    return HttpResponse.json({
      message: 'City route status updated',
      status: 'success',
      statusCode: '200',
      data: updated,
    });
  }),

  http.patch(apiUrl('/admin/city-routes/:id'), async ({ params, request }) => {
    const id = Number(params.id);
    const payload = (await request.json()) as CityRoutePayload;

    const idx = cityRoutes.findIndex((r) => r.id === id);
    if (idx === -1) {
      return HttpResponse.json(
        { error: { code: 'NOT_FOUND', message: 'City route not found.' } },
        { status: 404 },
      );
    }

    const city = CITIES_FIXTURE.find((c) => c.id === payload.city_id);
    const model = PRICING_MODELS_FIXTURE.find((m) => m.id === payload.pricing_model_id);

    const time_option =
      payload.pickup_at && payload.dropoff_by
        ? 'both'
        : payload.pickup_at
          ? 'pickup_at'
          : 'dropoff_by';

    const updated: CityRoute = {
      ...cityRoutes[idx]!,
      city_id: payload.city_id,
      city: city?.name ?? cityRoutes[idx]!.city,
      province: city ? provinceNameForId(city.province_id) : cityRoutes[idx]!.province,
      pricing_model_id: payload.pricing_model_id,
      pricing_model: model?.name ?? cityRoutes[idx]!.pricing_model,
      ride_frequency_minutes: payload.ride_frequency_minutes,
      time_option,
      pickup_at: payload.pickup_at,
      dropoff_by: payload.dropoff_by,
    };

    cityRoutes = cityRoutes.map((r) => (r.id === id ? updated : r));

    return HttpResponse.json({
      message: 'City route updated',
      status: 'success',
      statusCode: '200',
      data: updated,
    });
  }),

  http.delete(apiUrl('/admin/city-routes/:id'), ({ params }) => {
    const id = Number(params.id);
    cityRoutes = cityRoutes.filter((r) => r.id !== id);
    return new HttpResponse(null, { status: 204 });
  }),
];

export function resetServiceAreaMocks() {
  provinces = [...PROVINCES_FIXTURE];
  corridors = [...CORRIDORS_FIXTURE];
  cityRoutes = [...CITY_ROUTES_FIXTURE];
}