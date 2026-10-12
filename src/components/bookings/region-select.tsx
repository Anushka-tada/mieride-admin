// src/components/bookings/region-select.tsx
import { useQuery, queryOptions } from '@tanstack/react-query';

import { http } from '@/apis/client';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';

interface ProvinceRow {
  id: number;
  name: string;
}

/**
 * The region filter is a PROVINCE NAME, matched on the route's from-city.
 *
 * Not the old `UserRegionSelect`, which offers two hardcoded slugs (`ontario`, `thunder_bay`).
 * The new dispatch matches `cities.province.name` exactly, so a slug finds nothing and the tab
 * would quietly come back empty — the worst kind of broken filter, because it looks like "no
 * results" rather than a bug. Thunder Bay is a city, not a province, so it was never a region
 * the new backend could match at all.
 */
function provincesQuery() {
  return queryOptions({
    queryKey: ['provinces', 'options'] as const,
    queryFn: async ({ signal }) => {
      const { data } = await http.get<{ data: ProvinceRow[] }>('/admin/provinces', { signal });
      return data.data;
    },
    staleTime: 5 * 60_000,
  });
}

interface RegionSelectProps {
  value: string;
  onChange: (region: string) => void;
}

export function RegionSelect({ value, onChange }: RegionSelectProps) {
  const provinces = useQuery(provincesQuery());
  const ALL = '__all__';

  return (
    <Select value={value || ALL} onValueChange={(next) => onChange(next === ALL ? '' : next)}>
      <SelectTrigger aria-label="Region" className="h-8.75 w-58">
        <SelectValue placeholder="User Region" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL}>All regions</SelectItem>
        {(provinces.data ?? []).map((province) => (
          <SelectItem key={province.id} value={province.name}>
            {province.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
