// // src/components/bookings/components/ride-routes/route-table.tsx
// import { ChevronDown, ChevronRight, Timer } from 'lucide-react';
// import { useEffect, useState } from 'react';

// import { RouteBookingsPanel } from './route-bookings-panel';
// import { Badge } from '@/components/common/ui/badge';
// import { Button } from '@/components/common/ui/button';
// import type { Route, RouteState, RouteStop } from '@/types/ride-routes.types';
// import { cn } from '@/utils/cn';
// import { formatCountdown, formatInstant, formatInstantTime, secondsUntil } from '@/utils/date-time';

// import { CityPair, Pin, RideTypeChip } from '../../route-cells';
// import { CELL, HEAD, bookingLabel, routeTime, twoDigits } from '../../utils/route-labels';

// /** What the action column offers, per tab. The design draws a different set in each. */
// export type RouteAction = 'assign' | 'payment' | 'edit' | 'withdraw' | 'confirm' | 'reassign';

// const ACTIONS: Record<string, readonly RouteAction[]> = {
//   manual: ['assign', 'payment', 'edit'],
//   offered: ['payment', 'withdraw'],
//   accepted: ['payment', 'edit', 'withdraw'],
//   missed: ['payment', 'confirm', 'reassign'],
// };

// const LABELS: Record<RouteAction, string> = {
//   assign: 'Assign Dr.',
//   payment: 'Payment',
//   edit: 'Edit Route',
//   withdraw: 'Withdraw',
//   confirm: 'Confirm',
//   reassign: 'Re-Assign',
// };

// interface RouteTableProps {
//   state: RouteState;
//   rows: Route[];
//   expanded: Set<number>;
//   onToggle: (routeId: number) => void;
//   onAction: (action: RouteAction, route: Route) => void;
//   pendingId?: number | null;
//   isStale?: boolean;
// }

// /**
//  * Manual, Assigned, Accepted and Missed — ONE TABLE, because they are one endpoint with one
//  * parameter and the design draws the same row in all four. Only the action column and the
//  * Assigned-only Schedule column change.
//  */
// export function RouteTable({
//   state,
//   rows,
//   expanded,
//   onToggle,
//   onAction,
//   pendingId = null,
//   isStale = false,
// }: RouteTableProps) {
//   const showSchedule = state === 'offered';
//   const actions = ACTIONS[state] ?? ['payment'];

//   return (
//     <div className="relative overflow-x-auto">
//       <table
//         className={cn(
//           'w-full min-w-[1150px] table-fixed border-separate border-spacing-0 text-left text-xs transition-opacity',
//           isStale && 'opacity-60',
//         )}
//       >
//         <colgroup>
//           <col className="w-8" />
//           <col className="w-24" />
//           <col className="w-56" />
//           <col className="w-28" />
//           <col className="w-32" />
//           <col className="w-28" />
//           <col className="w-20" />
//           <col className="w-28" />
//           {showSchedule && <col className="w-28" />}
//           <col className={showSchedule ? 'w-48' : 'w-64'} />
//         </colgroup>
//         <thead>
//           <tr className="h-10">
//             <th className={cn(HEAD, 'rounded-l-lg')}>
//               <span className="sr-only">Expand</span>
//             </th>
//             <th className={HEAD}>Group ID</th>
//             <th className={HEAD}>Source → Destination</th>
//             <th className={HEAD}>Category</th>
//             <th className={HEAD}>Ride Type</th>
//             <th className={HEAD}>First Pickup Time</th>
//             <th className={HEAD}>Passengers</th>
//             <th className={HEAD}>Total Route Time</th>
//             {showSchedule && <th className={HEAD}>Schedule</th>}
//             <th className={cn(HEAD, 'rounded-r-lg')}>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {rows.map((route) => {
//             const open = expanded.has(route.id);
//             const busy = pendingId === route.id;
//             return (
//               <RouteRows
//                 key={route.id}
//                 route={route}
//                 open={open}
//                 busy={busy}
//                 actions={actions}
//                 showSchedule={showSchedule}
//                 onToggle={onToggle}
//                 onAction={onAction}
//                  state={state} 
//               />
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// function RouteRows({
//   route,
//   open,
//   busy,
//   actions,
//   showSchedule,
//   onToggle,
//   onAction,
//    state,     
// }: {
//   route: Route;
//   open: boolean;
//   busy: boolean;
//   actions: readonly RouteAction[];
//   showSchedule: boolean;
//   onToggle: (routeId: number) => void;
//   onAction: (action: RouteAction, route: Route) => void;
//   state: RouteState; 
// }) {
//   const pickups = route.stops.filter((s) => s.kind === 'pickup');
//   const dropoffs = route.stops.filter((s) => s.kind === 'dropoff');
//   const span = showSchedule ? 10 : 9;

