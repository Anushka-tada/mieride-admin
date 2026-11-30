//C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\components\common\ui\pagination.tsx

// import { ChevronLeft, ChevronRight } from 'lucide-react';
// import { useId, useState } from 'react';

// import { Button } from './button';
// import { Label } from './label';
// import { Separator } from './separator';

// interface PaginationProps {
//   page: number;
//   totalPages: number;
//   onPageChange: (page: number) => void;
//   /** Disable the controls, e.g. while the next page loads. */
//   disabled?: boolean;
// }

// /** Server-side paging as in the design: ‹ 1 of 12 › plus a "Go to page" field. */
// export function Pagination({ page, totalPages, onPageChange, disabled = false }: PaginationProps) {
//   return (
//     <nav aria-label="Pagination" className="flex items-center gap-3">
//       <div className="flex h-8.75 items-center rounded-lg border border-border bg-surface px-1">
//         <Button
//           variant="ghost"
//           size="icon-sm"
//           aria-label="Previous page"
//           disabled={disabled || page <= 1}
//           onClick={() => onPageChange(page - 1)}
//         >
//           <ChevronLeft />
//         </Button>
//         <Separator orientation="vertical" className="mx-1 h-6" />
//         <span className="px-4 text-sm font-semibold whitespace-nowrap tabular-nums">
//           {page} <span className="font-normal">of</span> {totalPages}
//         </span>
//         <Separator orientation="vertical" className="mx-1 h-6" />
//         <Button
//           variant="ghost"
//           size="icon-sm"
//           aria-label="Next page"
//           disabled={disabled || page >= totalPages}
//           onClick={() => onPageChange(page + 1)}
//         >
//           <ChevronRight />
//         </Button>
//       </div>
//       <GoToPage totalPages={totalPages} disabled={disabled} onGo={onPageChange} />
//     </nav>
//   );
// }

// function GoToPage({
//   totalPages,
//   disabled,
//   onGo,
// }: {
//   totalPages: number;
//   disabled: boolean;
//   onGo: (page: number) => void;
// }) {
//   const id = useId();
//   const [value, setValue] = useState('');

//   return (
//     <form
//       className="relative flex h-8.75 items-center rounded-full border border-input bg-surface pr-1 pl-4"
//       onSubmit={(event) => {
//         event.preventDefault();
//         const requested = Math.trunc(Number(value));
//         if (!Number.isFinite(requested) || value.trim() === '') return;
//         onGo(Math.min(Math.max(requested, 1), totalPages));
//         setValue('');
//       }}
//     >
//       <Label
//         htmlFor={id}
//         className="absolute -top-2 left-3 bg-surface px-1 text-[10px] font-medium text-muted-foreground"
//       >
//         Go to page
//       </Label>
//       <input
//         id={id}
//         type="number"
//         inputMode="numeric"
//         min={1}
//         max={totalPages}
//         value={value}
//         disabled={disabled}
//         onChange={(event) => setValue(event.target.value)}
//         className="w-12 [appearance:textfield] bg-transparent text-sm outline-none [&::-webkit-inner-spin-button]:appearance-none"
//       />
//       <Button type="submit" variant="ghost" size="icon-sm" aria-label="Go" disabled={disabled}>
//         <ChevronRight />
//       </Button>
//     </form>
//   );
// }

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useId, useState } from 'react';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export function Pagination({ page, totalPages, onPageChange, disabled = false }: PaginationProps) {
  return (
    <nav aria-label="Pagination" className="flex items-center gap-3">
      <div className="flex items-center justify-between h-[35px] w-[233px] rounded-[7px] border-[0.5px] border-[#E5E5E5] bg-white px-1 overflow-visible shrink-0">
        <button
          type="button"
          aria-label="Previous page"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="flex w-[30px] h-full items-center justify-center text-[#1C1C1C] disabled:opacity-30 transition-opacity"
        >
          <ChevronLeft className="size-[18px]" strokeWidth={2.5} />
        </button>

        <span className="h-[15px] w-[0.5px] bg-[#E5E5E5]" />

        <span className="flex-1 text-center text-[12px] font-bold text-[#1C1C1C] whitespace-nowrap tabular-nums">
          {page} of {totalPages}
        </span>

        <span className="h-[15px] w-[0.5px] bg-[#E5E5E5]" />

        <button
          type="button"
          aria-label="Next page"
          disabled={disabled || page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="flex w-[30px] h-full items-center justify-center text-[#1C1C1C] disabled:opacity-30 transition-opacity"
        >
          <ChevronRight className="size-[18px]" strokeWidth={2.5} />
        </button>

        <GoToPage totalPages={totalPages} disabled={disabled} onGo={onPageChange} />
      </div>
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
      className="relative h-[25px] w-[75px] shrink-0 rounded-full border-[0.5px] border-[#6B6B6B] flex items-center ml-1"
      onSubmit={(event) => {
        event.preventDefault();
        const requested = Math.trunc(Number(value));
        if (!Number.isFinite(requested) || value.trim() === '') return;
        onGo(Math.min(Math.max(requested, 1), totalPages));
        setValue('');
      }}
    >
      <label
        htmlFor={id}
        className="absolute -top-[5px] left-2 bg-white px-1 text-[8px] leading-none text-[#6B6B6B]"
      >
        Go to page
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={1}
        max={totalPages}
        value={value}
        disabled={disabled}
        onChange={(event) => setValue(event.target.value)}
        className="w-full h-full bg-transparent pl-3 pr-5 text-[11px] text-[#1C1C1C] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none disabled:opacity-50"
      />
      <button
        type="submit"
        aria-label="Go"
        disabled={disabled}
        className="absolute right-1 top-1/2 -translate-y-1/2 text-[#1C1C1C] disabled:opacity-50"
      >
        <ChevronRight className="size-[14px]" strokeWidth={2.5} />
      </button>
    </form>
  );
}