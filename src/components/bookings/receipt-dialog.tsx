// src/components/bookings/receipt-dialog.tsx
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

import { ErrorState } from '@/components/common/feedback/error-state';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { Skeleton } from '@/components/common/ui/skeleton';
import { Tabs, TabsList, TabsTrigger } from '@/components/common/ui/tabs';
import { queryKeys } from '@/config/query-keys';
import { cn } from '@/utils/cn';

import { fetchBookingReceipt, fetchRouteReceipt } from './apis/ride-routes.api';

type Scope = 'route' | 'booking';

interface Props {
  scope: Scope;
  id: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** A route's money is cut for the desk or for the driver; a booking's for the desk or the rider. */
const AUDIENCES: Record<Scope, readonly string[]> = {
  route: ['admin', 'driver'],
  booking: ['admin', 'rider'],
};

/**
 * The Payment button, everywhere it appears.
 *
 * The server renders the receipt — headings, lines, order and wording all come down as data, so the
 * desk's copy and the driver's copy cannot disagree with the ledger that produced them.
 */
export function ReceiptDialog({ scope, id, open, onOpenChange }: Props) {
  const [audience, setAudience] = useState('admin');
  const receipt = useQuery({
    queryKey: queryKeys.dispatch.receipt(scope, id ?? 0, audience),
    queryFn: ({ signal }) =>
      scope === 'route'
        ? fetchRouteReceipt(id as number, audience as 'admin' | 'driver', signal)
        : fetchBookingReceipt(id as number, audience as 'admin' | 'rider', signal),
    enabled: open && id !== null,
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] w-[min(94vw,560px)] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{receipt.data?.title ?? 'Payment'}</DialogTitle>
          <DialogDescription>
            {receipt.data ? receipt.data.reference : 'The money on this ride, as the ledger holds it.'}
          </DialogDescription>
        </DialogHeader>

        <Tabs value={audience} onValueChange={setAudience}>
          <TabsList aria-label="Whose copy">
            {AUDIENCES[scope].map((name) => (
              <TabsTrigger key={name} value={name} className="capitalize">
                {name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {receipt.isPending ? (
          <div className="space-y-2 pt-2">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-6 w-full" />
            ))}
          </div>
        ) : receipt.isError ? (
          <ErrorState
            title="Couldn't load the receipt"
            error={receipt.error}
            onRetry={() => void receipt.refetch()}
          />
        ) : (
          <div className="space-y-4 pt-2">
            {receipt.data.sections.map((section) => (
              <section key={section.heading}>
                <h4 className="mb-1 text-xs font-semibold text-muted-foreground uppercase">
                  {section.heading}
                </h4>
                <dl className="divide-y divide-border text-xs">
                  {section.lines.map((line, i) => (
                    <div
                      key={`${line.label}-${i}`}
                      className={cn(
                        'flex items-center justify-between gap-3 py-1.5',
                        line.emphasis && 'font-semibold',
                      )}
                    >
                      <dt className={cn(!line.emphasis && 'text-muted-foreground')}>{line.label}</dt>
                      <dd>{line.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
            {receipt.data.notes.length > 0 && (
              <ul className="space-y-1 rounded-lg bg-muted px-3 py-2 text-[11px] text-muted-foreground">
                {receipt.data.notes.map((note, i) => (
                  <li key={i}>{note}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