//   return (
//     <>
//       <tr className="border-b border-border/60">
//         <td className={cn(CELL, 'px-0')}>
//           <button
//             type="button"
//             onClick={() => onToggle(route.id)}
//             aria-expanded={open}
//             aria-label={open ? `Collapse ${route.group_id}` : `Expand ${route.group_id}`}
//             className="grid size-6 place-items-center rounded-md text-muted-foreground hover:bg-muted"
//           >
//             {open ? <ChevronDown className="size-3.5" /> : <ChevronRight className="size-3.5" />}
//           </button>
//         </td>
//         <td className={CELL}>
//           <Badge>{route.group_id}</Badge>
//         </td>
//         <td className={CELL}>
//           <CityPair from={route.from_city} to={route.to_city} />
//         </td>
//         <td className={CELL}>{route.category}</td>
//         <td className={CELL}>
//           <RouteRideType value={route.ride_type} />
//         </td>
//         <td className={CELL}>{formatInstantTime(route.first_pickup_at) ?? '--'}</td>
//         <td className={CELL}>
//           {/* Null on a private ride, where the seats belong to one booking. */}
//           {route.passengers === null ? '--' : twoDigits(route.passengers)}
//         </td>
//         <td className={CELL}>{routeTime(route.route_minutes)}</td>
//         {showSchedule && (
//           <td className={CELL}>
//             <ScheduleBadge route={route} />
//           </td>
//         )}
//         <td className={CELL}>
//           <div className="flex items-center justify-end gap-1.5">
//             {actions.map((action) => (
//               <Button
//                 key={action}
//                 size="sm"
//                 variant={action === 'confirm' ? 'primary' : action === 'withdraw' ? 'primary' : 'outline'}
//                 disabled={busy}
//                 onClick={() => onAction(action, route)}
//               >
//                 {LABELS[action]}
//               </Button>
//             ))}
//           </div>
//         </td>
//       </tr>
//       {open && (
//         <tr>
//           <td colSpan={span} className="px-0 pb-3">
//             {state === 'missed' ? (
//               <RouteBookingsPanel route={route} />
//             ) : (
//               <div className="rounded-lg border border-border bg-surface">
//                 <StopList stops={pickups} kind="pickup" />
//                 {pickups.length > 0 && dropoffs.length > 0 && (
//                   <div className="border-t border-border" />
//                 )}
//                 <StopList stops={dropoffs} kind="dropoff" />
//                 {route.stops.length === 0 && (
//                   <p className="px-4 py-6 text-center text-xs text-muted-foreground">
//                     This route has no stops yet.
//                   </p>
//                 )}
//               </div>
//             )}
//           </td>
//         </tr>
//       )}
//     </>
//   );
// }

