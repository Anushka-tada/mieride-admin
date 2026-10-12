// src/components/bookings/components/cancelled/cancellation-detail-dialog.tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Ban, CheckCircle2, Download } from 'lucide-react';
import { useState } from 'react';

import { getErrorMessage } from '@/apis/client';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Button } from '@/components/common/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/common/ui/dialog';
import { Skeleton } from '@/components/common/ui/skeleton';
import { queryKeys } from '@/config/query-keys';
import type { Cancellation, RefundOutcome } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { formatInstant, formatWallClock } from '@/utils/date-time';

import { bookingDetailQuery, refundCancellation, restoreBooking } from '../../apis/ride-routes.api';
import { ReceiptDialog } from '../../receipt-dialog';
import { bookingLabel, twoDigits } from '../../utils/route-labels';

const REFUND_STATUS: Record<RefundOutcome, { label: string; tone: string; note: string }> = {
  full: {
    label: 'Full Refund Issued',
    tone: 'bg-foreground text-accent',
    note: "The full eligible amount was returned to the rider's payment method.",
  },
  partial: {
    label: 'Partial Refund Issued',
    tone: 'bg-amber-100 text-amber-800',
    note: 'A cancellation fee was kept and the rest was returned.',
  },
  none: {
    label: 'Not Eligible For Refund',
    tone: 'bg-rose-100 text-rose-700',
    note: 'No refund was issued because the cancellation did not meet the refund policy.',
  },
  double: {
    label: 'Double Refund Issued',
    tone: 'bg-purple-100 text-purple-700',
    note: 'The rider was compensated beyond the fare.',
  },
};

/**
 * Was a driver on this ride when it was cancelled?
 *
 * DERIVED FROM THE STAGE, NOT STORED. `cancellation_stage` is "the route's state where it had
 * one, otherwise the booking's `driver_state`", and the three states below are exactly the ones a
 * route only reaches once a driver has been offered it. That makes the design's Assigned /
 * Not Assigned a reading of a column that already exists rather than a column to add.
 */
function driverWasAssigned(stage: string): boolean {
  return stage === 'offered' || stage === 'accepted' || stage === 'enroute';
}

/** The raw stage is `manual` / `offered` / `pending`; the desk reads it as a tab name. */
const STAGE: Record<string, string> = {
  pending: 'Current Group',
  manual: 'Manual',
  offered: 'Assigned',
  accepted: 'Accepted',
  enroute: 'Enroute',
};

