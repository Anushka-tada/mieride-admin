// // src/components/bookings/edit-route-dialog.tsx
// import { useMutation, useQueryClient } from '@tanstack/react-query';
// import { ChevronDown, ChevronUp, RefreshCw, X } from 'lucide-react';
// import { useState } from 'react';

// import { getErrorMessage } from '@/apis/client';
// import { Button } from '@/components/common/ui/button';
// import { Input } from '@/components/common/ui/input';
// import { Label } from '@/components/common/ui/label';
// import {
//   Sheet,
//   SheetBody,
//   SheetContent,
//   SheetDescription,
//   SheetFooter,
//   SheetHeader,
//   SheetTitle,
// } from '@/components/common/ui/sheet';
// import { queryKeys } from '@/config/query-keys';
// import type { Route, RouteStop } from '@/types/ride-routes.types';
// import { cn } from '@/utils/cn';

// import { addToRoute, editRoute, fetchBookingDetail, type EditRouteBody } from './apis/ride-routes.api';
// import { RouteSummaryCard } from './route-overview-sheet';
// import { Pin } from './route-cells';
// import { bookingLabel, stopLabel } from './utils/route-labels';

// interface Props {
//   route: Route | null;
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
// }

// /** `BID00012` or `12` — the desk types what it can see on the row. */
// function parseBookingId(text: string): number | null {
//   const id = Number(text.trim().replace(/^BID/i, ''));
//   return Number.isInteger(id) && id > 0 ? id : null;
// }

// /** `2026-09-29T14:45:00Z` → `2026-09-29T10:45`, which is what `datetime-local` takes. */
// function toLocalInput(iso: string): string {
//   const at = new Date(iso);
//   const pad = (n: number) => String(n).padStart(2, '0');
//   return `${at.getFullYear()}-${pad(at.getMonth() + 1)}-${pad(at.getDate())}T${pad(at.getHours())}:${pad(at.getMinutes())}`;
// }

// /**
//  * Edit Route: the stop order, the first pickup, the time, the distance and the driver's pay.
//  *
//  * Only what CHANGED is sent. The endpoint treats absent and null differently — absent leaves the
//  * column alone, null clears it — so an untouched field must not be sent at all.
//  */
// export function EditRouteDialog({ route, open, onOpenChange }: Props) {
//   return (
//     <Sheet open={open} onOpenChange={onOpenChange}>
//       <SheetContent>
//         <SheetHeader>
//           <SheetTitle>Edit Route</SheetTitle>
//           <SheetDescription>Update stop order, distance, and pickup times.</SheetDescription>
//         </SheetHeader>
//         {/* KEYED ON THE ROUTE, so opening a different one starts a fresh draft rather than
//             leaving the previous route's edits in the fields. */}
//         {route && <EditRouteForm key={route.id} route={route} onDone={() => onOpenChange(false)} />}
//       </SheetContent>
//     </Sheet>
//   );
// }

// function EditRouteForm({ route, onDone }: { route: Route; onDone: () => void }) {
//   const queryClient = useQueryClient();
//   const [stops, setStops] = useState<RouteStop[]>(route.stops);
//   const [firstPickup, setFirstPickup] = useState(() => toLocalInput(route.first_pickup_at));
//   const [minutes, setMinutes] = useState(route.route_minutes === null ? '' : String(route.route_minutes));
//   const [distance, setDistance] = useState(route.distance_km ?? '');
//   const [pay, setPay] = useState(route.driver_pay ?? '');
//   /** Bookings typed into the Fetch row and resolved, not yet written to the route. */
//   const [pending, setPending] = useState<{ bookingId: number; pickup: string; dropoff: string }[]>([]);
//   const [bookingText, setBookingText] = useState('');

//   /**
//    * `Fetch` resolves a typed booking id to its two addresses, so the row can show WHERE the
//    * booking goes before it is committed. A desk that mistypes an id sees the wrong street rather
//    * than discovering it after the route is saved.
//    */
//   const fetchBooking = useMutation({
//     mutationFn: (bookingId: number) => fetchBookingDetail(bookingId),
//     onSuccess: (detail) => {
//       setPending((current) =>
//         current.some((b) => b.bookingId === detail.ride.id)
//           ? current
//           : [
//               ...current,
//               {
//                 bookingId: detail.ride.id,
//                 pickup: detail.ride.pickup_address,
//                 dropoff: detail.ride.dropoff_address,
//               },
//             ],
//       );
//       setBookingText('');
//     },
//   });

//   const save = useMutation({
//     /**
//      * REORDER FIRST, THEN ADD. The PATCH's `stops` may only name stops already on the route — a
//      * booking that is not on it yet is rejected as "not on this route" — and adding first would
//      * mean mapping ids that did not exist when the desk dragged the rows. Editing what is there
//      * and appending afterwards needs no mapping at all.
//      */
//     mutationFn: async (body: EditRouteBody) => {
//       if (Object.keys(body).length > 0) await editRoute(route.id, body);
//       if (pending.length > 0) {
//         await addToRoute(route.id, { booking_ids: pending.map((b) => b.bookingId) });
//       }
//     },
//     onSuccess: async () => {
//       await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
//       onDone();
//     },
//   });

