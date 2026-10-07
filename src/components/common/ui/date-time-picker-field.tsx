// src/components/common/ui/date-time-picker-field.tsx
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/utils/cn';

import { DateTimePicker } from './date-time-picker';

interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Parent decides whether this picker is open. */
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DateTimePickerField({
  label,
  value,
  onChange,
  open,
  onOpenChange,
}: Props) {
  const [draft, setDraft] = useState('');

  const handleDone = () => {
    if (draft) onChange(draft);
    setDraft('');
    onOpenChange(false);
  };

  return (
    <div className="">
      {label && (
        <label className="block text-[12px] font-semibold text-[#1C1C1C]">{label}</label>
      )}

      {/* Trigger row — ALWAYS visible, fixed height, no clipping */}
      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        aria-expanded={open}
        className={cn(
          'flex h-[40px] w-full items-center justify-between gap-2 rounded-[10px] border bg-white px-3.5 text-left text-[14px] transition-colors',
          open ? 'border-[#1C1C1C]' : 'border-[#c1c1c1] hover:border-[#9B9B9B]',
        )}
      >
        <span
          className={cn(
            'min-w-0 flex-1 truncate',
            value ? 'text-[#1C1C1C]' : 'text-[#6B6B6B]',
          )}
        >
          {value || 'Select Date & Time'}
        </span>
        {open ? (
          <ChevronUp className="size-4 shrink-0 text-[#1C1C1C]" />
        ) : (
          <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
        )}
      </button>

      {/* Picker card — separate from trigger, renders below */}
      {open && (
        <div className="rounded-[10px] border border-[#E5E5E5] bg-white p-2 shadow-[0px_4px_12px_0px_rgba(0,0,0,0.06)]">
          <DateTimePicker onChange={setDraft} />
          <div className="mt-2 flex justify-end">
            <button
              type="button"
              onClick={handleDone}
              className="h-[34px] rounded-[8px] bg-[#1C1C1C] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#333333]"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}