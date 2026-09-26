import type { ComponentProps } from 'react';

import { cn } from '@/utils/cn';

/**
 * A text input (Radix has no text-field primitive). `ref` is a plain prop in React 19, so
 * react-hook-form's `register` spreads straight onto it. The border turns red when aria-invalid is set.
 */
export function Input({ className, ...props }: ComponentProps<'input'>) {
  return (
    <input
      className={cn(
        'h-10 w-full rounded-lg border border-input bg-surface px-3 text-sm text-foreground placeholder:text-muted-foreground',
        'focus-visible:border-foreground focus-visible:outline-none',
        'disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-danger',
        className,
      )}
      {...props}
    />
  );
}