//   const pickups = stops.filter((s) => s.kind === 'pickup');
//   const dropoffs = stops.filter((s) => s.kind === 'dropoff');

//   /** Swap two stops WITHIN their own kind — the two sequences are numbered separately. */
//   function move(stop: RouteStop, by: -1 | 1) {
//     setStops((current) => {
//       const within = current.filter((s) => s.kind === stop.kind);
//       const at = within.indexOf(stop);
//       const to = at + by;
//       if (to < 0 || to >= within.length) return current;
//       const reordered = [...within];
//       const held = reordered[at]!;
//       reordered[at] = reordered[to]!;
//       reordered[to] = held;
//       const other = current.filter((s) => s.kind !== stop.kind);
//       return stop.kind === 'pickup' ? [...reordered, ...other] : [...other, ...reordered];
//     });
//   }

//   /** The ✕ drops a BOOKING, so both of its stops go: half a booking is not a thing a route holds. */
//   function remove(bookingId: number) {
//     setStops((current) => current.filter((s) => s.booking_id !== bookingId));
//   }

//   function submit() {
//     const body: EditRouteBody = {};

//     // `stops` is all-or-nothing: whatever is sent IS the route, and a stop left out is removed and
//     // its booking freed back to the queue. So it goes only when the order or the membership moved.
//     const order = (['pickup', 'dropoff'] as const).flatMap((kind) =>
//       stops.filter((s) => s.kind === kind).map((s, i) => ({ id: s.id, kind, position: i + 1 })),
//     );
//     const settled = (['pickup', 'dropoff'] as const).flatMap((kind) =>
//       route.stops.filter((s) => s.kind === kind).map((s, i) => ({ id: s.id, kind, position: i + 1 })),
//     );
//     if (JSON.stringify(order) !== JSON.stringify(settled)) body.stops = order;

//     if (firstPickup && toLocalInput(route.first_pickup_at) !== firstPickup) {
//       body.first_pickup_at = new Date(firstPickup).toISOString();
//     }
//     const nextMinutes = minutes.trim() === '' ? null : Number(minutes);
//     if (nextMinutes !== route.route_minutes) body.route_minutes = nextMinutes;

//     const nextDistance = distance.trim() === '' ? null : distance.trim();
//     if (nextDistance !== route.distance_km) body.distance_km = nextDistance;

//     const nextPay = pay.trim() === '' ? null : pay.trim();
//     if (nextPay !== route.driver_pay) body.driver_pay = nextPay;

//     if (Object.keys(body).length === 0 && pending.length === 0) return onDone();
//     save.mutate(body);
//   }

//   return (
//     <>
//       <SheetBody>
//         <RouteSummaryCard route={route} />

//         <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-3">
//           <div className="space-y-1">
//             <Label htmlFor="first-pickup" className="text-[11px]">
//               First Pickup Time
//             </Label>
//             <Input
//               id="first-pickup"
//               type="datetime-local"
//               value={firstPickup}
//               onChange={(e) => setFirstPickup(e.target.value)}
//             />
//           </div>
//           <div className="space-y-1">
//             <Label htmlFor="route-minutes" className="text-[11px]">
//               Route Time
//             </Label>
//             <Input
//               id="route-minutes"
//               type="number"
//               min={0}
//               placeholder="min"
//               value={minutes}
//               onChange={(e) => setMinutes(e.target.value)}
//             />
//           </div>
//           <div className="space-y-1">
//             <Label htmlFor="route-distance" className="text-[11px]">
//               Distance
//             </Label>
//             <Input
//               id="route-distance"
//               inputMode="decimal"
//               placeholder="Km"
//               value={distance}
//               onChange={(e) => setDistance(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="space-y-1">
//           {[pickups, dropoffs].map((within, group) =>
//             within.map((stop, i) => (
//               <div
//                 key={stop.id}
//                 className={cn(
//                   'flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-muted/60',
//                   group === 1 && i === 0 && 'mt-3 border-t border-border pt-4',
//                 )}
//               >
//                 <Pin kind={stop.kind} />
//                 <span className="w-24 shrink-0 text-[11px] text-muted-foreground">
//                   {stopLabel(within.length, i, stop.kind)}
//                 </span>
//                 <span className="min-w-0 flex-1 truncate border-l border-border pl-3 text-[13px]">
//                   {stop.address}
//                 </span>
//                 <span className="flex shrink-0 gap-0.5">
//                   <Button
//                     variant="ghost"
//                     size="icon-sm"
//                     aria-label={`Move ${stop.address} earlier`}
//                     disabled={i === 0}
//                     onClick={() => move(stop, -1)}
//                   >
//                     <ChevronUp />
//                   </Button>
//                   <Button
//                     variant="ghost"
//                     size="icon-sm"
//                     aria-label={`Move ${stop.address} later`}
//                     disabled={i === within.length - 1}
//                     onClick={() => move(stop, 1)}
//                   >
//                     <ChevronDown />
//                   </Button>
//                   {stop.kind === 'pickup' && (
//                     <Button
//                       variant="ghost"
//                       size="icon-sm"
//                       aria-label={`Remove ${bookingLabel(stop.booking_id)} from this route`}
//                       disabled={pickups.length === 1}
//                       onClick={() => remove(stop.booking_id)}
//                     >
//                       <X />
//                     </Button>
//                   )}
//                 </span>
//               </div>
//             )),
//           )}
//           {/* The ✕ is on the pickup only, as in the design: one control per booking. */}

