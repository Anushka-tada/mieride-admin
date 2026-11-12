// src/components/bookings/components/assign-driver/assign-controls.tsx
//
// Figma-matched search + pagination for the Assign screen. Kept separate from the shared
// `SearchInput` and `Pagination` primitives so the Assign screen can match its own design
// (rounded pill search, compact chevron pager with a "Go to page" box) without touching the
// shared chrome used across the rest of the admin.
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';

import { cn } from '@/utils/cn';

/* ─────────────── Search ─────────────── */

interface AssignSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function AssignSearch({ value, onChange, placeholder = 'Search...' }: AssignSearchProps) {
  return (
    <div className="relative">
      <Search
        className="pointer-events-none absolute left-2 top-1/2 size-[24px] -translate-y-1/2 text-[#1C1C1C]"
        strokeWidth={1}
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-[35px] w-full rounded-full border border-[#6B6B6B] bg-white pl-9 pr-2 text-[12px] text-[#1C1C1C] outline-none placeholder:text-[#9B9B9B] focus:border-[#1C1C1C]"
      />
    </div>
  );
}

/* ─────────────── Pagination ─────────────── */

interface AssignPaginationProps {
  page: number;
  totalPages: number;
  disabled?: boolean;
  onPageChange: (page: number) => void;
}

export function AssignPagination({
  page,
  totalPages,
  disabled = false,
  onPageChange,
}: AssignPaginationProps) {
  const canPrev = !disabled && page > 1;
  const canNext = !disabled && page < totalPages;

  const go = (next: number) => {
    if (next < 1 || next > totalPages) return;
    onPageChange(next);
  };

  return (
    <div className="inline-flex h-[35px] items-center rounded-[7px] border border-[#E5E5E5] bg-white px-1">
      <button
        type="button"
        aria-label="Previous page"
        disabled={!canPrev}
        onClick={() => go(page - 1)}
        className={cn(
          'grid h-full w-[31px] place-items-center rounded-l-full transition-colors',
          canPrev ? 'text-[#1C1C1C] hover:bg-[#F5F5F5]' : 'text-[#C9C9C9]',
        )}
      >
        <ChevronLeft className="size-4" strokeWidth={2.2} />
      </button>

      <span className="min-w-[66px] border-x border-[#E5E5E5] px-2 text-center text-[11px] font-bold tabular-nums text-[#000000]">
        {page} of {totalPages}
      </span>

      <button
        type="button"
        aria-label="Next page"
        disabled={!canNext}
        onClick={() => go(page + 1)}
        className={cn(
          'grid h-full w-[31px] place-items-center rounded-r-full transition-colors',
          canNext ? 'text-[#1C1C1C] hover:bg-[#F5F5F5]' : 'text-[#C9C9C9]',
        )}
      >
        <ChevronRight className="size-4" strokeWidth={2.2} />
      </button>
    </div>
  );
}