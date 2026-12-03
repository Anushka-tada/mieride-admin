// // src/components/bookings/components/enroute-details/enroute-detail.tsx
// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import { ArrowLeft, ChevronRight, Flag } from 'lucide-react';
// import { useState } from 'react';
// import { generatePath, useNavigate, useParams } from 'react-router';

// import { getErrorMessage } from '@/apis/client';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import { NotFound } from '@/components/common/feedback/not-found';
// import { Button } from '@/components/common/ui/button';
// import { Skeleton } from '@/components/common/ui/skeleton';
// import { paths } from '@/config/paths';
// import { queryKeys } from '@/config/query-keys';
// import type { Route, RouteStop } from '@/types/ride-routes.types';
// import { cn } from '@/utils/cn';
// import { formatInstantTime } from '@/utils/date-time';

// import { moveStop, routeQuery, withdrawRoute } from '../../apis/ride-routes.api';
// import { ReceiptDialog } from '../../receipt-dialog';
// import { Pin } from '../../route-cells';
// import { CELL, HEAD, bookingLabel } from '../../utils/route-labels';

// import { DriverCard, RouteSummaryBar } from '../../route-summary-bar';

// /** `near` reads differently at a pickup and at a drop-off — one state, two labels. */
// function driverStatus(stop: RouteStop): { text: string; tone: string } {
//   if (stop.driver_state === 'arrived') {
//     return {
//       text: `Arrived | ${formatInstantTime(stop.arrived_at) ?? '--'}`,
//       tone: 'bg-sky-50 text-sky-700',
//     };
//   }
//   if (stop.driver_state === 'near') {
//     return {
//       text: stop.kind === 'pickup' ? 'Near Pickup' : 'Heading to drop-off',
//       tone: 'bg-sky-50 text-sky-700',
//     };
//   }
//   return { text: 'Upcoming', tone: 'bg-muted text-muted-foreground' };
// }

// function riderStatus(stop: RouteStop): { text: string; tone: string } {
//   switch (stop.rider_state) {
//     case 'picked_up':
//       return {
//         text: `Picked up | ${formatInstantTime(stop.completed_at) ?? '--'}`,
//         tone: 'bg-emerald-50 text-emerald-700',
//       };
//     case 'dropped':
//       return {
//         text: `Dropped | ${formatInstantTime(stop.completed_at) ?? '--'}`,
//         tone: 'bg-rose-50 text-rose-700',
//       };
//     case 'onboard':
//       return { text: 'Onboard', tone: 'bg-amber-50 text-amber-700' };
//     default:
//       return { text: 'Waiting', tone: 'bg-amber-50 text-amber-700' };
//   }
// }

// /** The one transition this stop can still take, or null when it is finished. */
// function nextMove(stop: RouteStop): { move: 'near' | 'arrived' | 'complete'; label: string } | null {
//   if (stop.completed_at !== null) return null;
//   if (stop.driver_state === 'upcoming') return { move: 'near', label: 'Mark near' };
//   if (stop.driver_state === 'near') return { move: 'arrived', label: 'Mark arrived' };
//   return { move: 'complete', label: stop.kind === 'pickup' ? 'Mark picked up' : 'Mark dropped' };
// }

// /**
//  * Enroute Details: who is on the route, where the driver is, and what is left.
//  *
//  * The design tracks only. The stop controls are added here because nothing else can move a stop
//  * until the driver app ships, and without them a route can never reach settlement.
//  */
// export function EnrouteDetail() {
//   const { routeId } = useParams();
//   const id = Number(routeId);
//   const navigate = useNavigate();
//   const queryClient = useQueryClient();
//   const [receiptOpen, setReceiptOpen] = useState(false);

//   const route = useQuery({ ...routeQuery(id), enabled: Number.isInteger(id) && id > 0 });

//   const advance = useMutation({
//     mutationFn: ({ stopId, move }: { stopId: number; move: 'near' | 'arrived' | 'complete' }) =>
//       moveStop(id, stopId, move),
//     onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all }),
//   });

//   const withdraw = useMutation({
//     mutationFn: () => withdrawRoute(id),
//     onSuccess: async () => {
//       await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
//       void navigate(generatePath(paths.bookingsTab, { tab: 'manual' }));
//     },
//   });

//   if (!Number.isInteger(id) || id <= 0) return <NotFound />;
//   if (route.isPending) return <Skeleton className="my-6 h-[34rem] w-full" />;
//   if (route.isError) {
//     return (
//       <div className="py-10">
//         <ErrorState
//           title="Couldn't load this route"
//           error={route.error}
//           onRetry={() => void route.refetch()}
//         />
//       </div>
//     );
//   }

//   const data: Route = route.data;
//   const pickups = data.stops.filter((s) => s.kind === 'pickup');
//   const dropoffs = data.stops.filter((s) => s.kind === 'dropoff');

