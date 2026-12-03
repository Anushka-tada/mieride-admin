// // src/components/bookings/route-overview-sheet.tsx
// import { MoveRight, Users } from 'lucide-react';

// import {
//   Sheet,
//   SheetBody,
//   SheetContent,
//   SheetDescription,
//   SheetHeader,
//   SheetTitle,
// } from '@/components/common/ui/sheet';
// import type { Route, RouteStop } from '@/types/ride-routes.types';
// import { cn } from '@/utils/cn';
// import { formatInstant } from '@/utils/date-time';

// import { bookingLabel, stopLabel, twoDigits } from './utils/route-labels';
// import { Pin } from './route-cells';

// interface Props {
//   route: Route | null;
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
// }

// /** View Route: the stop order, read-only. Edit Route is the same list with the figures editable. */
// export function RouteOverviewSheet({ route, open, onOpenChange }: Props) {
//   return (
//     <Sheet open={open} onOpenChange={onOpenChange}>
//       <SheetContent>
//         <SheetHeader>
//           <SheetTitle>Route Overview</SheetTitle>
//           <SheetDescription>Review stop order, addresses, distance, time, and passengers.</SheetDescription>
//         </SheetHeader>
//         {route && (
//           <SheetBody>
//             <RouteSummaryCard route={route} />
//             <RouteStatsRow route={route} />
//             <StopTimeline stops={route.stops} />
//           </SheetBody>
//         )}
//       </SheetContent>
//     </Sheet>
//   );
// }

// /** The city pair with the ride type and the head count — shared by the three route sheets. */
// export function RouteSummaryCard({ route }: { route: Route }) {
//   return (
//     <div className="rounded-xl bg-muted px-4 py-3">
//       <div className="flex items-center justify-between gap-3">
//         <span className="flex min-w-0 items-center gap-2 text-base font-semibold">
//           <Pin kind="pickup" className="size-4" />
//           <span className="truncate">{route.from_city}</span>
//         </span>
//         <MoveRight className="size-4 shrink-0 text-muted-foreground" />
//         <span className="flex min-w-0 items-center gap-2 text-base font-semibold">
//           <Pin kind="dropoff" className="size-4" />
//           <span className="truncate">{route.to_city}</span>
//         </span>
//       </div>
//       <div className="mt-3 flex flex-wrap items-center gap-2">
//         <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[11px] font-semibold">
//           <Users className="size-3" aria-hidden />
//           {route.ride_type}
//         </span>
//         {route.passengers !== null && (
//           <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[11px] font-semibold">
//             {twoDigits(route.passengers)} Passengers
//           </span>
//         )}
//       </div>
//     </div>
//   );
// }

// function RouteStatsRow({ route }: { route: Route }) {
//   const cells: [string, string][] = [
//     ['First Pickup Time', formatInstant(route.first_pickup_at) ?? '--'],
//     ['Distance', route.distance_km === null ? '--' : `${route.distance_km} Km`],
//     ['Route Time', route.route_minutes === null ? '--' : `${route.route_minutes} min`],
//   ];
//   return (
//     <div className="grid grid-cols-3 divide-x divide-border rounded-xl border border-border">
//       {cells.map(([label, value]) => (
//         <div key={label} className="px-3 py-3 text-center">
//           <div className="text-[11px] text-muted-foreground">{label}</div>
//           <div className="text-sm font-semibold">{value}</div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export function StopTimeline({ stops }: { stops: RouteStop[] }) {
//   const pickups = stops.filter((s) => s.kind === 'pickup');
//   const dropoffs = stops.filter((s) => s.kind === 'dropoff');

//   if (stops.length === 0) {
//     return <p className="py-8 text-center text-xs text-muted-foreground">This route has no stops.</p>;
//   }

//   return (
//     <ol className="space-y-0">
//       {[...pickups, ...dropoffs].map((stop, i, all) => {
//         const within = stop.kind === 'pickup' ? pickups : dropoffs;
//         const index = within.indexOf(stop);
//         return (
//           <li key={stop.id} className="grid grid-cols-[1.25rem_6.5rem_1fr] items-start gap-3">
//             <span className="flex flex-col items-center">
//               <Pin kind={stop.kind} />
//               {i < all.length - 1 && <span className="h-7 w-px border-l border-dashed border-border" />}
//             </span>
//             <span className="text-[11px] text-muted-foreground">
//               {stopLabel(within.length, index, stop.kind)}
//             </span>
//             <span
//               className={cn('border-l border-border pl-3 text-[13px]', i < all.length - 1 && 'pb-3')}
//               title={bookingLabel(stop.booking_id)}
//             >
//               {stop.address}
//             </span>
//           </li>
//         );
//       })}
//     </ol>
//   );
// }




