import type { ComponentProps } from 'react';
import { Avatar as AvatarPrimitive } from 'radix-ui';

import { cn } from '@/utils/cn';

/**
 * Radix Avatar: the image once it has loaded, the fallback (initials, an icon) until then or if it
 * fails.
 */
export function Avatar({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      className={cn('relative flex size-9 shrink-0 overflow-hidden rounded-full bg-muted', className)}
      {...props}
    />
  );
}

export function AvatarImage({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Image>) {
  return <AvatarPrimitive.Image className={cn('size-full object-cover', className)} {...props} />;
}

export function AvatarFallback({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      className={cn(
        'flex size-full items-center justify-center text-xs font-bold text-foreground',
        className,
      )}
      {...props}
    />
  );
}
