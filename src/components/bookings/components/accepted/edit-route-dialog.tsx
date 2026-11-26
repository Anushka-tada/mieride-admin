

// /* eslint-disable react-hooks/set-state-in-effect */
// // src/components/bookings/accepted/components/edit-route-dialog.tsx
// import { useEffect, useMemo, useState } from 'react';
// import {
//   ChevronDown,
//   Minus,
//   Plus,
//   X,
//   Check,
//   Shield,
//   Award,
//   Crown,
//   Gem,
//   RefreshCw,
// } from 'lucide-react';
// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import { toast } from 'sonner';

// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';
// import { getErrorMessage } from '@/apis/client';
// import { queryKeys } from '@/config/query-keys';
// import { cn } from '@/utils/cn';
// import type { RouteStop } from '@/types/ride-routes.types';

// import { RouteDateTimePicker } from './../../route-date-time-picker';
// import {
//   editRoute,
//   routeQuery,
//   previewAddition,
//   addToRoute,
//   requestAddToRoute,
//   type AddToRouteBody,
//   type AddToRouteRequestBody,
// } from '../../apis/ride-routes.api';

// import reorderMiddle from '@/assets/icons/cityMedium.svg';
// import reorderTop from '@/assets/icons/citytop.svg';
// import reorderBottom from '@/assets/icons/citybottom.svg';

// const SCROLL_HIDDEN =
//   '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

// /* ────────────────────────────────────────────────────────────────────────────
//  * Style-only map. The *pay numbers* come from the API (route.level_pay /
//  * preview.*_level_pay); this array exists only so the four rungs on the kit
//  * keep their icon and gradient. Keys are driver_level_id as returned by the
//  * server — fall back to the static id if it is missing.
//  * ──────────────────────────────────────────────────────────────────────────── */
// const LEVEL_STYLES = [
//   {
//     id: 'silver',
//     name: 'Silver',
//     icon: Shield,
//     bg: 'bg-gradient-to-r from-[#E5EDEF] to-[#B3C4CC]',
//   },
//   {
//     id: 'gold',
//     name: 'Gold',
//     icon: Award,
//     bg: 'bg-gradient-to-r from-[#F1E8D9] to-[#EAC986]',
//   },
//   {
//     id: 'platinum',
//     name: 'Platinum',
//     icon: Crown,
//     bg: 'bg-gradient-to-r from-[#EDE7F3] to-[#D6CFF9]',
//   },
//   {
//     id: 'diamond',
//     name: 'Diamond',
//     icon: Gem,
//     bg: 'bg-gradient-to-r from-[#E4EDEB] to-[#9CE5EC]',
//   },
// ];

// type LevelStyle = (typeof LEVEL_STYLES)[number];
// type LevelRow = LevelStyle & {
//   driverLevelId: string; // whatever the API returns — used as map key
//   currentPay: string; // string, never float (§1)
// };

// function marginTone(m: number) {
//   if (m > 0) return { text: 'text-[#00A431]', bg: 'bg-[#E2FFEB]' };
//   if (m < 0) return { text: 'text-[#DD4132]', bg: 'bg-[#FFEAE8]' };
//   return { text: 'text-[#FFB500]', bg: 'bg-[#FFF6E6]' };
// }

// function formatSchedule(iso: string | null | undefined): string {
//   if (!iso) return '--';
//   const d = new Date(iso);
//   if (Number.isNaN(d.getTime())) return iso;
//   return d.toLocaleString('en-US', {
//     day: '2-digit',
//     month: 'short',
//     hour: '2-digit',
//     minute: '2-digit',
//     hour12: true,
//   });
// }

// function formatDecimal(val: string | null | undefined): string | null {
//   if (!val || !val.trim()) return null;
//   const num = Number(val);
//   return Number.isNaN(num) ? null : num.toFixed(2);
// }

// // function insertAt<T>(arr: T[], index: number, item: T): T[] {
// //   const next = [...arr];
// //   next.splice(Math.min(index, next.length), 0, item);
// //   return next;
// // }

// interface Props {
//   routeId: number | null;
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
// }

// export function EditRouteDialog({ routeId, open, onOpenChange }: Props) {
//   const queryClient = useQueryClient();

//   const { data: route, isLoading } = useQuery({
//     ...routeQuery(routeId ?? 0),
//     enabled: routeId !== null && open,
//   });

//   /* ────── States ────── */
//   const [firstPickup, setFirstPickup] = useState('');
//   const [routeMinutes, setRouteMinutes] = useState<number>(45);
//   const [distance, setDistance] = useState('');
//   const [notifyDriver, setNotifyDriver] = useState(false);
//   const [notifyTouched, setNotifyTouched] = useState(false);
//   const [showPicker, setShowPicker] = useState(false);
//   const [updatedPayouts, setUpdatedPayouts] = useState<Record<string, string>>({});

//   // Add Booking feature
//   const [addBookingChecked, setAddBookingChecked] = useState(false);
//   const [bookingInput, setBookingInput] = useState('');
//   const [isFetching, setIsFetching] = useState(false);
//   const [isFetched, setIsFetched] = useState(false);
//   const [newStopIds, setNewStopIds] = useState<number[]>([]);
//   const [fetchedBookingId, setFetchedBookingId] = useState<number | null>(null);

//   /* ────── Stop Lists ────── */
//   const [pickups, setPickups] = useState<RouteStop[]>([]);
//   const [dropoffs, setDropoffs] = useState<RouteStop[]>([]);
//   const [originalPickups, setOriginalPickups] = useState<RouteStop[]>([]);
//   const [originalDropoffs, setOriginalDropoffs] = useState<RouteStop[]>([]);

//   /* ────── Drag state ────── */
//   const [drag, setDrag] = useState<{ list: 'pickup' | 'dropoff'; index: number } | null>(null);
//   const [over, setOver] = useState<{ list: 'pickup' | 'dropoff'; index: number } | null>(null);

//   /* ────── Mode: edit (img 2) | summary (img 3) | updated (img 4) ────── */
//   const mode: 'edit' | 'summary' | 'updated' = isFetched
//     ? 'updated'
//     : addBookingChecked
//       ? 'summary'
//       : 'edit';

//   const hasMultipleBookings =
//     new Set(route?.stops.map((stop) => stop.booking_id)).size >= 4;

//   /* ────────────────────────────────────────────────────────────────────────────
//    * LEVELS GRID — sourced from route.level_pay
//    * Falls back to the static pay numbers only if the API has nothing yet, so the
//    * dialog never blanks while the route is loading. §9: "level_pay[] is the call
//    * that carries the pay grid".
//    * ──────────────────────────────────────────────────────────────────────────── */
//    const levelRows: LevelRow[] = useMemo(() => {
//     const fromApi = route?.level_pay;
//     if (fromApi && fromApi.length > 0) {
//       return fromApi
//         .slice()
//         .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
//         .map((lp, i) => {
//           const style = LEVEL_STYLES[i] ?? LEVEL_STYLES[0]!; 
//           return {
//             ...style,
//             driverLevelId: String(lp.driver_level_id),
//             name: lp.driver_level_name ?? style.name,
//             currentPay: String(lp.amount ?? '0'),
//           };
//         });
//     }
//     return LEVEL_STYLES.map((s) => ({
//       ...s,
//       driverLevelId: s.id,
//       currentPay: '0',
//     }));
//   }, [route?.level_pay]);

//     const [previewData, setPreviewData] = useState<{
//     route: any;
//     current_level_pay?: any[];
//     updated_level_pay?: any[];
//   } | null>(null);


//   const currentUserTotal = Number(route?.rider_total ?? 0);
//   const updatedUserTotal = Number(
//     previewData?.route?.rider_total ??
//       // while no preview yet, the updated total equals the current one
//       route?.rider_total ??
//       0,
//   );

//   /* ────────────────────────────────────────────────────────────────────────────
//    * PREVIEW — POST /admin/ride-routes/{id}/stops/preview
//    * "Writes nothing — call it as freely as the desk edits." (§9)
//    * ──────────────────────────────────────────────────────────────────────────── */

//   const preview = useMutation({
//     mutationFn: (body: AddToRouteBody) => previewAddition(routeId!, body),
//     onSuccess: (data) => {
//       setPreviewData(data as any);

//       // Merge the stops the server merged for us
//       const p = (data.route?.stops ?? [])
//         .filter((s: RouteStop) => s.kind === 'pickup')
//         .sort((a: RouteStop, b: RouteStop) => a.position - b.position);
//       const d = (data.route?.stops ?? [])
//         .filter((s: RouteStop) => s.kind === 'dropoff')
//         .sort((a: RouteStop, b: RouteStop) => a.position - b.position);
//       setPickups(p);
//       setDropoffs(d);

//       // "New" badge only on the stops the desk just added
//       const originalIds = new Set(
//         [...originalPickups, ...originalDropoffs].map((s) => s.id),
//       );
//       setNewStopIds(
//         (data.route?.stops ?? [])
//           .filter((s: RouteStop) => !originalIds.has(s.id))
//           .map((s: RouteStop) => s.id),
//       );

//       // Updated pay per level comes from the server
//       const pay: Record<string, string> = {};
//      (data.updated_level_pay ?? []).forEach((lp) => {
//   pay[String(lp.driver_level_id)] = String(lp.amount ?? '0');
// });
//       if (Object.keys(pay).length > 0) setUpdatedPayouts(pay);

//       setIsFetching(false);
//       setIsFetched(true);
//       toast.success('Booking data fetched successfully!');
//     },
//     onError: (err) => {
//       setIsFetching(false);
//       toast.error(getErrorMessage(err));
//     },
//   });

//   /* ────── Seed form ────── */
//   useEffect(() => {
//     if (!route || !open) return;

//     setFirstPickup(route.first_pickup_at ?? '');
//     setRouteMinutes(route.route_minutes ?? 45);
//     setDistance(route.distance_km ?? '');
//     setNotifyDriver(false);
//     setNotifyTouched(false);
//     setShowPicker(false);

//     setAddBookingChecked(false);
//     setBookingInput('');
//     setIsFetched(false);
//     setNewStopIds([]);
//     setFetchedBookingId(null);
//     setPreviewData(null);

//     const p = route.stops
//       .filter((s) => s.kind === 'pickup')
//       .sort((a, b) => a.position - b.position);
//     const d = route.stops
//       .filter((s) => s.kind === 'dropoff')
//       .sort((a, b) => a.position - b.position);
//     setPickups(p);
//     setDropoffs(d);
//     setOriginalPickups(p);
//     setOriginalDropoffs(d);

//     // Seed editable updated pay from the server's level_pay (current == updated
//     // until the desk changes something). If level_pay is missing, fall back to
//     // the driver's own pay on the route.
//     const pay: Record<string, string> = {};
//     (route.level_pay ?? []).forEach((lp) => {
//       pay[String(lp.driver_level_id)] = String(lp.amount ?? '0');
//     });
//     if (
//       Object.keys(pay).length === 0 &&
//       route.driver_pay != null &&
//       String(route.driver_pay) !== ''
//     ) {
//       // best-effort mapping to the gold rung, as the old code did
//       const gold = levelRows.find((l) => l.name === 'Gold') ?? levelRows[1];
//       if (gold) pay[gold.driverLevelId] = String(route.driver_pay);
//     }
//     setUpdatedPayouts(pay);
//   }, [route, open, levelRows]);

