

// import { useState } from 'react';
// import { useQuery, queryOptions } from '@tanstack/react-query';
// import { http, type ApiEnvelope } from '@/apis/client';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';
// import type { RideItem } from '@/types/ride-categories.types';

// const ALL_RIDE_TYPES = '__all__';

// function rideTypesQuery() {
//   return queryOptions({
//     queryKey: ['ride-types', 'options'] as const,
//     queryFn: async ({ signal }) => {
//       const { data: body } = await http.get<ApiEnvelope<RideItem[]>>(
//         '/admin/rides',
//         { signal },
//       );
//       return body.data;
//     },
//     staleTime: 5 * 60_000,
//   });
// }

// interface RideTypeSelectProps {
//   value: string;
//   onChange: (rideType: string) => void;
// }

// export function RideTypeSelect({ value, onChange }: RideTypeSelectProps) {
//   const rideTypes = useQuery(rideTypesQuery());
//   const [isAllSelected, setIsAllSelected] = useState(false);

//   const selectValue = value
//     ? value
//     : isAllSelected
//       ? ALL_RIDE_TYPES
//       : undefined;

//   const handleValueChange = (next: string) => {
//     if (next === ALL_RIDE_TYPES) {
//       setIsAllSelected(true);
//       onChange('');
//     } else {
//       setIsAllSelected(false);
//       onChange(next);
//     }
//   };

//   return (
//     <Select value={selectValue} onValueChange={handleValueChange}>
//       <SelectTrigger aria-label="Ride Type" className="h-8.75 w-[150px]">
//         <SelectValue placeholder="Ride Type" />
//       </SelectTrigger>
//       <SelectContent>
//         <SelectItem value={ALL_RIDE_TYPES}>All</SelectItem>
//         {(rideTypes.data ?? []).map((rideType) => (
//           <SelectItem key={rideType.id} value={rideType.name}>
//             {rideType.name}
//           </SelectItem>
//         ))}
//       </SelectContent>
//     </Select>
//   );
// }

import { useMemo, useState } from 'react';
import { useQuery, queryOptions } from '@tanstack/react-query';
import { http, type ApiEnvelope } from '@/apis/client';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';
import type { RideItem } from '@/types/ride-categories.types';

const ALL_RIDE_TYPES = '__all__';

function rideTypesQuery() {
  return queryOptions({
    queryKey: ['ride-types', 'options'] as const,
    queryFn: async ({ signal }) => {
      const { data: body } = await http.get<ApiEnvelope<RideItem[]>>(
        '/admin/rides',
        { signal },
      );
      return body.data;
    },
    staleTime: 5 * 60_000,
  });
}

interface RideTypeSelectProps {
  value: string;
  onChange: (rideType: string) => void;
}

export function RideTypeSelect({ value, onChange }: RideTypeSelectProps) {
  const rideTypes = useQuery(rideTypesQuery());
  const [isAllSelected, setIsAllSelected] = useState(false);

  // Deduplicate by name (seats ignore karo)
  const uniqueRideTypes = useMemo(() => {
    const seen = new Map<string, RideItem>();
    for (const rt of rideTypes.data ?? []) {
      if (!seen.has(rt.name)) seen.set(rt.name, rt);
    }
    return Array.from(seen.values());
  }, [rideTypes.data]);

  const selectValue = value
    ? value
    : isAllSelected
      ? ALL_RIDE_TYPES
      : undefined;

  const handleValueChange = (next: string) => {
    if (next === ALL_RIDE_TYPES) {
      setIsAllSelected(true);
      onChange('');
    } else {
      setIsAllSelected(false);
      onChange(next);
    }
  };

  return (
    <Select value={selectValue} onValueChange={handleValueChange}>
      <SelectTrigger aria-label="Ride Type" className="h-8.75 w-[150px]">
        <SelectValue placeholder="Ride Type" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL_RIDE_TYPES}>All</SelectItem>
        {uniqueRideTypes.map((rideType) => (
          <SelectItem key={rideType.name} value={rideType.name}>
            {rideType.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}