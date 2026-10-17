// // src/components/bookings/booking-detail-dialog.tsx
// import { useQuery } from '@tanstack/react-query';
// import { ArrowRight, Clock, Mail, Phone } from 'lucide-react';

// import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
// import { Badge } from '@/components/common/ui/badge';
// import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/common/ui/dialog';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import { Skeleton } from '@/components/common/ui/skeleton';
// import type { BookingDetail, RiderHistoryItem } from '@/types/ride-routes.types';
// import { cn } from '@/utils/cn';
// import { formatInstant, formatWallClock } from '@/utils/date-time';
// import { storageUrl } from '@/utils/storage-url';

// import { bookingDetailQuery } from './apis/ride-routes.api';

// interface Props {
//   bookingId: number | null;
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
// }

// /**
//  * The three panes behind a queue row: Current Ride Details, Profile, Ride History.
//  *
//  * ONE CALL FILLS ALL THREE. `GET /admin/ride-bookings/:id` runs four reads in parallel behind it,
//  * because the screen shows the booking, the rider, their history and their wallet at once.
//  */
// export function BookingDetailDialog({ bookingId, open, onOpenChange }: Props) {
//   const detail = useQuery({ ...bookingDetailQuery(bookingId ?? 0), enabled: open && bookingId !== null });

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="max-h-[90vh] w-[min(96vw,1200px)] max-w-none overflow-y-auto p-0">
//         <DialogTitle className="sr-only">Booking details</DialogTitle>
//         <DialogDescription className="sr-only">The ride, the rider and their past trips.</DialogDescription>
//         {detail.isPending ? (
//           <div className="grid gap-4 p-6 md:grid-cols-3">
//             {Array.from({ length: 3 }, (_, i) => (
//               <Skeleton key={i} className="h-80 w-full" />
//             ))}
//           </div>
//         ) : detail.isError ? (
//           <div className="p-6">
//             <ErrorState
//               title="Couldn't load this booking"
//               error={detail.error}
//               onRetry={() => void detail.refetch()}
//             />
//           </div>
//         ) : (
//           <Panes detail={detail.data} />
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// }

// function Panes({ detail }: { detail: BookingDetail }) {
//   const { ride, rider, history } = detail;
//   return (
//     <div className="grid divide-x divide-border md:grid-cols-3">
//       <section className="p-5">
//         <h3 className="mb-4 text-center text-lg font-semibold">Current Ride Details</h3>
//         <div className="mb-3 flex items-center justify-between rounded-lg bg-muted px-3 py-2">
//           <div>
//             <div className="text-[10px] text-muted-foreground">Group ID</div>
//             {/* Null for a private ride, which has no group at all. */}
//             <div className="text-sm font-semibold">
//               {ride.group?.id ? `GR-${String(ride.group.id).padStart(5, '0')}` : '--'}
//             </div>
//           </div>
//           <Badge>{`BID${String(ride.id).padStart(5, '0')}`}</Badge>
//         </div>
//         <Rows
//           rows={[
//             ['Pickup Address', ride.pickup_address],
//             ['Drop-off Address', ride.dropoff_address],
//             [
//               'Ride Scheduled For',
//               ride.is_asap
//                 ? 'ASAP'
//                 : `${ride.time_choice === 'dropoff_by' ? 'Arrive by' : 'Pickup at'} ${
//                     formatWallClock(ride.depart_date, ride.depart_time) ?? '--'
//                   }`,
//             ],
//             [
//               'Group Status',
//               ride.group
//                 ? `${ride.group.joined ?? 0}/${ride.group.min_to_confirm ?? ride.group.capacity ?? 0} Riders Joined`
//                 : '--',
//             ],
//             ['Ride Category', ride.category],
//             ['Ride Type', ride.ride_name],
//             ['Passenger', String(ride.passengers).padStart(2, '0')],
//             ['Ride Booked At', formatInstant(ride.created_at) ?? '--'],
//             ['Amount', `$${ride.fare_total}`],
//             // Derived, stored nowhere: money is taken at booking in every case.
//             ['Payment Status', detail.payment_status],
//             ['Payment Method', ride.payment_method ?? '--'],
//           ]}
//         />
//         {detail.ai_confidence !== null && (
//           <div className="mt-3 flex items-center justify-between rounded-lg bg-muted px-3 py-2 text-xs">
//             <span>AI Confidence</span>
//             <Badge tone="saver">{detail.ai_confidence}</Badge>
//           </div>
//         )}
//       </section>