//   /* ────── Save Mutation (ordinary edit — PATCH) ────── */
//   const save = useMutation({
//     mutationFn: (id: number) => {
//       const stopsPayload = [
//         ...pickups.map((s, i) => ({ id: s.id, kind: 'pickup' as const, position: i + 1 })),
//         ...dropoffs.map((s, i) => ({ id: s.id, kind: 'dropoff' as const, position: i + 1 })),
//       ];

//       return editRoute(id, {
//         stops: stopsPayload,
//         first_pickup_at: firstPickup,
//         route_minutes: routeMinutes,
//         distance_km: formatDecimal(distance),
//         driver_pay: formatDecimal(updatedPayouts[levelRows[1]?.driverLevelId ?? '']),
//         pickup_extension_minutes: route?.pickup_extension_minutes ?? 0,
//         notify_driver: notifyTouched ? notifyDriver : null,
//       });
//     },
//     onSuccess: () => {
//       toast.success('Route updated successfully');
//       queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
//       onOpenChange(false);
//     },
//     onError: (err) => toast.error(getErrorMessage(err)),
//   });

//   /* ────────────────────────────────────────────────────────────────────────────
//    * FETCH — real preview call
//    * ──────────────────────────────────────────────────────────────────────────── */
//   const handleFetch = () => {
//     if (!bookingInput.trim()) {
//       toast.error('Please enter a booking ID');
//       return;
//     }
//     const bookingId = Number(bookingInput.replace(/[^0-9]/g, ''));
//     if (!bookingId) {
//       toast.error('Invalid booking ID');
//       return;
//     }
//     if (routeId == null) {
//       toast.error('No route loaded');
//       return;
//     }

//     setIsFetching(true);
//     setFetchedBookingId(bookingId);

//     preview.mutate({
//       booking_ids: [bookingId],
//       first_pickup_at: firstPickup || undefined,
//       route_minutes: routeMinutes || undefined,
//       distance_km: formatDecimal(distance) ?? undefined,
//       driver_pay: formatDecimal(updatedPayouts[levelRows[1]?.driverLevelId ?? '']) ?? undefined,
//     });
//   };

//   /* ────────────────────────────────────────────────────────────────────────────
//    * SEND — §9.1 chooses the endpoint from the *route*, not the panel.
//    * accepted/enroute + driver_id set → POST .../stops/request
//    * anything else                 → POST .../stops
//    * ──────────────────────────────────────────────────────────────────────────── */
//   const send = useMutation({
//     mutationFn: async () => {
//       if (routeId == null || fetchedBookingId == null) {
//         throw new Error('No route or booking to add');
//       }

//       // Plan = the merged stop order the Updated column is showing (§9.1).
//       const plan: AddToRouteRequestBody['plan'] = [
//         ...pickups.map((s, i) => ({
//           kind: 'pickup' as const,
//           position: i + 1,
//           // existing stops keep their id; newly-added ones are null
//           stop_id: originalPickups.some((o) => o.id === s.id) ? s.id : null,
//           booking_id: s.booking_id,
//         })),
//         ...dropoffs.map((s, i) => ({
//           kind: 'dropoff' as const,
//           position: i + 1,
//           stop_id: originalDropoffs.some((o) => o.id === s.id) ? s.id : null,
//           booking_id: s.booking_id,
//         })),
//       ];

//       const driverPay =
//         formatDecimal(updatedPayouts[levelRows[1]?.driverLevelId ?? '']) ?? null;

//       const routeHasDriver =
//         (route?.state === 'accepted' || route?.state === 'enroute') &&
//         Boolean(route?.driver_id);

//       if (routeHasDriver) {
//         return requestAddToRoute(routeId, {
//           booking_ids: [fetchedBookingId],
//           plan,
//           first_pickup_at: firstPickup || undefined,
//           route_minutes: routeMinutes || undefined,
//           distance_km: formatDecimal(distance) ?? undefined,
//           driver_pay: driverPay,
//           ...(notifyTouched ? { notify_driver: notifyDriver } : {}),
//         });
//       }

//      return addToRoute(routeId, {
//   booking_ids: [fetchedBookingId],
//   first_pickup_at: firstPickup || undefined,
//   route_minutes: routeMinutes || undefined,
//   distance_km: formatDecimal(distance) ?? undefined,
//   driver_pay: driverPay,
//   ...(notifyTouched ? { notify_driver: notifyDriver } : {}),
// });
//     },
//     onSuccess: () => {
//       toast.success('Request sent successfully');
//       queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
//       onOpenChange(false);
//     },
//     onError: (err) => toast.error(getErrorMessage(err)),
//   });

//   /* ────── Drag handlers ────── */
//   const onDragStart = (list: 'pickup' | 'dropoff', index: number) =>
//     setDrag({ list, index });
//   const onDragOver = (
//     e: React.DragEvent,
//     list: 'pickup' | 'dropoff',
//     index: number,
//   ) => {
//     e.preventDefault();
//     if (drag?.list !== list) return;
//     if (over?.list === list && over.index === index) return;
//     setOver({ list, index });
//   };
//   const onDrop = (
//     e: React.DragEvent,
//     list: 'pickup' | 'dropoff',
//     index: number,
//   ) => {
//     e.preventDefault();
//     if (!drag || drag.list !== list || drag.index === index) {
//       setDrag(null);
//       setOver(null);
//       return;
//     }
//     const reorder = <T,>(arr: T[], from: number, to: number): T[] => {
//       const next = [...arr];
//       const [moved] = next.splice(from, 1);
//       if (moved !== undefined) next.splice(to, 0, moved);
//       return next;
//     };
//     if (list === 'pickup') setPickups((p) => reorder(p, drag.index, index));
//     else setDropoffs((p) => reorder(p, drag.index, index));
//     setDrag(null);
//     setOver(null);

//     // §9 — "On every change": fire the preview when the stop order moves.
//     // Debouncing is not needed here because drop is discrete.
//     if (routeId != null && isFetched) {
//       preview.mutate({
//         booking_ids: fetchedBookingId ? [fetchedBookingId] : [],
//         first_pickup_at: firstPickup || undefined,
//         route_minutes: routeMinutes || undefined,
//         distance_km: formatDecimal(distance) ?? undefined,
//         driver_pay:
//           formatDecimal(updatedPayouts[levelRows[1]?.driverLevelId ?? '']) ?? undefined,
//       });
//     }
//   };
//   const onDragEnd = () => {
//     setDrag(null);
//     setOver(null);
//   };

//   const removePickup = (index: number) => {
//     if (pickups.length <= 1) {
//       toast.error('At least one pickup is required');
//       return;
//     }

//     const target = pickups[index];
//     if (!target) return;

//     setPickups((p) => p.filter((s) => s.id !== target.id));
//     setDropoffs((d) => d.filter((s) => s.booking_id !== target.booking_id));

//     setNewStopIds((ids) =>
//       ids.filter(
//         (id) =>
//           id !== target.id &&
//           !dropoffs.some((d) => d.id === id && d.booking_id === target.booking_id),
//       ),
//     );
//   };

//   const handlePayoutChange = (id: string, value: string) =>
//     setUpdatedPayouts((prev) => ({ ...prev, [id]: value }));

//   /* ────── Reusable renders ────── */
//   const renderStops = (p: RouteStop[], d: RouteStop[], editable: boolean) => (
//     <div className="space-y-3">
//       {p.map((stop, i) => (
//         <PreviewStopRow
//           key={`p-${stop.id}`}
//           label={`Pickup-${i + 1}`}
//           address={stop.address}
//           variant="pickup"
//           isLast={i === p.length - 1}
//           isNew={editable && newStopIds.includes(stop.id)}
//           index={i}
//           total={p.length}
//           editable={editable}
//           removable
//           onRemove={() => removePickup(i)}
//           isDragging={drag?.list === 'pickup' && drag.index === i}
//           isOver={over?.list === 'pickup' && over.index === i}
//           onDragStart={() => onDragStart('pickup', i)}
//           onDragOver={(e) => onDragOver(e, 'pickup', i)}
//           onDrop={(e) => onDrop(e, 'pickup', i)}
//           onDragEnd={onDragEnd}
//         />
//       ))}
//       {p.length > 0 && d.length > 0 && (
//         <div className="my-2 w-full border-t border-[#E5E5E5]" />
//       )}
//       {d.map((stop, i) => (
//         <PreviewStopRow
//           key={`d-${stop.id}`}
//           label={i === d.length - 1 ? 'Final Drop-off' : `Drop-off-${i + 1}`}
//           address={stop.address}
//           variant="drop"
//           isLast={i === d.length - 1}
//           isNew={editable && newStopIds.includes(stop.id)}
//           index={i}
//           total={d.length}
//           editable={editable}
//           isDragging={drag?.list === 'dropoff' && drag.index === i}
//           isOver={over?.list === 'dropoff' && over.index === i}
//           onDragStart={() => onDragStart('dropoff', i)}
//           onDragOver={(e) => onDragOver(e, 'dropoff', i)}
//           onDrop={(e) => onDrop(e, 'dropoff', i)}
//           onDragEnd={onDragEnd}
//         />
//       ))}
//     </div>
//   );

//   const renderPickupPicker = (variant: 'grey' | 'white') => (
//     <div className="relative w-full">
//       <button
//         type="button"
//         onClick={() => setShowPicker((v) => !v)}
//         className={cn(
//           'flex h-[40px] w-full items-center justify-between px-3 text-[16px] text-[#1C1C1C]',
//           variant === 'grey'
//             ? 'rounded-[8px] border border-[#E5E5E5] bg-white'
//             : 'rounded-[10px] bg-white',
//         )}
//       >
//         <span className="truncate">
//           {firstPickup ? formatSchedule(firstPickup) : 'Select'}
//         </span>
//         <ChevronDown className="size-[16px] text-[#6B6B6B]" />
//       </button>
//       {showPicker && (
//         <>
//           <div className="fixed inset-0 z-40" onClick={() => setShowPicker(false)} />
//           <div className="absolute left-0 top-[45px] z-50 w-[320px] overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-xl">
//             <RouteDateTimePicker
//               value={firstPickup}
//               onChange={(iso) => setFirstPickup(iso)}
//             />
//           </div>
//         </>
//       )}
//     </div>
//   );

