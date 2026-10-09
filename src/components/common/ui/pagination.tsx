import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useId, useState } from 'react';

import { Button } from './button';
import { Label } from './label';
import { Separator } from './separator';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Disable the controls, e.g. while the next page loads. */
  disabled?: boolean;
}

/** Server-side paging as in the design: ‹ 1 of 12 › plus a "Go to page" field. */
export function Pagination({ page, totalPages, onPageChange, disabled = false }: PaginationProps) {
  return (
    <nav aria-label="Pagination" className="flex items-center gap-3">
      <div className="flex h-8.75 items-center rounded-lg border border-border bg-surface px-1">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Previous page"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft />
        </Button>
        <Separator orientation="vertical" className="mx-1 h-6" />
        <span className="px-4 text-sm font-semibold whitespace-nowrap tabular-nums">
          {page} <span className="font-normal">of</span> {totalPages}
        </span>
        <Separator orientation="vertical" className="mx-1 h-6" />
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Next page"
          disabled={disabled || page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <ChevronRight />
        </Button>
      </div>
      <GoToPage totalPages={totalPages} disabled={disabled} onGo={onPageChange} />
    </nav>
  );
}

function GoToPage({
  totalPages,
  disabled,
  onGo,
}: {
  totalPages: number;
  disabled: boolean;
  onGo: (page: number) => void;
}) {
  const id = useId();
  const [value, setValue] = useState('');

  return (
    <form
      className="relative flex h-8.75 items-center rounded-full border border-input bg-surface pr-1 pl-4"
      onSubmit={(event) => {
        event.preventDefault();
        const requested = Math.trunc(Number(value));
        if (!Number.isFinite(requested) || value.trim() === '') return;
        onGo(Math.min(Math.max(requested, 1), totalPages));
        setValue('');
      }}
    >
      <Label
        htmlFor={id}
        className="absolute -top-2 left-3 bg-surface px-1 text-[10px] font-medium text-muted-foreground"
      >
        Go to page
      </Label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={1}
        max={totalPages}
        value={value}
        disabled={disabled}
        onChange={(event) => setValue(event.target.value)}
        className="w-12 [appearance:textfield] bg-transparent text-sm outline-none [&::-webkit-inner-spin-button]:appearance-none"
      />
      <Button type="submit" variant="ghost" size="icon-sm" aria-label="Go" disabled={disabled}>
        <ChevronRight />
      </Button>
    </form>
  );
}