// design fixed

// src/components/bookings/route-overview-sheet.tsx
//
// View Route: right-side slide-in panel matching the Edit Route dialog's chrome — same
// vertical Close tab, same header block, same source/destination pill. The body lists the
// stop order read-only: icon + label + divider + address, with a dashed connector between
// the pickup pins and between the drop-off pins.
import { MoveRight,  X } from 'lucide-react';
import singleUser from '@/assets/icons/singleUser.svg'
import multiUser from '@/assets/icons/multiUsers.svg'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import type { Route, RouteStop } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { formatInstant } from '@/utils/date-time';

import sourceLocation from '@/assets/icons/sourceIcon.svg';
import destinationLocation from '@/assets/icons/destinationIcon.svg';

import { bookingLabel, stopLabel, twoDigits } from './utils/route-labels';

const SCROLL_HIDDEN =
  '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

interface Props {
  route: Route | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const getRideTypeLabel = (rideType: string) => {
  const type = (rideType || '').toLowerCase();
  if (type.includes('premium')) return 'Premium Ride';
  if (type.includes('share') || type.includes('sharing')) return 'Shared Ride';
  if (type.includes('private') || type.includes('personal')) return 'Private Ride';
  return rideType || 'Ride';
};

/** View Route: the stop order, read-only. Edit Route is the same list with the figures editable. */
export function RouteOverviewSheet({ route, open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn(
          'fixed left-[240px] right-0 top-[62px] bottom-0 z-40',
          'bg-black/10 backdrop-blur-xs',
        )}
        className={cn(
          'fixed right-0 top-[62px] bottom-0 left-auto z-50',
          'translate-x-0 translate-y-0',
          'w-[500px] max-w-full',
          'flex flex-col gap-0 p-0',
          'bg-transparent',
          'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Route Overview</DialogTitle>
        <DialogDescription className="sr-only">
          Review stop order, addresses, distance, time, and passengers.
        </DialogDescription>

        {/* Vertical Close tab, glued to the left edge */}
        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -left-9 top-1/2 z-30 -translate-y-1/2',
              'flex h-[120px] w-[35px] flex-col items-center justify-center gap-2',
              'rounded-l-[10px] bg-[#1C1C1C] text-[12px] font-semibold text-white',
              'transition-colors hover:bg-[#333333]',
            )}
          >
            <span className="rotate-180 [writing-mode:vertical-rl] tracking-wide">Close</span>
            <X className="size-4" />
          </button>
        </DialogClose>

        {route && <RouteOverviewBody route={route} />}
      </DialogContent>
    </Dialog>
  );
}

/* ─────────────── Body ─────────────── */

function RouteOverviewBody({ route }: { route: Route }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-l-2xl bg-white shadow-[-8px_0_30px_rgba(0,0,0,0.15)]">
      {/* Header */}
      <div className="shrink-0 p-5 pb-4">
        <h2 className="text-[20px] font-bold text-[#1C1C1C]">Route Overview</h2>
        <p className="text-[14px] text-[#1C1C1C]">
          Review stop order, addresses, distance, time, and passengers.
        </p>
      </div>

      {/* Scrollable body */}
      <div className={cn('min-h-0 flex-1 overflow-y-auto px-5 pb-5', SCROLL_HIDDEN)}>
        <RouteSummaryCard route={route} />
        <RouteStatsRow route={route} />
        <StopTimeline stops={route.stops} />
      </div>
    </div>
  );
}

/* ─────────────── Summary pill ─────────────── */