//   const routeTimeOptions = Array.from(
//     new Set([...Array.from({ length: 36 }, (_, i) => (i + 1) * 5), routeMinutes]),
//   ).sort((a, b) => a - b);

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         overlayClassName={cn(
//           'fixed left-[240px] right-0 top-[62px] z-40 h-[74px]',
//           'bg-black/20 backdrop-blur-sm',
//           '!bottom-auto',
//         )}
//         className={cn(
//           'fixed bottom-0 left-[240px] right-0 top-[136px] z-50',
//           'w-auto max-w-none translate-x-0 translate-y-0',
//           'flex flex-col p-0 bg-white overflow-visible',
//           'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
//         )}
//       >
//         <DialogTitle className="sr-only">Edit Route</DialogTitle>
//         <DialogDescription className="sr-only">
//           Update stop order, distance, and pickup times.
//         </DialogDescription>

//         {/* Top Floating Badges */}
//         <div
//           className={cn(
//             'absolute -top-[35px] left-0 z-[60] h-[35px] px-6',
//             'flex items-center justify-center gap-1.5 rounded-t-[10px]',
//             'bg-[#1C1C1C] text-[14px] font-medium text-white',
//           )}
//         >
//           Edit Route - Update stop order, distance, and pickup times.
//         </div>

//         <DialogClose asChild>
//           <button
//             type="button"
//             aria-label="Close"
//             className={cn(
//               'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
//               'flex items-center justify-center gap-1.5 rounded-t-[10px]',
//               'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
//             )}
//           >
//             <X className="size-5" />
//             Close
//           </button>
//         </DialogClose>

//         <div className="flex flex-1 flex-col overflow-hidden bg-white">
//           {isLoading || !route ? (
//             <div className="flex flex-1 items-center justify-center">
//               <p className="text-[13px] text-[#6B6B6B]">Loading route…</p>
//             </div>
//           ) : (
//             <div className={cn('flex flex-1 flex-col overflow-y-auto', SCROLL_HIDDEN)}>
//               {/* ═════════ MODE: UPDATED (image 4 / PDF §9 step 2) ═════════ */}
//               {mode === 'updated' ? (
//                 <>
//                   <div className="grid grid-cols-[5fr_5fr] items-stretch">
//                     {/* Current Route */}
//                     <div className="flex flex-col p-5">
//                       <div className="mb-2.5 flex items-center justify-between">
//                         <h3 className="text-[14px] font-semibold text-[#1C1C1C]">
//                           Current Route
//                         </h3>
//                         <span className="text-[12px] font-medium text-[#3B82F6]">
//                           User Total : ${currentUserTotal}
//                         </span>
//                       </div>
//                       <div className="mb-6 grid grid-cols-3 items-center rounded-[10px] border border-[#E5E5E5] bg-white px-2 py-2">
//                         {[
//                           {
//                             label: 'First Pickup Time',
//                             value: formatSchedule(route.first_pickup_at),
//                           },
//                           {
//                             label: 'Route Time',
//                             value: `${route.route_minutes ?? 45} min`,
//                           },
//                           {
//                             label: 'Distance',
//                             value: `${route.distance_km ?? '--'} Km`,
//                           },
//                         ].map((item, i) => (
//                           <div
//                             key={item.label}
//                             className={cn(
//                               'flex flex-col items-center px-2',
//                               i > 0 && 'border-l border-[#E5E5E5]',
//                             )}
//                           >
//                             <p className="mb-1 text-[12px] font-medium text-[#1C1C1C]">
//                               {item.label}
//                             </p>
//                             <div className="flex h-[40px] w-full items-center justify-center rounded-[8px] bg-[#F7F7F7] text-[16px] text-[#1C1C1C]">
//                               {item.value}
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                       {renderStops(originalPickups, originalDropoffs, false)}
//                     </div>

//                     {/* Updated Route */}
//                     <div className="flex flex-col bg-white p-5">
//                       <div className="mb-2.5 flex items-center justify-between">
//                         <h3 className="text-[14px] font-semibold text-[#1C1C1C]">
//                           Updated Route
//                         </h3>
//                         <span className="text-[12px] font-medium text-[#3B82F6]">
//                           User Total : ${updatedUserTotal}
//                         </span>
//                       </div>
//                       <div className="mb-6 grid grid-cols-[1.2fr_1fr_1fr] divide-x divide-[#6B6B6B] rounded-[10px] bg-[#333333] p-3 py-[9px]">
//                         <div className="pr-4">
//                           <p className="mb-1 text-center text-[12px] text-[#E5E5E5]">
//                             First Pickup Time (New)
//                           </p>
//                           {renderPickupPicker('white')}
//                         </div>
//                         <div className="px-4">
//                           <p className="mb-1 text-center text-[12px] text-[#E5E5E5]">
//                             Route Time (New)
//                           </p>
//                           <div className="flex h-[40px] items-center justify-center gap-[5px]">
//                             <button
//                               type="button"
//                               onClick={() => setRouteMinutes((m) => Math.max(0, m - 5))}
//                               className="text-[#D0FF13] hover:opacity-70"
//                             >
//                               <Minus size={16} />
//                             </button>
//                             <input
//                               type="number"
//                               value={routeMinutes}
//                               onChange={(e) => setRouteMinutes(Number(e.target.value))}
//                               className="h-[30px] w-[40px] rounded-[7px] bg-white text-center text-[16px] font-bold text-[#1C1C1C] outline-none"
//                             />
//                             <button
//                               type="button"
//                               onClick={() => setRouteMinutes((m) => m + 5)}
//                               className="text-[#D0FF13] hover:opacity-70"
//                             >
//                               <Plus size={16} />
//                             </button>
//                             <span className="pr-1 text-[16px] text-white">Min</span>
//                           </div>
//                         </div>
//                         <div className="pl-4">
//                           <p className="mb-1 text-center text-[12px] text-[#E5E5E5]">
//                             Distance (New)
//                           </p>
//                           <div className="flex h-[40px] items-center justify-center gap-[5px]">
//                             <input
//                               type="number"
//                               step="0.01"
//                               value={distance}
//                               onChange={(e) => setDistance(e.target.value)}
//                               className="h-full w-[70px] rounded-[10px] bg-white px-1 text-center text-[16px] text-[#1C1C1C] outline-none"
//                             />
//                             <span className="text-[16px] text-white">Km</span>
//                           </div>
//                         </div>
//                       </div>
//                       {renderStops(pickups, dropoffs, true)}
//                     </div>
//                   </div>

//                   {/* Bottom: full width Driver Levels table */}
//                   <div className="px-6 pt-6">
//                     <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr_1fr] gap-x-4 rounded-[15px] border border-[#E5E5E5] bg-white p-4 py-[9.2px] shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)]">
//                       <div className="flex flex-col">
//                         <div className="flex h-[40px] items-center border-b border-[#E5E5E5] px-4 text-[14px] font-bold text-[#333333]">
//                           Driver Levels
//                         </div>
//                         <div className="flex h-[40px] items-center border-b border-[#E5E5E5] px-4 text-[14px] font-bold text-[#333333]">
//                           Current Driver Payout
//                         </div>
//                         <div className="flex h-[40px] items-center px-4 text-[14px] font-bold text-[#333333]">
//                           Updated Driver Payout
//                         </div>
//                       </div>
//                       {levelRows.map((level, i) => {
//                         const Icon = level.icon;
//                         const currentPay = Number(level.currentPay || 0);
//                         const updatedPay = Number(
//                           updatedPayouts[level.driverLevelId] || 0,
//                         );
//                         const currentMargin = currentUserTotal - currentPay;
//                         const updatedMargin = updatedUserTotal - updatedPay;

//                         return (
//                           <div
//                             key={level.driverLevelId}
//                             className={cn(
//                               'flex flex-col',
//                               i !== levelRows.length - 1 &&
//                                 'border-r border-[#E5E5E5] pr-4',
//                             )}
//                           >
//                             <div
//                               className={cn(
//                                 'relative flex h-[40px] items-center gap-2 rounded-[10px] px-4 text-[16px] font-semibold text-[#1C1C1C] shadow-[0_0.96px_3.2px_0_rgba(0,0,0,0.05)]',
//                                 level.bg,
//                               )}
//                             >
//                               <Icon className="size-5" strokeWidth={1.5} />
//                               {level.name}
//                              {route?.driver?.level?.id != null &&
//   String(route.driver.level.id) === 
//                                   level.driverLevelId && (
//                                   <span className="absolute top-2.5 right-2 rounded-[5px] bg-[#3B82F6] px-[9px] py-[3.5px] text-[10px] font-semibold text-white">
//                                     Accepted
//                                   </span>
//                                 )}
//                             </div>
//                             <div className="flex h-[40px] items-center justify-between px-2">
//                               <span className="text-[16px] font-bold text-[#1C1C1C]">
//                                 ${level.currentPay}
//                               </span>
//                               <span
//                                 className={cn(
//                                   'text-[14px] font-semibold',
//                                   marginTone(currentMargin).text,
//                                 )}
//                               >
//                                 ${Math.abs(currentMargin)} Margin
//                               </span>
//                             </div>
//                             <PayoutInput
//                               value={updatedPayouts[level.driverLevelId] ?? ''}
//                               onChange={(v) => handlePayoutChange(level.driverLevelId, v)}
//                               margin={updatedMargin}
//                               className="max-w-[204px]"
//                             />
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 </>
//               ) : (
//                 /* ═════════ MODE: EDIT / SUMMARY ═════════ */
//                 <div className="grid grid-cols-[5fr_5fr] items-stretch">
//                   {/* Left Side */}
//                   <div className="flex flex-col p-5">
//                     {mode === 'edit' ? (
//                       <div className="mb-6 flex items-center justify-between rounded-[10px] bg-[#F7F7F7] border border-[#E5E5E5] px-2 py-2">
//                         {/* First Pickup */}
//                         <div className="flex flex-[1.4] flex-col items-center px-2">
//                           <p className="mb-[5px] text-[12px] text-[#1C1C1C]">
//                             First Pickup Time
//                           </p>
//                           {renderPickupPicker('grey')}
//                         </div>
//                         <span className="h-[60px] w-[0.5px] bg-[#E5E5E5]" />

//                         {/* Route Time (select) */}
//                         <div className="flex flex-1 flex-col items-center px-2">
//                           <p className="mb-[5px] text-[12px] text-[#1C1C1C]">
//                             Route Time
//                           </p>
//                           <div className="relative w-full">
//                             <select
//                               value={routeMinutes}
//                               onChange={(e) => setRouteMinutes(Number(e.target.value))}
//                               className="h-[40px] w-full appearance-none rounded-[8px] border border-[#E5E5E5] bg-white px-3 pr-8 text-[16px] text-[#1C1C1C] outline-none"
//                             >
//                               {routeTimeOptions.map((m) => (
//                                 <option key={m} value={m}>
//                                   {m} min
//                                 </option>
//                               ))}
//                             </select>
//                             <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-[16px] -translate-y-1/2 text-[#6B6B6B]" />
//                           </div>
//                         </div>
//                         <span className="h-[60px] w-[0.5px] bg-[#E5E5E5]" />

//                         {/* Distance */}
//                         <div className="flex flex-1 flex-col items-center px-2">
//                           <p className="mb-[5px] text-[12px] text-[#1C1C1C]">
//                             Distance
//                           </p>
//                           <div className="flex h-[40px] w-full items-center gap-2">
//                             <input
//                               type="number"
//                               step="0.01"
//                               value={distance}
//                               onChange={(e) => setDistance(e.target.value)}
//                               className="h-full w-full min-w-0 rounded-[8px] border border-[#E5E5E5] bg-white px-2 text-center text-[16px] font-medium text-[#1C1C1C] outline-none"
//                             />
//                             <span className="text-[14px] text-[#1C1C1C]">Km</span>
//                           </div>
//                         </div>
//                       </div>
//                     ) : (
//                       <div>
//                         <div className="mb-6 grid grid-cols-3 items-center rounded-[10px] border border-[#E5E5E5] bg-white px-2 py-2">
//                           {[
//                             {
//                               label: 'First Pickup Time',
//                               value: formatSchedule(route.first_pickup_at),
//                             },
//                             {
//                               label: 'Route Time',
//                               value: `${route.route_minutes ?? 45} min`,
//                             },
//                             {
//                               label: 'Distance',
//                               value: `${route.distance_km ?? '--'} Km`,
//                             },
//                           ].map((item, i) => (
//                             <div
//                               key={item.label}
//                               className={cn(
//                                 'flex flex-col items-center px-2',
//                                 i > 0 && 'border-l border-[#E5E5E5]',
//                               )}
//                             >
//                               <p className="mb-1 text-[12px] font-medium text-[#1C1C1C]">
//                                 {item.label}
//                               </p>
//                               <div className="flex h-[40px] w-full items-center justify-center rounded-[8px] bg-[#F7F7F7] text-[16px] text-[#1C1C1C]">
//                                 {item.value}
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     )}