//           {/* Bookings fetched but not yet written. They sit at the end because that is where the
//               route will put them: a new stop pair is appended, not inserted. */}
//           {pending.map((booking) => (
//             <div
//               key={booking.bookingId}
//               className="flex items-center gap-3 rounded-lg bg-accent/10 px-2 py-2"
//             >
//               <Pin kind="pickup" />
//               <span className="w-24 shrink-0 text-[11px] text-muted-foreground">
//                 {bookingLabel(booking.bookingId)}
//               </span>
//               <span className="min-w-0 flex-1 truncate border-l border-border pl-3 text-[13px]">
//                 {booking.pickup}
//               </span>
//               <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
//                 New
//               </span>
//               <Button
//                 variant="ghost"
//                 size="icon-sm"
//                 aria-label={`Do not add ${bookingLabel(booking.bookingId)}`}
//                 onClick={() =>
//                   setPending((current) => current.filter((b) => b.bookingId !== booking.bookingId))
//                 }
//               >
//                 <X />
//               </Button>
//             </div>
//           ))}

//           <div className="flex items-center gap-3 px-2 py-2">
//             <Pin kind="pickup" className="opacity-40" />
//             <span className="w-24 shrink-0 text-[11px] text-muted-foreground">
//               Pickup-{pickups.length + pending.length + 1}
//             </span>
//             <Input
//               className="h-8 flex-1"
//               placeholder="Enter Booking ID"
//               value={bookingText}
//               onChange={(e) => setBookingText(e.target.value)}
//               onKeyDown={(e) => {
//                 if (e.key !== 'Enter') return;
//                 const id = parseBookingId(bookingText);
//                 if (id !== null) fetchBooking.mutate(id);
//               }}
//             />
//             <Button
//               size="sm"
//               variant="outline"
//               disabled={parseBookingId(bookingText) === null || fetchBooking.isPending}
//               onClick={() => fetchBooking.mutate(parseBookingId(bookingText) as number)}
//             >
//               <RefreshCw /> {fetchBooking.isPending ? 'Fetching…' : 'Fetch'}
//             </Button>
//           </div>
//           {fetchBooking.isError && (
//             <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
//               {getErrorMessage(fetchBooking.error)}
//             </p>
//           )}
//         </div>

//         <div className="grid grid-cols-2 items-end gap-3 rounded-xl border border-border px-4 py-3">
//           <div className="text-center">
//             <div className="text-[11px] text-muted-foreground">Driver Payout</div>
//             <div className="text-lg font-semibold">
//               {route.driver_pay === null ? '--' : `$${route.driver_pay}`}
//             </div>
//           </div>
//           <div className="space-y-1">
//             <Label htmlFor="new-pay" className="text-[11px]">
//               New Driver Payout
//             </Label>
//             <Input
//               id="new-pay"
//               inputMode="decimal"
//               placeholder="0.00"
//               value={pay}
//               onChange={(e) => setPay(e.target.value)}
//             />
//           </div>
//         </div>
//       </SheetBody>

//       <SheetFooter>
//         {save.isError && (
//           <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
//             {getErrorMessage(save.error)}
//           </p>
//         )}
//         {/* The design puts a "Notify driver about route changes" checkbox here. The edit
//                   endpoint sends no notification and takes no such flag — see BACKEND-NOTES.md —
//                   so an unwired checkbox would promise the desk something that does not happen. */}
//         <Button variant="accent" className="w-full" disabled={save.isPending} onClick={submit}>
//           {save.isPending ? 'Updating…' : 'Update Route'}
//         </Button>
//       </SheetFooter>
//     </>
//   );
// }


// design fixed

// src/components/bookings/edit-route-dialog.tsx
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { MoveRight, RefreshCw, X } from 'lucide-react';
import { useState } from 'react';
// import { formatInstant } from '@/utils/date-time';

import { getErrorMessage } from '@/apis/client';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { queryKeys } from '@/config/query-keys';
import type { Route, RouteStop } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';

import sourceLocation from '@/assets/icons/sourceIcon.svg';
import destinationLocation from '@/assets/icons/destinationIcon.svg';
import reorderTop from '@/assets/icons/citytop.svg';
import reorderMiddle from '@/assets/icons/cityMedium.svg';
import reorderBottom from '@/assets/icons/citybottom.svg'; 
import { RouteDateTimePicker } from './route-date-time-picker'; 