//   return (
//     <div className="space-y-5 py-6">
//       <div className="flex flex-wrap items-start justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-semibold">Enroute Details</h1>
//           <p className="text-sm text-muted-foreground">
//             Track the driver, riders, pickups, and drop-offs for this group.
//           </p>
//         </div>
//         <div className="flex items-center gap-2">
//           <Button
//             variant="ghost"
//             onClick={() => void navigate(generatePath(paths.bookingsTab, { tab: 'enroute' }))}
//           >
//             <ArrowLeft /> Back
//           </Button>
//           <Button variant="outline" onClick={() => setReceiptOpen(true)}>
//             Payment
//           </Button>
//           <Button disabled={withdraw.isPending} onClick={() => withdraw.mutate()}>
//             {withdraw.isPending ? 'Withdrawing…' : 'Withdraw'}
//           </Button>
//         </div>
//       </div>

//       <RouteSummaryBar route={data} />

//       {(advance.isError || withdraw.isError) && (
//         <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
//           {getErrorMessage(advance.error ?? withdraw.error)}
//         </p>
//       )}

//       <div className="grid gap-5 xl:grid-cols-[1fr_20rem]">
//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[820px] table-fixed border-separate border-spacing-0 text-left text-xs">
//             <colgroup>
//               <col className="w-10" />
//               <col className="w-28" />
//               <col className="w-64" />
//               <col className="w-32" />
//               <col className="w-40" />
//               <col className="w-40" />
//               <col className="w-32" />
//             </colgroup>
//             <thead>
//               <tr className="h-10">
//                 <th className={cn(HEAD, 'rounded-l-lg')}>
//                   <span className="sr-only">Stop</span>
//                 </th>
//                 <th className={HEAD}>Booking</th>
//                 <th className={HEAD}>Address</th>
//                 <th className={HEAD}>Scheduled For</th>
//                 <th className={HEAD}>Driver Status</th>
//                 <th className={HEAD}>Rider Status</th>
//                 <th className={cn(HEAD, 'rounded-r-lg')}>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {[pickups, dropoffs].map((group, g) =>
//                 group.map((stop, i) => {
//                   const driver = driverStatus(stop);
//                   const rider = riderStatus(stop);
//                   const move = nextMove(stop);
//                   return (
//                     <tr
//                       key={stop.id}
//                       className={cn(
//                         'border-b border-border/60',
//                         g === 1 && i === 0 && 'border-t-4 border-t-muted',
//                       )}
//                     >
//                       <td className={CELL}>
//                         <Pin kind={stop.kind} />
//                       </td>
//                       <td className={CELL}>{bookingLabel(stop.booking_id)}</td>
//                       <td className={cn(CELL, 'truncate text-left')} title={stop.address}>
//                         {stop.address}
//                       </td>
//                       <td className={CELL}>
//                         {/* Only pickups carry a scheduled time; a drop-off follows the driving. */}
//                         {stop.kind === 'pickup' && stop.scheduled_at
//                           ? `Pickup at | ${formatInstantTime(stop.scheduled_at)}`
//                           : '--'}
//                       </td>
//                       <td className={CELL}>
//                         <span className={cn('rounded-md px-2 py-1 font-semibold', driver.tone)}>
//                           {driver.text}
//                         </span>
//                       </td>
//                       <td className={CELL}>
//                         <span className={cn('rounded-md px-2 py-1 font-semibold', rider.tone)}>
//                           {rider.text}
//                         </span>
//                       </td>
//                       <td className={CELL}>
//                         {move === null ? (
//                           <span className="text-muted-foreground">Done</span>
//                         ) : (
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             disabled={advance.isPending}
//                             onClick={() => advance.mutate({ stopId: stop.id, move: move.move })}
//                           >
//                             {move.label} <ChevronRight />
//                           </Button>
//                         )}
//                       </td>
//                     </tr>
//                   );
//                 }),
//               )}
//             </tbody>
//           </table>
//           {/* The design also names the RIDER on each row. The route payload carries only the
//               booking id — see BACKEND-NOTES.md. */}
//         </div>

//         <DriverCard route={data} />
//       </div>

//       <TripProgress route={data} />

//       {data.all_delivered && (
//         <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent bg-accent/10 px-4 py-3">
//           <p className="text-sm font-medium">
//             Every rider has been dropped. The route stays here until the money is settled.
//           </p>
//           <Button
//             variant="accent"
//             onClick={() => void navigate(generatePath(paths.routeSettlement, { routeId: String(data.id) }))}
//           >
//             Settle this ride
//           </Button>
//         </div>
//       )}

//       <ReceiptDialog scope="route" id={id} open={receiptOpen} onOpenChange={setReceiptOpen} />
//     </div>
//   );
// }

