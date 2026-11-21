// C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\components\common\ui\custom-pagination.tsx
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CustomPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export function CustomPagination({
  page,
  totalPages,
  onPageChange,
  disabled = false,
}: CustomPaginationProps) {
  const [goTo, setGoTo] = useState('');

  const handleGoTo = () => {
    const n = parseInt(goTo, 10);
    if (!Number.isNaN(n)) {
      onPageChange(Math.min(Math.max(n, 1), totalPages));
      setGoTo('');
    }
  };

  return (
    <div className="flex items-center justify-between h-[35px] w-[233px] rounded-[7px] border-[0.5px] border-[#E5E5E5] bg-white px-1 overflow-visible shrink-0">
      
      <button
        type="button"
        disabled={disabled || page <= 1}
        onClick={() => onPageChange(Math.max(page - 1, 1))}
        className="flex w-[30px] h-full items-center justify-center text-[#1C1C1C] disabled:opacity-30"
      >
        <ChevronLeft className="size-[18px]" strokeWidth={2.5} />
      </button>

      <span className="h-[15px] w-[0.5px] bg-[#E5E5E5]" />

      <span className="flex-1 text-center text-[12px] font-bold text-[#1C1C1C] whitespace-nowrap">
        {page} of {totalPages}
      </span>

      <span className="h-[15px] w-[0.5px] bg-[#E5E5E5]" />

      <button
        type="button"
        disabled={disabled || page >= totalPages}
        onClick={() => onPageChange(Math.min(page + 1, totalPages))}
        className="flex w-[30px] h-full items-center justify-center text-[#1C1C1C] disabled:opacity-30"
      >
        <ChevronRight className="size-[18px]" strokeWidth={2.5} />
      </button>

      <div className="relative h-[25px] w-[75px] shrink-0 rounded-full border-[0.5px] border-[#6B6B6B] flex items-center ml-1">
        <span className="absolute -top-[5px] left-2 bg-white px-1 text-[8px] leading-none text-[#6B6B6B]">
          Go to page
        </span>
        <input
          type="number"
          min={1}
          max={totalPages}
          value={goTo}
          disabled={disabled}
          onChange={(e) => setGoTo(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleGoTo()}
          className="w-full h-full bg-transparent pl-3 pr-5 text-[11px] text-[#1C1C1C] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none disabled:opacity-50"
        />
        <button
          type="button"
          disabled={disabled}
          onClick={handleGoTo}
          className="absolute right-1 top-1/2 -translate-y-1/2 text-[#1C1C1C] disabled:opacity-50"
        >
          <ChevronRight className="size-[14px]" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}