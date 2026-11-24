/* eslint-disable react-hooks/set-state-in-effect */
// import { useQuery, queryOptions } from '@tanstack/react-query';
// import { http, type ApiEnvelope } from '@/apis/client';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';
// import type { RideItem } from '@/types/ride-categories.types';

// function rideCategoriesQuery() {
//   return queryOptions({
//     queryKey: ['ride-categories', 'options'] as const,
//     queryFn: async ({ signal }) => {
//       const { data: body } = await http.get<ApiEnvelope<RideItem[]>>(
//         '/admin/services',
//         { signal }
//       );
//       return body.data;
//     },
//     staleTime: 5 * 60_000,
//   });
// }

// interface CategorySelectProps {
//   value: string;
//   onChange: (category: string) => void;
// }

// export function CategorySelect({ value, onChange }: CategorySelectProps) {
//   const categories = useQuery(rideCategoriesQuery());
//   const ALL = '__all__';

//   return (
//     <Select value={value || undefined} onValueChange={(next) => onChange(next === ALL ? '' : next)}>
//       <SelectTrigger aria-label="Category" className="h-8.75 w-[150px]  ">
//         <SelectValue placeholder="Category" />
//       </SelectTrigger>
//       <SelectContent>
//         <SelectItem value={ALL}>All</SelectItem>
//         {(categories.data ?? []).map((category: RideItem) => (
//           <SelectItem key={category.id} value={category.name}>
//             {category.name}
//           </SelectItem>
//         ))}
//       </SelectContent>
//     </Select>
//   );
// }

import { useEffect, useState } from 'react';
import { useQuery, queryOptions } from '@tanstack/react-query';
import { http, type ApiEnvelope } from '@/apis/client';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';
import type { RideItem } from '@/types/ride-categories.types';

const ALL_CATEGORIES = '__all__';

function rideCategoriesQuery() {
  return queryOptions({
    queryKey: ['ride-categories', 'options'] as const,
    queryFn: async ({ signal }) => {
      const { data: body } = await http.get<ApiEnvelope<RideItem[]>>(
        '/admin/services',
        { signal }
      );
      return body.data;
    },
    staleTime: 5 * 60_000,
  });
}

interface CategorySelectProps {
  value: string;
  onChange: (category: string) => void;
}

export function CategorySelect({ value, onChange }: CategorySelectProps) {
  const categories = useQuery(rideCategoriesQuery());
  const [isAllSelected, setIsAllSelected] = useState(false);

  useEffect(() => {
    if (value) {
      setIsAllSelected(false);
    }
  }, [value]);

  const selectValue = value ? value : isAllSelected ? ALL_CATEGORIES : '';

  const handleValueChange = (next: string) => {
    if (next === ALL_CATEGORIES) {
      setIsAllSelected(true);
      onChange('');  
    } else {
      setIsAllSelected(false);
      onChange(next);
    }
  };

  return (
    <Select key={selectValue} value={selectValue} onValueChange={handleValueChange}>
      <SelectTrigger aria-label="Category" className="h-8.75 w-[150px]">
        <SelectValue placeholder="Category" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL_CATEGORIES}>All</SelectItem>
        {(categories.data ?? []).map((category: RideItem) => (
          <SelectItem key={category.id} value={category.name}>
            {category.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}