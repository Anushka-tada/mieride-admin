// src/components/bookings/apis/drivers.api.ts
//
// The Assign Driver screen's driver list.
//
// It reads the PORTED driver search, not a dispatch endpoint. `GET /admin/ride-routes/:id/assignment`
// returns `drivers: []` — the match, proximity and preference columns the design asks for do not
// exist yet (BACKEND-NOTES.md). This gives the desk a real list to assign from in the meantime.
import { http, type ApiEnvelope } from '@/apis/client';

export interface DriverOption {
  id: number;
  name: string;
  unique_id: string | null;
  image: string | null;
  vehicle_no: string | null;
  vehicle_name: string | null;
  /** `drivers.vehicle_size`, as stored: "4", "4-Seater" or whatever the desk typed. */
  vehicle_size: string | null;
  city: string | null;
}

interface DriverSearchResponse {
  data: Record<string, unknown>[];
  total_records?: number;
  total_pages?: number;
  current_page?: number;
}

const text = (row: Record<string, unknown>, key: string): string | null => {
  const value = row[key];
  return typeof value === 'string' && value.trim() !== '' ? value : null;
};

export interface DriverPage {
  drivers: DriverOption[];
  page: number;
  lastPage: number;
  total: number;
}

export async function searchDrivers(
  params: { page: number; q: string },
  signal?: AbortSignal,
): Promise<DriverPage> {
  const { data } = await http.post<ApiEnvelope<unknown> & DriverSearchResponse>(
    '/admin/drivers/search',
    {
      page_no: params.page,
      per_page: 15,
      // Only drivers the desk has approved can be handed a route.
      status: 'approved',
      ...(params.q ? { search_key: params.q } : {}),
    },
    { signal },
  );

  return {
    drivers: (data.data ?? []).map((row) => ({
      id: Number(row['id']),
      name: [text(row, 'first_name'), text(row, 'last_name')].filter(Boolean).join(' ') || '--',
      unique_id: text(row, 'unique_id'),
      image: text(row, 'image'),
      vehicle_no: text(row, 'vehicle_no'),
      vehicle_name: text(row, 'vehicle_name'),
      vehicle_size: text(row, 'vehicle_size'),
      city: text(row, 'driver_city'),
    })),
      page: Number(data.current_page) || params.page, 
    lastPage: Math.max(1, Number(data.total_pages) || 1), 
    total: Number(data.total_records) || 0,
  };
}
