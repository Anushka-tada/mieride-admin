// src/components/operation/driver-settings/description-select.tsx
import { Select as SelectPrimitive } from 'radix-ui';
import { ChevronDown } from 'lucide-react';

import { cn } from '@/utils/cn';

interface Option {
  value: string;
  label: string;
  description: string;
}

interface Props {
  value: string;
  onChange: (value: string) => void;
  options: readonly Option[];
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

/** A select where each option shows a bold label + muted description. */
export function DescriptionSelect({
  value,
  onChange,
  options,
  placeholder = 'Select assignment method',
  className,
  disabled,
}: Props) {
  const selected = options.find((o) => o.value === value);

  return (
    <SelectPrimitive.Root
      value={value}
      onValueChange={onChange}
      disabled={disabled}
    >
      <SelectPrimitive.Trigger
        className={cn(
          'flex h-[44px] w-full items-center justify-between gap-2 rounded-[10px] border border-[#E5E5E5] bg-[#F7F7F7] px-3.5',
          'text-left text-[13px] outline-none transition-colors',
          'data-[state=open]:border-[#1C1C1C] data-[state=open]:bg-white',
          'disabled:cursor-not-allowed disabled:opacity-60',
          className,
        )}
      >
        <SelectPrimitive.Value placeholder={placeholder}>
          {selected ? (
            <span className="truncate text-[#1C1C1C]">
              {selected.label} — {selected.description}
            </span>
          ) : (
            <span className="text-[#6B6B6B]">{placeholder}</span>
          )}
        </SelectPrimitive.Value>
        <SelectPrimitive.Icon asChild>
          <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>

      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={4}
          className={cn(
            'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px]',
            'border border-[#E5E5E5] bg-white shadow-[0px_6px_20px_0px_rgba(0,0,0,0.08)]',
          )}
        >
          <SelectPrimitive.Viewport className="p-0">
            {options.map((opt) => (
              <SelectPrimitive.Item
                key={opt.value}
                value={opt.value}
                className={cn(
                  'flex cursor-pointer flex-col gap-0.5 px-4 py-3 outline-none',
                  'text-[13px]',
                  'data-[highlighted]:bg-[#F0F0F0]',
                )}
              >
                <SelectPrimitive.ItemText>
                  <span className="font-semibold text-[#1C1C1C]">{opt.label}</span>
                  <span className="text-[#6B6B6B]"> — {opt.description}</span>
                </SelectPrimitive.ItemText>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}