//       <section className="p-5">
//         <h3 className="mb-4 text-center text-lg font-semibold">Profile</h3>
//         {rider === null ? (
//           <p className="text-center text-xs text-muted-foreground">This rider's account is gone.</p>
//         ) : (
//           <div className="space-y-3">
//             <div className="flex flex-col items-center gap-2">
//               <Avatar className="size-20">
//                 <AvatarImage src={storageUrl(rider.image) ?? undefined} alt="" />
//                 <AvatarFallback>{rider.name.slice(0, 2).toUpperCase()}</AvatarFallback>
//               </Avatar>
//               <div className="text-lg font-semibold">{rider.name}</div>
//               {rider.unique_id && <Badge>ID : {rider.unique_id}</Badge>}
//             </div>
//             <ContactRow icon={Phone} value={rider.phone} />
//             <ContactRow icon={Mail} value={rider.email} />
//             {/* From the LEDGER, not the legacy wallet column. */}
//             <div className="rounded-lg bg-muted px-3 py-2 text-xs">
//               Balance: <span className="font-semibold">${rider.wallet_balance ?? '0.00'}</span>
//             </div>
//             <div className="grid grid-cols-3 gap-2 text-center">
//               <Stat label="Total Rides" value={rider.total_rides} />
//               <Stat label="Completed" value={rider.completed} />
//               <Stat label="Cancelled" value={rider.cancelled} />
//             </div>
//             <p className="rounded-lg bg-muted px-3 py-2 text-center text-xs text-muted-foreground">
//               {/* `is_first_ride` is derived server-side, so the client does not re-derive it. */}
//               {rider.is_first_ride
//                 ? `This is ${rider.name}'s first ride`
//                 : rider.last_completed_at
//                   ? `Completed Last Ride : ${formatInstant(rider.last_completed_at)}`
//                   : 'No completed rides yet'}
//             </p>
//           </div>
//         )}
//       </section>

//       <section className="p-5">
//         <h3 className="mb-4 text-center text-lg font-semibold">Ride History</h3>
//         {history.length === 0 ? (
//           <div className="flex flex-col items-center gap-2 py-10 text-muted-foreground">
//             <Clock className="size-8" />
//             <p className="text-sm">No previous rides yet.</p>
//           </div>
//         ) : (
//           <ul className="space-y-3">
//             {history.map((item) => (
//               <HistoryCard key={item.booking_id} item={item} />
//             ))}
//           </ul>
//         )}
//       </section>
//     </div>
//   );
// }

// function Rows({ rows }: { rows: [string, string][] }) {
//   return (
//     <dl className="divide-y divide-border text-xs">
//       {rows.map(([label, value]) => (
//         <div key={label} className="flex items-start justify-between gap-3 py-2">
//           <dt className="text-muted-foreground">{label}</dt>
//           <dd className="text-right font-medium">{value}</dd>
//         </div>
//       ))}
//     </dl>
//   );
// }

// function Stat({ label, value }: { label: string; value: number }) {
//   return (
//     <div className="rounded-lg border border-border px-2 py-2">
//       <div className="text-[10px] text-muted-foreground">{label}</div>
//       <div className="text-lg font-semibold">{value || '--'}</div>
//     </div>
//   );
// }

// function ContactRow({ icon: Icon, value }: { icon: typeof Phone; value: string | null }) {
//   if (!value) return null;
//   return (
//     <div className="flex items-center gap-2 border-b border-border py-2 text-xs">
//       <Icon className="size-3.5 text-muted-foreground" />
//       <span className="truncate">{value}</span>
//     </div>
//   );
// }

