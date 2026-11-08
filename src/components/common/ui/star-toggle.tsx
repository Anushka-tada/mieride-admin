import { Star } from 'lucide-react';
import { Toggle as TogglePrimitive } from 'radix-ui';
import type { ComponentProps } from 'react';

import { cn } from '@/utils/cn';

/**
 * A star that marks one row, filled when it is on and an outline when it is not.
 *
 * RADIX TOGGLE, NOT A STYLED BUTTON. It carries `aria-pressed` and `data-state`, so a screen
 * reader announces the star as on or off instead of reading a button whose meaning lives only in
 * its colour — and space and enter behave the way a keyboard user expects without this file
 * handling a single key event.
 *
 * FILLED IS THE SIGNAL, NOT THE HUE. The two states differ in weight as well as in ink, because a
 * difference a reader can only see in colour is one some readers cannot see at all.
 *
 * IT HAS NO LABEL OF ITS OWN, so every caller passes `aria-label` naming the row it marks. A bare
 * star in a table is a control nobody can say the name of.
 */
export function StarToggle({ className, ...props }: ComponentProps<typeof TogglePrimitive.Root>) {
  return (
    <TogglePrimitive.Root
      className={cn(
        'group inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md',
        'text-muted-foreground transition-colors hover:bg-muted',
        'data-[state=on]:text-foreground',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground',
        'disabled:cursor-not-allowed disabled:opacity-60',
        className,
      )}
      {...props}
    >
      {/* `group-data-` and not `data-`: the state lives on the Root above, not on the icon. */}
      <Star aria-hidden className="size-[18px] group-data-[state=on]:fill-current" />
    </TogglePrimitive.Root>
  );
}
