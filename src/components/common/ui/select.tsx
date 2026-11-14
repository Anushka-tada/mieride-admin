// import { Check, ChevronDown } from 'lucide-react';
// import type { ComponentProps, ReactNode } from 'react';
// import { Select as SelectPrimitive } from 'radix-ui';

// import { cn } from '@/utils/cn';


// export const Select = SelectPrimitive.Root;
// export const SelectValue = SelectPrimitive.Value;

// interface SelectTriggerProps extends ComponentProps<typeof SelectPrimitive.Trigger> {
//   /** Replaces the chevron, e.g. with the top bar's triangle. */
//   icon?: ReactNode;
// }

// export function SelectTrigger({ className, children, icon, ...props }: SelectTriggerProps) {
//   return (
//     <SelectPrimitive.Trigger
//       className={cn(
//         'flex h-10 items-center justify-between gap-3 rounded-lg border border-input bg-surface px-3 text-sm text-foreground',
//         'focus-visible:border-foreground focus-visible:outline-none data-[placeholder]:text-muted-foreground',
//         'disabled:cursor-not-allowed disabled:opacity-60 [&>span]:truncate',
//         className,
//       )}
//       {...props}
//     >
//       {children}
//       <SelectPrimitive.Icon asChild>
//         {icon ?? <ChevronDown aria-hidden className="size-5 shrink-0 opacity-70" />}
//       </SelectPrimitive.Icon>
//     </SelectPrimitive.Trigger>
//   );
// }

// export function SelectContent({
//   className,
//   children,
//   position = 'popper',
//   sideOffset = 6,
//   ...props
// }: ComponentProps<typeof SelectPrimitive.Content>) {
//   return (
//     <SelectPrimitive.Portal>
//       <SelectPrimitive.Content
//         position={position}
//         sideOffset={sideOffset}
//         className={cn(
//           'z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden',
//           'rounded-lg border border-border bg-surface text-foreground shadow-lg',
//           className,
//         )}
//         {...props}
//       >
//         <SelectPrimitive.Viewport className="p-1">{children}</SelectPrimitive.Viewport>
//       </SelectPrimitive.Content>
//     </SelectPrimitive.Portal>
//   );
// }

// export function SelectItem({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Item>) {
//   return (
//     <SelectPrimitive.Item
//       className={cn(
//         'relative flex cursor-default items-center rounded-md py-2 pr-8 pl-3 text-sm outline-none select-none',
//         'data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-muted',
//         className,
//       )}
//       {...props}
//     >
//       <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
//       <SelectPrimitive.ItemIndicator className="absolute right-2 inline-flex items-center">
//         <Check aria-hidden className="size-4" />
//       </SelectPrimitive.ItemIndicator>
//     </SelectPrimitive.Item>
//   );
// }


// src/components/common/ui/select.tsx
import { Select as SelectPrimitive } from 'radix-ui';
import {  ChevronDown, ChevronUp } from 'lucide-react';
import * as React from 'react';

import { cn } from '@/utils/cn';

const Select = SelectPrimitive.Root;
const SelectGroup = SelectPrimitive.Group;
const SelectValue = SelectPrimitive.Value;

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      'flex h-[44px] w-full items-center justify-between rounded-[7px] border border-[0.5px] border-[#6B6B6B] bg-white px-3.5',
      'text-left text-[12px] text-[#6B6B6B] outline-none transition-colors',
      'data-[state=open]:text-[#1C1C1C] focus:border-[#1C1C1C]',
      'disabled:cursor-not-allowed disabled:opacity-50',
      '[&>span]:line-clamp-1',
      className,
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDown className="size-4 shrink-0 " />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
));
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn('flex cursor-default items-center justify-center py-1', className)}
    {...props}
  >
    <ChevronUp className="size-4" />
  </SelectPrimitive.ScrollUpButton>
));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;

const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn('flex cursor-default items-center justify-center py-1', className)}
    {...props}
  >
    <ChevronDown className="size-4" />
  </SelectPrimitive.ScrollDownButton>
));
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = 'popper', ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        'relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-white',
        'shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]',
        'data-[state=open]:animate-in data-[state=closed]:animate-out',
        'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
        'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
        position === 'popper' && 'data-[side=bottom]:translate-y-1',
        className,
      )}
      position={position}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          'p-0',
          position === 'popper' &&
            'h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]',
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));
SelectContent.displayName = SelectPrimitive.Content.displayName;

const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn('px-2 py-1.5 text-sm font-semibold', className)}
    {...props}
  />
));
SelectLabel.displayName = SelectPrimitive.Label.displayName;

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      'relative flex w-full font-medium cursor-pointer select-none items-center rounded-none px-4 py-3 h-[35px]',
      'text-[12px] text-[#1C1C1C] outline-none transition-colors',
      'data-[highlighted]:bg-[#E5E5E5] data-[highlighted]:text-[#1C1C1C]',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      className,
    )}
    {...props}
  >
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));
SelectItem.displayName = SelectPrimitive.Item.displayName;

const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn('-mx-1 my-1 h-px bg-[#F0F0F0]', className)}
    {...props}
  />
));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};