/** The city pair with the ride type and the head count — shared by the three route sheets. */
export function RouteSummaryCard({ route }: { route: Route }) {
  return (
    <div className="rounded-[10px] bg-[#F7F7F7] px-4 py-3">
      {/* City pair — pin icon, city, arrow, pin icon, city */}
      <div className="flex h-[36px] items-center justify-between px-3">
        <div className="flex items-center gap-[6px]">
          <img src={sourceLocation} alt="" className="size-4 shrink-0" />
          <span className="text-[16px] font-semibold text-[#1C1C1C]">{route.from_city}</span>
        </div>
        <MoveRight className="size-[18px] text-[#1C1C1C]" strokeWidth={1.6} />
        <div className="flex items-center gap-[6px]">
          <img src={destinationLocation} alt="" className="size-4 shrink-0" />
          <span className="text-[16px] font-semibold text-[#1C1C1C]">{route.to_city}</span>
        </div>
      </div>

      {/* Chips: ride type + passengers */}
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="inline-flex h-[25px] items-center gap-1.5 border border-[#E5E5E5] rounded-full bg-white px-[10px] text-[12px] font-medium text-[#1C1C1C]">
        <img src={multiUser}/>
         {getRideTypeLabel(route.ride_type)}
        </span>
        {route.passengers !== null && (
          <span className="inline-flex h-[25px] items-center gap-1.5 border border-[#E5E5E5] rounded-full bg-white px-[10px] text-[12px] font-medium text-[#1C1C1C]">
             <img src={singleUser}/>
            {twoDigits(route.passengers)} Passengers
          </span>
        )}
      </div>
    </div>
  );
}

/* ─────────────── Stats row ─────────────── */

function RouteStatsRow({ route }: { route: Route }) {
  const cells: [string, string][] = [
    ['First Pickup Time', formatInstant(route.first_pickup_at) ?? '--'],
    ['Distance', route.distance_km === null ? '--' : `${route.distance_km} Km`],
    ['Route Time', route.route_minutes === null ? '--' : `${route.route_minutes} min`],
  ];
 return (
  <div className="mt-4 grid h-[62px] grid-cols-3 overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-white">
    {cells.map(([label, value], i) => (
      <div
        key={label}
        className="relative flex flex-col items-center justify-center gap-1 px-2"
      >
        <div className="text-[12px] text-[#6B6B6B]">{label}</div>
        <div className="text-[16px] font-bold text-[#1C1C1C]">{value}</div>

        {/* Short vertical divider — inset 14px top/bottom, hidden on the last cell */}
        {i < cells.length - 1 && (
          <span className="absolute right-0 top-[14px] bottom-[14px] w-px bg-[#E5E5E5]" />
        )}
      </div>
    ))}
  </div>
);
}

/* ─────────────── Timeline ─────────────── */

export function StopTimeline({ stops }: { stops: RouteStop[] }) {
  const pickups = stops.filter((s) => s.kind === 'pickup');
  const dropoffs = stops.filter((s) => s.kind === 'dropoff');

  if (stops.length === 0) {
    return (
      <p className="py-8 text-center text-xs text-muted-foreground">This route has no stops.</p>
    );
  }

  return (
    <ol className="mt-5">
      {[...pickups, ...dropoffs].map((stop, i, all) => {
        const within = stop.kind === 'pickup' ? pickups : dropoffs;
        const index = within.indexOf(stop);
        const isLast = i === all.length - 1;
        const isLastOfKind = index === within.length - 1;
        const icon = stop.kind === 'pickup' ? sourceLocation : destinationLocation;

        return (
          <li key={stop.id} className="relative flex items-stretch gap-2.5">
            {/* Icon column — pin icon + dashed connector down to the next row of the same kind */}
            <div className="relative flex w-[20px] shrink-0 flex-col items-center self-stretch">
              <img src={icon} alt="" className="z-10 size-[18px] shrink-0" />
              {!isLast && !isLastOfKind && (
                <span className="absolute top-[22px] bottom-[-8px] left-1/2 -translate-x-1/2 border-l border-dashed border-[#6B6B6B]" />
              )}
            </div>

            {/* Label */}
            <span className="mt-[3px] w-[70px] shrink-0 text-[10px] text-[#6B6B6B]">
              {stopLabel(within.length, index, stop.kind)}
            </span>

            {/* Vertical divider between label and address */}
            <span className="my-[3px] w-px shrink-0 self-stretch bg-[#E5E5E5]" />

            {/* Address */}
            <span
              className={cn(
                'mt-[3px] min-w-0 flex-1 truncate text-[14px] font-semibold text-[#1C1C1C]',
                !isLast && 'pb-4',
              )}
              title={bookingLabel(stop.booking_id)}
            >
              {stop.address}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
