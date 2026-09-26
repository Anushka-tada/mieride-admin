import { CircleAlert, RotateCcw } from 'lucide-react';

import { getErrorMessage } from '@/apis/client';
import { Button } from '@/components/common/ui/button';

interface ErrorStateProps {
  title?: string;
  error: unknown;
  /** Usually the query's `refetch`. */
  onRetry?: () => void;
}

/** A failed load, with the API's message and a retry button. */
export function ErrorState({ title = "Couldn't load this", error, onRetry }: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center gap-2 px-6 py-16 text-center">
      <CircleAlert aria-hidden className="size-10 text-danger" />
      <p className="font-semibold">{title}</p>
      <p className="max-w-sm text-sm text-muted-foreground">{getErrorMessage(error)}</p>
      {onRetry && (
        <Button variant="outline" size="sm" className="mt-2" onClick={onRetry}>
          <RotateCcw />
          Try again
        </Button>
      )}
    </div>
  );
}
