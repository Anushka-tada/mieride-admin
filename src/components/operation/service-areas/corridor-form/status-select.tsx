// src/components/operation/service-areas/corridor-form/status-select.tsx
import { Select as SelectPrimitive } from 'radix-ui';
import { ChevronDown } from 'lucide-react';

import { cn } from '@/utils/cn';
import type { CorridorStatus } from '@/types/service-areas.types';

import { STATUS_OPTIONS } from './corridor-form.config';

interface Props {
  value: CorridorStatus | '';
  onChange: (value: CorridorStatus) => void;
}

/** Per-status trigger styling — border, text, and chevron color. */
const STATUS_STYLES: Record<
  string,
  { border: string; text: string; chevron: string; label: string }
> = {
  active: {
    border: 'border-[#00A431]',
    text: 'text-[#00A431]',
    chevron: 'text-[#00A431]',
    label: 'Active',
  },
  maintenance: {
    border: 'border-[#FFB500]',
    text: 'text-[#FFB500]',
    chevron: 'text-[#FFB500]',
    label: 'Maintenance',
  },
};

const DEFAULT_STYLE = {
  border: 'border-[#c1c1c1]',
  text: 'text-[#6B6B6B]',
  chevron: 'text-[#1C1C1C]',
  label: 'Select Status',
};

/** Status dropdown with a colored trigger matching the selected status. */
export function StatusSelect({ value, onChange }: Props) {
  const styles = value ? STATUS_STYLES[value] ?? DEFAULT_STYLE : DEFAULT_STYLE;

  return (
    <SelectPrimitive.Root value={value} onValueChange={(v) => onChange(v as CorridorStatus)}>
      <SelectPrimitive.Trigger
        className={cn(
          'flex h-[40px] w-full items-center justify-between rounded-[10px] border-[0.5px] bg-white px-3.5',
          'text-[14px] font-semibold outline-none transition-colors',
          styles.border,
          styles.text,
        )}
      >
        <SelectPrimitive.Value placeholder="Select Status">
          {value ? styles.label : undefined}
        </SelectPrimitive.Value>
        <SelectPrimitive.Icon asChild>
          <ChevronDown className={cn('size-4 shrink-0', styles.chevron)} />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>

      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={4}
          className={cn(
            'z-50 max-h-96 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px]',
            'border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]',
          )}
        >
          <SelectPrimitive.Viewport className="p-0">
            {STATUS_OPTIONS.map((opt) => (
              <SelectPrimitive.Item
                key={opt.value}
                value={opt.value}
                className={cn(
                  'relative flex w-full cursor-pointer select-none items-center px-4 py-3',
                  'text-[14px] outline-none',
                  'data-[highlighted]:bg-[#F0F0F0]',
                )}
              >
                <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}