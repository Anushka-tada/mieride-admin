// import { useQuery, queryOptions } from '@tanstack/react-query';
// import { http } from '@/apis/client';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';

// interface ProvinceRow {
//   id: number;
//   name: string;
// }

// function provincesQuery() {
//   return queryOptions({
//     queryKey: ['provinces', 'options'] as const,
//     queryFn: async ({ signal }) => {
//       const { data } = await http.get<{ data: ProvinceRow[] }>('/admin/provinces', { signal });
//       return data.data;
//     },
//     staleTime: 5 * 60_000,
//   });
// }

// interface RegionSelectProps {
//   value: string;
//   onChange: (region: string) => void;
// }

// export function RegionSelect({ value, onChange }: RegionSelectProps) {
//   const provinces = useQuery(provincesQuery());
//   const ALL = '__all__';

//   return (
//     <Select value={value || undefined} onValueChange={(next) => onChange(next === ALL ? '' : next)}>
//       <SelectTrigger aria-label="Region" className="h-8.75 w-[200px]">
//         <SelectValue placeholder="User Region" />
//       </SelectTrigger>
//       <SelectContent>
//         <SelectItem value={ALL}>All</SelectItem>
//         {(provinces.data ?? []).map((province) => (
//           <SelectItem key={province.id} value={province.name}>
//             {province.name}
//           </SelectItem>
//         ))}
//       </SelectContent>
//     </Select>
//   );
// }

/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from 'react';
import { useQuery, queryOptions } from '@tanstack/react-query';
import { http } from '@/apis/client';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';

const ALL_REGIONS = '__all__';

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
  const [isAllSelected, setIsAllSelected] = useState(false);

  useEffect(() => {
    if (value) {
      setIsAllSelected(false);
    }
  }, [value]);

  const selectValue = value ? value : isAllSelected ? ALL_REGIONS : '';

  const handleValueChange = (next: string) => {
    if (next === ALL_REGIONS) {
      setIsAllSelected(true);
      onChange('');
    } else {
      setIsAllSelected(false);
      onChange(next);
    }
  };

  return (
    <Select key={selectValue} value={selectValue} onValueChange={handleValueChange}>
      <SelectTrigger aria-label="Region" className="h-8.75 w-[200px]">
        <SelectValue placeholder="User Region">
          {!value && isAllSelected ? 'All' : undefined}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL_REGIONS}>All</SelectItem>
        {(provinces.data ?? []).map((province) => (
          <SelectItem key={province.id} value={province.name}>
            {province.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}