// const STATUS_TONE: Record<RiderHistoryItem['status'], string> = {
//   completed: 'bg-emerald-50 text-emerald-700',
//   cancelled: 'bg-rose-50 text-rose-700',
//   refunded: 'bg-muted text-foreground',
//   upcoming: 'bg-amber-50 text-amber-700',
// };

// function HistoryCard({ item }: { item: RiderHistoryItem }) {
//   // The design prints a fare OR a refund, never both — a non-null refund is what switches it.
//   const refunded = item.refund_amount !== null;
//   return (
//     <li className="rounded-lg border border-border p-3 text-xs">
//       <div className="flex items-center justify-between gap-2">
//         <div className="min-w-0">
//           <div className="font-semibold">{item.from_city}</div>
//           <div className="truncate text-[10px] text-muted-foreground">{item.source}</div>
//         </div>
//         <ArrowRight className="size-3 shrink-0 text-muted-foreground" />
//         <div className="min-w-0 text-right">
//           <div className="font-semibold">{item.to_city}</div>
//           <div className="truncate text-[10px] text-muted-foreground">{item.destination}</div>
//         </div>
//       </div>
//       <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
//         <span>Pickup At: {formatInstant(item.depart_at) ?? 'ASAP'}</span>
//         <Badge>{String(item.passengers).padStart(2, '0')}</Badge>
//       </div>
//       <div className="mt-2 flex items-center justify-between gap-2 border-t border-border pt-2">
//         <div>
//           <div className="text-[10px] text-muted-foreground">Booking ID</div>
//           <div className="font-semibold">BID{String(item.booking_id).padStart(4, '0')}</div>
//         </div>
//         <div>
//           <div className="text-[10px] text-muted-foreground">
//             {refunded ? 'Refund Amount' : 'Fare Amount'}
//           </div>
//           <div className="font-semibold">${refunded ? item.refund_amount : item.fare_amount}</div>
//         </div>
//         <span className={cn('rounded-md px-2 py-1 font-semibold capitalize', STATUS_TONE[item.status])}>
//           {item.status}
//         </span>
//       </div>
//     </li>
//   );
// }


// src/components/bookings/booking-detail-dialog.tsx
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Clock, Copy, X } from 'lucide-react';
import { useCallStore } from '@/call';
import { toast } from 'sonner';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Skeleton } from '@/components/common/ui/skeleton';
import type { BookingDetail, RiderHistoryItem } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { storageUrl } from '@/utils/storage-url';

import userBg from '@/assets/icons/user-bg.png';
import balance from '@/assets/icons/balance.svg';
import genderMale from '@/assets/icons/gender-male.svg';
import call from '@/assets/icons/call.svg';
import mail from '@/assets/icons/mail.svg';

import { bookingDetailQuery } from './apis/ride-routes.api';

