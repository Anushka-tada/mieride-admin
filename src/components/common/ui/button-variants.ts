import { cva, type VariantProps } from 'class-variance-authority';

/**
 * A button's look as classes. Shared by <Button> and by links that look like buttons:
 *
 *   <Button asChild><Link to={…}>View</Link></Button>
 */
export const buttonVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center gap-2 font-semibold whitespace-nowrap transition-colors',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
    'disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary/85',
        accent: 'bg-accent text-accent-foreground hover:bg-accent/85',
        outline: 'border border-input bg-surface text-foreground hover:bg-muted/60',
        ghost: 'text-foreground hover:bg-muted/70',
        /** On the dark chrome (top bar): light icon, subtle hover. */
        chrome: 'text-chrome-foreground hover:bg-white/10 focus-visible:outline-accent',
      },
      size: {
        sm: 'h-8 rounded-md px-4 text-xs [&_svg]:size-4',
        md: 'h-10 rounded-lg px-5 text-sm [&_svg]:size-4',
        icon: 'size-10 rounded-full [&_svg]:size-5',
        'icon-sm': 'size-8 rounded-full [&_svg]:size-4',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