//                     {renderStops(pickups, dropoffs, mode === 'edit')}
//                   </div>

//                   {/* Right Side - Driver Levels */}
//                   <div className="flex flex-col p-5 items-center">
//                     <div className="mb-3 text-center">
//                       <span className="text-[16px] font-semibold text-[#3B82F6]">
//                         User Total : ${currentUserTotal}
//                       </span>
//                     </div>

//                     <div className="rounded-[15px] border border-[#E5E5E5] bg-white px-4 py-2 min-w-[440px] max-w-[500px]">
//                       <div className="grid grid-cols-2 gap-2.5 ">
//                         <div className="flex h-[40px] items-center justify-center text-[14px] font-bold text-[#333333] border-b border-[#E5E5E5]">
//                           Driver Levels
//                         </div>
//                         <div className="flex h-[40px] items-center justify-center text-[14px] font-bold text-[#333333] border-b border-[#E5E5E5]">
//                           Driver Payout
//                         </div>
//                       </div>

//                       {levelRows.map((level, idx) => {
//                         const isEdit = mode === 'edit';
//                         const margin =
//                           currentUserTotal -
//                           Number(
//                             isEdit
//                               ? updatedPayouts[level.driverLevelId] || 0
//                               : level.currentPay,
//                           );
//                         return (
//                           <div
//                             key={level.driverLevelId}
//                             className={cn(
//                               'grid grid-cols-2 items-center gap-x-4 py-2',
//                               idx < levelRows.length - 1 &&
//                                 'border-b border-[#E5E5E5]',
//                             )}
//                           >
//                             <LevelPill
//                               level={level}
//                              isAccepted={
//   route?.driver?.level?.id != null &&
//   String(route.driver.level.id) === level.driverLevelId
// }
                              
//                             />
//                             {isEdit ? (
//                               <PayoutInput
//                                 value={updatedPayouts[level.driverLevelId] ?? ''}
//                                 onChange={(v) =>
//                                   handlePayoutChange(level.driverLevelId, v)
//                                 }
//                                 margin={margin}
//                               />
//                             ) : (
//                               <div className="flex h-[40px] items-center justify-between px-2">
//                                 <span className="text-[16px] font-bold text-[#1C1C1C]">
//                                   ${level.currentPay}
//                                 </span>
//                                 <span
//                                   className={cn(
//                                     'text-[14px] font-semibold',
//                                     marginTone(margin).text,
//                                   )}
//                                 >
//                                   ${Math.abs(margin)} Margin
//                                 </span>
//                               </div>
//                             )}
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* ─── Bottom Section ─── */}
//               <div className="mt-auto bg-white px-6 pb-6 pt-6">
//                 {mode !== 'updated' && !hasMultipleBookings && (
//                   <>
//                     <hr className="mb-6 border-[#E5E5E5]" />
//                     <div className="mb-6 space-y-4">
//                       <CheckRow
//                         checked={addBookingChecked}
//                         onChange={() => setAddBookingChecked((v) => !v)}
//                         label="Add booking to Route"
//                       />
//                       <div className="flex items-center gap-5">
//                         <input
//                           type="text"
//                           disabled={!addBookingChecked}
//                           value={bookingInput}
//                           onChange={(e) => setBookingInput(e.target.value)}
//                           placeholder="Enter Booking ID"
//                           className={cn(
//                             'h-[50px] w-[300px] rounded-[10px] border px-4 text-[16px] text-[#1C1C1C] outline-none',
//                             addBookingChecked
//                               ? 'border-[#6B6B6B] bg-white focus:border-[#1C1C1C]'
//                               : 'cursor-not-allowed border-transparent bg-[#F7F7F7]',
//                           )}
//                         />
//                         <button
//                           type="button"
//                           onClick={handleFetch}
//                           disabled={!addBookingChecked || isFetching || preview.isPending}
//                           className={cn(
//                             'flex h-[50px] w-[150px] items-center justify-center gap-2 rounded-[10px] text-[16px] font-semibold',
//                             addBookingChecked
//                               ? 'bg-[#1C1C1C] text-white hover:bg-[#333]'
//                               : 'cursor-not-allowed bg-[#E5E5E5] text-[#1C1C1C]',
//                             (isFetching || preview.isPending) && 'opacity-70',
//                           )}
//                         >
//                           <RefreshCw
//                             className={cn(
//                               'size-[16px]',
//                               (isFetching || preview.isPending) && 'animate-spin',
//                             )}
//                           />
//                           {isFetching || preview.isPending ? 'Fetching...' : 'Fetch'}
//                         </button>
//                       </div>
//                     </div>
//                   </>
//                 )}

//                 {/* Footer */}
//                 <div className="flex items-center justify-between">
//                   <CheckRow
//                     checked={notifyDriver}
//                     onChange={() => {
//                       setNotifyTouched(true);
//                       setNotifyDriver((v) => !v);
//                     }}
//                     label="Notify driver about route changes"
//                   />

//                   {mode === 'updated' ? (
//                     <button
//                       type="button"
//                       onClick={() => send.mutate()}
//                       disabled={send.isPending}
//                       className="flex h-[50px] w-[200px] items-center justify-center rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white hover:bg-[#333] disabled:opacity-50"
//                     >
//                       {send.isPending ? 'Sending…' : 'Send Request'}
//                     </button>
//                   ) : (
//                     <button
//                       type="button"
//                       onClick={() => routeId && save.mutate(routeId)}
//                       disabled={save.isPending}
//                       className="flex h-[50px] w-[200px] items-center justify-center rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white hover:bg-[#333] disabled:opacity-50"
//                     >
//                       {save.isPending ? 'Updating…' : 'Update Route'}
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// /* ─────────────── Small helpers ─────────────── */

// function CheckRow({
//   checked,
//   onChange,
//   label,
// }: {
//   checked: boolean;
//   onChange: () => void;
//   label: string;
// }) {
//   return (
//     <label className="flex cursor-pointer items-center gap-2.5">
//       <span
//         className={cn(
//           'flex size-[16px] items-center justify-center rounded-[3px] border border-[#1C1C1C]',
//           checked ? 'bg-[#1C1C1C]' : 'bg-transparent',
//         )}
//       >
//         {checked && <Check size={12} className="text-white" strokeWidth={3} />}
//       </span>
//       <input type="checkbox" className="hidden" checked={checked} onChange={onChange} />
//       <span className="text-[16px] text-[#1C1C1C]">{label}</span>
//     </label>
//   );
// }

// function LevelPill({ level, isAccepted }: { level: LevelRow; isAccepted: boolean }) {
//   const Icon = level.icon;
//   return (
//     <div
//       className={cn(
//         'flex h-[40px] items-center gap-2 rounded-[10px] px-4 text-[16px] font-semibold text-[#1C1C1C]',
//         level.bg,
//       )}
//     >
//       <Icon className="size-5" strokeWidth={1.5} />
//       <span>{level.name}</span>
//       {isAccepted && (
//         <span className="ml-auto rounded-[4px] bg-[#3B82F6] px-1.5 py-0.5 text-[9px] font-bold text-white">
//           Accepted
//         </span>
//       )}
//     </div>
//   );
// }

// function PayoutInput({
//   value,
//   onChange,
//   margin,
//   className,
// }: {
//   value: string;
//   onChange: (v: string) => void;
//   margin: number;
//   className?: string;
// }) {
//   const tone = marginTone(margin);
//   return (
//     <div
//       className={cn(
//         'flex h-[40px] overflow-hidden rounded-[10px] border border-[#6B6B6B] bg-white',
//         className,
//       )}
//     >
//       <div className="flex w-[40px] shrink-0 items-center justify-center bg-[#6B6B6B]">
//         <span className="text-[18px] font-semibold text-[#D0FF13]">$</span>
//       </div>
//       <input
//         type="number"
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         className="min-w-0 flex-1 bg-white px-3 text-[16px] font-medium text-[#1C1C1C] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
//       />
//       <div
//         className={cn(
//           'flex shrink-0 items-center justify-center px-[8.3px]',
//           tone.bg,
//         )}
//       >
//         <span
//           className={cn(
//             'whitespace-nowrap text-[14px] font-semibold',
//             tone.text,
//           )}
//         >
//           ${Math.abs(margin)} Margin
//         </span>
//       </div>
//     </div>
//   );
// }

// /* ─────────────── Preview Stop Row ─────────────── */

// function PreviewStopRow({
//   label,
//   address,
//   variant,
//   isLast,
//   isNew,
//   editable = false,
//   removable = false,
//   onRemove,
//   index,
//   total,
//   isDragging,
//   isOver,
//   onDragStart,
//   onDragOver,
//   onDrop,
//   onDragEnd,
// }: {
//   label: string;
//   address: string;
//   variant: 'pickup' | 'drop';
//   isLast: boolean;
//   isNew?: boolean;
//   editable?: boolean;
//   removable?: boolean;
//   onRemove?: () => void;
//   index: number;
//   total: number;
//   isDragging?: boolean;
//   isOver?: boolean;
//   onDragStart?: (e: React.DragEvent) => void;
//   onDragOver?: (e: React.DragEvent) => void;
//   onDrop?: (e: React.DragEvent) => void;
//   onDragEnd?: (e: React.DragEvent) => void;
// }) {
//   const handleIcon =
//     total <= 1
//       ? reorderMiddle
//       : index === 0
//         ? reorderTop
//         : index === total - 1
//           ? reorderBottom
//           : reorderMiddle;

//   return (
//     <div
//       draggable={editable}
//       onDragStart={editable ? onDragStart : undefined}
//       onDragOver={editable ? onDragOver : undefined}
//       onDrop={editable ? onDrop : undefined}
//       onDragEnd={editable ? onDragEnd : undefined}
//       className={cn(
//         'flex items-center gap-3 py-1',
//         isDragging && 'opacity-40',
//         isOver && !isDragging && 'rounded-md bg-[#F7F7F7]',
//       )}
//     >
//       <div className="relative flex w-[20px] shrink-0 items-center justify-center self-stretch">
//         <span
//           className={cn(
//             'z-10 size-[20px] shrink-0',
//             variant === 'pickup'
//               ? 'rounded-full bg-[#00A431]'
//               : 'rounded-[4px] bg-[#DD4132]',
//           )}
//         />
//         {!isLast && (
//           <span className="absolute top-[25px] bottom-[-17px] w-px border-l border-dashed border-[#A3A3A3]" />
//         )}
//       </div>

//       <p className="w-[70px] shrink-0 text-[10px] text-[#6B6B6B]">{label}</p>
//       <span className="h-[16px] w-px shrink-0 bg-[#1C1C1C]" />
//       <p className="min-w-0 flex-1 text-[14px] font-semibold text-[#1C1C1C]">
//         {address}
//       </p>