// /** The stepper under the table: one node per stop, in order, then the flag. */
// function TripProgress({ route }: { route: Route }) {
//   const ordered = [
//     ...route.stops.filter((s) => s.kind === 'pickup'),
//     ...route.stops.filter((s) => s.kind === 'dropoff'),
//   ];
//   return (
//     <section className="rounded-xl border border-border px-5 py-4">
//       <h2 className="mb-4 text-lg font-semibold">Trip Progress</h2>
//       <ol className="flex items-center gap-0 overflow-x-auto pb-2">
//         {ordered.map((stop, i) => {
//           const done = stop.completed_at !== null;
//           return (
//             <li key={stop.id} className="flex min-w-24 flex-1 items-center">
//               <span
//                 className={cn(
//                   'grid size-8 shrink-0 place-items-center rounded-full border-2 text-[11px] font-semibold',
//                   done
//                     ? stop.kind === 'pickup'
//                       ? 'border-accent bg-emerald-500 text-white'
//                       : 'border-accent bg-rose-500 text-white'
//                     : 'border-border bg-surface text-muted-foreground',
//                 )}
//                 title={`${stop.kind === 'pickup' ? 'Pickup' : 'Drop-off'} — ${stop.address}`}
//               >
//                 {i + 1}
//               </span>
//               <span className={cn('h-1 flex-1', done ? 'bg-accent' : 'bg-border')} aria-hidden />
//             </li>
//           );
//         })}
//         <li>
//           <span
//             className={cn(
//               'grid size-8 place-items-center rounded-full border-2',
//               route.all_delivered ? 'border-accent bg-accent' : 'border-border bg-surface',
//             )}
//           >
//             <Flag className="size-4" aria-hidden />
//           </span>
//         </li>
//       </ol>
//     </section>
//   );
// }


// src/components/bookings/components/enroute-details/enroute-detail.tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ArrowRight,
  Check,
  Phone,
  ArrowLeft
} from 'lucide-react';
import { Fragment, useState } from 'react';
import { generatePath, useNavigate, useParams } from 'react-router';

import { getErrorMessage } from '@/apis/client';
import { ErrorState } from '@/components/common/feedback/error-state';
import { NotFound } from '@/components/common/feedback/not-found';
import { Button } from '@/components/common/ui/button';
import { Skeleton } from '@/components/common/ui/skeleton';
import { paths } from '@/config/paths';
import { queryKeys } from '@/config/query-keys';
import type { Route, RouteStop } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { formatInstantTime } from '@/utils/date-time';

import {
  moveStop,
  routeQuery,
  withdrawRoute,
} from '../../apis/ride-routes.api';
import { PaymentDialog } from '../../payment-details-common';
import {  twoDigits } from '../../utils/route-labels';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';


import sourceIcon from '@/assets/icons/green_location.svg';
import destinationIcon from '@/assets/icons/red_location.svg';
import tripTime from '@/assets/icons/tripTime.svg';
import carFillWhite from '@/assets/icons/carFillWhite.svg';
import source from '@/assets/icons/green_location.svg';
import destination from '@/assets/icons/red_location.svg';
import neonUser from '@/assets/icons/user_neon_bg-black.svg'
import profile from '@/assets/icons/profile.svg';
import blackFlag from '@/assets/icons/blackflag.svg'
import {
  TripChatDialog,
} from '../complete-details/trip-chat-dialog'
import { toast } from 'sonner';
import { useCallStore } from '@/call';
import { toE164 } from '@/utils/phone';
import { storageUrl } from '@/utils/storage-url';
import { WithdrawEnrouteDialog } from './withdraw-enroute-dialog';
import { DriverLevelBadge } from '@/components/common/ui/driver-level-badge';
import { DriverMetaLine } from '@/components/common/ui/driver-meta-line';



/* ─────────────── Status helpers ─────────────── */

function formatRiderId(id: number | string | null | undefined): string {
  if (id == null || id === '') return '--';
  const str = String(id).trim();
  if (/[a-zA-Z]/.test(str)) return str;
  return `MIEDR${str.padStart(4, '0')}`;
}

/** `near` reads differently at a pickup and at a drop-off — one state, two labels. */
function driverStatus(stop: RouteStop): { text: string; tone: string } {
  if (stop.driver_state === 'arrived') {
    return {
      text: `Arrived | ${formatInstantTime(stop.arrived_at) ?? '--'}`,
      tone: 'bg-[#E8F1FF] text-[#3B82F6]',
    };
  }
  if (stop.driver_state === 'near') {
    return {
      text: stop.kind === 'pickup' ? 'Near Pickup' : 'Heading to drop-off',
      tone: 'bg-[#E8F1FF] text-[#3B82F6]',
    };
  }
  return { text: 'Upcoming', tone: 'bg-[#E5E5E5] text-[#1C1C1C]' };
}