interface Props {
  bookingId: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SCROLL_HIDDEN =
  '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';
const BODY_BORDER = 'border-r border-[#6B6B6B] border-t border-t-[#6B6B6B]';

/**
 * The three panes behind a queue row: Current Ride Details, Profile, Ride History.
 * Now matches the exact design of CurrentRideDetailsDialog.
 */
export function BookingDetailDialog({ bookingId, open, onOpenChange }: Props) {
  const detail = useQuery({
    ...bookingDetailQuery(bookingId ?? 0),
    enabled: open && bookingId !== null,
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn(
          'fixed top-[62px] right-0 left-[240px] z-40 h-[74px]',
          'bg-black/20 backdrop-blur-sm',
          '!bottom-auto',
        )}
        className={cn(
          'fixed top-[136px] right-0 bottom-0 left-[240px] z-50',
          'w-auto max-w-none translate-x-0 translate-y-0',
          'flex flex-col p-0',
          'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Ride Details</DialogTitle>
        <DialogDescription className="sr-only">
          Details, profile and history of the selected ride.
        </DialogDescription>

        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
              'flex items-center justify-center gap-1.5 rounded-t-[10px]',
              'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
            )}
          >
            <X className="size-5" />
            Close
          </button>
        </DialogClose>

        <div className="grid h-full grid-cols-3 overflow-hidden bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.15)]">
          {detail.isPending ? (
            <>
              <ColumnSkeleton title="Current Ride Details" />
              <ColumnSkeleton title="Profile" />
              <ColumnSkeleton title="Ride History" />
            </>
          ) : detail.isError ? (
            <div className="col-span-3 flex items-center justify-center p-6">
              <ErrorState
                title="Couldn't load this booking"
                error={detail.error}
                onRetry={() => void detail.refetch()}
              />
            </div>
          ) : (
            <>
              <RideDetailsColumn data={detail.data} />
              <ProfileColumn data={detail.data} />
              <RideHistoryColumn history={detail.data.history} />
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ─────────────── Column 1: Ride Details ─────────────── */

function RideDetailsColumn({ data }: { data: BookingDetail }) {
  const { ride, ai_confidence, payment_status } = data;

  const schedule = formatSchedule(ride.depart_date, ride.depart_time);
  const scheduleLabel = ride.time_choice === 'dropoff_by' ? 'Arrive by' : 'Pickup at';

  const rows: { label: string; value: string }[] = [
    { label: 'Pickup Address', value: ride.pickup_address || '--' },
    { label: 'Drop-off Address', value: ride.dropoff_address || '--' },
    {
      label: 'Ride Scheduled For',
      value: ride.is_asap ? 'ASAP' : (schedule ? `${scheduleLabel} ${schedule}` : '--'),
    },
    {
      label: 'Group Status',
      value: ride.group
        ? `${ride.group.joined ?? 0}/${ride.group.capacity ?? ride.group.min_to_confirm ?? '--'} Riders Joined`
        : 'Private Ride',
    },
    { label: 'Ride Category', value: ride.category || '--' },
    { label: 'Ride Type', value: ride.ride_name || '--' },
    { label: 'Passenger', value: String(ride.passengers ?? 0).padStart(2, '0') },
    { label: 'Ride Booked At', value: formatBookedAt(ride.created_at) },
    { label: 'Amount', value: ride.fare_total ? `$${ride.fare_total}` : '--' },
    { label: 'Payment Status', value: payment_status || '--' },
    { label: 'Payment Method', value: ride.payment_method ?? '--' },
  ];

  return (
    <section className="flex h-full min-h-0 flex-col">
      <h2 className="shrink-0 px-5 py-3 text-center text-[20px] font-semibold text-[#1C1C1C]">
        Current Ride Details
      </h2>

      <div className={cn('min-h-0 flex-1 overflow-y-auto p-[25px]', SCROLL_HIDDEN, BODY_BORDER)}>
        <div className="space-y-4">
          <div className="flex h-[50px] items-center justify-between gap-3 bg-[#F7F7F7]">
            <div>
              <p className="text-[12px] font-medium text-[#1C1C1C]">Group ID</p>
              <p className="text-[14px] font-semibold text-[#1C1C1C]">
                {ride.group?.id
                  ? `GR-${String(ride.group.id).padStart(5, '0')}`
                  : 'Private Ride'}
              </p>
            </div>
            <div className="flex h-[40px] w-[90px] flex-col items-center justify-center gap-1 bg-[#1C1C1C] text-center">
              <p className="text-[10px] leading-3 text-white/80">Booking ID</p>
              <p className="text-[12px] leading-3 font-semibold text-white">
                BID{String(ride.id).padStart(5, '0')}
              </p>
            </div>
          </div>

          <div>
            {rows.map((row) => (
              <div
                key={row.label}
                className="flex items-start justify-between gap-4 border-b border-dashed border-[#E5E5E5] py-[7px] last:border-b-0"
              >
                <span className="text-[12px] font-light text-[#000000]">{row.label}</span>
                <span className="max-w-[60%] text-right text-[14px] font-semibold text-[#000000]">
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex h-[40px] items-center justify-center gap-2.5 rounded-[6px] bg-[#F5F5F5] px-4">
            <span className="text-[14px] font-light text-[#1C1C1C]">AI Confidence</span>
            <AIConfidencePill confidence={ai_confidence} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Column 2: Profile ─────────────── */

function ProfileColumn({ data }: { data: BookingDetail }) {
  const rider = data.rider;
  const name = rider?.name ?? '--';
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const handleCopy = (text: string) => {
    void navigator.clipboard.writeText(text).catch(() => undefined);
  };

  return (
    <section className="flex h-full min-h-0 flex-col">
      <h2 className="shrink-0 px-5 py-3 text-center text-[20px] font-semibold text-[#1C1C1C]">Profile</h2>

      <div className={cn('min-h-0 flex-1 overflow-y-auto p-[25px]', SCROLL_HIDDEN, BODY_BORDER)}>
        {!rider ? (
          <div className="flex h-full items-center justify-center">
            <p className="text-[13px] text-[#6B6B6B]">Rider profile unavailable.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col items-center">
              <Avatar className="mb-[10px] size-[120px] shadow-[2.14px_2.14px_8.57px_0px_rgba(0,0,0,0.2)]">
                <AvatarImage src={storageUrl(rider.image)} alt={name} />
                <AvatarFallback>{initials || '--'}</AvatarFallback>
              </Avatar>
              <p className="text-[25px] font-bold text-[#1C1C1C]">{name}</p>
              <span className="rounded-full bg-[#F7F7F7] px-3 py-1 text-[12px] font-medium text-[#1C1C1C]">
                ID : {rider.unique_id ?? '--'}
              </span>
            </div>

            <div className="pt-4">
              <div className="flex items-center gap-2.5 border-b border-b-[0.5px] border-b-[#E5E5E5] py-3">
                <img src={genderMale} alt="" />
                <span className="text-[14px] font-semibold text-[#1C1C1C] capitalize">
                  {rider.gender ?? '--'}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2.5 border-b border-b-[0.5px] border-b-[#E5E5E5] py-3">
                <div className="flex items-center gap-2.5">
                  <img src={call} alt="" />
                  <span className="text-[14px] font-semibold text-[#1C1C1C]">
                    {rider.phone ?? '--'}
                  </span>
                  {rider.phone && (
                    <button
                      type="button"
                      aria-label="Copy phone"
                      onClick={() => handleCopy(rider.phone!)}
                      className="text-[#6B6B6B] hover:text-[#1C1C1C]"
                    >
                      <Copy className="size-4.5" strokeWidth={1.5} />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const rawPhone = rider?.phone ?? '';
                    const e164Phone = rawPhone
                      ? rawPhone.startsWith('+')
                        ? rawPhone
                        : `+${rawPhone}`
                      : '';

                    if (!e164Phone) {
                      toast.error('Rider has no phone number');
                      return;
                    }

                    useCallStore.getState().startCall({
                      phoneNumber: e164Phone,
                      riderName: rider?.name ?? 'Rider',
                      riderImage: rider?.image ? storageUrl(rider.image) : null,
                    });
                  }}
                  disabled={!rider?.phone}
                  className="flex h-[30px] items-center justify-self-end rounded-[15px] bg-[#D0FF13] px-7 text-[12px] font-semibold text-[#1C1C1C] hover:bg-[#E5E5E5] disabled:opacity-50"
                >
                  Call
                </button>
              </div>

              <div className="flex items-center gap-2.5 border-b border-b-[0.5px] border-b-[#E5E5E5] py-3">
                <img src={mail} alt="" />
                <span className="truncate text-[14px] font-semibold text-[#1C1C1C]">
                  {rider.email ?? '--'}
                </span>
                {rider.email && (
                  <button
                    type="button"
                    aria-label="Copy email"
                    onClick={() => handleCopy(rider.email!)}
                    className="text-[#6B6B6B] hover:text-[#1C1C1C]"
                  >
                    <Copy className="size-4.5" strokeWidth={1.5} />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5 border-b border-b-[0.5px] border-b-[#E5E5E5] py-3">
                <img src={balance} alt="" />
                <span className="text-[14px] text-[#1C1C1C]">
                  Balance :{' '}
                  <span className="font-semibold">
                    {rider.wallet_balance ? `$${rider.wallet_balance}` : '--'}
                  </span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 p-3">
              <StatBox label="Total Rides" value={String(rider.total_rides)} />
              <StatBox label="Completed" value={String(rider.completed)} />
              <StatBox label="Cancelled" value={String(rider.cancelled)} />
            </div>

            <p className="text-center text-[14px] text-[#6B6B6B]">
              Completed Last Ride :{' '}
              <span className="font-semibold text-[#1C1C1E]">
                {rider.last_completed_at ? formatBookedAt(rider.last_completed_at) : '--'}
              </span>
            </p>

            <button
              type="button"
              className="flex h-[40px] w-full items-center justify-center gap-2 rounded-full bg-[#D0FF13] text-[16px] font-semibold text-[#1C1C1C] hover:bg-[#D0FF13]"
            >
              View Profile <ArrowRight className="size-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─────────────── Column 3: History ─────────────── */

function RideHistoryColumn({ history }: { history: RiderHistoryItem[] }) {
  return (
    <section className="flex h-full min-h-0 flex-col">
      <h2 className="shrink-0 px-5 py-3 text-center text-[20px] font-semibold text-[#1C1C1C]">
        Ride History
      </h2>
      <div
        className={cn(
          'min-h-0 flex-1 space-y-[12px] overflow-y-auto border-t border-t-[#6B6B6B] p-[25px]',
          SCROLL_HIDDEN,
        )}
      >
        {history.length === 0 ? (
          <RideHistoryEmpty />
        ) : (
          <div className="space-y-[12px]">
            {history.map((item) => (
              <RideHistoryCard key={item.booking_id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function RideHistoryCard({ item }: { item: RiderHistoryItem }) {
  const statusStyles: Record<RiderHistoryItem['status'], string> = {
    completed: 'bg-[#E2FFEB] text-[#00A431]',
    cancelled: 'bg-[#FFEAE8] text-[#DD4132]',
    refunded: 'bg-[#F7F7F7] text-[#1C1C1C]',
    upcoming: 'bg-[#EFF6FF] text-[#3B82F6]',
  };

  const statusLabel: Record<RiderHistoryItem['status'], string> = {
    completed: 'Completed',
    cancelled: 'Cancelled',
    refunded: 'Refunded',
    upcoming: 'Upcoming',
  };

  const amountLabel = item.refund_amount ? 'Refund Amount' : 'Fare Amount';
  const amount = item.refund_amount ?? item.fare_amount;

  return (
    <div className="rounded-[15px] border border-[0.5px] border-[#E5E5E5] bg-white px-[14px] py-[12px]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[14px] leading-[18px] font-semibold text-[#1C1C1C]">
            {item.from_city || '--'}
          </p>
          <p className="truncate text-[12px] leading-[16px] font-light text-[#1C1C1C]">
            {item.source || '--'}
          </p>
        </div>
        <ArrowRight className="mt-[3px] size-[18px] shrink-0 text-[#1C1C1C]" strokeWidth={1.5} />
        <div className="min-w-0 flex-1 text-right">
          <p className="text-[14px] leading-[18px] font-semibold text-[#1C1C1C]">
            {item.to_city || '--'}
          </p>
          <p className="truncate text-[12px] leading-[16px] font-light text-[#1C1C1C]">
            {item.destination || '--'}
          </p>
        </div>
      </div>

      <div className="mt-[8px] flex items-center justify-between gap-2 border-b border-[#F0F0F0] pb-[8px]">
        <span className="text-[12px] text-[#6B6B6B]">
          Pickup At: {item.depart_at ? formatBookedAt(item.depart_at) : '--'}
        </span>
        <span className="flex items-center gap-[3px] rounded-[4px] bg-[#E5E5E5] px-[6px] text-[12px] font-semibold text-[#1C1C1C]">
          <img src={userBg} alt="" /> {String(item.passengers).padStart(2, '0')}
        </span>
      </div>

      <div className="mt-[10px] grid grid-cols-3 items-end gap-2.5">
        <div className="min-w-0 text-center">
          <p className="mb-0.5 text-[10px] leading-[14px] font-light text-[#1C1C1C]">Booking ID</p>
          <p className="text-[12px] leading-[16px] font-bold text-[#1C1C1C]">
            BID{String(item.booking_id).padStart(5, '0')}
          </p>
        </div>
        <div className="min-w-0 text-center">
          <p className="mb-0.5 text-[10px] leading-[14px] font-light text-[#1C1C1C]">
            {amountLabel}
          </p>
          <p className="text-[12px] leading-[16px] font-bold text-[#1C1C1C]">
            {amount ? `$${amount}` : '--'}
          </p>
        </div>
        <div className="flex items-center justify-center">
          <span
            className={cn(
              'flex h-[30px] w-full items-center justify-center rounded-[6px] text-[12px] leading-none font-medium',
              statusStyles[item.status],
            )}
          >
            {statusLabel[item.status]}
          </span>
        </div>
      </div>
    </div>
  );
}

function RideHistoryEmpty() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <Clock className="size-[37px] text-[#1C1C1C]" strokeWidth={1.5} />
      <p className="text-[20px] font-medium text-[#1C1C1C]">No previous rides yet.</p>
    </div>
  );
}

/* ─────────────── Small shared pieces ─────────────── */

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-2 py-2 text-center shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)]">
      <p className="border-b border-b-[0.3px] border-b-[#E5E5E5] pb-2 text-[14px] text-[#1C1C1C]">
        {label}
      </p>
      <p className="text-[25px] font-bold text-[#1C1C1C]">{value}</p>
    </div>
  );
}

function ColumnSkeleton({ title }: { title: string }) {
  return (
    <section className="flex h-full min-h-0 flex-col">
      <h2 className="shrink-0 px-5 py-3 text-center text-[20px] font-semibold text-[#1C1C1C]">
        {title}
      </h2>
      <div className={cn('min-h-0 flex-1 space-y-3 overflow-y-auto p-[25px]', SCROLL_HIDDEN, BODY_BORDER)}>
        <Skeleton className="h-[50px] w-full" />
        <Skeleton className="h-[30px] w-full" />
        <Skeleton className="h-[30px] w-full" />
        <Skeleton className="h-[30px] w-full" />
        <Skeleton className="h-[30px] w-full" />
      </div>
    </section>
  );
}

function AIConfidencePill({ confidence }: { confidence: string | null }) {
  if (!confidence) return <span className="w-[60px] text-[10px] text-[#6B6B6B]">--</span>;

  const styles: Record<string, string> = {
    high: 'bg-[#00A431] text-white',
    moderate: 'bg-[#FFB500] text-white',
    medium: 'bg-[#FFB500] text-white',
    low: 'bg-[#DD4132] text-white',
  };
  const cls = styles[confidence] ?? 'bg-gray-100 text-gray-700';

  return (
    <span
      className={cn(
        'inline-block rounded-[5px] px-4.5 py-[3px] text-[10px] font-semibold capitalize',
        cls,
      )}
    >
      {confidence}
    </span>
  );
}

/* ─────────────── helpers ─────────────── */

function formatSchedule(date: string | null, time: string | null): string {
  if (!date || !time) return '';
  const d = new Date(`${date}T${time}`);
  if (Number.isNaN(d.getTime())) return `${date} ${time}`;
  return d.toLocaleString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

function formatBookedAt(iso: string | null): string {
  if (!iso) return '--';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}