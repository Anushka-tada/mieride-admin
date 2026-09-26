import { Spinner } from '@/components/common/ui/spinner';

/** Shown while the first page of the app loads, or while a page waits for its data. */
export function PageLoader() {
  return (
    <div
      role="status"
      className="flex min-h-[55dvh] items-center justify-center gap-3 text-sm text-muted-foreground"
    >
      <Spinner className="size-5" />
      Loading…
    </div>
  );
}