function riderStatus(stop: RouteStop): { text: string; tone: string } {
  switch (stop.rider_state) {
    case 'picked_up':
      return {
        text: `Picked up | ${formatInstantTime(stop.completed_at) ?? '--'}`,
        tone: 'bg-[#E2FFEB] text-[#00A431]',
      };
    case 'dropped':
      return {
        text: `Dropped | ${formatInstantTime(stop.completed_at) ?? '--'}`,
        tone: 'bg-[#FFEBE9] text-[#DD4132]',
      };
    case 'onboard':
      return { text: 'Onboard', tone: 'bg-[#FFF1CF] text-[#FFB500]' };
    default:
      return { text: 'Waiting', tone: 'bg-[#FFF1CF] text-[#FFB500]' };
  }
}

/** The one transition this stop can still take, or null when it is finished. */
// function nextMove(stop: RouteStop): { move: 'near' | 'arrived' | 'complete'; label: string } | null {
//   if (stop.completed_at !== null) return null;
//   if (stop.driver_state === 'upcoming') return { move: 'near', label: 'Mark near' };
//   if (stop.driver_state === 'near') return { move: 'arrived', label: 'Mark arrived' };
//   return { move: 'complete', label: stop.kind === 'pickup' ? 'Mark picked up' : 'Mark dropped' };
// }

/* ─────────────── Screen ─────────────── */

