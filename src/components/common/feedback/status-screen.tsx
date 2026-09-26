import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import { env } from '@/config/env';

interface StatusScreenProps {
  icon: LucideIcon;
  title: string;
  description: ReactNode;
  actions?: ReactNode;
  /** Extra text for developers, e.g. a stack trace in development. */
  details?: string;
  /**
   * The screen is part of a page that has its own tab title and <h1>, e.g. a tab's panel: it then
   * leaves the tab title alone and its heading is an <h2>.
   */
  embedded?: boolean;
}

/** A whole-area message: coming soon, not found, no access, crashed. */
export function StatusScreen({
  icon: Icon,
  title,
  description,
  actions,
  details,
  embedded = false,
}: StatusScreenProps) {
  const Heading = embedded ? 'h2' : 'h1';

  return (
    <div className="flex min-h-[55dvh] flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      {!embedded && <title>{`${title} · ${env.VITE_APP_NAME}`}</title>}
      <span className="flex size-16 items-center justify-center rounded-2xl bg-chrome text-accent">
        <Icon aria-hidden className="size-8" />
      </span>
      <Heading className="text-xl font-bold">{title}</Heading>
      <p className="max-w-md text-sm text-muted-foreground">{description}</p>
      {actions && <div className="mt-3 flex flex-wrap justify-center gap-2">{actions}</div>}
      {details && (
        <pre className="mt-6 max-h-64 w-full max-w-3xl overflow-auto rounded-lg bg-muted p-4 text-left text-xs">
          {details}
        </pre>
      )}
    </div>
  );
}