// /**
//  * The stop block under an expanded route.
//  *
//  * The design also prints each stop's RIDER and RIDE TYPE here. The list endpoint does not send
//  * them — see BACKEND-NOTES.md — so the row shows what the API actually knows rather than an empty
//  * avatar beside a made-up name.
//  */
// function StopList({ stops, kind }: { stops: RouteStop[]; kind: 'pickup' | 'dropoff' }) {
//   if (stops.length === 0) return null;
//   const label = kind === 'pickup' ? 'Pickup' : 'Drop off';
//   return (
//     <ul className="divide-y divide-border/60">
//       {stops.map((stop, i) => (
//         <li key={stop.id} className="grid grid-cols-[7rem_5.5rem_1fr_7rem] items-center gap-3 px-4 py-2.5">
//           <span className="text-[12px] font-medium">{bookingLabel(stop.booking_id)}</span>
//           <span className="text-[11px] text-muted-foreground">
//             {i === stops.length - 1 && kind === 'dropoff' ? 'Final Drop-off' : `${label}-${i + 1}`}
//           </span>
//           <span className="flex min-w-0 items-center gap-1.5 text-[12px]">
//             <Pin kind={kind} />
//             <span className="truncate" title={stop.address}>
//               {stop.address}
//             </span>
//           </span>
//           <span className="text-right text-[12px]">
//             {formatInstantTime(stop.scheduled_at) ?? <span className="text-muted-foreground">--</span>}
//           </span>
//         </li>
//       ))}
//     </ul>
//   );
// }

// /** "2 Ride Types" is a COUNT the server collapsed, not a type — only a real name gets a chip. */
// function RouteRideType({ value }: { value: string }) {
//   if (/^\d+\s/.test(value)) return <span>{value}</span>;
//   return <RideTypeChip name={value} />;
// }

// /**
//  * Assigned's Schedule cell: a live countdown to the offer's expiry, "Open for Claim" where the
//  * route went to the board instead, and the attempt counter once one has lapsed.
//  *
//  * A null `offer_expires_at` is a BOARD POST, not an expired offer — the two must not collapse.
//  */
// function ScheduleBadge({ route }: { route: Route }) {
//   // KEYED ON THE DEADLINE, so a new offer remounts the clock instead of an effect resetting it.
//   return <Countdown key={route.offer_expires_at ?? 'board'} route={route} />;
// }

// function Countdown({ route }: { route: Route }) {
//   const [left, setLeft] = useState(() => secondsUntil(route.offer_expires_at));

//   useEffect(() => {
//     if (route.offer_expires_at === null) return;
//     const timer = setInterval(() => setLeft(secondsUntil(route.offer_expires_at)), 1000);
//     return () => clearInterval(timer);
//   }, [route.offer_expires_at]);

//   if (route.offer_mode === 'board' || route.offer_expires_at === null) {
//     return <Badge>Open for Claim</Badge>;
//   }
//   if (left !== null && left > 0) {
//     return (
//       <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 font-semibold">
//         <Timer className="size-3" />
//         {formatCountdown(left)}
//       </span>
//     );
//   }
//   return (
//     <span
//       className="inline-block rounded-md bg-rose-50 px-2 py-1 font-semibold text-rose-700"
//       title={`Offer sent ${formatInstant(route.offer_expires_at) ?? ''} has lapsed`}
//     >
//       {/* The design prints "of 3". The attempt CEILING is policy the list does not send, and a
//           hard-coded 3 would be believed — so the badge states only the attempt it knows. */}
//       Attempt {route.attempt}
//     </span>
//   );
// }


// src/components/bookings/components/ride-routes/route-table.tsx
import { MoveRight, Timer } from 'lucide-react';
import { useEffect, useState } from 'react';

import location from '@/assets/icons/green_location.svg';
import redLocation from '@/assets/icons/red_location.svg';

import { RouteBookingsPanel } from './route-bookings-panel';
import { Badge } from '@/components/common/ui/badge';
import type { Route, RouteState, RouteStop } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import {
  formatCountdown,
  formatInstant,
  formatInstantTime,
  secondsUntil,
} from '@/utils/date-time';

import { Pin } from '../../route-cells';
import { bookingLabel, routeTime, twoDigits } from '../../utils/route-labels';
import { ManualBookingsPanel } from './manual-bookings-panel';