export function EnrouteDetail() {
  const { routeId } = useParams();
  const id = Number(routeId);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
 const [receiptId, setReceiptId] = useState<number | null>(null);
const [chatBookingId, setChatBookingId] = useState<number | null>(null);
const [withdrawOpen, setWithdrawOpen] = useState(false); 

  const route = useQuery({ ...routeQuery(id), enabled: Number.isInteger(id) && id > 0 });

  const advance = useMutation({
    mutationFn: ({ stopId, move }: { stopId: number; move: 'near' | 'arrived' | 'complete' }) =>
      moveStop(id, stopId, move),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all }),
  });

 const withdraw = useMutation({
  mutationFn: () => withdrawRoute(id),
  onSuccess: async () => {
    setWithdrawOpen(false);   
    await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
    void navigate(generatePath(paths.bookingsTab, { tab: 'manual' }));
  },
  onError: () => {
    setWithdrawOpen(false);  
  },
});

  if (!Number.isInteger(id) || id <= 0) return <NotFound />;
  if (route.isPending) return <Skeleton className="my-6 h-[34rem] w-full" />;
  if (route.isError) {
    return (
      <div className="py-10">
        <ErrorState
          title="Couldn't load this route"
          error={route.error}
          onRetry={() => void route.refetch()}
        />
      </div>
    );
  }

  const data: Route = route.data;
  // const pickups = data.stops.filter((s) => s.kind === 'pickup');
  // const dropoffs = data.stops.filter((s) => s.kind === 'dropoff');

  
  const pickups = data.stops
    .filter((s) => s.kind === 'pickup')
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0)); 

  const dropoffs = data.stops
    .filter((s) => s.kind === 'dropoff')
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0)); 

  return (
    <div className="space-y-5">
      {/* Header */}
     {/* Header */}
<div className="flex flex-wrap items-start justify-between gap-4">
  <div>
    <h1 className="text-[20px] font-bold text-[#1C1C1C]">Enroute Details</h1>
    <p className="text-[14px] font-medium text-[#1C1C1C]">
      Track the driver, riders, pickups, and drop-offs for this group.
    </p>
  </div>
  <div className="flex items-center gap-2.5">
    <Button
      variant="outline"
      onClick={() =>
        void navigate(generatePath(paths.bookingsTab, { tab: 'enroute' }))
      }
      className="h-[40px] rounded-[8px] border border-[#1C1C1C] bg-white px-5 text-[15px] font-semibold text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#F7F7F7]"
    >
      <ArrowLeft className="size-4" />
      Back
    </Button>
   <Button
  variant="outline"
  onClick={() => setReceiptId(id)}
  className="h-[40px] w-[120px] rounded-[8px] border border-[#1C1C1C] bg-white text-[15px] font-semibold text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#F7F7F7] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white"
>
  Payment
</Button>
    <Button
  disabled={withdraw.isPending}
  onClick={() => setWithdrawOpen(true)}  
  className="h-[40px] w-[120px] rounded-[8px] bg-[#1C1C1C] text-[15px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#333]"
>
  {withdraw.isPending ? 'Withdrawing…' : 'Withdraw'}
</Button>
  </div>
</div>

      {/* Lime summary banner */}
      <RouteSummaryBanner route={data} />

      {(advance.isError || withdraw.isError) && (
        <p className="rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
          {getErrorMessage(advance.error ?? withdraw.error)}
        </p>
      )}

      {/* Table + Driver card */}
      <div className="grid gap-5 xl:grid-cols-[1fr_18rem]">
        <div className="overflow-x-auto  ">
          <table className="w-full min-w-[880px] table-fixed border-separate border-spacing-0 text-left text-xs">
            <colgroup>
              <col className="w-[3%]" />
              <col className="w-[15%]" />
              <col className="w-[12%]" />
              <col className="w-[9%]" />
              <col className="w-[15%]" />
              <col className="w-[14%]" />
              <col className="w-[15%]" />
              <col className="w-[17%]" />
            </colgroup>
            <thead>
              <tr>
                <th className="bg-[#E5E5E5] px-3 py-[8px] text-center text-[12px] font-semibold text-[#1C1C1C] first:rounded-l-[7px]" />
                <th className="bg-[#E5E5E5] px-3 py-[8px] text-center text-[12px] font-semibold text-[#1C1C1C]">
                  Rider
                </th>
                <th className="bg-[#E5E5E5] px-3 py-[8px] text-center text-[12px] font-semibold text-[#1C1C1C]">
                  Address
                </th>
                <th className="bg-[#E5E5E5] px-3 py-[8px] text-center text-[12px] font-semibold text-[#1C1C1C]">
                  Passengers
                </th>
                <th className="bg-[#E5E5E5] px-3 py-[8px] text-center text-[12px] font-semibold text-[#1C1C1C]">
                  Scheduled For
                </th>
                <th className="bg-[#E5E5E5] px-3 py-[8px] text-center text-[12px] font-semibold text-[#1C1C1C]">
                  Driver Status
                </th>
                <th className="bg-[#E5E5E5] px-3 py-[8px] text-center text-[12px] font-semibold text-[#1C1C1C] last:rounded-r-[7px]">
                  Rider Status
                </th>
                <th className="bg-[#E5E5E5] px-3 py-[8px] text-center text-[12px] font-semibold text-[#1C1C1C] last:rounded-r-[7px]">
                  Contact
                </th>
              </tr>
            </thead>
      <tbody>
  {[pickups, dropoffs].map((group, g) => (
    <Fragment key={g}>
      {/* Horizontal divider — only between the pickup group and dropoff group */}
      {g === 1 && group.length > 0 && (
        <tr aria-hidden>
          <td colSpan={8} className="h-[1px] bg-[#E5E5E5] p-0" />
        </tr>
      )}

      {group.map((stop, i) => {
        const dstat = driverStatus(stop);
        const rstat = riderStatus(stop);
     
        const isPickup = stop.kind === 'pickup';
        const isLastOfGroup = i === group.length - 1;

        return (
          <tr key={stop.id}>
     {/* Pin icon + dashed connectors — above (except first) and below (except last) */}
<td className="relative z-10 h-[50px] overflow-visible bg-white px-2 align-middle">
  {/* Line ABOVE the icon — skips the first stop of each group */}
  {i > 0 && (
    <span
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-[-30px]  h-[50px] w-px -translate-x-1/2 border-l border-dashed border-[#BDBDBD]"
    />
  )}

  {/* Pin icon */}
  <div className="flex items-center justify-center z-10">
    {isPickup ? (
      <img src={source} alt="" className="size-[20px] z-20" />
    ) : (
      <img src={destination} alt="" className="size-[20px] z-30" />
    )}
  </div>

  {/* Line BELOW the icon — skips the last stop of each group */}
  {!isLastOfGroup && (
    <span
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-[32px] z-20 h-[60px] w-px -translate-x-1/2 border-l border-dashed border-[#BDBDBD]"
    />
  )}
</td>

            {/* Rider — avatar + name + id */}
                      {/* Rider — avatar + name + id */}
            <td className="h-[50px] bg-white px-3 align-middle">
              <div className="flex items-center gap-2.5">
                
                {/* Avatar with API Image */}
                <Avatar className="size-[35px] shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.08)]">
                  <AvatarImage src={storageUrl(stop.rider_image)} alt={stop.rider_name || 'Rider'} />
                  <AvatarFallback className="text-[10px] bg-[#E5E5E5] text-[#6B6B6B] font-bold">
                    {stop.rider_name?.substring(0, 2).toUpperCase() || '--'}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0">
                  {/* Rider ID (MIEDR...) */}
                  <p className="truncate text-[10px] font-medium text-[#6B6B6B]">
                    {formatRiderId(stop.rider_id)}
                  </p>
                  {/* Rider Name */}
                  <p className=" text-[12px] font-semibold text-[#1C1C1E]">
                    {stop.rider_name ?? '--'}
                  </p>
                </div>
              </div>
            </td>

            {/* Address */}
            <td className="bg-white px-3 align-middle">
              <span
                className="text-[10px] font-medium leading-snug text-[#1C1C1C]"
                title={stop.address}
              >
                {stop.address}
              </span>
            </td>

            {/* Passengers — dark pill */}
<td className="h-[50px] bg-white px-3 text-center align-middle">
  <span className="inline-flex h-[24px] items-center gap-[3px] rounded-[5px] bg-[#E5E5E5] px-1.5 text-[11px] font-medium text-[#1C1C1C]">
    <img src={neonUser} alt="" className="size-[16px]" />
   {twoDigits(stop.passengers ?? 1)}
  </span>
</td>
            {/* Scheduled For — pickup only */}
          
<td className="h-[50px] bg-white px-3 text-center align-middle">
  <span className="text-[10px] font-medium text-[#1C1C1C]">
    {stop.scheduled_at
      ? `${isPickup ? 'Pickup at' : 'Drop-off at'} | ${formatInstantTime(stop.scheduled_at)}`
      : '--'}
  </span>
</td>
            {/* Driver Status */}
            <td className="h-[50px] bg-white px-3 text-center align-middle">
              <span
                className={cn(
                  'inline-flex items-center rounded-[4px] px-[7px] py-1 text-[10px] font-medium',
                  dstat.tone,
                )}
              >
                {dstat.text}
              </span>
            </td>

            {/* Rider Status */}
            <td className="h-[50px] bg-white px-3 text-center align-middle">
              <span
                className={cn(
                  'inline-flex items-center rounded-[4px] px-[7px] py-1 text-[10px] font-medium',
                  rstat.tone,
                )}
              >
                {rstat.text}
              </span>
            </td>

            {/* Contact — phone + Trip Chat (pickup only) */}
                   {/* Contact — phone + Trip Chat (pickup only) */}
            <td className="h-[50px] bg-white px-3 text-center align-middle">
              <div className="flex items-center justify-center gap-2">
                {isPickup && (
                  <>
                    {/* <button
                      type="button"
                      aria-label="Call rider"
                      className="grid size-[30px] place-items-center rounded-[7px] bg-[#3B82F6] text-white transition-colors hover:bg-[#2563EB]"
                    >
                      <Phone className="size-[14px] fill-current" strokeWidth={2.2} />
                    </button> */}
                    
                    <button
  type="button"
  aria-label="Call rider"
  onClick={() => {
    const rawPhone = stop.rider_phone; 
    if (!rawPhone) {
      toast.error('Rider has no phone number');
      return;
    }
    
    const e164Phone = toE164(rawPhone);
    if (!e164Phone) return;

    useCallStore.getState().startCall({
      phoneNumber: e164Phone,
      riderName: stop.rider_name || 'Rider',
      riderImage: null, 
    });
  }}
  disabled={!stop.rider_phone} 
  className="grid size-[30px] place-items-center rounded-[7px] bg-[#3B82F6] text-white transition-colors hover:bg-[#2563EB] disabled:opacity-50 disabled:cursor-not-allowed"
>
  <Phone className="size-[14px] fill-current" strokeWidth={2.2} />
</button>

                    <button
                      type="button"
                    onClick={() => setChatBookingId(stop.booking_id)}
                      className="inline-flex h-[30px] items-center gap-1.5 rounded-[6px] bg-[#D0FF13] px-3 text-[12px] font-semibold text-[#1C1C1C] transition-colors hover:bg-[#D0FF13]"
                    >
                      Trip Chat
                    </button>
                  </>
                )}
              </div>
            </td>
          </tr>
        );
      })}
    </Fragment>
  ))}
</tbody>
          </table>
          {/* The design also names the RIDER on each row. The route payload carries only the
              booking id — see BACKEND-NOTES.md. */}
        </div>

        <DriverCard route={data} />
      </div>

      <TripProgress route={data} />

      {data.all_delivered && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#D0FF13] bg-[#EFFF9F] px-4 py-3">
          <p className="text-[13px] font-medium text-[#1C1C1C]">
            Every rider has been dropped. The route stays here until the money is settled.
          </p>
          <Button
            onClick={() =>
              void navigate(generatePath(paths.routeSettlement, { routeId: String(data.id) }))
            }
            className="h-[38px] rounded-[8px] bg-[#1C1C1C] px-5 text-[12px] font-semibold text-white hover:bg-[#333]"
          >
            Settle this ride
          </Button>
        </div>
      )}

      <PaymentDialog
  routeId={receiptId}
  open={receiptId !== null}
  onOpenChange={(open) => !open && setReceiptId(null)}
/>

      <TripChatDialog
  open={chatBookingId !== null}
  onOpenChange={(open) => !open && setChatBookingId(null)}
  bookingId={chatBookingId}
  rider={{ 
    // Agar API stop mein rider image de rahi hai toh wo pass karein, warna null
    name: data.stops.find(s => s.booking_id === chatBookingId)?.rider_name ?? 'Rider', 
    image: null 
  }}
  driver={{ 
    name: data.driver?.name ?? 'Driver', 
    image: data.driver?.image ?? null 
  }}
/>
      
      <WithdrawEnrouteDialog
  open={withdrawOpen}
  onOpenChange={(open) => !open && !withdraw.isPending && setWithdrawOpen(false)}
  onConfirm={() => {
    withdraw.mutate();
  }}
  pending={withdraw.isPending}
/>     
    </div>
  );
}

