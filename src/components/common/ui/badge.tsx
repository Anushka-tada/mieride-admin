import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import { cn } from '@/utils/cn';

const badgeVariants = cva(
  'inline-flex items-center justify-center rounded-md px-3 py-1 text-xs font-semibold whitespace-nowrap',
  {
    variants: {
      tone: {
        neutral: 'bg-muted text-foreground',
        assured: 'bg-assured text-assured-foreground',
        saver: 'bg-saver text-saver-foreground',
        /**
         * The three status tones of the Helpdesk's SLA chip.
         *
         * `danger` IS THE ONLY FILLED ONE. Breached is filled red; Due soon is an amber tint and
         * On time a green one, so a single breach stays findable among eight rows instead of
         * competing with seven other saturated chips.
         */
        success: 'bg-success/12 text-success',
        warning: 'bg-warning/12 text-warning',
        danger: 'bg-danger text-danger-foreground',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
);

interface BadgeProps extends ComponentProps<'span'>, VariantProps<typeof badgeVariants> {}

/** A small label, e.g. a ride type, a group id or an SLA chip. */
export function Badge({ tone, className, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
