import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Joins class names and resolves Tailwind conflicts, so a `className` prop can override a component's
 * defaults: cn('px-4 py-2', isActive && 'bg-accent', className).
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
