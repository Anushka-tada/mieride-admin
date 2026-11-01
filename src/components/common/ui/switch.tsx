import { Switch as SwitchPrimitive } from 'radix-ui';
import type { ComponentProps } from 'react';

import { cn } from '@/utils/cn';

/**
 * An on/off control for one setting that takes effect when it is tapped.
 *
 * RADIX, NOT A STYLED CHECKBOX. It carries the roving focus, the space/enter handling and the
 * `role="switch"` state that a screen reader reads as on or off rather than as checked.
 *
 * IT HAS NO LABEL OF ITS OWN. Every caller passes `aria-label` or points `aria-labelledby` at
 * the row's own heading, because a bare switch in a table is a control nobody can name.
 */
export function Switch({ className, ...props }: ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-transparent',
        'bg-muted transition-colors data-[state=checked]:bg-success',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground',
        'disabled:cursor-not-allowed disabled:opacity-60',
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          'pointer-events-none block size-5 rounded-full bg-surface shadow-sm transition-transform',
          'translate-x-0.5 data-[state=checked]:translate-x-[22px]',
        )}
      />
    </SwitchPrimitive.Root>
  );
}
