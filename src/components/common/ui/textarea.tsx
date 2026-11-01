import type { ComponentProps } from 'react';

import { cn } from '@/utils/cn';

/**
 * A multi-line text field. Radix has no textarea primitive, so this is the plain element with the
 * design's tokens, exactly as `input.tsx` is.
 *
 * It does not grow on its own. The composer and the three dialogs that use it each set their own
 * height, because a box that resizes while an agent types moves the Send button out from under
 * their cursor.
 */
export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      className={cn(
        'w-full resize-none rounded-lg border border-input bg-surface px-3 py-2 text-sm text-foreground',
        'placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:outline-none',
        'disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-danger',
        className,
      )}
      {...props}
    />
  );
}
