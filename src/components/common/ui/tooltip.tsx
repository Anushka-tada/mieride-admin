import type { ComponentProps } from 'react';
import { Tooltip as TooltipPrimitive } from 'radix-ui';

import { cn } from '@/utils/cn';

/**
 * Radix Tooltip, styled. <TooltipProvider> wraps the app once (app/provider.tsx).
 *
 *   <Tooltip>
 *     <TooltipTrigger asChild><span>…</span></TooltipTrigger>
 *     <TooltipContent>Full text</TooltipContent>
 *   </Tooltip>
 */
export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export function TooltipContent({
  className,
  sideOffset = 6,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          'z-50 max-w-72 rounded-md bg-chrome-deep px-3 py-1.5 text-xs text-chrome-foreground shadow-md',
          className,
        )}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}
