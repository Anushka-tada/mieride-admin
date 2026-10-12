// src/components/bookings/booking-detail-dialog.tsx
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Clock, Mail, Phone } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { Badge } from '@/components/common/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/common/ui/dialog';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Skeleton } from '@/components/common/ui/skeleton';
import type { BookingDetail, RiderHistoryItem } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { formatInstant, formatWallClock } from '@/utils/date-time';
import { storageUrl } from '@/utils/storage-url';

import { bookingDetailQuery } from './apis/ride-routes.api';

interface Props {
  bookingId: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * The three panes behind a queue row: Current Ride Details, Profile, Ride History.
 *
 * ONE CALL FILLS ALL THREE. `GET /admin/ride-bookings/:id` runs four reads in parallel behind it,
 * because the screen shows the booking, the rider, their history and their wallet at once.
 */
export function BookingDetailDialog({ bookingId, open, onOpenChange }: Props) {
  const detail = useQuery({ ...bookingDetailQuery(bookingId ?? 0), enabled: open && bookingId !== null });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] w-[min(96vw,1200px)] max-w-none overflow-y-auto p-0">
        <DialogTitle className="sr-only">Booking details</DialogTitle>
        <DialogDescription className="sr-only">The ride, the rider and their past trips.</DialogDescription>
        {detail.isPending ? (
          <div className="grid gap-4 p-6 md:grid-cols-3">
            {Array.from({ length: 3 }, (_, i) => (
              <Skeleton key={i} className="h-80 w-full" />
            ))}
          </div>
        ) : detail.isError ? (
          <div className="p-6">
            <ErrorState
              title="Couldn't load this booking"
              error={detail.error}
              onRetry={() => void detail.refetch()}
            />
          </div>
        ) : (
          <Panes detail={detail.data} />
        )}
      </DialogContent>
    </Dialog>
  );
}