// import {  useRef } from 'react';
// import { createPortal } from 'react-dom'; 
import {
  addToRoute,
  editRoute,
  fetchBookingDetail,
  type EditRouteBody,
} from './apis/ride-routes.api';
import { bookingLabel, stopLabel } from './utils/route-labels';

const SCROLL_HIDDEN =
  '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

interface Props {
  route: Route | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function formatPickupDisplay(isoString: string | null | undefined) {
  if (!isoString) return 'Select Date';
  
  // Direct string se extract
  try {
    const [datePart = '', timePart = '00:00:00'] = isoString.split('T');
    const [, monthStr = '01', day = '01'] = datePart.split('-');
    const [hourStr = '00', minuteStr = '00'] = timePart.split(':');
    
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthName = months[parseInt(monthStr, 10) - 1] || 'Jan';
    
    const h24 = parseInt(hourStr, 10);
    const ampm = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 || 12;
    
    return `${monthName} ${day}, ${String(h12).padStart(2, '0')}:${minuteStr} ${ampm}`;
  } catch (err) {
    console.log(err);
    return 'Select Date';
  }
}
function parseBookingId(text: string): number | null {
  const id = Number(text.trim().replace(/^BID/i, ''));
  return Number.isInteger(id) && id > 0 ? id : null;
}

// function toLocalInput(iso: string): string {
//   if (!iso) return '';
//   const at = new Date(iso);
//   const pad = (n: number) => String(n).padStart(2, '0');
//   return `${at.getFullYear()}-${pad(at.getMonth() + 1)}-${pad(at.getDate())}T${pad(at.getHours())}:${pad(at.getMinutes())}`;
// }

/** Safely formats a string to a two-place decimal string (e.g., "35.00"). */
function formatDecimal(val: string | null | undefined): string | null {
  if (!val || !val.trim()) return null;
  const num = Number(val);
  return Number.isNaN(num) ? null : num.toFixed(2);
}

export function EditRouteDialog({ route, open, onOpenChange }: Props) {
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
        <DialogTitle className="sr-only">Edit Route</DialogTitle>
        <DialogDescription className="sr-only">
          Update stop order, distance, and pickup times.
        </DialogDescription>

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

        {route && (
          <EditRouteForm key={route.id} route={route} onDone={() => onOpenChange(false)} />
        )}
      </DialogContent>
    </Dialog>
  );
}

/* ─────────────── Form ─────────────── */