/**
 * Assigned-style table chrome.
 * The header is one muted band; each body row is a white card separated from the next by a
 * 10px `border-t-background` gap — the exact trick used in `assigned-group-card.tsx`.
 */
const HEAD = 'bg-muted px-2 py-3 font-semibold whitespace-nowrap text-center text-[12px]';
const CELL =
  'px-2 h-[60px] align-middle text-[10px] font-medium bg-surface border-t-[10px] border-t-background border-b-[1px] border-b-[#E5E5E5]';

/** Ride-type chip palette, mirrored from the Assigned table so a type reads the same everywhere. */
const RIDE_TYPE_STYLES: Record<string, string> = {
  'Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
  'Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',
  'Personal Express': 'bg-[#E8F1FF] text-[#3B82F6]',
  'Personal Saver': 'bg-[#E2FFEB] text-[#00A431]',
  'Mie Personal Saver': 'bg-[#E2FFEB] text-[#00A431]', 
  'Mie Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
  'Mie Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',
  'Mie Personal Express': 'bg-[#E8F1FF] text-[#3B82F6]',
  Premium: 'bg-[#F4EAFF] text-[#8B57ED]',
};
const rideTypeClass = (name: string) =>
  RIDE_TYPE_STYLES[name] ?? 'bg-[#F7F7F7] text-[#1C1C1C]';

/** What the action column offers, per tab. The design draws a different set in each. */
export type RouteAction = 'assign' | 'payment' | 'edit' | 'withdraw' | 'confirm' | 'reassign';

const ACTIONS: Record<string, readonly RouteAction[]> = {
  manual: ['assign', 'payment', 'edit'],
  offered: ['payment', 'withdraw'],
  accepted: ['payment', 'edit', 'withdraw'],
  missed: ['payment', 'confirm', 'reassign'],
};

const LABELS: Record<RouteAction, string> = {
  assign: 'Assign Dr.',
  payment: 'Payment',
  edit: 'Edit Route',
  withdraw: 'Withdraw',
  confirm: 'Confirm',
  reassign: 'Re-Assign',
};

interface RouteTableProps {
  state: RouteState;
  rows: Route[];
  expanded: Set<number>;
  onToggle: (routeId: number) => void;
  onAction: (action: RouteAction, route: Route) => void;
  pendingId?: number | null;
  isStale?: boolean;
}

/**
 * Manual, Offered, Accepted and Missed — one table.
 * The visual language matches the Assigned table (muted header band, white card rows, chip
 * badges, shadowed action buttons). Only the action column and the Offered-only Schedule
 * column change between states.
 */
