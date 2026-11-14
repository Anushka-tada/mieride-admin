// src/components/bookings/bookings-search.tsx
import search from '@/assets/icons/search-normal.svg';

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
    <div className="relative w-full max-w-[250px]">
      {/* <Search
        aria-hidden
        strokeWidth={1.5}
        className="pointer-events-none absolute top-1/2 left-[10px] size-[24px] -translate-y-1/2"
      /> */}
      <img src={search} className='ointer-events-none absolute top-1/2 left-[10px] -translate-y-1/2'/>
      <Input
        type="search"
        aria-label="Search the groups on this page"
        placeholder="Search..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-[35px] text-[#1C1C1C] text-12px  rounded-[25px] border-[#6B6B6B] pl-10"
      />
    </div>
  );
}