function EditRouteForm({ route, onDone }: { route: Route; onDone: () => void }) {
  const queryClient = useQueryClient();
  const [stops, setStops] = useState<RouteStop[]>(route.stops);
 const [firstPickup, setFirstPickup] = useState(route.first_pickup_at);
const [routeMinutes, setRouteMinutes] = useState<number>(route.route_minutes ?? 45);
  const [distance, setDistance] = useState(route.distance_km ?? '');
  const [showPicker, setShowPicker] = useState(false); 

   //const buttonRef = useRef<HTMLDivElement>(null);
  // const [coords, setCoords] = useState({ top: 0, left: 0 });

  // const handleOpenPicker = () => {
  //   if (buttonRef.current) {
  //     const rect = buttonRef.current.getBoundingClientRect();
  //     setCoords({ top: rect.bottom + 5, left: rect.left });
  //   }
  //   setShowPicker(!showPicker);
  // };
  
  // FIX 1: Added setPay so the input can actually be typed into
  const [pay, setPay] = useState(route.driver_pay ?? '');
  
  const [notifyDriver, setNotifyDriver] = useState(true);
  const [pending, setPending] = useState<
    { bookingId: number; pickup: string; dropoff: string }[]
  >([]);
  const [bookingText, setBookingText] = useState('');

  // FIX 2: Drag state
  const [draggedId, setDraggedId] = useState<number | null>(null);
   const [draggedPendingId, setDraggedPendingId] = useState<number | null>(null);

  const fetchBooking = useMutation({
    mutationFn: (bookingId: number) => fetchBookingDetail(bookingId),
    onSuccess: (detail) => {
      setPending((current) =>
        current.some((b) => b.bookingId === detail.ride.id)
          ? current
          : [
              ...current,
              {
                bookingId: detail.ride.id,
                pickup: detail.ride.pickup_address,
                dropoff: detail.ride.dropoff_address,
              },
            ],
      );
      setBookingText('');
    },
  });

  const save = useMutation({
    mutationFn: async (body: EditRouteBody) => {
      if (Object.keys(body).length > 0) await editRoute(route.id, body);
      if (pending.length > 0) {
        await addToRoute(route.id, { booking_ids: pending.map((b) => b.bookingId) });
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      onDone();
    },
  });

  const pickups = stops.filter((s) => s.kind === 'pickup');
  const dropoffs = stops.filter((s) => s.kind === 'dropoff');

  // FIX 2: Drag Handlers
  const handleDragStart = (e: React.DragEvent, id: number) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(id));
  };

    // 👇 Naye Pending Drag Handlers
  const handlePendingDragStart = (e: React.DragEvent, id: number) => {
    setDraggedPendingId(id);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(id));
  };

  const handlePendingDragEnter = (targetId: number) => {
    if (draggedPendingId === null || draggedPendingId === targetId) return;
    setPending((prev) => {
      const oldIndex = prev.findIndex((p) => p.bookingId === draggedPendingId);
      const newIndex = prev.findIndex((p) => p.bookingId === targetId);
      if (oldIndex === -1 || newIndex === -1) return prev;
      
      const newPending = [...prev];
      const [draggedItem] = newPending.splice(oldIndex, 1);
      if (!draggedItem) return prev;
      newPending.splice(newIndex, 0, draggedItem);
      return newPending;
    });
  };

  const handlePendingDragEnd = () => setDraggedPendingId(null);

  const handleDragEnter = (kind: 'pickup' | 'dropoff', targetId: number) => {
    if (draggedId === null || draggedId === targetId) return;
    
    setStops((prev) => {
      const withinKind = prev.filter((s) => s.kind === kind);
      const oldIndex = withinKind.findIndex((s) => s.id === draggedId);
      const newIndex = withinKind.findIndex((s) => s.id === targetId);
      
      if (oldIndex === -1 || newIndex === -1) return prev;

      const newStops = [...prev];
      const draggedStopIndex = newStops.findIndex((s) => s.id === draggedId);
      const targetStopIndex = newStops.findIndex((s) => s.id === targetId);

      const [draggedItem] = newStops.splice(draggedStopIndex, 1);
      if (!draggedItem) return prev;
      newStops.splice(targetStopIndex, 0, draggedItem);
      return newStops;
    });
  };

  const handleDragEnd = () => setDraggedId(null);

  function remove(bookingId: number) {
    setStops((current) => current.filter((s) => s.booking_id !== bookingId));
  }

  function submit() {
    const body: EditRouteBody = {};

    const order = (['pickup', 'dropoff'] as const).flatMap((kind) =>
      stops
        .filter((s) => s.kind === kind)
        .map((s, i) => ({ id: s.id, kind, position: i + 1 })),
    );
    const settled = (['pickup', 'dropoff'] as const).flatMap((kind) =>
      route.stops
        .filter((s) => s.kind === kind)
        .map((s, i) => ({ id: s.id, kind, position: i + 1 })),
    );
    if (JSON.stringify(order) !== JSON.stringify(settled)) body.stops = order;

    if (firstPickup && firstPickup !== route.first_pickup_at) {
  body.first_pickup_at = firstPickup;
}
if (routeMinutes !== route.route_minutes) {
  body.route_minutes = routeMinutes;
}

    // FIX 3: Apply formatDecimal to prevent API errors
    const nextDistance = formatDecimal(distance);
    if (nextDistance !== route.distance_km) body.distance_km = nextDistance;

    const nextPay = formatDecimal(pay);
    if (nextPay !== route.driver_pay) body.driver_pay = nextPay;

    if (Object.keys(body).length === 0 && pending.length === 0) return onDone();
    save.mutate(body);
  }

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-l-2xl bg-white shadow-[-8px_0_30px_rgba(0,0,0,0.15)]">
      {/* ───── Header ───── */}
      <div className="shrink-0 p-5 pb-4">
        <h2 className="text-[20px] font-bold text-[#1C1C1C]">Edit Route</h2>
        <p className="text-[14px] text-[#1C1C1C]">
          Update stop order, distance, and pickup times.
        </p>
      </div>

      {/* ───── Scrollable body ───── */}
      <div className={cn('min-h-0 flex-1 overflow-y-auto px-5 pb-4', SCROLL_HIDDEN)}>
        {/* Source → Destination pill */}
        <div className="flex h-[50px] items-center justify-between rounded-[10px] bg-[#F7F7F7] px-[30px]">
          <div className="flex items-center gap-[5px]">
            <img src={sourceLocation} alt="" className="size-4 shrink-0" />
            <span className="text-[16px] font-medium text-[#1C1C1C]">{route.from_city}</span>
          </div>
          <MoveRight className="size-[18px] text-[#1C1C1C]" strokeWidth={1.6} />
          <div className="flex items-center gap-[5px]">
            <img src={destinationLocation} alt="" className="size-4 shrink-0" />
            <span className="text-[16px] font-medium text-[#1C1C1C]">{route.to_city}</span>
          </div>
        </div>

        {/* 3-field row */}