//       {isNew && (
//         <span className="rounded-[4px] bg-[#E8F1FF] px-2 py-0.5 text-[10px] font-semibold text-[#3B82F6]">
//           New
//         </span>
//       )}

//       {editable && (
//         <>
//           <div className="flex w-[24px] shrink-0 cursor-grab justify-center active:cursor-grabbing">
//             <img
//               src={handleIcon}
//               alt="drag"
//               className="size-[16px]"
//               draggable={false}
//             />
//           </div>
//           <div className="flex w-[20px] shrink-0 justify-center">
//             {removable && (
//               <button
//                 type="button"
//                 aria-label="Remove stop"
//                 onClick={onRemove}
//                 className="text-[#1C1C1C] hover:opacity-60"
//               >
//                 <X size={16} />
//               </button>
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
// src/components/bookings/accepted/components/edit-route-dialog.tsx
import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  Minus,
  Plus,
  X,
  Check,
  Shield,
  Award,
  Crown,
  Gem,
  RefreshCw,
} from 'lucide-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { getErrorMessage } from '@/apis/client';
import { queryKeys } from '@/config/query-keys';
import { cn } from '@/utils/cn';
import type { RouteStop } from '@/types/ride-routes.types';

import { RouteDateTimePicker } from './../../route-date-time-picker';
import {
  editRoute,
  routeQuery,
  previewAddition,
  addToRoute,
  requestAddToRoute,
  type AddToRouteBody,
  type AddToRouteRequestBody,
} from '../../apis/ride-routes.api';

import reorderMiddle from '@/assets/icons/cityMedium.svg';
import reorderTop from '@/assets/icons/citytop.svg';
import reorderBottom from '@/assets/icons/citybottom.svg';

const SCROLL_HIDDEN =
  '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

/* Style-only map: icon + gradient. Pay numbers always come from the API. */
const LEVEL_STYLES = [
  { id: 'silver', name: 'Silver', icon: Shield, bg: 'bg-gradient-to-r from-[#E5EDEF] to-[#B3C4CC]' },
  { id: 'gold', name: 'Gold', icon: Award, bg: 'bg-gradient-to-r from-[#F1E8D9] to-[#EAC986]' },
  { id: 'platinum', name: 'Platinum', icon: Crown, bg: 'bg-gradient-to-r from-[#EDE7F3] to-[#D6CFF9]' },
  { id: 'diamond', name: 'Diamond', icon: Gem, bg: 'bg-gradient-to-r from-[#E4EDEB] to-[#9CE5EC]' },
];

type LevelStyle = (typeof LEVEL_STYLES)[number];

// Shape of level_pay[] entries (§12)
type LevelPayApi = {
  driver_level_id: number;
  driver_level_name?: string | null;
  position?: number | null;
  amount?: string | null;
  margin?: string | null;
  accepted?: boolean;
  overridden?: boolean;
};

type LevelRow = LevelStyle & {
  driverLevelId: string;
  currentPay: string; // string, never float
  isAccepted: boolean; // from level_pay[].accepted (§12)
  currentMargin: number | null; // server margin; null = show nothing
  reserve: number | null; // rider total - amount - margin (derived)
};

const round2 = (n: number) => Math.round(n * 100) / 100;

function marginTone(m: number) {
  if (m > 0) return { text: 'text-[#00A431]', bg: 'bg-[#E2FFEB]' };
  if (m < 0) return { text: 'text-[#DD4132]', bg: 'bg-[#FFEAE8]' };
  return { text: 'text-[#FFB500]', bg: 'bg-[#FFF6E6]' };
}

