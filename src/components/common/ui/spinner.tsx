import { LoaderCircle } from 'lucide-react';

import { cn } from '@/utils/cn';

/** A spinning icon. Decorative: put the words ("Loading…") next to it. */
export function Spinner({ className }: { className?: string }) {
  return <LoaderCircle aria-hidden className={cn('size-4 animate-spin', className)} />;
}