<div className="mt-4 grid min-h-[80px] grid-cols-[45%_29%_26%] rounded-[10px] border border-[0.5px] border-[#E5E5E5] bg-[#F7F7F7]">
  <div className="relative flex h-full flex-col items-center justify-center gap-1.5 px-3">
    <label htmlFor="first-pickup" className="text-[12px] text-[#1C1C1C]">
      First Pickup Time
    </label>
 <div className="relative w-full">
  {/* Button jo Date/Time dikhayega */}
  <div
    onClick={() => setShowPicker(!showPicker)}
    className="relative flex h-[40px] w-full cursor-pointer items-center justify-between rounded-[8px] border border-[#6B6B6B] bg-white px-3 text-[16px] text-[#1C1C1C]"
  >
    <span className="truncate">{formatPickupDisplay(firstPickup)}</span>
    <Chevron />
  </div>

  {/* Custom Picker Dropdown */}
  {showPicker && (
    <>
      {/* Backdrop click to close */}
      <div className="fixed inset-0 z-40" onClick={() => setShowPicker(false)} />
      
      {/* Picker Container - z-50 lagaya hai */}
      <div className="absolute top-[45px] left-0 z-50 w-[320px] overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-xl">
        <RouteDateTimePicker
          value={firstPickup}
          onChange={(iso) => setFirstPickup(iso)}
        />
        <div className="flex justify-end border-t border-[#E5E5E5] bg-[#F9FAF4] p-2">
          <button
            type="button"
            onClick={() => setShowPicker(false)}
            className="rounded-[5px] bg-[#1C1C1C] px-4 py-1.5 text-[12px] font-semibold text-white hover:bg-[#333]"
          >
            Done
          </button>
        </div>
      </div>
    </>
  )}
</div>
    <span className="absolute top-[16px] right-0 bottom-[16px] w-px bg-[#E5E5E5]" />
  </div>

  <div className="relative flex h-full flex-col items-center justify-center gap-1.5 px-3">
    <label htmlFor="route-time" className="text-[12px] text-[#1C1C1C]">
      Route Time
    </label>
    <div className="relative w-full">
      <select
        id="route-time"
        value={routeMinutes}
        onChange={(e) => setRouteMinutes(Number(e.target.value))}
        className="h-[40px] w-full appearance-none rounded-[8px] border border-[#6B6B6B] bg-white px-3 pr-8 text-[16px] text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
      >
        {[15, 30, 45, 60, 75, 90, 105, 120].map((m) => (
          <option key={m} value={m}>
            {m} min
          </option>
        ))}
      </select>
      <Chevron />
    </div>
    <span className="absolute top-[16px] right-0 bottom-[16px] w-px bg-[#E5E5E5]" />
  </div>

  <div className="flex h-full flex-col items-center justify-center gap-1.5 px-3">
    <label htmlFor="route-distance" className="text-[12px] text-[#1C1C1C]">
      Distance
    </label>
    <div className="flex w-full items-center gap-2">
      <input
        id="route-distance"
        type="text"
        value={distance}
        onChange={(e) => setDistance(e.target.value)}
        className="h-[40px] min-w-0 flex-1 rounded-[8px] border border-[#6B6B6B] bg-white px-3 text-center text-[16px] text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
      />
      <span className="shrink-0 text-[12px] text-[#1C1C1C]">Km</span>
    </div>
  </div>
