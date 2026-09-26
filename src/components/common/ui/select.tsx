import { Check, ChevronDown } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Select as SelectPrimitive } from 'radix-ui';

import { cn } from '@/utils/cn';

/**
 * Radix Select, styled. Compose it like Radix:
 *
 *   <Select value={value} onValueChange={setValue}>
 *     <SelectTrigger aria-label="Region"><SelectValue placeholder="User Region" /></SelectTrigger>
 *     <SelectContent>
 *       <SelectItem value="ontario">Ontario</SelectItem>
 *     </SelectContent>
 *   </Select>
 *
 * Radix needs a non-empty `value` per item; model "all" as a value of its own.
 */
export const Select = SelectPrimitive.Root;
export const SelectValue = SelectPrimitive.Value;

interface SelectTriggerProps extends ComponentProps<typeof SelectPrimitive.Trigger> {
  /** Replaces the chevron, e.g. with the top bar's triangle. */
  icon?: ReactNode;
}

export function SelectTrigger({ className, children, icon, ...props }: SelectTriggerProps) {
  return (
    <SelectPrimitive.Trigger
      className={cn(
        'flex h-10 items-center justify-between gap-3 rounded-lg border border-input bg-surface px-3 text-sm text-foreground',
        'focus-visible:border-foreground focus-visible:outline-none data-[placeholder]:text-muted-foreground',
        'disabled:cursor-not-allowed disabled:opacity-60 [&>span]:truncate',
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        {icon ?? <ChevronDown aria-hidden className="size-5 shrink-0 opacity-70" />}
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export function SelectContent({
  className,
  children,
  position = 'popper',
  sideOffset = 6,
  ...props
}: ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        position={position}
        sideOffset={sideOffset}
        className={cn(
          'z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden',
          'rounded-lg border border-border bg-surface text-foreground shadow-lg',
          className,
        )}
        {...props}
      >
        <SelectPrimitive.Viewport className="p-1">{children}</SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

export function SelectItem({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className={cn(
        'relative flex cursor-default items-center rounded-md py-2 pr-8 pl-3 text-sm outline-none select-none',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-muted',
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute right-2 inline-flex items-center">
        <Check aria-hidden className="size-4" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}
