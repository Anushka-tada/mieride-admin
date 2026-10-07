// src/components/common/ui/search-input.tsx
import { Search } from 'lucide-react';

import { cn } from '@/utils/cn';

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchInput({ value, onChange, placeholder = 'Search...', className }: Props) {
  return (
    <div className={cn('relative', className)}>
      <Search className="pointer-events-none absolute left-2 top-1/2 size-6 -translate-y-1/2 text-[#6B6B6B]" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-[35px] w-[250px] rounded-3xl border border-[0.5px] border-[#ababab] bg-white pl-10 pr-4 text-[12px] outline-none transition-colors placeholder:text-[#1C1C1C] "
      />
    </div>
  );
}