interface Props {
  cancellation: Cancellation | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Rider Cancellation Details.
 *
 * TWO SOURCES, ONE SCREEN: the cancellation row carries who cancelled and what was refunded, and
 * `GET /admin/ride-bookings/:id` carries the ride it belonged to. The list row is already in hand,
 * so only the ride is fetched.
 */
export function CancellationDetailDialog({ cancellation, open, onOpenChange }: Props) {
  const queryClient = useQueryClient();
  const [receiptOpen, setReceiptOpen] = useState(false);

  const booking = useQuery({
    ...bookingDetailQuery(cancellation?.booking_id ?? 0),
    enabled: open && cancellation !== null,
  });

  const refund = useMutation({
    mutationFn: () =>
      refundCancellation(cancellation!.booking_id, {
        refund_destination: cancellation!.refund_destination === 'gateway' ? 'gateway' : 'wallet',
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all }),
  });

  const restore = useMutation({
    mutationFn: () => restoreBooking(cancellation!.booking_id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      onOpenChange(false);
    },
  });

  const status = cancellation ? REFUND_STATUS[cancellation.refund_outcome] : null;
  const ride = booking.data?.ride;
  const rider = booking.data?.rider;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="h-dvh w-screen max-w-none overflow-y-auto p-7">
        {cancellation === null ? null : (
          <>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <DialogTitle className="text-2xl font-semibold">Rider Cancellation Details</DialogTitle>
                <DialogDescription>
                  Review who cancelled the ride, when it was cancelled, the reason provided, and any
                  applicable refund or fee.
                </DialogDescription>
              </div>
              <span className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700">
                Cancelled
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <SplitPill left="Booking ID" right={bookingLabel(cancellation.booking_id)} />
              {rider && <SplitPill left={rider.name} right={rider.unique_id ?? '--'} />}
            </div>

            {booking.isError ? (
              <div className="mt-6">
                <ErrorState
                  title="Couldn't load the ride behind this cancellation"
                  error={booking.error}
                  onRetry={() => void booking.refetch()}
                />
              </div>
            ) : (
              <>
                <h2 className="mt-6 mb-2 text-lg font-semibold">Ride Summary</h2>
                {booking.isPending ? (
                  <Skeleton className="h-36 w-full" />
                ) : (
                  <div className="grid gap-x-10 rounded-xl border border-border px-5 py-4 md:grid-cols-2">
                    <Row label="Source" value={ride?.pickup_address ?? '--'} />
                    <Row label="Destination" value={ride?.dropoff_address ?? '--'} />
                    <Row label="Ride Category" value={ride?.category ?? '--'} />
                    <Row label="Ride Type" value={cancellation.ride_type} />
                    <Row label="Ride Booked At" value={formatInstant(ride?.created_at) ?? '--'} />
                    <Row
                      label="Ride Scheduled For"
                      value={
                        ride?.is_asap
                          ? 'ASAP'
                          : `${ride?.time_choice === 'dropoff_by' ? 'Arrive by' : 'Pickup at'} ${
                              formatWallClock(ride?.depart_date ?? null, ride?.depart_time ?? null) ?? '--'
                            }`
                      }
                    />
                    <Row label="Paid Via" value={ride?.payment_method ?? '--'} />
                    <Row label="Passenger" value={twoDigits(cancellation.passengers)} />
                  </div>
                )}

                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                  <section>
                    <h2 className="mb-2 text-lg font-semibold">Cancellation Summary</h2>
                    <Facts
                      rows={[
                        ['Cancelled By', <span className="capitalize">{cancellation.cancelled_by}</span>],
                        ['Cancellation Reason', cancellation.reason ?? 'Not given'],
                        ['Cancelled On', formatInstant(cancellation.cancelled_at) ?? '--'],
                        [
                          'Cancellation Stage',
                          STAGE[cancellation.cancellation_stage] ?? cancellation.cancellation_stage,
                        ],
                        [
                          'Driver Status At Cancellation',
                          driverWasAssigned(cancellation.cancellation_stage) ? (
                            <span className="text-emerald-600">Assigned</span>
                          ) : (
                            <span className="text-rose-600">Not Assigned</span>
                          ),
                        ],
                        [
                          'Guaranteed Ride',
                          cancellation.is_guaranteed ? (
                            <span className="text-emerald-600">Yes</span>
                          ) : (
                            <span className="text-muted-foreground">No</span>
                          ),
                        ],
                      ]}
                    />
                    {/* The design also shows the driver's card here when one was assigned. The
                        cancellation row keeps no driver id — see BACKEND-NOTES.md — so the status
                        is shown and the card is not. */}
                  </section>

                  <section>
                    <h2 className="mb-2 text-lg font-semibold">Refund Summary</h2>
                    <Facts
                      rows={[
                        [
                          'Refund Status',
                          <span
                            className={cn('rounded-md px-2 py-1 text-[11px] font-semibold', status?.tone)}
                          >
                            {status?.label}
                          </span>,
                        ],
                        ['Amount Paid', `$${cancellation.fare_total}`],
                        ['Cancellation Fee', `$${cancellation.cancellation_fee}`],
                        [
                          'Refund Amount',
                          <span
                            className={cn(
                              'rounded px-2 py-0.5 font-semibold',
                              cancellation.refund_outcome === 'none'
                                ? 'bg-rose-50 text-rose-700'
                                : 'bg-emerald-50 text-emerald-700',
                            )}
                          >
                            ${cancellation.refund_amount}
                          </span>,
                        ],
                        ['Refunded To', cancellation.refunded_to ?? 'Not Applicable'],
                      ]}
                    />
                    {status && (
                      <p className="mt-3 flex items-start gap-2 text-xs text-muted-foreground italic">
                        {cancellation.refund_outcome === 'none' ? (
                          <Ban className="mt-0.5 size-4 shrink-0 text-rose-500" />
                        ) : (
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                        )}
                        {status.note}
                      </p>
                    )}
                  </section>
                </div>
              </>
            )}

            {(refund.isError || restore.isError) && (
              <p className="bg-destructive/10 text-destructive mt-4 rounded-md px-3 py-2 text-xs">
                {getErrorMessage(refund.error ?? restore.error)}
              </p>
            )}
            {refund.isSuccess && (
              <p className="mt-4 rounded-md bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
                The refund was topped up to the full fare.
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                  <ArrowLeft /> Back
                </Button>
                {/* Refund tops the rider up to the full fare, so it is offered only below full. */}
                {cancellation.refund_outcome !== 'full' && cancellation.refund_outcome !== 'double' && (
                  <Button disabled={refund.isPending} onClick={() => refund.mutate()}>
                    {refund.isPending ? 'Refunding…' : 'Refund'}
                  </Button>
                )}
                <Button disabled={restore.isPending} onClick={() => restore.mutate()}>
                  {restore.isPending ? 'Restoring…' : 'Restore to Current Group'}
                </Button>
              </div>
              <Button variant="outline" onClick={() => setReceiptOpen(true)}>
                <Download /> Receipts
              </Button>
            </div>

            <ReceiptDialog
              scope="booking"
              id={cancellation.booking_id}
              open={receiptOpen}
              onOpenChange={setReceiptOpen}
            />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function SplitPill({ left, right }: { left: string; right: string }) {
  return (
    <span className="inline-flex overflow-hidden rounded-lg border border-foreground text-sm font-semibold">
      <span className="bg-foreground px-4 py-2 text-background">{left}</span>
      <span className="bg-surface px-4 py-2">{right}</span>
    </span>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-6 py-1.5 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="truncate font-medium" title={value}>
        {value}
      </span>
    </div>
  );
}

function Facts({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="overflow-hidden rounded-xl border border-border text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-2 border-b border-border last:border-0">
          <dt className="bg-muted px-4 py-2.5 text-muted-foreground">{label}</dt>
          <dd className="px-4 py-2.5 font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