</div>

        {/* Pickup stops */}
        <div className="mt-5 space-y-5">
          {pickups.map((stop, i) => (
            <PickupRow
              key={stop.id}
              stop={stop}
              index={i}
              total={pickups.length}
                 isLast={i === pickups.length - 1 && pending.length === 0}
              canRemove={pickups.length > 1}
              onRemove={() => remove(stop.booking_id)}
              onDragStart={(e) => handleDragStart(e, stop.id)}
              onDragEnter={() => handleDragEnter('pickup', stop.id)}
              onDragEnd={handleDragEnd}
              isDragging={draggedId === stop.id}
            />
          ))}

          {/* Pending pickups (fetched, not yet added) */}
             {pending.map((b, i) => {
           const overallIndex = pickups.length + i;
            const totalOverall = pickups.length + pending.length;
            const isFirst = overallIndex === 0;
            const isLast = overallIndex === totalOverall - 1;
            const grip = isFirst ? reorderTop : isLast ? reorderBottom : reorderMiddle;

            return (
              <div
                key={b.bookingId}
                draggable 
                onDragStart={(e) => handlePendingDragStart(e, b.bookingId)}
                onDragEnter={() => handlePendingDragEnter(b.bookingId)}
                onDragEnd={handlePendingDragEnd}
                onDragOver={(e) => e.preventDefault()}
                className={cn(
                  "relative flex items-stretch gap-2.5 transition-opacity",
                  draggedPendingId === b.bookingId && "opacity-40"
                )}
              >
                              <div className="relative flex w-[14px] shrink-0 flex-col items-center self-stretch">
                  <span className="z-10 mt-[3px] size-[20px] shrink-0 rounded-full bg-[#1C1C1C]" />
                  
                  {!isLast && (
                    <span className="absolute top-[23px] bottom-[-24px] left-1/2 w-px -translate-x-1/2 border-l border-dashed border-[#6B6B6B]" />
                  )}
                </div>
                <span className="mt-[3px] w-[70px] shrink-0 text-[10px] text-[#6B6B6B]">
                  {bookingLabel(b.bookingId)}
                </span>
                <span className="my-[3px] w-px shrink-0 self-stretch bg-[#8e8e8e]" />
                <span className="mt-[4px] min-w-0 flex-1  text-[13px] font-medium text-[#1C1C1C]">
                  {b.pickup}
                </span>
                <div className="flex shrink-0 items-center gap-2 self-center">
                
                  <button
                    type="button"
                    aria-label={`Do not add ${bookingLabel(b.bookingId)}`}
                    onClick={() =>
                      setPending((cur) => cur.filter((x) => x.bookingId !== b.bookingId))
                    }
                    className="rounded-[5px] bg-[#3B82F6] px-[10px] py-[2px] text-[10px] font-semibold text-white transition-colors hover:bg-[#2563EB]"
                  >
                    Unlink
                  </button>
                  <div className="flex items-center gap-0.5">
                    <span className="cursor-grab active:cursor-grabbing">
                      <img src={grip} alt="" className="size-[16px] select-none" draggable={false} />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
          {/* Add-booking row */}
          <div className="flex items-center gap-2.5">
            <div className="w-[14px] shrink-0" />
            <span className="w-[70px] shrink-0 text-[10px] text-[#6B6B6B]">
              Pickup-{pickups.length + pending.length + 1}
            </span>
            <span className="my-[3px] w-px shrink-0 self-stretch bg-[#8e8e8e]" />
            <input
              type="text"
              placeholder="Enter Booking ID"
              value={bookingText}
              onChange={(e) => setBookingText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter') return;
                const id = parseBookingId(bookingText);
                if (id !== null) fetchBooking.mutate(id);
              }}
              className="min-w-0 flex-1 bg-transparent text-[13px] text-[#1C1C1C] outline-none placeholder:text-[#8e8e8e]"
            />
            <button
              type="button"
              disabled={parseBookingId(bookingText) === null || fetchBooking.isPending}
              onClick={() => fetchBooking.mutate(parseBookingId(bookingText) as number)}
              className="flex h-[24px] shrink-0 items-center gap-1.5 rounded-[5px] bg-[#1C1C1C] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#333] disabled:opacity-50"
            >
              <RefreshCw className="size-[12px]" strokeWidth={2} />
              {fetchBooking.isPending ? 'Fetching…' : 'Fetch'}
            </button>
          </div>

          {fetchBooking.isError && (
            <p className="rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
              {getErrorMessage(fetchBooking.error)}
            </p>
          )}
        </div>

        {/* Divider */}
        <div className="my-4 h-[0.5px] w-full bg-[#E5E5E5]" />

        {/* Drop-off stops */}
        <div className="space-y-5">
          {dropoffs.map((stop, i) => (
            <DropoffRow
              key={stop.id}
              stop={stop}
              index={i}
              total={dropoffs.length}
              onDragStart={(e) => handleDragStart(e, stop.id)}
              onDragEnter={() => handleDragEnter('dropoff', stop.id)}
              onDragEnd={handleDragEnd}
              isDragging={draggedId === stop.id}
            />
          ))}
        </div>

        {/* Payout section (From Figma) */}
        <div className="relative mt-5 grid h-[70px] grid-cols-2 overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-[#F7F7F7]">
          <div className="flex flex-col items-center justify-center gap-1 px-4">
            <p className="text-[12px] text-[#1C1C1C]">Driver Payout</p>
            <p className="text-[16px] font-bold text-[#1C1C1C]">
              {route.driver_pay === null ? '--' : `$${route.driver_pay}`}
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 px-4">
            <p className="text-[12px] text-[#1C1C1C]">New Driver Payout</p>
            <input
              inputMode="decimal"
              placeholder="0.00"
              value={pay}
              onChange={(e) => setPay(e.target.value)}
              className="h-[30px] w-[100px] rounded-[7px] border border-[#6B6B6B] bg-white text-center text-[14px] text-[#1C1C1C] outline-none"
            />
          </div>
          <span className="absolute top-[14px] bottom-[14px] left-1/2 w-px -translate-x-1/2 bg-[#E5E5E5]" />
        </div>

        {save.isError && (
          <p className="mt-3 rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
            {getErrorMessage(save.error)}
          </p>
        )}
      </div>

      {/* ───── Footer ───── */}
      <div className="shrink-0 space-y-[15px]  px-5 py-4">
        {/* FIX 4: Disable Notify Driver as per PDF guidelines */}
        <label 
          className="flex cursor-not-allowed items-center gap-2.5 opacity-60"
          title="Coming soon — the ROUTE_CHANGED notification is not built yet"
        >
          <input
            type="checkbox"
            checked={notifyDriver}
            onChange={(e) => setNotifyDriver(e.target.checked)}
            className="peer sr-only"
            disabled
          />
          <span
            className={cn(
              'flex size-[15px] items-center justify-center rounded-[3px] border transition-colors',
              notifyDriver ? 'border-[#1C1C1C] bg-[#1C1C1C]' : 'border-[#6B6B6B] bg-white',
            )}
          >
            {notifyDriver && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path
                      d="M1 4L3.5 6.5L9 1"
                      stroke="white"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
          </span>
          <span className="text-[14px] text-[#000000] font-semibold">
                Notify driver about route changes
              </span>
        </label>

        <button
          type="button"
          disabled={save.isPending}
          onClick={submit}
          className="flex h-[40px] w-full items-center justify-center rounded-full bg-[#D0FF13] text-[14px] font-semibold text-[#1C1C1C] shadow-[2px_2px_4px_0px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#D0FF13] disabled:opacity-50"
        >
          {save.isPending ? 'Updating…' : 'Update Route'}
        </button>
      </div>
    </div>
  );
}

/* ─────────────── Pickup row ─────────────── */

function PickupRow({
  stop,
  index,
  total,
   isLast, 
  canRemove,
  onRemove,
  onDragStart,
  onDragEnter,
  onDragEnd,
  isDragging,
}: {
  stop: RouteStop;
  index: number;
  total: number;
   isLast: boolean;
  canRemove: boolean;
  onRemove: () => void;
  onDragStart: (e: React.DragEvent) => void;
  onDragEnter: () => void;
  onDragEnd: () => void;
  isDragging: boolean;
}) {
  const isFirst = index === 0;
 // const isLast = index === total - 1;
  const grip = isFirst ? reorderTop : isLast ? reorderBottom : reorderMiddle;

  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragEnter={onDragEnter}
      onDragEnd={onDragEnd}
      onDragOver={(e) => e.preventDefault()}
      className={cn(
        "relative flex items-stretch gap-2.5 transition-opacity",
        isDragging && "opacity-40"
      )}
    >
      <div className="relative flex w-[14px] shrink-0 flex-col items-center self-stretch">
        <span className="z-10 mt-[3px] size-[20px] shrink-0 rounded-full bg-[#1C1C1C]" />
        
         {!isLast && (
          <span className="absolute top-[23px] bottom-[-24px] left-1/2 w-px -translate-x-1/2 border-l border-dashed border-[#6B6B6B]" />
        )}
      </div>

      <span className="mt-[3px] w-[70px] shrink-0 text-[10px] text-[#6B6B6B]">
        {stopLabel(total, index, 'pickup')}
      </span>

      <span className="my-[3px] w-px shrink-0 self-stretch bg-[#8e8e8e]" />

      <span className="mt-[4px] min-w-0 flex-1  text-[14px] font-semibold text-[#1C1C1C]">
        {stop.address}
      </span>

      <div className="flex shrink-0 items-center gap-2 self-center">
        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="rounded-[5px] bg-[#3B82F6] px-[10px] py-[2px] text-[10px] font-semibold text-white transition-colors hover:bg-[#2563EB]"
          >
            Unlink
          </button>
        )}

        <div className="flex items-center gap-0.5">
          <span className="cursor-grab active:cursor-grabbing">
            <img src={grip} alt="" className="size-[16px] select-none" draggable={false} />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────── Drop-off row ─────────────── */

function DropoffRow({
  stop,
  index,
  total,
  onDragStart,
  onDragEnter,
  onDragEnd,
  isDragging,
}: {
  stop: RouteStop;
  index: number;
  total: number;
  onDragStart: (e: React.DragEvent) => void;
  onDragEnter: () => void;
  onDragEnd: () => void;
  isDragging: boolean;
}) {
   const isFirst = index === 0;
  const isLast = index === total - 1;
  const grip = isFirst ? reorderTop : isLast ? reorderBottom : reorderMiddle;
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragEnter={onDragEnter}
      onDragEnd={onDragEnd}
      onDragOver={(e) => e.preventDefault()}
      className={cn(
        "relative flex items-stretch gap-2.5 transition-opacity",
        isDragging && "opacity-40"
      )}
    >
      <div className="relative flex w-[14px] shrink-0 flex-col items-center self-stretch">
        <span className="z-10 mt-[3px] size-[20px] shrink-0 rounded-[3px] bg-[#1C1C1C]" />
        
        {/* FIXED: Same line fix for dropoffs */}
        {index !== total - 1 && (
          <span className="absolute top-[23px] bottom-[-24px] left-1/2 w-px -translate-x-1/2 border-l border-dashed border-[#BDBDBD]" />
        )}
      </div>

      <span className="mt-[3px] w-[70px] shrink-0 text-[10px] text-[#6B6B6B]">
        {stopLabel(total, index, 'dropoff')}
      </span>

      <span className="my-[3px] w-px shrink-0 self-stretch bg-[#8e8e8e]" />

      <span className="mt-[4px] min-w-0 flex-1  text-[14px] font-semibold text-[#1C1C1C]">
        {stop.address}
      </span>

      <div className="flex shrink-0 items-center gap-0.5 self-center">
        <span className="cursor-grab active:cursor-grabbing">
          <img src={grip} alt="" className="size-[16px] select-none" draggable={false} />
        </span>
      </div>
    </div>
  );
}

function Chevron() {
  return (
    <svg
      width="10"
      height="6"
      viewBox="0 0 10 6"
      fill="none"
      className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
    >
      <path
        d="M1 1L5 5L9 1"
        stroke="#6B6B6B"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// function buildPickupOptions(currentIso: string | undefined) {
//   if (!currentIso) return [];
//   const base = new Date(currentIso).getTime();
//   return [0, 15, 30, 45, 60].map((offset) => {
//     const iso = new Date(base + offset * 60_000).toISOString();
//     return { value: iso, label: formatInstant(iso) ?? iso };
//   });
// }