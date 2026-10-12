// src/components/bookings/bookings-search.tsx
import { Search } from 'lucide-react';

import { Input } from '@/components/common/ui/input';

interface BookingsSearchProps {
  value: string;
  onChange: (value: string) => void;
}

/**
 * The search box. It filters the groups already loaded on this page as the admin types: the endpoint
 * has no search parameter yet.
 */
export function BookingsSearch({ value, onChange }: BookingsSearchProps) {
  return (
    <div className="relative w-full max-w-64">
      <Search
        aria-hidden
        strokeWidth={1.5}
        className="pointer-events-none absolute top-1/2 left-2 size-[24px] -translate-y-1/2"
      />
      <Input
        type="search"
        aria-label="Search the groups on this page"
        placeholder="Search..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-[35px] rounded-full border-chrome pl-11"
      />
    </div>
  );
}