/* ─────────────── Lime summary banner ─────────────── */

function RouteSummaryBanner({ route }: { route: Route }) {
  return (
    <div className="flex h-[80px] items-stretch bg-[#FFFFFF] p-[10px]">
      {/* Group ID — dark square */}
      <div className="flex h-[60px] min-w-[150px] shrink-0 flex-col justify-center bg-[#1C1C1C] px-4 text-white">
        <span className="text-[12px] text-white/70">Group ID</span>
        <span className="text-[16px] font-semibold leading-tight">{route.group_id}</span>
      </div>

      <div className="flex flex-1 items-stretch">
        {/* Route — Source → Destination */}
        <div className='relative flex flex-1 flex-col items-end pr-5 '>
          <div>
             <div className="text-[12px] font-medium text-[#6B6B6B] ">Route</div>
        <div className="flex gap-6">
          <div className="flex items-center gap-2.5">
            <img src={sourceIcon} alt="" className="size-[16px]" />
            <div>
           
              <div className="text-[16px] font-bold text-[#1C1C1C]">{route.from_city}</div>
            </div>
          </div>
          <ArrowRight className="size-[18px] text-[#1C1C1C]" strokeWidth={1.8} />
          <div className="flex items-center gap-2.5">
            <img src={destinationIcon} alt="" className="size-[16px]" />
            <div>
           
              <div className="text-[16px] font-bold text-[#1C1C1C]">{route.to_city}</div>
            </div>
          </div>
          <span
            aria-hidden
            className="absolute right-0 top-[2px] bottom-[2px] w-px bg-[#6B6B6B]/50"
          />
        </div>
          </div>
        </div>

        {/* Trip Estimate */}
        <div className="relative flex items-center justify-center gap-2 px-10">
          <img src={tripTime} alt="" />
          <div>
            <div className="text-[12px] font-medium text-[#6B6B6B]">Trip Estimate</div>
            <div className="text-[16px] font-bold text-[#1C1C1C]">
              {route.route_minutes ?? '--'} min | {route.distance_km ?? '--'} km
            </div>
          </div>
          <span
            aria-hidden
            className="absolute right-0 top-[2px] bottom-[2px] w-px bg-[#6B6B6B]/50"
          />
        </div>

        {/* Chips */}
        <div className="flex flex-1 items-center justify-center gap-2 pl-5">
          <span className="rounded-[7px] border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
            {route.category ?? '--'}
          </span>
          <span className="rounded-[7px] border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
            {route.ride_type ?? '--'}
          </span>
          {route.passengers !== null && (
            <span className="rounded-[7px]  bg-[#E8F1FF] px-3 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
              {twoDigits(route.passengers)} Passengers
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────── Driver card ─────────────── */

function DriverCard({ route }: { route: Route }) {
  const driver = route.driver;
  if (!driver) {
    return (
      <aside className="rounded-[15px] border border-[#E5E5E5] bg-white p-5">
        <p className="py-10 text-center text-[12px] text-[#6B6B6B]">No driver assigned</p>
      </aside>
    );
  }

  const initials = driver.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const vehicle = driver.vehicle_name
    ? `${driver.vehicle_name}${driver.vehicle_colour ? ` (${driver.vehicle_colour})` : ''}`
    : '--';

  // const metaParts: string[] = [];
  // if (driver.routes_completed === 0) metaParts.push('New', '1st Ride');
  // else metaParts.push(`${driver.routes_completed} Rides`);
  // if (driver.acceptance_rate !== null) metaParts.push(`${driver.acceptance_rate}% AR`);

    const handleCallDriver = () => {
    const phoneNumber = toE164(driver.phone);
    if (!phoneNumber) {
      toast.error('Driver has no phone number');
      return;
    }
    useCallStore.getState().startCall({
      phoneNumber,
      riderName: driver.name,
      riderImage: driver.image ? storageUrl(driver.image) : null,
    });
  };

  return (
    <aside className="rounded-[15px] border border-[#E5E5E5] bg-white p-5">
      {/* Avatar + ID + name + meta */}
      <div className="flex items-start gap-[8px]">
        <div className="size-[65px] shrink-0 overflow-hidden rounded-[10px] bg-[#E5E5E5]">
          {driver.image ? (
           <img src={storageUrl(driver.image)}/>
          ) : (
            <div className="grid h-full place-items-center text-[20px] font-bold text-[#6B6B6B]">
              {initials}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
           <div className="flex items-center gap-2 mb-1">
            <span className="inline-block rounded-[5px] bg-[#353535] px-4 py-1 text-[10px] font-medium text-white">
              ID: {driver.unique_id ?? '--'}
            </span>
            <DriverLevelBadge level={driver.level} />
          </div>
          
          <p className="mt-1 text-[16px] font-bold leading-tight text-[#1C1C1C]">{driver.name}</p>
          {/* <p className="text-[12px] font-medium text-[#1C1C1C]">{metaParts.join(' · ')}</p> */}
          <DriverMetaLine
            rating={driver.rating}
            routes_completed={driver.routes_completed}
            acceptance_rate={driver.acceptance_rate}
          />
        </div>
      </div>

      {/* Vehicle pill */}
      <div className="mt-4 flex h-[30px] items-center justify-center gap-[6px] rounded-[5px] bg-[#1C1C1C] px-4 w-[160px] text-white">
        <img src={carFillWhite} alt="" className="size-[18px]" />
        <span className="text-[16px] font-bold">{driver.vehicle_no ?? '--'}</span>
      </div>
      <p className="mt-2 text-[14px] font-semibold text-[#1C1C1C]">{vehicle}</p>

      {/* Actions */}
      <div className="mt-10 space-y-2">
        <div className="grid grid-cols-2 gap-2">
                  <button
            type="button"
            onClick={handleCallDriver}
            disabled={!driver.phone}
            className="inline-flex h-[40px] items-center justify-center gap-2 rounded-[10px] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] border border-[#1C1C1C] bg-white text-[14px] font-semibold text-[#1C1C1C] transition-colors hover:bg-[#F7F7F7] disabled:cursor-not-allowed disabled:opacity-50"
          >
           <Phone className='size-4' />
            Call
          </button>
         <button
          disabled 
          type="button"
        className="inline-flex h-[40px] w-full items-center justify-center gap-2 rounded-[10px] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] border border-[#1C1C1C] bg-white text-[14px] font-semibold text-[#1C1C1C] transition-colors hover:bg-[#F7F7F7] disabled:cursor-not-allowed disabled:opacity-70"
      >
            <img src={profile}/>
          Profile
        </button>
        </div>
      
      </div>
    </aside>
  );
}

/* ─────────────── Trip Progress stepper ─────────────── */

/* ─────────────── Trip Progress stepper ─────────────── */

function TripProgress({ route }: { route: Route }) {
  const pickups = route.stops
    .filter((s) => s.kind === 'pickup')
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
  const dropoffs = route.stops
    .filter((s) => s.kind === 'dropoff')
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));

  const ordered = [...pickups, ...dropoffs];
  if (ordered.length === 0) return null;

  return (
    <section className="overflow-x-auto rounded-[15px] border border-[#E5E5E5] bg-white p-5">
      <h2 className="mb-[13px] text-[16px] font-semibold text-[#1C1C1C]">Trip Progress</h2>

      <ol className="flex w-full items-center">
        {ordered.map((stop, i) => {
          const done = stop.completed_at !== null;
          const isPickup = stop.kind === 'pickup';
          const isLastStop = i === ordered.length - 1;
          const isOnlyTwoStops = ordered.length === 2; // 👈 Check: 1 Pickup + 1 Dropoff
          const showNumber = isPickup;

          return (
            <Fragment key={stop.id}>
              {/* Hide the last dropoff circle if there are only 2 stops in total */}
              {!(isOnlyTwoStops && !isPickup) && (
                <>
                  <li className="flex shrink-0 items-center">
                    <span
                      className={cn(
                        'grid size-[34px] shrink-0 place-items-center rounded-full border-[3px] bg-white transition-colors',
                        done ? 'border-[#D0FF13]' : 'border-[#E5E5E5]',
                      )}
                      title={`${isPickup ? 'Pickup' : 'Drop-off'} — ${stop.address}`}
                    >
                      <span
                        className={cn(
                          'grid size-[19px] place-items-center rounded-full text-[11px] font-bold',
                          done
                            ? isPickup
                              ? 'bg-[#00A431] text-white'
                              : 'bg-[#DD4132] text-white'
                            : 'bg-white text-[#9B9B9B]',
                        )}
                      >
                        {done && isPickup ? (
                          <Check className="size-[13px]" strokeWidth={3} />
                        ) : showNumber ? (
                          i + 1
                        ) : (
                          <img src={destinationIcon} className="size-[12px] opacity-70" alt="" />
                        )}
                      </span>
                    </span>
                  </li>

                  {/* Connector Line */}
                  {!isLastStop && (
                    <span
                      aria-hidden
                      className="h-[4px] flex-1 bg-[#D0FF13]"
                    />
                  )}
                </>
              )}
            </Fragment>
          );
        })}

        {/* Connector from last stop to flag */}
        <span aria-hidden className="h-[4px] flex-1 bg-[#D0FF13]" />

        {/* Final Flag */}
        <li className="flex shrink-0 items-center">
          <span
            className={cn(
              'grid size-[34px] shrink-0 place-items-center rounded-full border-[3px] bg-white',
              route.all_delivered ? 'border-[#D0FF13]' : 'border-[#E5E5E5]',
            )}
          >
            <img src={blackFlag} alt="" className="size-[16px]" />
          </span>
        </li>
      </ol>
    </section>
  );
}