function Panes({ detail }: { detail: BookingDetail }) {
  const { ride, rider, history } = detail;
  return (
    <div className="grid divide-x divide-border md:grid-cols-3">
      <section className="p-5">
        <h3 className="mb-4 text-center text-lg font-semibold">Current Ride Details</h3>
        <div className="mb-3 flex items-center justify-between rounded-lg bg-muted px-3 py-2">
          <div>
            <div className="text-[10px] text-muted-foreground">Group ID</div>
            {/* Null for a private ride, which has no group at all. */}
            <div className="text-sm font-semibold">
              {ride.group?.id ? `GR-${String(ride.group.id).padStart(5, '0')}` : '--'}
            </div>
          </div>
          <Badge>{`BID${String(ride.id).padStart(5, '0')}`}</Badge>
        </div>
        <Rows
          rows={[
            ['Pickup Address', ride.pickup_address],
            ['Drop-off Address', ride.dropoff_address],
            [
              'Ride Scheduled For',
              ride.is_asap
                ? 'ASAP'
                : `${ride.time_choice === 'dropoff_by' ? 'Arrive by' : 'Pickup at'} ${
                    formatWallClock(ride.depart_date, ride.depart_time) ?? '--'
                  }`,
            ],
            [
              'Group Status',
              ride.group
                ? `${ride.group.joined ?? 0}/${ride.group.min_to_confirm ?? ride.group.capacity ?? 0} Riders Joined`
                : '--',
            ],
            ['Ride Category', ride.category],
            ['Ride Type', ride.ride_name],
            ['Passenger', String(ride.passengers).padStart(2, '0')],
            ['Ride Booked At', formatInstant(ride.created_at) ?? '--'],
            ['Amount', `$${ride.fare_total}`],
            // Derived, stored nowhere: money is taken at booking in every case.
            ['Payment Status', detail.payment_status],
            ['Payment Method', ride.payment_method ?? '--'],
          ]}
        />
        {detail.ai_confidence !== null && (
          <div className="mt-3 flex items-center justify-between rounded-lg bg-muted px-3 py-2 text-xs">
            <span>AI Confidence</span>
            <Badge tone="saver">{detail.ai_confidence}</Badge>
          </div>
        )}
      </section>

      <section className="p-5">
        <h3 className="mb-4 text-center text-lg font-semibold">Profile</h3>
        {rider === null ? (
          <p className="text-center text-xs text-muted-foreground">This rider's account is gone.</p>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-col items-center gap-2">
              <Avatar className="size-20">
                <AvatarImage src={storageUrl(rider.image) ?? undefined} alt="" />
                <AvatarFallback>{rider.name.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="text-lg font-semibold">{rider.name}</div>
              {rider.unique_id && <Badge>ID : {rider.unique_id}</Badge>}
            </div>
            <ContactRow icon={Phone} value={rider.phone} />
            <ContactRow icon={Mail} value={rider.email} />
            {/* From the LEDGER, not the legacy wallet column. */}
            <div className="rounded-lg bg-muted px-3 py-2 text-xs">
              Balance: <span className="font-semibold">${rider.wallet_balance ?? '0.00'}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <Stat label="Total Rides" value={rider.total_rides} />
              <Stat label="Completed" value={rider.completed} />
              <Stat label="Cancelled" value={rider.cancelled} />
            </div>
            <p className="rounded-lg bg-muted px-3 py-2 text-center text-xs text-muted-foreground">
              {/* `is_first_ride` is derived server-side, so the client does not re-derive it. */}
              {rider.is_first_ride
                ? `This is ${rider.name}'s first ride`
                : rider.last_completed_at
                  ? `Completed Last Ride : ${formatInstant(rider.last_completed_at)}`
                  : 'No completed rides yet'}
            </p>
          </div>
        )}
      </section>

      <section className="p-5">
        <h3 className="mb-4 text-center text-lg font-semibold">Ride History</h3>
        {history.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-10 text-muted-foreground">
            <Clock className="size-8" />
            <p className="text-sm">No previous rides yet.</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {history.map((item) => (
              <HistoryCard key={item.booking_id} item={item} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="divide-y divide-border text-xs">
      {rows.map(([label, value]) => (
        <div key={label} className="flex items-start justify-between gap-3 py-2">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="text-right font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-border px-2 py-2">
      <div className="text-[10px] text-muted-foreground">{label}</div>
      <div className="text-lg font-semibold">{value || '--'}</div>
    </div>
  );
}

function ContactRow({ icon: Icon, value }: { icon: typeof Phone; value: string | null }) {
  if (!value) return null;
  return (
    <div className="flex items-center gap-2 border-b border-border py-2 text-xs">
      <Icon className="size-3.5 text-muted-foreground" />
      <span className="truncate">{value}</span>
    </div>
  );
}

const STATUS_TONE: Record<RiderHistoryItem['status'], string> = {
  completed: 'bg-emerald-50 text-emerald-700',
  cancelled: 'bg-rose-50 text-rose-700',
  refunded: 'bg-muted text-foreground',
  upcoming: 'bg-amber-50 text-amber-700',
};

function HistoryCard({ item }: { item: RiderHistoryItem }) {
  // The design prints a fare OR a refund, never both — a non-null refund is what switches it.
  const refunded = item.refund_amount !== null;
  return (
    <li className="rounded-lg border border-border p-3 text-xs">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="font-semibold">{item.from_city}</div>
          <div className="truncate text-[10px] text-muted-foreground">{item.source}</div>
        </div>
        <ArrowRight className="size-3 shrink-0 text-muted-foreground" />
        <div className="min-w-0 text-right">
          <div className="font-semibold">{item.to_city}</div>
          <div className="truncate text-[10px] text-muted-foreground">{item.destination}</div>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
        <span>Pickup At: {formatInstant(item.depart_at) ?? 'ASAP'}</span>
        <Badge>{String(item.passengers).padStart(2, '0')}</Badge>
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 border-t border-border pt-2">
        <div>
          <div className="text-[10px] text-muted-foreground">Booking ID</div>
          <div className="font-semibold">BID{String(item.booking_id).padStart(4, '0')}</div>
        </div>
        <div>
          <div className="text-[10px] text-muted-foreground">
            {refunded ? 'Refund Amount' : 'Fare Amount'}
          </div>
          <div className="font-semibold">${refunded ? item.refund_amount : item.fare_amount}</div>
        </div>
        <span className={cn('rounded-md px-2 py-1 font-semibold capitalize', STATUS_TONE[item.status])}>
          {item.status}
        </span>
      </div>
    </li>
  );
}
