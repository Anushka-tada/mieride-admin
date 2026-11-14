import { useQuery, queryOptions } from '@tanstack/react-query';
import { http } from '@/apis/client';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';

interface ProvinceRow {
  id: number;
  name: string;
}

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
    <Select value={value || undefined} onValueChange={(next) => onChange(next === ALL ? '' : next)}>
      <SelectTrigger aria-label="Region" className="h-8.75 w-[200px]">
        <SelectValue placeholder="User Region" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL}>All</SelectItem>
        {(provinces.data ?? []).map((province) => (
          <SelectItem key={province.id} value={province.name}>
            {province.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}