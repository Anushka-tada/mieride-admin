import type { ComponentProps } from 'react';
import { Collapsible as CollapsiblePrimitive } from 'radix-ui';

import { cn } from '@/utils/cn';

/**
 * Radix Collapsible: a block that opens and closes. The trigger gets `aria-expanded` and the
 * content is hidden from the accessibility tree while closed, both from Radix.
 *
 * Used by the Helpdesk's tool trace, which is closed by default.
 */
export const Collapsible = CollapsiblePrimitive.Root;
export const CollapsibleTrigger = CollapsiblePrimitive.Trigger;

export function CollapsibleContent({
  className,
  ...props
}: ComponentProps<typeof CollapsiblePrimitive.Content>) {
  return <CollapsiblePrimitive.Content className={cn('overflow-hidden', className)} {...props} />;
}