function formatSchedule(iso: string | null | undefined): string {
  if (!iso) return '--';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-US', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

function formatDecimal(val: string | null | undefined): string | null {
  if (val == null || !String(val).trim()) return null;
  const num = Number(val);
  return Number.isNaN(num) ? null : num.toFixed(2);
}

function splitStops(stops: RouteStop[] | undefined) {
  const all = stops ?? [];
  return {
    pickups: all.filter((s) => s.kind === 'pickup').sort((a, b) => a.position - b.position),
    dropoffs: all.filter((s) => s.kind === 'dropoff').sort((a, b) => a.position - b.position),
  };
}



interface Props {
  routeId: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditRouteDialog({ routeId, open, onOpenChange }: Props) {
  const queryClient = useQueryClient();

  const { data: route, isLoading } = useQuery({
    ...routeQuery(routeId ?? 0),
    enabled: routeId !== null && open,
  });

  /* ────── States ────── */
  const [firstPickup, setFirstPickup] = useState('');
  const [routeMinutes, setRouteMinutes] = useState<number>(45);
  const [distance, setDistance] = useState('');
  const [notifyDriver, setNotifyDriver] = useState(false);
  const [notifyTouched, setNotifyTouched] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [updatedPayouts, setUpdatedPayouts] = useState<Record<string, string>>({});

  // Add Booking feature
  const [addBookingChecked, setAddBookingChecked] = useState(false);
  const [bookingInput, setBookingInput] = useState('');
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [isFetching, setIsFetching] = useState(false);
  const [isFetched, setIsFetched] = useState(false);
  const [newStopIds, setNewStopIds] = useState<number[]>([]);
  const [fetchedBookingId, setFetchedBookingId] = useState<number | null>(null);

  const [previewData, setPreviewData] = useState<{
    route: any;
    current_level_pay?: any[];
    updated_level_pay?: any[];
  } | null>(null);

  /* ────── Stop Lists ────── */
  const [pickups, setPickups] = useState<RouteStop[]>([]);
  const [dropoffs, setDropoffs] = useState<RouteStop[]>([]);
  const [originalPickups, setOriginalPickups] = useState<RouteStop[]>([]);
  const [originalDropoffs, setOriginalDropoffs] = useState<RouteStop[]>([]);

  /* ────── Drag state ────── */
  const [drag, setDrag] = useState<{ list: 'pickup' | 'dropoff'; index: number } | null>(null);
  const [over, setOver] = useState<{ list: 'pickup' | 'dropoff'; index: number } | null>(null);

  /* ────── Mode: edit | summary | updated ────── */
  const mode: 'edit' | 'summary' | 'updated' = isFetched
    ? 'updated'
    : addBookingChecked
      ? 'summary'
      : 'edit';

  /* ────── Totals (must be defined before levelRows) ────── */
  const currentUserTotal = Number(route?.rider_total ?? 0);
  const updatedUserTotal = Number(
    previewData?.route?.rider_total ?? route?.rider_total ?? 0,
  );

  /* ────── §10.1 Route Full ──────
   * seats is null where it could not be read; null is NOT zero → section stays available. */
  const seats: number | null = (route?.driver as any)?.seats ?? null;
  const isRouteFull = seats !== null && (route?.passengers ?? 0) >= seats;

  /* ────── §9.1 Which button / endpoint ────── */
  const routeHasDriver =
    (route?.state === 'accepted' || route?.state === 'enroute') &&
    Boolean(route?.driver_id);

  /* ────── LEVELS GRID — route.level_pay (§12) ────── */
  const levelRows: LevelRow[] = useMemo(() => {
    const fromApi = (route?.level_pay ?? []) as LevelPayApi[];
    if (fromApi.length > 0) {
      return fromApi
        .slice()
        .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
        .map((lp, i) => {
          const style = LEVEL_STYLES[i] ?? LEVEL_STYLES[0]!;
          const amt = lp.amount != null ? Number(lp.amount) : null;
          const mg = lp.margin != null ? Number(lp.margin) : null;
          return {
            ...style,
            driverLevelId: String(lp.driver_level_id),
            name: lp.driver_level_name ?? style.name,
            currentPay: String(lp.amount ?? '0'),
            isAccepted: Boolean(lp.accepted),
            currentMargin: mg,
            reserve:
              amt !== null && mg !== null
                ? round2(currentUserTotal - amt - mg)
                : null,
          };
        });
    }
    return LEVEL_STYLES.map((s) => ({
      ...s,
      driverLevelId: s.id,
      currentPay: '0',
      isAccepted: false,
      currentMargin: null,
      reserve: null,
    }));
  }, [route?.level_pay, currentUserTotal]);

  const acceptedRow = levelRows.find((l) => l.isAccepted);

  /* margin = rider total - Mie Reserve - amount (null => show nothing, never $0) */
const marginFor = (level: LevelRow, total: number, pay?: string): number | null => {
  if (level.reserve === null) return null;
  if (pay === undefined || pay.trim() === '') return 0; 
  return round2(total - level.reserve - Number(pay));
};

  /* driver_pay = figure for whoever holds the route (§12) */
  const driverPayValue = (): string | null => {
    if (acceptedRow) {
      return formatDecimal(updatedPayouts[acceptedRow.driverLevelId] ?? acceptedRow.currentPay);
    }
    return formatDecimal(route?.driver_pay != null ? String(route.driver_pay) : null);
  };

  /* §12: send only the rungs that changed; cleared input => amount: null */
  const baselineFor = (l: LevelRow): string | null => {
    const fromPreview = previewData?.updated_level_pay?.find(
      (u: any) => String(u.driver_level_id) === l.driverLevelId,
    )?.amount;
    return formatDecimal(fromPreview != null ? String(fromPreview) : l.currentPay);
  };

  const buildLevelPay = () =>
    levelRows.flatMap((l) => {
      const typed = updatedPayouts[l.driverLevelId];
      if (typed === undefined) return [];
      const next = formatDecimal(typed);
      if (next === baselineFor(l)) return [];
      return [{ driver_level_id: Number(l.driverLevelId), amount: next }];
    });

  /* only send figures the operator actually changed (§10) */
  const pickupChanged = firstPickup !== (route?.first_pickup_at ?? '');
  const minutesChanged = routeMinutes !== (route?.route_minutes ?? 45);
  const distanceChanged = formatDecimal(distance) !== formatDecimal(route?.distance_km);

  const buildPreviewBody = (bookingId: number): AddToRouteBody => {
    const levelPay = buildLevelPay();
    return {
      booking_ids: [bookingId],
      first_pickup_at: pickupChanged ? firstPickup : undefined,
      route_minutes: minutesChanged ? routeMinutes : undefined,
      distance_km: distanceChanged ? (formatDecimal(distance) ?? undefined) : undefined,
      driver_pay: driverPayValue() ?? undefined,
      ...(levelPay.length ? { level_pay: levelPay as any } : {}),
    } as AddToRouteBody;
  };

  /* ────────────────────────────────────────────────────────────────────────────
   * PREVIEW — POST /admin/ride-routes/{id}/stops/preview (writes nothing)
   * Hook-level onSuccess only stores the data. Stops / payouts / "New" badges are
   * seeded once, in handleFetch, so later re-previews never undo a drag-reorder.
   * ──────────────────────────────────────────────────────────────────────────── */
  const preview = useMutation({
    mutationFn: (body: AddToRouteBody) => previewAddition(routeId!, body),
    onSuccess: (data) => setPreviewData(data as any),
    onError: (err) => {
      setIsFetching(false);
      // §11: show against the Booking ID box, not as a panel-level error
      setBookingError(getErrorMessage(err));
    },
  });

  /* ────── Seed form ────── */
  useEffect(() => {
    if (!route || !open) return;

    setFirstPickup(route.first_pickup_at ?? '');
    setRouteMinutes(route.route_minutes ?? 45);
    setDistance(route.distance_km ?? '');
    setNotifyDriver(false);
    setNotifyTouched(false);
    setShowPicker(false);

    setAddBookingChecked(false);
    setBookingInput('');
    setBookingError(null);
    setIsFetching(false);
    setIsFetched(false);
    setNewStopIds([]);
    setFetchedBookingId(null);
    setPreviewData(null);

    const { pickups: p, dropoffs: d } = splitStops(route.stops);
    setPickups(p);
    setDropoffs(d);
    setOriginalPickups(p);
    setOriginalDropoffs(d);

    const pay: Record<string, string> = {};
    ((route.level_pay ?? []) as LevelPayApi[]).forEach((lp) => {
      pay[String(lp.driver_level_id)] = String(lp.amount ?? '0');
    });
    setUpdatedPayouts(pay);
  }, [route, open]);

  /* ────── Re-preview on every change (§9), debounced ────── */
  useEffect(() => {
    if (!isFetched || fetchedBookingId == null) return;
    const t = setTimeout(() => preview.mutate(buildPreviewBody(fetchedBookingId)), 500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firstPickup, routeMinutes, distance]);

  /* ────── Save (ordinary edit — PATCH, partial) ────── */
  const save = useMutation({
    mutationFn: (id: number) => {
      const ids = (a: RouteStop[], b: RouteStop[]) => [...a, ...b].map((s) => s.id).join(',');
      const stopsChanged =
        ids(pickups, dropoffs) !== ids(originalPickups, originalDropoffs);
      const levelPay = buildLevelPay();

      // Sending `stops` re-measures the drive server-side; omitting leaves the
      // desk's typed figures standing (§10) — so only send what changed.
      const body: any = {
        ...(stopsChanged
          ? {
              stops: [
                ...pickups.map((s, i) => ({ id: s.id, kind: 'pickup' as const, position: i + 1 })),
                ...dropoffs.map((s, i) => ({ id: s.id, kind: 'dropoff' as const, position: i + 1 })),
              ],
            }
          : {}),
        ...(pickupChanged ? { first_pickup_at: firstPickup } : {}),
        ...(minutesChanged ? { route_minutes: routeMinutes } : {}),
        ...(distanceChanged ? { distance_km: formatDecimal(distance) } : {}),
        driver_pay: driverPayValue(),
        ...(levelPay.length ? { level_pay: levelPay } : {}),
        pickup_extension_minutes: route?.pickup_extension_minutes ?? 0,
        // absent => "whatever the desk configured"
        ...(notifyTouched ? { notify_driver: notifyDriver } : {}),
      };
      return editRoute(id, body);
    },
    onSuccess: () => {
      toast.success('Route updated successfully');
      queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      onOpenChange(false);
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  /* ────── FETCH — real preview call ────── */
  // const handleFetch = () => {
  //   if (!bookingInput.trim()) {
  //     setBookingError('Please enter a booking ID');
  //     return;
  //   }
  //   const bookingId = Number(bookingInput.replace(/[^0-9]/g, ''));
  //   if (!bookingId) {
  //     setBookingError('Invalid booking ID');
  //     return;
  //   }
  //   if (routeId == null) {
  //     toast.error('No route loaded');
  //     return;
  //   }

  //   setBookingError(null);
  //   setIsFetching(true);
  //   setFetchedBookingId(bookingId);

  //   preview.mutate(buildPreviewBody(bookingId), {
  //     onSuccess: (data: any) => {
  //       const { pickups: p, dropoffs: d } = splitStops(data.route?.stops);
  //       setPickups(p);
  //       setDropoffs(d);

  //       // "New" badge only on stops the desk just added
  //       const originalIds = new Set(
  //         [...originalPickups, ...originalDropoffs].map((s) => s.id),
  //       );
  //       setNewStopIds(
  //         [...p, ...d].filter((s) => !originalIds.has(s.id)).map((s) => s.id),
  //       );

  //       // Updated pay per level comes from the server
  //       const pay: Record<string, string> = {};
  //       (data.updated_level_pay ?? []).forEach((lp: any) => {
  //         pay[String(lp.driver_level_id)] = String(lp.amount ?? '0');
  //       });
  //       if (Object.keys(pay).length > 0) setUpdatedPayouts(pay);

  //       setIsFetching(false);
  //       setIsFetched(true);
  //       toast.success('Booking data fetched successfully!');
  //     },
  //   });
  // };

  const handleFetch = () => {
  if (!bookingInput.trim()) {
    setBookingError('Please enter a booking ID');
    return;
  }
  const bookingId = Number(bookingInput.replace(/[^0-9]/g, ''));
  if (!bookingId) {
    setBookingError('Invalid booking ID');
    return;
  }
  if (routeId == null) {
    toast.error('No route loaded');
    return;
  }

  setBookingError(null);
  setIsFetching(true);
  setFetchedBookingId(bookingId);

  preview.mutate(buildPreviewBody(bookingId), {
    onSuccess: (data: any) => {
      const addedPickups: RouteStop[] = [];
      const addedDropoffs: RouteStop[] = [];

      (data.added ?? []).forEach((b: any) => {
        addedPickups.push({
          id: -b.booking_id,
          booking_id: b.booking_id,
          kind: 'pickup',
          position: addedPickups.length + 1,
          address: b.pickup_address,
        } as RouteStop);

        addedDropoffs.push({
          id: -b.booking_id - 1000000,
          booking_id: b.booking_id,
          kind: 'dropoff',
          position: addedDropoffs.length + 1,
          address: b.dropoff_address,
        } as RouteStop);
      });

      setPickups([...originalPickups, ...addedPickups]);
      setDropoffs([...originalDropoffs, ...addedDropoffs]);
      setNewStopIds(
        [...addedPickups, ...addedDropoffs].map((s) => s.id),
      );

      const pay: Record<string, string> = {};
      (data.updated_level_pay ?? []).forEach((lp: any) => {
        pay[String(lp.driver_level_id)] = String(lp.amount ?? '0');
      });
      if (Object.keys(pay).length > 0) setUpdatedPayouts(pay);

      setIsFetching(false);
      setIsFetched(true);
      toast.success('Booking data fetched successfully!');
    },
  });
};

  /* ────────────────────────────────────────────────────────────────────────────
   * SEND — §9.1: endpoint is a property of the ROUTE
   * accepted/enroute + driver_id → POST .../stops/request  (needs `plan`)
   * anything else                → POST .../stops
   * ──────────────────────────────────────────────────────────────────────────── */
  const send = useMutation({
    mutationFn: async () => {
      if (routeId == null || fetchedBookingId == null) {
        throw new Error('No route or booking to add');
      }

      const levelPay = buildLevelPay();
      const common = {
        booking_ids: [fetchedBookingId],
        first_pickup_at: pickupChanged ? firstPickup : undefined,
        route_minutes: minutesChanged ? routeMinutes : undefined,
        distance_km: distanceChanged ? (formatDecimal(distance) ?? undefined) : undefined,
        driver_pay: driverPayValue(),
        ...(levelPay.length ? { level_pay: levelPay } : {}),
        ...(notifyTouched ? { notify_driver: notifyDriver } : {}),
      };

      if (routeHasDriver) {
        // Plan = the merged stop order the Updated column is showing
        const plan: AddToRouteRequestBody['plan'] = [
          ...pickups.map((s, i) => ({
            kind: 'pickup' as const,
            position: i + 1,
            stop_id: originalPickups.some((o) => o.id === s.id) ? s.id : null,
            booking_id: s.booking_id,
          })),
          ...dropoffs.map((s, i) => ({
            kind: 'dropoff' as const,
            position: i + 1,
            stop_id: originalDropoffs.some((o) => o.id === s.id) ? s.id : null,
            booking_id: s.booking_id,
          })),
        ];
        return requestAddToRoute(routeId, { ...(common as any), plan });
      }

      return addToRoute(routeId, common as any);
    },
    onSuccess: () => {
      toast.success(routeHasDriver ? 'Request sent to driver!' : 'Booking added successfully!');
      queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      onOpenChange(false);
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  /* ────── Drag handlers (pure client state — no preview call here) ────── */
  const onDragStart = (list: 'pickup' | 'dropoff', index: number) =>
    setDrag({ list, index });
  const onDragOver = (e: React.DragEvent, list: 'pickup' | 'dropoff', index: number) => {
    e.preventDefault();
    if (drag?.list !== list) return;
    if (over?.list === list && over.index === index) return;
    setOver({ list, index });
  };
  const onDrop = (e: React.DragEvent, list: 'pickup' | 'dropoff', index: number) => {
    e.preventDefault();
    if (!drag || drag.list !== list || drag.index === index) {
      setDrag(null);
      setOver(null);
      return;
    }
    const reorder = <T,>(arr: T[], from: number, to: number): T[] => {
      const next = [...arr];
      const [moved] = next.splice(from, 1);
      if (moved !== undefined) next.splice(to, 0, moved);
      return next;
    };
    if (list === 'pickup') setPickups((p) => reorder(p, drag.index, index));
    else setDropoffs((p) => reorder(p, drag.index, index));
    setDrag(null);
    setOver(null);
  };
  const onDragEnd = () => {
    setDrag(null);
    setOver(null);
  };

  const removePickup = (index: number) => {
    if (pickups.length <= 1) {
      toast.error('At least one pickup is required');
      return;
    }

    const target = pickups[index];
    if (!target) return;

    setPickups((p) => p.filter((s) => s.id !== target.id));
    setDropoffs((d) => d.filter((s) => s.booking_id !== target.booking_id));

    setNewStopIds((ids) =>
      ids.filter(
        (id) =>
          id !== target.id &&
          !dropoffs.some((d) => d.id === id && d.booking_id === target.booking_id),
      ),
    );
  };

  const handlePayoutChange = (id: string, value: string) =>
    setUpdatedPayouts((prev) => ({ ...prev, [id]: value }));

  /* ────── Reusable renders ────── */
  const renderStops = (p: RouteStop[], d: RouteStop[], editable: boolean) => (
    <div className="space-y-3">
      {p.map((stop, i) => (
        <PreviewStopRow
          key={`p-${stop.id}`}
          label={`Pickup-${i + 1}`}
          address={stop.address}
          variant="pickup"
          isLast={i === p.length - 1}
          isNew={editable && newStopIds.includes(stop.id)}
          index={i}
          total={p.length}
          editable={editable}
          removable
          onRemove={() => removePickup(i)}
          isDragging={drag?.list === 'pickup' && drag.index === i}
          isOver={over?.list === 'pickup' && over.index === i}
          onDragStart={() => onDragStart('pickup', i)}
          onDragOver={(e) => onDragOver(e, 'pickup', i)}
          onDrop={(e) => onDrop(e, 'pickup', i)}
          onDragEnd={onDragEnd}
        />
      ))}
      {p.length > 0 && d.length > 0 && (
        <div className="my-2 w-full border-t border-[#E5E5E5]" />
      )}
      {d.map((stop, i) => (
        <PreviewStopRow
          key={`d-${stop.id}`}
          label={i === d.length - 1 ? 'Final Drop-off' : `Drop-off-${i + 1}`}
          address={stop.address}
          variant="drop"
          isLast={i === d.length - 1}
          isNew={editable && newStopIds.includes(stop.id)}
          index={i}
          total={d.length}
          editable={editable}
          isDragging={drag?.list === 'dropoff' && drag.index === i}
          isOver={over?.list === 'dropoff' && over.index === i}
          onDragStart={() => onDragStart('dropoff', i)}
          onDragOver={(e) => onDragOver(e, 'dropoff', i)}
          onDrop={(e) => onDrop(e, 'dropoff', i)}
          onDragEnd={onDragEnd}
        />
      ))}
    </div>
  );

  const renderPickupPicker = (variant: 'grey' | 'white') => (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setShowPicker((v) => !v)}
        className={cn(
          'flex h-[40px] w-full items-center justify-between px-3 text-[16px] text-[#1C1C1C]',
          variant === 'grey'
            ? 'rounded-[8px] border border-[#E5E5E5] bg-white'
            : 'rounded-[10px] bg-white',
        )}
      >
        <span className="truncate">
          {firstPickup ? formatSchedule(firstPickup) : 'Select'}
        </span>
        <ChevronDown className="size-[16px] text-[#6B6B6B]" />
      </button>
      {showPicker && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setShowPicker(false)} />
          <div className="absolute left-0 top-[45px] z-50 w-[320px] overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-xl">
            <RouteDateTimePicker
              value={firstPickup}
              onChange={(iso) => setFirstPickup(iso)}
            />
          </div>
        </>
      )}
    </div>
  );

  const routeTimeOptions = Array.from(
    new Set([...Array.from({ length: 36 }, (_, i) => (i + 1) * 5), routeMinutes]),
  ).sort((a, b) => a - b);

  const marginText = (m: number) => `$${Math.abs(m).toFixed(2)} Margin`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn(
          'fixed left-[240px] right-0 top-[62px] z-40 h-[74px]',
          'bg-black/20 backdrop-blur-sm',
          '!bottom-auto',
        )}
        className={cn(
          'fixed bottom-0 left-[240px] right-0 top-[136px] z-50',
          'w-auto max-w-none translate-x-0 translate-y-0',
          'flex flex-col p-0 bg-white overflow-visible',
          'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Edit Route</DialogTitle>
        <DialogDescription className="sr-only">
          Update stop order, distance, and pickup times.
        </DialogDescription>

        {/* Top Floating Badges */}
        <div
          className={cn(
            'absolute -top-[35px] left-0 z-[60] h-[35px] px-6',
            'flex items-center justify-center gap-1.5 rounded-t-[10px]',
            'bg-[#1C1C1C] text-[14px] font-medium text-white',
          )}
        >
          Edit Route - Update stop order, distance, and pickup times.
        </div>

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

        <div className="flex flex-1 flex-col overflow-hidden bg-white">
          {isLoading || !route ? (
            <div className="flex flex-1 items-center justify-center">
              <p className="text-[13px] text-[#6B6B6B]">Loading route…</p>
            </div>
          ) : (
            <div className={cn('flex flex-1 flex-col overflow-y-auto', SCROLL_HIDDEN)}>
              {/* ═════════ MODE: UPDATED ═════════ */}
              {mode === 'updated' ? (
                <>
                  <div className="grid grid-cols-[5fr_5fr] items-stretch">
                    {/* Current Route */}
                    <div className="flex flex-col p-5">
                      <div className="mb-2.5 flex items-center justify-between">
                        <h3 className="text-[14px] font-semibold text-[#1C1C1C]">
                          Current Route
                        </h3>
                        <span className="text-[12px] font-medium text-[#3B82F6]">
                          User Total : ${currentUserTotal}
                        </span>
                      </div>
                      <div className="mb-6 grid grid-cols-3 items-center rounded-[10px] border border-[#E5E5E5] bg-white px-2 py-2">
                        {[
                          { label: 'First Pickup Time', value: formatSchedule(route.first_pickup_at) },
                          { label: 'Route Time', value: `${route.route_minutes ?? 45} min` },
                          { label: 'Distance', value: `${route.distance_km ?? '--'} Km` },
                        ].map((item, i) => (
                          <div
                            key={item.label}
                            className={cn(
                              'flex flex-col items-center px-2',
                              i > 0 && 'border-l border-[#E5E5E5]',
                            )}
                          >
                            <p className="mb-1 text-[12px] font-medium text-[#1C1C1C]">
                              {item.label}
                            </p>
                            <div className="flex h-[40px] w-full items-center justify-center rounded-[8px] bg-[#F7F7F7] text-[16px] text-[#1C1C1C]">
                              {item.value}
                            </div>
                          </div>
                        ))}
                      </div>
                      {renderStops(originalPickups, originalDropoffs, false)}
                    </div>

                    {/* Updated Route */}
                    <div className="flex flex-col bg-white p-5">
                      <div className="mb-2.5 flex items-center justify-between">
                        <h3 className="text-[14px] font-semibold text-[#1C1C1C]">
                          Updated Route
                        </h3>
                        <span className="text-[12px] font-medium text-[#3B82F6]">
                          User Total : ${updatedUserTotal}
                        </span>
                      </div>
                      <div className="mb-6 grid grid-cols-[1.2fr_1fr_1fr] divide-x divide-[#6B6B6B] rounded-[10px] bg-[#333333] p-3 py-[9px]">
                        <div className="pr-4">
                          <p className="mb-1 text-center text-[12px] text-[#E5E5E5]">
                            First Pickup Time (New)
                          </p>
                          {renderPickupPicker('white')}
                        </div>
                        <div className="px-4">
                          <p className="mb-1 text-center text-[12px] text-[#E5E5E5]">
                            Route Time (New)
                          </p>
                          <div className="flex h-[40px] items-center justify-center gap-[5px]">
                            <button
                              type="button"
                              onClick={() => setRouteMinutes((m) => Math.max(0, m - 5))}
                              className="text-[#D0FF13] hover:opacity-70"
                            >
                              <Minus size={16} />
                            </button>
                            <input
                              type="number"
                              value={routeMinutes}
                              onChange={(e) => setRouteMinutes(Number(e.target.value))}
                              className="h-[30px] w-[40px] rounded-[7px] bg-white text-center text-[16px] font-bold text-[#1C1C1C] outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => setRouteMinutes((m) => m + 5)}
                              className="text-[#D0FF13] hover:opacity-70"
                            >
                              <Plus size={16} />
                            </button>
                            <span className="pr-1 text-[16px] text-white">Min</span>
                          </div>
                        </div>
                        <div className="pl-4">
                          <p className="mb-1 text-center text-[12px] text-[#E5E5E5]">
                            Distance (New)
                          </p>
                          <div className="flex h-[40px] items-center justify-center gap-[5px]">
                            <input
                              type="number"
                              step="0.01"
                              value={distance}
                              onChange={(e) => setDistance(e.target.value)}
                              className="h-full w-[70px] rounded-[10px] bg-white px-1 text-center text-[16px] text-[#1C1C1C] outline-none"
                            />
                            <span className="text-[16px] text-white">Km</span>
                          </div>
                        </div>
                      </div>
                      {renderStops(pickups, dropoffs, true)}
                    </div>
                  </div>

                  {/* Bottom: full width Driver Levels table */}
                  <div className="px-6 pt-6">
                    <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr_1fr] gap-x-3 rounded-[15px] border border-[#E5E5E5] bg-white p-4 py-[9.2px] shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)]">
                      <div className="flex flex-col">
                        <div className="flex h-[40px] items-center border-b border-[#E5E5E5] px-4 text-[14px] font-bold text-[#333333]">
                          Driver Levels
                        </div>
                        <div className="flex h-[40px] items-center border-b border-[#E5E5E5] px-4 text-[14px] font-bold text-[#333333]">
                          Current Driver Payout
                        </div>
                        <div className="flex h-[40px] items-center px-4 text-[14px] font-bold text-[#333333]">
                          Updated Driver Payout
                        </div>
                      </div>
                      {levelRows.map((level, i) => {
                        const Icon = level.icon;
                        const currentMargin = level.currentMargin;
                        const updatedMargin = marginFor(
                          level,
                          updatedUserTotal,
                          updatedPayouts[level.driverLevelId],
                        );

                        return (
                          <div
                            key={level.driverLevelId}
                            className={cn(
                              'flex flex-col',
                              i !== levelRows.length - 1 && 'border-r border-[#E5E5E5] pr-3',
                            )}
                          >
                            <div
                              className={cn(
                                'relative flex h-[40px] items-center gap-2 rounded-[10px] px-4 text-[16px] font-semibold text-[#1C1C1C] shadow-[0_0.96px_3.2px_0_rgba(0,0,0,0.05)]',
                                level.bg,
                              )}
                            >
                              <Icon className="size-5" strokeWidth={1.5} />
                              {level.name}
                              {level.isAccepted && (
                                <span className="absolute top-2.5 right-2 rounded-[5px] bg-[#3B82F6] px-[9px] py-[3.5px] text-[10px] font-semibold text-white">
                                  Accepted
                                </span>
                              )}
                            </div>
                            <div className="flex h-[40px] items-center justify-between px-2">
                              <span className="text-[16px] font-bold text-[#1C1C1C]">
                                ${level.currentPay}
                              </span>
                              {currentMargin !== null && (
                                <span
                                  className={cn(
                                    'text-[14px] font-semibold',
                                    marginTone(currentMargin).text,
                                  )}
                                >
                                  {marginText(currentMargin)}
                                </span>
                              )}
                            </div>
                            <PayoutInput
                              value={updatedPayouts[level.driverLevelId] ?? ''}
                              onChange={(v) => handlePayoutChange(level.driverLevelId, v)}
                              margin={updatedMargin}
                              className="max-w-[204px]"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              ) : (
                /* ═════════ MODE: EDIT / SUMMARY ═════════ */
                <div className="grid grid-cols-[5fr_5fr] items-stretch">
                  {/* Left Side */}
                  <div className="flex flex-col p-5">
                    {mode === 'edit' ? (
                      <div className="mb-6 flex items-center justify-between rounded-[10px] bg-[#F7F7F7] border border-[#E5E5E5] px-2 py-2">
                        {/* First Pickup */}
                        <div className="flex flex-[1.4] flex-col items-center px-2">
                          <p className="mb-[5px] text-[12px] text-[#1C1C1C]">
                            First Pickup Time
                          </p>
                          {renderPickupPicker('grey')}
                        </div>
                        <span className="h-[60px] w-[0.5px] bg-[#E5E5E5]" />

                        {/* Route Time (select) */}
                        <div className="flex flex-1 flex-col items-center px-2">
                          <p className="mb-[5px] text-[12px] text-[#1C1C1C]">Route Time</p>
                          <div className="relative w-full">
                            <select
                              value={routeMinutes}
                              onChange={(e) => setRouteMinutes(Number(e.target.value))}
                              className="h-[40px] w-full appearance-none rounded-[8px] border border-[#E5E5E5] bg-white px-3 pr-8 text-[16px] text-[#1C1C1C] outline-none"
                            >
                              {routeTimeOptions.map((m) => (
                                <option key={m} value={m}>
                                  {m} min
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-[16px] -translate-y-1/2 text-[#6B6B6B]" />
                          </div>
                        </div>
                        <span className="h-[60px] w-[0.5px] bg-[#E5E5E5]" />

                        {/* Distance */}
                        <div className="flex flex-1 flex-col items-center px-2">
                          <p className="mb-[5px] text-[12px] text-[#1C1C1C]">Distance</p>
                          <div className="flex h-[40px] w-full items-center gap-2">
                            <input
                              type="number"
                              step="0.01"
                              value={distance}
                              onChange={(e) => setDistance(e.target.value)}
                              className="h-full w-full min-w-0 rounded-[8px] border border-[#E5E5E5] bg-white px-2 text-center text-[16px] font-medium text-[#1C1C1C] outline-none"
                            />
                            <span className="text-[14px] text-[#1C1C1C]">Km</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="mb-6 grid grid-cols-3 items-center rounded-[10px] border border-[#E5E5E5] bg-white px-2 py-2">
                          {[
                            { label: 'First Pickup Time', value: formatSchedule(route.first_pickup_at) },
                            { label: 'Route Time', value: `${route.route_minutes ?? 45} min` },
                            { label: 'Distance', value: `${route.distance_km ?? '--'} Km` },
                          ].map((item, i) => (
                            <div
                              key={item.label}
                              className={cn(
                                'flex flex-col items-center px-2',
                                i > 0 && 'border-l border-[#E5E5E5]',
                              )}
                            >
                              <p className="mb-1 text-[12px] font-medium text-[#1C1C1C]">
                                {item.label}
                              </p>
                              <div className="flex h-[40px] w-full items-center justify-center rounded-[8px] bg-[#F7F7F7] text-[16px] text-[#1C1C1C]">
                                {item.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {renderStops(pickups, dropoffs, mode === 'edit')}
                  </div>

                  {/* Right Side - Driver Levels */}
                  <div className="flex flex-col p-5 items-center">
                    <div className="mb-3 text-center">
                      <span className="text-[16px] font-semibold text-[#3B82F6]">
                        User Total : ${currentUserTotal}
                      </span>
                    </div>

                    <div className="rounded-[15px] border border-[#E5E5E5] bg-white px-4 py-2 min-w-[440px] max-w-[500px]">
                      <div className="grid grid-cols-2 gap-2.5 ">
                        <div className="flex h-[40px] items-center justify-center text-[14px] font-bold text-[#333333] border-b border-[#E5E5E5]">
                          Driver Levels
                        </div>
                        <div className="flex h-[40px] items-center justify-center text-[14px] font-bold text-[#333333] border-b border-[#E5E5E5]">
                          Driver Payout
                        </div>
                      </div>

                      {levelRows.map((level, idx) => {
                        const isEdit = mode === 'edit';
                        const margin = isEdit
                          ? marginFor(level, currentUserTotal, updatedPayouts[level.driverLevelId])
                          : level.currentMargin;
                        return (
                          <div
                            key={level.driverLevelId}
                            className={cn(
                              'grid grid-cols-2 items-center gap-x-4 py-2',
                              idx < levelRows.length - 1 && 'border-b border-[#E5E5E5]',
                            )}
                          >
                            <LevelPill level={level} isAccepted={level.isAccepted} />
                            {isEdit ? (
                              <PayoutInput
                                value={updatedPayouts[level.driverLevelId] ?? ''}
                                onChange={(v) => handlePayoutChange(level.driverLevelId, v)}
                                margin={margin}
                              />
                            ) : (
                              <div className="flex h-[40px] items-center justify-between px-2">
                                <span className="text-[16px] font-bold text-[#1C1C1C]">
                                  ${level.currentPay}
                                </span>
                                {margin !== null && (
                                  <span
                                    className={cn(
                                      'text-[14px] font-semibold',
                                      marginTone(margin).text,
                                    )}
                                  >
                                    {marginText(margin)}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ─── Bottom Section ─── */}
              <div className="mt-auto bg-white px-6 pb-6 pt-6">
                {mode !== 'updated' && !isRouteFull && (
                  <>
                    <hr className="mb-6 border-[#E5E5E5]" />
                    <div className="mb-6 space-y-4">
                      <CheckRow
                        checked={addBookingChecked}
                        onChange={() => setAddBookingChecked((v) => !v)}
                        label="Add booking to Route"
                      />
                      <div className="flex items-center gap-5">
                        <input
                          type="text"
                          disabled={!addBookingChecked}
                          value={bookingInput}
                          onChange={(e) => {
                            setBookingError(null);
                            setBookingInput(e.target.value);
                          }}
                          placeholder="Enter Booking ID"
                          className={cn(
                            'h-[50px] w-[300px] rounded-[10px] border px-4 text-[16px] text-[#1C1C1C] outline-none',
                            addBookingChecked
                              ? 'border-[#6B6B6B] bg-white focus:border-[#1C1C1C]'
                              : 'cursor-not-allowed border-transparent bg-[#F7F7F7]',
                            bookingError && 'border-[#B91C1C]',
                          )}
                        />
                        <button
                          type="button"
                          onClick={handleFetch}
                          disabled={!addBookingChecked || isFetching || preview.isPending}
                          className={cn(
                            'flex h-[50px] w-[150px] items-center justify-center gap-2 rounded-[10px] text-[16px] font-semibold',
                            addBookingChecked
                              ? 'bg-[#1C1C1C] text-white hover:bg-[#333]'
                              : 'cursor-not-allowed bg-[#E5E5E5] text-[#1C1C1C]',
                            (isFetching || preview.isPending) && 'opacity-70',
                          )}
                        >
                          <RefreshCw
                            className={cn(
                              'size-[16px]',
                              (isFetching || preview.isPending) && 'animate-spin',
                            )}
                          />
                          {isFetching || preview.isPending ? 'Fetching...' : 'Fetch'}
                        </button>
                      </div>
                      {bookingError && (
                        <p className="text-[13px] text-[#B91C1C]">{bookingError}</p>
                      )}
                    </div>
                  </>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <CheckRow
                    checked={notifyDriver}
                    onChange={() => {
                      setNotifyTouched(true);
                      setNotifyDriver((v) => !v);
                    }}
                    label="Notify driver about route changes"
                  />

                  {mode === 'updated' ? (
                    <button
                      type="button"
                      onClick={() => send.mutate()}
                      disabled={send.isPending || preview.isPending}
                      className="flex h-[50px] w-[200px] items-center justify-center rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white hover:bg-[#333] disabled:opacity-50"
                    >
                      {send.isPending
                        ? 'Sending…'
                        : routeHasDriver
                          ? 'Send Request'
                          : 'Add to Route'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => routeId && save.mutate(routeId)}
                      disabled={save.isPending}
                      className="flex h-[50px] w-[200px] items-center justify-center rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white hover:bg-[#333] disabled:opacity-50"
                    >
                      {save.isPending ? 'Updating…' : 'Update Route'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ─────────────── Small helpers ─────────────── */

function CheckRow({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5">
      <span
        className={cn(
          'flex size-[16px] items-center justify-center rounded-[3px] border border-[#1C1C1C]',
          checked ? 'bg-[#1C1C1C]' : 'bg-transparent',
        )}
      >
        {checked && <Check size={12} className="text-white" strokeWidth={3} />}
      </span>
      <input type="checkbox" className="hidden" checked={checked} onChange={onChange} />
      <span className="text-[16px] text-[#1C1C1C]">{label}</span>
    </label>
  );
}

function LevelPill({ level, isAccepted }: { level: LevelRow; isAccepted: boolean }) {
  const Icon = level.icon;
  return (
    <div
      className={cn(
        'flex h-[40px] items-center gap-2 rounded-[10px] px-4 text-[16px] font-semibold text-[#1C1C1C]',
        level.bg,
      )}
    >
      <Icon className="size-5" strokeWidth={1.5} />
      <span>{level.name}</span>
      {isAccepted && (
        <span className="ml-auto rounded-[4px] bg-[#3B82F6] px-1.5 py-0.5 text-[9px] font-bold text-white">
          Accepted
        </span>
      )}
    </div>
  );
}

function PayoutInput({
  value,
  onChange,
  margin,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  margin: number | null;
  className?: string;
}) {
  const tone = marginTone(margin ?? 0);
  return (
    <div
      className={cn(
        'flex h-[40px] overflow-hidden rounded-[10px] border border-[#6B6B6B] bg-white',
        className,
      )}
    >
      <div className="flex w-[40px] shrink-0 items-center justify-center bg-[#6B6B6B]">
        <span className="text-[18px] font-semibold text-[#D0FF13]">$</span>
      </div>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-w-0 flex-1 bg-white px-1 text-[16px] font-medium text-[#1C1C1C] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      {margin !== null && (
        <div className={cn('flex shrink-0 items-center justify-center px-[8.3px]', tone.bg)}>
          <span className={cn('whitespace-nowrap text-[14px] font-semibold', tone.text)}>
            ${Math.abs(margin).toFixed(2)} Margin
          </span>
        </div>
      )}
    </div>
  );
}

/* ─────────────── Preview Stop Row ─────────────── */

function PreviewStopRow({
  label,
  address,
  variant,
  isLast,
  isNew,
  editable = false,
  removable = false,
  onRemove,
  index,
  total,
  isDragging,
  isOver,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
}: {
  label: string;
  address: string;
  variant: 'pickup' | 'drop';
  isLast: boolean;
  isNew?: boolean;
  editable?: boolean;
  removable?: boolean;
  onRemove?: () => void;
  index: number;
  total: number;
  isDragging?: boolean;
  isOver?: boolean;
  onDragStart?: (e: React.DragEvent) => void;
  onDragOver?: (e: React.DragEvent) => void;
  onDrop?: (e: React.DragEvent) => void;
  onDragEnd?: (e: React.DragEvent) => void;
}) {
  const handleIcon =
    total <= 1
      ? reorderMiddle
      : index === 0
        ? reorderTop
        : index === total - 1
          ? reorderBottom
          : reorderMiddle;

  return (
    <div
      draggable={editable}
      onDragStart={editable ? onDragStart : undefined}
      onDragOver={editable ? onDragOver : undefined}
      onDrop={editable ? onDrop : undefined}
      onDragEnd={editable ? onDragEnd : undefined}
      className={cn(
        'flex items-center gap-3 py-1',
        isDragging && 'opacity-40',
        isOver && !isDragging && 'rounded-md bg-[#F7F7F7]',
      )}
    >
      <div className="relative flex w-[20px] shrink-0 items-center justify-center self-stretch">
        <span
          className={cn(
            'z-10 size-[20px] shrink-0',
            variant === 'pickup' ? 'rounded-full bg-[#00A431]' : 'rounded-[4px] bg-[#DD4132]',
          )}
        />
        {!isLast && (
          <span className="absolute top-[25px] bottom-[-17px] w-px border-l border-dashed border-[#A3A3A3]" />
        )}
      </div>

      <p className="w-[70px] shrink-0 text-[10px] text-[#6B6B6B]">{label}</p>
      <span className="h-[16px] w-px shrink-0 bg-[#1C1C1C]" />
      <p className="min-w-0 flex-1 text-[14px] font-semibold text-[#1C1C1C]">{address}</p>

      {isNew && (
        <span className="rounded-[5px] bg-[#E8F1FF] w-[50px] h-[22px] text-[12px] flex justify-center items-center font-semibold text-[#3B82F6]">
          New
        </span>
      )}

      {editable && (
        <>
          <div className="flex w-[24px] shrink-0 cursor-grab justify-center active:cursor-grabbing">
            <img src={handleIcon} alt="drag" className="size-[16px]" draggable={false} />
          </div>
          <div className="flex w-[20px] shrink-0 justify-center">
            {removable && (
              <button
                type="button"
                aria-label="Remove stop"
                onClick={onRemove}
                className="text-[#1C1C1C] hover:opacity-60"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}