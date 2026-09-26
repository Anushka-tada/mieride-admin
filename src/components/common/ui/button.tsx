import type { ComponentProps } from 'react';
import { Slot } from 'radix-ui';

import { cn } from '@/utils/cn';

import { buttonVariants, type ButtonVariantProps } from './button-variants';
import { Spinner } from './spinner';

interface ButtonProps extends ComponentProps<'button'>, ButtonVariantProps {
  /** Render the child element (e.g. a <Link>) with the button's look, via Radix Slot. */
  asChild?: boolean;
  /** Shows a spinner and disables the button while a request runs. */
  isLoading?: boolean;
}

/** A button. Defaults to type="button"; give a form's main action type="submit". */
export function Button({
  className,
  variant,
  size,
  asChild = false,
  isLoading = false,
  disabled,
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (asChild) {
    return (
      <Slot.Root className={classes} {...props}>
        {children}
      </Slot.Root>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading && <Spinner />}
      {children}
    </button>
  );
}
