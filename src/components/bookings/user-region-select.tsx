// src/components/bookings/user-region-select.tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';

import type { UserRegion } from './bookings.types';
import { ALL_REGIONS, USER_REGIONS } from './components/current-group/config/current-group.config';


interface UserRegionSelectProps {
  value: UserRegion | '';
  onChange: (region: UserRegion | '') => void;
}

/** The "User Region" select (Radix Select): Ontario or Thunder Bay. */
export function UserRegionSelect({ value, onChange }: UserRegionSelectProps) {
  return (
    <Select
      value={value}
      onValueChange={(next) => onChange(USER_REGIONS.find((region) => region.value === next)?.value ?? '')}
    >
      <SelectTrigger aria-label="User region" className="h-8.75 w-58">
        <SelectValue placeholder="User Region" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL_REGIONS}>All regions</SelectItem>
        {USER_REGIONS.map((region) => (
          <SelectItem key={region.value} value={region.value}>
            {region.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