export function RouteTable({
  state,
  rows,
  expanded,
  onToggle,
  onAction,
  pendingId = null,
  isStale = false,
}: RouteTableProps) {
  const showSchedule = state === 'offered';
  const actions = ACTIONS[state] ?? ['payment'];

  return (
    <div className="relative overflow-x-auto">
      <table
        className={cn(
          'w-full min-w-[1150px] table-fixed border-separate border-spacing-0 text-left text-xs transition-opacity',
          isStale && 'opacity-60',
        )}
      >
        <colgroup>
          <col className="w-[88px]" />
          <col className="w-[130px]" />
          <col className="w-[130px]" />
          <col className="w-[110px]" />
          <col className="w-[130px]" />
          <col className="w-[130px]" />
          <col className="w-[100px]" />
          <col className="w-[130px]" />
          {showSchedule && <col className="w-[120px]" />}
          <col className="w-[290px]" />
        </colgroup>
        <thead>
          <tr className="h-[40px]">
            <th scope="col" className={cn(HEAD, 'rounded-l-xl')}>
              Group ID
            </th>
            <th scope="col" colSpan={2} className={HEAD}>
              <span className="inline-flex items-center justify-center gap-2">
                Source <MoveRight aria-label="to" className="size-5" /> Destination
              </span>
            </th>
            <th scope="col" className={HEAD}>
              Category
            </th>
            <th scope="col" className={HEAD}>
              Ride Type
            </th>
            <th scope="col" className={HEAD}>
              First Pickup Time
            </th>
            <th scope="col" className={HEAD}>
              Passengers
            </th>
            <th scope="col" className={HEAD}>
              Total Route Time
            </th>
            {showSchedule && (
              <th scope="col" className={HEAD}>
                Schedule
              </th>
            )}
            <th scope="col" className={cn(HEAD, 'rounded-r-xl')}>
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((route) => {
            const open = expanded.has(route.id);
            const busy = pendingId === route.id;
            return (
              <RouteRows
                key={route.id}
                route={route}
                open={open}
                busy={busy}
                actions={actions}
                showSchedule={showSchedule}
                onToggle={onToggle}
                onAction={onAction}
                state={state}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function RouteRows({
  route,
  open,
  busy,
  actions,
  showSchedule,
  onToggle,
  onAction,
  state,
}: {
  route: Route;
  open: boolean;
  busy: boolean;
  actions: readonly RouteAction[];
  showSchedule: boolean;
  onToggle: (routeId: number) => void;
  onAction: (action: RouteAction, route: Route) => void;
  state: RouteState;
}) {
  const pickups = route.stops.filter((s) => s.kind === 'pickup');
  const dropoffs = route.stops.filter((s) => s.kind === 'dropoff');
  const colCount = showSchedule ? 10 : 9;

  return (
    <>
      {/* Row itself toggles the panel — same interaction model as the Assigned table. */}
      <tr
        className="cursor-pointer transition-colors hover:bg-[#FAFAFA]"
        onClick={() => onToggle(route.id)}
        aria-expanded={open}
      >
        {/* Group ID */}
        <td className={cn(CELL, 'text-center')}>
          <Badge className="w-[80px] rounded-[5px] bg-[#E5E5E5] h-[24px] text-center text-[10px] font-medium text-[#1C1C1C]">
            {route.group_id ?? '--'}
          </Badge>
        </td>

        {/* Source */}
        <td className={CELL}>
          <div className="flex items-center gap-1.5 pl-3">
            <img src={location} alt="" className="size-3.5 shrink-0" />
            <span className="truncate text-[10px] font-medium text-[#1C1C1C]">{route.from_city}</span>
          </div>
        </td>

        {/* Destination */}
        <td className={CELL}>
          <div className="flex items-center gap-1.5">
            <img src={redLocation} alt="" className="size-3.5 shrink-0" />
            <span className="truncate text-[10px] font-medium text-[#1C1C1C]">{route.to_city}</span>
          </div>
        </td>

        {/* Category */}
        <td className={cn(CELL, 'text-center')}>
          <span className="text-[10px] font-medium text-[#1C1C1C]">{route.category ?? '--'}</span>
        </td>

        {/* Ride Type */}
        <td className={cn(CELL, 'text-center')}>
          <RouteRideType value={route.ride_type} />
        </td>

        {/* First Pickup Time */}
        <td className={cn(CELL, 'text-center')}>
          <span className="text-[10px] font-medium tabular-nums text-[#1C1C1C]">
           <FirstPickup value={route.first_pickup_at} />
          </span>
        </td>

        {/* Passengers */}
        <td className={cn(CELL, 'text-center')}>
          <span className="text-[10px] font-medium tabular-nums text-[#1C1C1C]">
            {route.passengers === null ? '--' : twoDigits(route.passengers)}
          </span>
        </td>

        {/* Total Route Time */}
        <td className={cn(CELL, 'text-center')}>
          <span className="text-[10px] font-medium text-[#1C1C1C]">{routeTime(route.route_minutes)}</span>
        </td>

        {showSchedule && (
          <td className={cn(CELL, 'text-center')}>
            <ScheduleBadge route={route} />
          </td>
        )}

        {/* Action — stopPropagation so buttons don't also toggle the row */}
        <td className={cn(CELL, 'text-center')} onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-center gap-2">
            {actions.map((action) => (
              <RouteActionButton
                key={action}
                action={action}
                 state={state}
                disabled={busy || ( action === 'payment')}
                onClick={() => onAction(action, route)}
              />
            ))}
          </div>
        </td>
      </tr>

      {open && (
        <tr>
          <td colSpan={colCount} className="p-0 bg-background">
            {state === 'missed' ? (
              <RouteBookingsPanel route={route} />
            ) : state === 'manual' ? (
        <ManualBookingsPanel route={route} /> 
      ) : (
              <div className="m-3 rounded-lg border border-border bg-surface">
                <StopList stops={pickups} kind="pickup" />
                {pickups.length > 0 && dropoffs.length > 0 && (
                  <div className="border-t border-border" />
                )}
                <StopList stops={dropoffs} kind="dropoff" />
                {route.stops.length === 0 && (
                  <p className="px-4 py-6 text-center text-xs text-muted-foreground">
                    This route has no stops yet.
                  </p>
                )}
              </div>
            )}
          </td>
        </tr>
      )}
    </>
  );
}

/* ─────────────── Action button ─────────────── */

function RouteActionButton({
  action,
  disabled,
  onClick,
   state,
}: {
  action: RouteAction;
  disabled: boolean;
  onClick: () => void;
    state: RouteState;   
}) {
  // Confirm is the lime-accented primary; Withdraw / Re-Assign are solid black; everything
  // else (Payment, Assign, Edit) is the shadowed outline used in Assigned.
  const style =
    action === 'confirm'
      ? 'bg-[#1C1C1C] text-[#D0FF13] hover:bg-[#1C1C1C]'
      : action === 'withdraw' || action === 'reassign'
        ? 'bg-[#1C1C1C] text-white hover:bg-[#1C1C1C]'
        : 'border border-[#1C1C1C] bg-white text-[#1C1C1C] hover:bg-[#F5F5F5]';

         const width = state === 'manual' ? 'w-[80px]' : 'w-[75px]';


  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'h-[30px]  rounded-[7px]  text-[12px] font-medium shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        style,   width,
      )}
    >
      {LABELS[action]}
    </button>
  );
}

/* ─────────────── Ride type chip ─────────────── */

/** "2 Ride Types" is a COUNT the server collapsed, not a type — only a real name gets a chip. */
function RouteRideType({ value }: { value: string }) {
  if (/^\d+\s/.test(value)) {
    return <span className="text-[10px] font-medium text-[#1C1C1C]">{value}</span>;
  }
  return (
    <span
      className={cn(
        'inline-block rounded-[5px] px-2.5 py-1 text-[10px] leading-[14px] font-medium',
        rideTypeClass(value),
      )}
    >
      {value}
    </span>
  );
}

/**
 * The stop block under an expanded route (non-Missed states).
 *
 * The design also prints each stop's RIDER and RIDE TYPE here. The list endpoint does not send
 * them — see BACKEND-NOTES.md — so the row shows what the API actually knows rather than an empty
 * avatar beside a made-up name.
 */
function StopList({ stops, kind }: { stops: RouteStop[]; kind: 'pickup' | 'dropoff' }) {
  if (stops.length === 0) return null;
  const label = kind === 'pickup' ? 'Pickup' : 'Drop off';
  return (
    <ul className="divide-y divide-border/60">
      {stops.map((stop, i) => (
        <li
          key={stop.id}
          className="grid grid-cols-[7rem_5.5rem_1fr_7rem] items-center gap-3 px-4 py-2.5"
        >
          <span className="text-[12px] font-medium">{bookingLabel(stop.booking_id)}</span>
          <span className="text-[11px] text-muted-foreground">
            {i === stops.length - 1 && kind === 'dropoff' ? 'Final Drop-off' : `${label}-${i + 1}`}
          </span>
          <span className="flex min-w-0 items-center gap-1.5 text-[12px]">
            <Pin kind={kind} />
            <span className="truncate" title={stop.address}>
              {stop.address}
            </span>
          </span>
          <span className="text-right text-[12px]">
            {formatInstantTime(stop.scheduled_at) ?? (
              <span className="text-muted-foreground">--</span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

/* ─────────────── Schedule / countdown ─────────────── */

/**
 * Offered's Schedule cell: a live countdown to the offer's expiry, "Open for Claim" where the
 * route went to the board instead, and the attempt counter once one has lapsed.
 *
 * A null `offer_expires_at` is a BOARD POST, not an expired offer — the two must not collapse.
 */
function ScheduleBadge({ route }: { route: Route }) {
  // KEYED ON THE DEADLINE, so a new offer remounts the clock instead of an effect resetting it.
  return <Countdown key={route.offer_expires_at ?? 'board'} route={route} />;
}





// function FirstPickup({ value }: { value: string | null | undefined }) {
//   if (!value) return <span className="text-muted-foreground">--</span>;

//   const d = new Date(value);
//   if (Number.isNaN(d.getTime())) return <span className="text-muted-foreground">--</span>;

//   const time = d.toLocaleTimeString('en-GB', {
//     timeZone: 'UTC', 
//     hour: '2-digit',
//     minute: '2-digit',
//     hour12: true,
//   });

//   const date = d.toLocaleDateString('en-GB', {
//     timeZone: 'UTC', 
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//   });

//   return (
//     <div className="leading-tight">
//       <div className="text-[10px] font-medium tabular-nums text-[#1C1C1C]">{time}</div>
//       <div className="text-[10px] font-medium text-[#1b1b1b]">{date}</div>
//     </div>
//   );
// }

function FirstPickup({ value }: { value: string | null | undefined }) {
  if (!value) return <span className="text-muted-foreground">--</span>;

  const [datePart = '', timePart = ''] = value.split('T');
  if (!datePart || !timePart) return <span className="text-muted-foreground">--</span>;

  const [year, month, day] = datePart.split('-');
  const [hour = '00', minute = '00'] = timePart.split(':');

  const hours = Number(hour);

  if (!year || !month || !day || !Number.isFinite(hours)) {
    return <span className="text-muted-foreground">--</span>;
  }

  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];

  const displayHour = hours % 12 || 12;
  const period = hours >= 12 ? 'pm' : 'am';

  const time = `${String(displayHour).padStart(2, '0')}:${minute} ${period}`;
  const date = `${day} ${months[Number(month) - 1]} ${year}`;

  return (
    <div className="leading-tight">
      <div className="text-[10px] font-medium tabular-nums text-[#1C1C1C]">{time}</div>
      <div className="text-[10px] font-medium text-[#1b1b1b]">{date}</div>
    </div>
  );
}

function Countdown({ route }: { route: Route }) {
  const [left, setLeft] = useState(() => secondsUntil(route.offer_expires_at));

  useEffect(() => {
    if (route.offer_expires_at === null) return;
    const timer = setInterval(() => setLeft(secondsUntil(route.offer_expires_at)), 1000);
    return () => clearInterval(timer);
  }, [route.offer_expires_at]);

  if (route.offer_mode === 'board' || route.offer_expires_at === null) {
    return (
      <span className="inline-block rounded-[5px] bg-[#E5E5E5] px-2.5 py-[5px] text-[10px] font-medium text-[#1C1C1C]">
        Open for Claim
      </span>
    );
  }
  if (left !== null && left > 0) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#E5E5E5] px-2.5 py-1">
        <Timer className="size-3" />
        <span className="text-[10px] font-semibold tabular-nums text-[#1C1C1C]">
          {formatCountdown(left)}
        </span>
      </span>
    );
  }
  return (
    <span
      className="inline-block rounded-[5px] bg-[#FFECEB] px-2.5 py-[5px] text-[10px] font-medium text-[#DD4132]"
      title={`Offer sent ${formatInstant(route.offer_expires_at) ?? ''} has lapsed`}
    >
      {/* The design prints "of 3". The attempt CEILING is policy the list does not send, and a
          hard-coded 3 would be believed — so the badge states only the attempt it knows. */}
      Attempt {route.attempt}
    </span>
  );
}