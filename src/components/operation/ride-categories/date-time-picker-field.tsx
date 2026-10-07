// src/components/operation/ride-categories/date-time-picker-field.tsx
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/utils/cn';

import { DateTimePicker } from './date-time-picker';

interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Parent decides whether this picker is open (only one at a time). */
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Trigger + picker share ONE bordered box. No gap between them.
 * Parent controls `open` so only one field can be expanded at a time.
 */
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
    <div className="space-y-1.5">
      <label className="block text-[12px] font-semibold text-[#1C1C1C]">{label}</label>

      {/* Single bordered box — trigger + picker together */}
      <div
        className={cn(
          'rounded-[10px] border bg-white transition-colors',
          open ? 'border-[#1C1C1C]' : 'border-[#ababab]',
        )}
      >
        {/* Trigger row */}
        <button
          type="button"
          onClick={() => onOpenChange(!open)}
          className="flex h-[40px] w-full items-center justify-between px-3.5 text-left text-[14px]"
        >
          <span
            className={cn('truncate', value ? 'text-[#1C1C1C]' : 'text-[#6B6B6B]')}
          >
            {value || label}
          </span>
          {open ? (
            <ChevronUp className="size-4 shrink-0 text-[#1C1C1C]" />
          ) : (
            <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
          )}
        </button>

        {/* Picker sits inside the same box — no border, no gap */}
        {open && (
          <div className="px-3 pb-3">
            <DateTimePicker onChange={setDraft} />

            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={handleDone}
                className="h-[36px] rounded-[8px] bg-[#1C1C1C] px-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#333333]"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}