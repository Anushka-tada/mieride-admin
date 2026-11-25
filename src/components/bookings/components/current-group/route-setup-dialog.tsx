
// /* eslint-disable react-hooks/set-state-in-effect */


// // src/components/bookings/components/current-group/route-setup-dialog.tsx
// import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import { ChevronDown, RefreshCw, X, Shield, Award, Crown, Gem, Minus, Plus, Check } from 'lucide-react';
// import { useEffect, useState } from 'react';
// import { toast } from 'sonner';

// import { getErrorMessage } from '@/apis/client';
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';
// import { queryKeys } from '@/config/query-keys';
// import type { GroupBooking } from '@/types/current-group.types';
// import type { RouteStop } from '@/types/ride-routes.types';
// import { cn } from '@/utils/cn';

// import reorderMiddle from '@/assets/icons/cityMedium.svg';
// import reorderTop from '@/assets/icons/citytop.svg';
// import reorderBottom from '@/assets/icons/citybottom.svg';
// import { 
//   addToRoute, 
//   findRouteByGroupId,
//   previewAddition, 
//   requestAddToRoute, 
//   fetchAddRequest,
// //  withdrawAddRequest,
  
// } from '../../apis/ride-routes.api';

// interface Props {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   booking?: GroupBooking | null;
// }

// type DragList = 'pickup' | 'dropoff' | 'curr-pickup' | 'curr-dropoff';

// const SCROLL_HIDDEN =
//   '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

// // Static data for Driver Levels
// const DRIVER_LEVELS = [
//   { id: 'silver', name: "Silver", icon: Shield, bg: "bg-gradient-to-r from-[#E5EDEF] to-[#B3C4CC]", currentPay: 77, margin: 8, isAccepted: false },
//   { id: 'gold', name: "Gold", icon: Award, bg: "bg-gradient-to-r from-[#F1E8D9] to-[#EAC986]", currentPay: 81, margin: 4, isAccepted: true },
//   { id: 'platinum', name: "Platinum", icon: Crown, bg: "bg-gradient-to-r from-[#EDE7F3] to-[#D6CFF9]", currentPay: 85, margin: 0, isAccepted: false },
//   { id: 'diamond', name: "Diamond", icon: Gem, bg: "bg-gradient-to-r from-[#E4EDEB] to-[#9CE5EC]", currentPay: 87, margin: -2, isAccepted: false },
// ];

// function toISO(input: string | null | undefined, defaultYear?: number): string | undefined {
//   if (!input) return undefined;
//   const trimmed = input.trim();
//   if (trimmed === '--') return undefined;

//   if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
//     const parsed = new Date(trimmed);
//     return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
//   }

//   const yearToUse = defaultYear ?? new Date().getFullYear();
//   const match1 = trimmed.match(/^(\w+)\s+(\d{1,2}),\s+(\d{1,2}):(\d{2})\s+(AM|PM)$/i);
//   if (match1) {
//     const monthStr = match1[1] ?? '';
//     const day = match1[2] ?? '';
//     const hourStr = match1[3] ?? '';
//     const minuteStr = match1[4] ?? '';
//     const period = match1[5] ?? '';

//     const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
//     const month = months.indexOf(monthStr.toLowerCase());
//     if (month === -1) return undefined;

//     let hour = Number(hourStr);
//     if (period.toUpperCase() === 'PM' && hour !== 12) hour += 12;
//     if (period.toUpperCase() === 'AM' && hour === 12) hour = 0;

//     const d = new Date(yearToUse, month, Number(day), hour, Number(minuteStr));
//     return Number.isNaN(d.getTime()) ? undefined : d.toISOString();
//   }

//   const match2 = trimmed.match(/^(\d{1,2})\s+(\w+),\s+(\d{1,2}):(\d{2})\s+(AM|PM)$/i);
//   if (match2) {
//     const day = match2[1] ?? '';
//     const monthStr = match2[2] ?? '';
//     const hourStr = match2[3] ?? '';
//     const minuteStr = match2[4] ?? '';
//     const period = match2[5] ?? '';

//     const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
//     const month = months.indexOf(monthStr.toLowerCase());
//     if (month === -1) return undefined;

//     let hour = Number(hourStr);
//     if (period.toUpperCase() === 'PM' && hour !== 12) hour += 12;
//     if (period.toUpperCase() === 'AM' && hour === 12) hour = 0;

//     const d = new Date(yearToUse, month, Number(day), hour, Number(minuteStr));
//     return Number.isNaN(d.getTime()) ? undefined : d.toISOString();
//   }

//   return undefined;
// }

// function formatDecimal(val: string | null | undefined): string | null {
//   if (!val || !val.trim()) return null;
//   const num = Number(val);
//   return Number.isNaN(num) ? null : num.toFixed(2);
// }

// export function RouteSetupDialog({ open, onOpenChange, booking }: Props) {
//   const [routeInput, setRouteInput] = useState('');
//   const [submittedRouteId, setSubmittedRouteId] = useState<number | null>(null);
//   const [isResolving, setIsResolving] = useState(false);
//   const [lookupError, setLookupError] = useState<Error | null>(null);

//   const [firstPickupAt, setFirstPickupAt] = useState<string | undefined>();
//   const [routeMinutes, setRouteMinutes] = useState<string>('');
//   const [distanceKm, setDistanceKm] = useState<string>('');
//   const [notifyDriver, setNotifyDriver] = useState(true);
  
//   const [updatedPayouts, setUpdatedPayouts] = useState<Record<string, string>>({});

//   const [edited, setEdited] = useState<Set<'firstPickupAt' | 'routeMinutes' | 'distanceKm'>>(new Set());
//   const markEdited = (field: 'firstPickupAt' | 'routeMinutes' | 'distanceKm') =>
//     setEdited((was) => (was.has(field) ? was : new Set(was).add(field)));

//   const sentFirstPickupAt = () => {
//     if (!edited.has('firstPickupAt')) return undefined;
//     const original = preview.data?.route?.first_pickup_at;
//     let yearToUse = new Date().getFullYear();
//     if (original) {
//       const d = new Date(original);
//       if (!Number.isNaN(d.getTime())) yearToUse = d.getFullYear();
//     }
//     return toISO(firstPickupAt, yearToUse);
//   };
//   const sentRouteMinutes = () =>
//     edited.has('routeMinutes') ? (routeMinutes ? Number(routeMinutes) : null) : undefined;
//   const sentDistanceKm = () => (edited.has('distanceKm') ? formatDecimal(distanceKm) : undefined);

//   // Updated Route (right side) stops
//   const [pickupStops, setPickupStops] = useState<RouteStop[]>([]);
//   const [dropStops, setDropStops] = useState<RouteStop[]>([]);

//   // Current Route (left side) stops
//   const [currPickupStops, setCurrPickupStops] = useState<RouteStop[]>([]);
//   const [currDropStops, setCurrDropStops] = useState<RouteStop[]>([]);

//   // Drag and drop state
//   const [dragList, setDragList] = useState<DragList | null>(null);
//   const [dragIndex, setDragIndex] = useState<number | null>(null);
//   const [overList, setOverList] = useState<DragList | null>(null);
//   const [overIndex, setOverIndex] = useState<number | null>(null);

//   const queryClient = useQueryClient();

//   useEffect(() => {
//     if (!open) {
//       setRouteInput('');
//       setSubmittedRouteId(null);
//       setLookupError(null);
//       setIsResolving(false);
//       setFirstPickupAt(undefined);
//       setRouteMinutes('');
//       setDistanceKm('');
//       setUpdatedPayouts({});
//       setEdited(new Set());
//       setPickupStops([]);
//       setDropStops([]);
//       setCurrPickupStops([]);
//       setCurrDropStops([]);
//       setNotifyDriver(true);
//     }
//   }, [open]);

//   const preview = useQuery({
//     queryKey: [
//       'add-to-route-preview',
//       submittedRouteId,
//       booking?.id,
//       firstPickupAt,
//       routeMinutes,
//       distanceKm,
//     ],
//     queryFn: () =>
//       previewAddition(submittedRouteId!, {
//         booking_ids: [booking!.id],
//         first_pickup_at: sentFirstPickupAt(),
//         route_minutes: sentRouteMinutes(),
//         distance_km: sentDistanceKm(),
//         driver_pay: null,
//       }),
//     enabled: submittedRouteId !== null && !!booking && open,
//     placeholderData: keepPreviousData, 
//   });

//   const liveRequestQuery = useQuery({
//     queryKey: ['add-request', submittedRouteId],
//     queryFn: ({ signal }) => fetchAddRequest(submittedRouteId!, signal),
//     enabled: submittedRouteId !== null && open,
//   });

//  // const pendingRequest = liveRequestQuery.data?.find((r) => r.status === 'pending');

//   const routeState = preview.data?.route?.state;
//   const isRequestNeeded = routeState === 'accepted' || routeState === 'enroute';
//   const isActionDisabled = routeState === 'completed' || routeState === 'cancelled';

//   // const withdrawMutation = useMutation({
//   //   mutationFn: () => withdrawAddRequest(submittedRouteId!, pendingRequest!.id),
//   //   onSuccess: () => {
//   //     toast.success('Request withdrawn');
//   //     void liveRequestQuery.refetch();
//   //   },
//   //   onError: (err) => toast.error(getErrorMessage(err)),
//   // });

//   const addMutation = useMutation({
//     mutationFn: async () => {
//       const plan = [
//         ...pickupStops.map((s, i) => ({
//           kind: 'pickup' as const,
//           position: i + 1,
//           stop_id: s.id || null,
//           booking_id: s.booking_id,
//         })),
//         ...dropStops.map((s, i) => ({
//           kind: 'dropoff' as const,
//           position: i + 1,
//           stop_id: s.id || null,
//           booking_id: s.booking_id,
//         })),
//       ];

//       const selectedDriverPay = updatedPayouts['gold'] || String(DRIVER_LEVELS[1]?.currentPay ?? '');

//       if (isRequestNeeded) {
//         await requestAddToRoute(submittedRouteId!, {
//           booking_ids: [booking!.id],
//           plan,
//           first_pickup_at: sentFirstPickupAt(),
//           route_minutes: sentRouteMinutes(),
//           distance_km: sentDistanceKm(),
//           driver_pay: formatDecimal(selectedDriverPay),
//           notify_driver: notifyDriver,
//         });
//         return { type: 'request' };
//       } else {
//         await addToRoute(submittedRouteId!, {
//           booking_ids: [booking!.id],
//           first_pickup_at: sentFirstPickupAt(),
//           route_minutes: sentRouteMinutes(),
//           distance_km: sentDistanceKm(),
//           driver_pay: formatDecimal(selectedDriverPay),
//         });

//         return { type: 'write' };
//       }
//     },
//     onSuccess: async (data) => {
//       await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      
//       if (data.type === 'write') {
//         toast.success('Booking added successfully!');
//         onOpenChange(false);
//       } else {
//         toast.success('Request sent to driver!');
//         void liveRequestQuery.refetch(); 
//       }
//     },
//     onError: (err) => toast.error(getErrorMessage(err)),
//   });

//   useEffect(() => {
//     if (!preview.data || !open) return;
//     const r = preview.data.route;
    
//     if (!edited.has('firstPickupAt') && firstPickupAt === undefined && r.first_pickup_at) {
//       setFirstPickupAt(formatSchedule(r.first_pickup_at));
//     }
//     if (!edited.has('routeMinutes') && routeMinutes === '' && r.route_minutes !== null) setRouteMinutes(String(r.route_minutes));
//     if (!edited.has('distanceKm') && distanceKm === '' && r.distance_km) setDistanceKm(r.distance_km);
    
//     if (Object.keys(updatedPayouts).length === 0) {
//       const initialPayouts: Record<string, string> = {};
//       DRIVER_LEVELS.forEach(level => {
//         initialPayouts[level.id] = String(level.currentPay);
//       });
//       setUpdatedPayouts(initialPayouts);
//     }
//   }, [open, preview.data, firstPickupAt, routeMinutes, distanceKm, edited, updatedPayouts]);

//   useEffect(() => {
//     if (!preview.data || !open) return;
//     const pickups = preview.data.route.stops
//       .filter((s) => s.kind === 'pickup')
//       .sort((a, b) => a.position - b.position);
//     const drops = preview.data.route.stops
//       .filter((s) => s.kind === 'dropoff')
//       .sort((a, b) => a.position - b.position);
//     setPickupStops(pickups);
//     setDropStops(drops);
//     setCurrPickupStops(pickups);
//     setCurrDropStops(drops);
//   }, [open, preview.data]);

//   const handleFetch = async () => {
//     const q = routeInput.trim();
//     if (q === '') return;
//     setIsResolving(true);
//     setLookupError(null);
//     try {
//       const found = await findRouteByGroupId(q);
//       if (found === null) {
//         setSubmittedRouteId(null);
//         setLookupError(new Error(`No route found for ${q}. Check the Group ID, or build the route first.`));
//         return;
//       }
//       setSubmittedRouteId(found.id);
//     } catch (err) {
//       setSubmittedRouteId(null);
//       setLookupError(err instanceof Error ? err : new Error('Could not look up that Group ID.'));
//     } finally {
//       setIsResolving(false);
//     }
//   };

//   const handlePayoutChange = (levelId: string, value: string) => {
//     setUpdatedPayouts(prev => ({ ...prev, [levelId]: value }));
//   };

//   // Drag and drop handlers
//   const resetDrag = () => {
//     setDragList(null);
//     setDragIndex(null);
//     setOverList(null);
//     setOverIndex(null);
//   };

//   const handleDragStart = (e: React.DragEvent, list: DragList, index: number) => {
//     setDragList(list);
//     setDragIndex(index);
//     e.dataTransfer.effectAllowed = 'move';
//     e.dataTransfer.setData('text/plain', String(index));
//   };

//   const handleDragOver = (e: React.DragEvent, list: DragList, index: number) => {
//     e.preventDefault();
//     if (dragList === list) {
//       setOverList(list);
//       setOverIndex(index);
//     }
//   };

//   const handleDrop = (e: React.DragEvent, list: DragList, index: number) => {
//     e.preventDefault();
//     if (dragList !== list || dragIndex === null || dragIndex === index) {
//       resetDrag();
//       return;
//     }

//     const move = (prev: RouteStop[]) => {
//       const next = [...prev];
//       const [moved] = next.splice(dragIndex, 1);
//       if (moved) next.splice(index, 0, moved);
//       return next;
//     };

//     if (list === 'pickup') setPickupStops(move);
//     else if (list === 'dropoff') setDropStops(move);
//     else if (list === 'curr-pickup') setCurrPickupStops(move);
//     else setCurrDropStops(move);

//     resetDrag();
//   };

//   const handleDragEnd = () => resetDrag();

//   return (
//     <Dialog
//       open={open}
//       onOpenChange={(v) => {
//         onOpenChange(v);
//         if (!v) setSubmittedRouteId(null);
//       }}
//     >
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
//         <DialogTitle className="sr-only">Route Setup</DialogTitle>
//         <DialogDescription className="sr-only">
//           Find the group, adjust timing, and arrange the stop order.
//         </DialogDescription>

//         {/* Left Floating Badge */}
//         <div
//           className={cn(
//             'absolute -top-[35px] left-0 z-[60] h-[35px] px-6',
//             'flex items-center justify-center gap-1.5 rounded-t-[10px]',
//             'bg-[#1C1C1C] text-[14px] font-medium text-white',
//           )}
//         >
//           Route Setup - Find the group, adjust timing, and arrange the stop order.
//         </div>

//         {/* Right Floating Close Button */}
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

//         {/* ─── Body ─── */}
//         <div className="flex flex-1 flex-col overflow-hidden bg-white">
//           {!submittedRouteId ? (
//             /* Centered Initial View */
//             <div className="flex flex-1 items-center justify-center">
//               <div className="flex flex-col items-center">
//                 <div className="flex items-center gap-2.5">
//                   <label className="text-[14px] font-medium text-[#1C1C1C] mx-[5px]">Group ID :</label>
//                   <div className="relative">
//                     <input
//                       type="text"
//                       value={routeInput}
//                       onChange={(e) => setRouteInput(e.target.value)}
//                       onKeyDown={(e) => {
//                         if (e.key === 'Enter') void handleFetch();
//                       }}
//                       placeholder="Select or Enter Group ID"
//                       className="h-[40px] w-[470px] rounded-[10px] border border-[#E5E5E5] bg-white px-4 text-[14px] text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
//                     />
//                     <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 size-[18px] text-[#6B6B6B]" />
//                   </div>
//                   <button
//                     type="button"
//                     onClick={() => void handleFetch()}
//                     disabled={!routeInput.trim() || isResolving}
//                     className={cn(
//                       'flex h-[40px] items-center gap-2 rounded-[10px] bg-[#E5E5E5] px-[25px]',
//                       'text-[14px] font-semibold text-[#1C1C1C] hover:bg-[#E5E5E5]',
//                       'disabled:cursor-not-allowed disabled:opacity-50',
//                     )}
//                   >
//                     <RefreshCw className={cn('size-[16px]', isResolving && 'animate-spin')} strokeWidth={2} />
//                     Fetch Route
//                   </button>
//                 </div>
//                 {lookupError && (
//                   <p className="mt-4 rounded-[8px] bg-[#FEF2F2] px-4 py-2 text-[13px] text-[#B91C1C]">
//                     {getErrorMessage(lookupError)}
//                   </p>
//                 )}
//               </div>
//             </div>
//           ) : (
//             /* Single Scrollable Container for everything */
//             <div className={cn("flex-1 overflow-y-auto", SCROLL_HIDDEN)}>
              
//               {/* Top Split View */}
//               <div className="grid grid-cols-[6fr_5fr] items-stretch">
//                 {/* Left Side - Current Route */}
//                 <div className="flex flex-col  p-5">
//                   <div className="flex items-center justify-between mb-2.5">
//                     <h3 className="text-[14px] font-semibold text-[#1C1C1C]">Current Route</h3>
//                     <span className="text-[12px] font-medium text-[#3B82F6]">User Total : --</span>
//                   </div>
                  
//                   {preview.data && (
//                     <div className="grid grid-cols-[1fr_1fr_1fr_1.5fr_1.5fr] gap-1 rounded-[10px] bg-[#E5E5E5] px-4 py-[9px] mb-12">
//                       <div className="text-center">
//                         <p className="text-[12px] text-[#1C1C1C]">Group ID</p>
//                         <p className="text-[16px] font-bold text-[#1C1C1C]">{preview.data.route.group_id}</p>
//                       </div>
//                       <div className="text-center">
//                         <p className="text-[12px] text-[#1C1C1C]">Status</p>
//                         <span className="inline-block rounded-[5px] bg-[#D0FF13] px-[14.5px] py-0.5 text-[12px] font-medium text-[#1C1C1C] capitalize">
//                           {preview.data.route.state}
//                         </span>
//                       </div>
//                       <div className="text-center">
//                         <p className="text-[12px] text-[#1C1C1C]">Passengers</p>
//                         <p className="text-[16px] font-bold text-[#1C1C1C]">{String(preview.data.route.passengers ?? '--').padStart(2, '0')}</p>
//                       </div>
//                       <div className="text-center">
//                         <p className="text-[12px] text-[#1C1C1C]">First Pickup Time</p>
//                         <p className="text-[16px] font-bold text-[#1C1C1C]">{formatSchedule(preview.data.route.first_pickup_at)}</p>
//                       </div>
//                       <div className="text-center">
//                         <p className="text-[12px] text-[#1C1C1C]">Trip Estimate</p>
//                         <p className="text-[16px] font-bold text-[#1C1C1C]">{preview.data.route.route_minutes} min | {preview.data.route.distance_km} Km</p>
//                       </div>
//                     </div>
//                   )}

//                   {/* Current Stop List with Drag and Drop */}
//                   <div className="space-y-3">
//                     {currPickupStops.map((stop, i) => (
//                       <PreviewStopRow
//                         key={`curr-p-${stop.id}`}
//                         label={`Pickup-${i + 1}`}
//                         address={stop.address}
//                         variant="pickup"
//                         isLast={i === currPickupStops.length - 1}
//                         index={i}
//                         total={currPickupStops.length}
//                         isDraggable
//                         isDragging={dragList === 'curr-pickup' && dragIndex === i}
//                         isOver={overList === 'curr-pickup' && overIndex === i}
//                         onDragStart={(e) => handleDragStart(e, 'curr-pickup', i)}
//                         onDragOver={(e) => handleDragOver(e, 'curr-pickup', i)}
//                         onDrop={(e) => handleDrop(e, 'curr-pickup', i)}
//                         onDragEnd={handleDragEnd}
//                       />
//                     ))}
                    
//                     {/* Horizontal border between pickups and dropoffs */}
//                     {currPickupStops.length > 0 && currDropStops.length > 0 && (
//                       <div className="w-full border-t border-[#E5E5E5] my-2" />
//                     )}

//                     {currDropStops.map((stop, i) => (
//                       <PreviewStopRow
//                         key={`curr-d-${stop.id}`}
//                         label={i === currDropStops.length - 1 ? 'Final Drop-off' : `Drop-off-${i + 1}`}
//                         address={stop.address}
//                         variant="drop"
//                         isLast={i === currDropStops.length - 1}
//                         index={i}
//                         total={currDropStops.length}
//                         isDraggable
//                         isDragging={dragList === 'curr-dropoff' && dragIndex === i}
//                         isOver={overList === 'curr-dropoff' && overIndex === i}
//                         onDragStart={(e) => handleDragStart(e, 'curr-dropoff', i)}
//                         onDragOver={(e) => handleDragOver(e, 'curr-dropoff', i)}
//                         onDrop={(e) => handleDrop(e, 'curr-dropoff', i)}
//                         onDragEnd={handleDragEnd}
//                       />
//                     ))}
//                   </div>
//                 </div>

//                 {/* Right Side - Updated Route */}
//                 <div className="flex flex-col p-5 bg-white">
//                   <div className="flex items-center justify-between mb-2.5">
//                     <h3 className="text-[14px] font-semibold text-[#1C1C1C]">Updated Route</h3>
//                     <span className="text-[12px] font-medium text-[#3B82F6]">User Total : --</span>
//                   </div>

//                   {/* Dark Bar Inputs with vertical borders */}
//                   <div className="grid grid-cols-[1.2fr_1fr_1fr] divide-x divide-[#6B6B6B] rounded-[10px] bg-[#333333] p-3 py-[9px] mb-6">
//                     <div className="pr-4">
//                       <p className="text-[12px] text-[#E5E5E5] text-center mb-1">First Pickup Time (New)</p>
//                       <div className="relative">
//                         <input
//                           type="text"
//                           value={firstPickupAt ?? ''}
//                           onChange={(e) => {
//                             markEdited('firstPickupAt');
//                             setFirstPickupAt(e.target.value);
//                           }}
//                           className="h-[40px] w-full rounded-[10px] bg-white px-3 text-[16px]  text-[#1C1C1C] outline-none"
//                         />
//                         <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-[16px] text-[#1C1C1C]" />
//                       </div>
//                     </div>

//                     <div className="px-4">
//                       <p className="text-[12px] text-[#E5E5E5] text-center mb-1">Route Time (New)</p>
//                       <div className="flex h-[40px] items-center justify-center gap-[5px]">
//                         <button type="button" className="text-[#D0FF13] hover:opacity-70"><Minus size={16}/></button>
//                         <input
//                           type="number"
//                           value={routeMinutes}
//                           onChange={(e) => {
//                             markEdited('routeMinutes');
//                             setRouteMinutes(e.target.value);
//                           }}
//                           className="w-[40px] h-[30px] text-center text-[16px] font-bold text-[#1C1C1C] outline-none bg-transparent rounded-[7px] bg-white"
//                         />
//                         <button type="button" className="text-[#D0FF13] hover:opacity-70"><Plus size={16}/></button>
//                         <span className="text-[16px] text-[#FFFFFF]  pr-1">Min</span>
//                       </div>
//                     </div>

//                     <div className="pl-4">
//                       <p className="text-[12px] text-[#E5E5E5] text-center mb-1">Distance (New)</p>
//                       <div className="flex h-[40px] items-center gap-[5px] justify-center ">
//                         <input
//                           type="number"
//                           step="0.01"
//                           value={distanceKm}
//                           onChange={(e) => {
//                             markEdited('distanceKm');
//                             setDistanceKm(e.target.value);
//                           }}
//                           className="w-[70px] rounded-[10px] text-center text-[16px] bg-white h-full px-1 text-[#1C1C1C] outline-none bg-transparent"
//                         />
//                         <span className="text-[16px] text-[#FFFFFF] ">Km</span>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Updated Stop List with Drag and Drop */}
//                   <div className="space-y-3 relative">
//                     {pickupStops.map((stop, i) => (
//                       <PreviewStopRow
//                         key={`upd-p-${stop.id}`}
//                         label={`Pickup-${i + 1}`}
//                         address={stop.address}
//                         variant="pickup"
//                         isLast={i === pickupStops.length - 1}
//                         isNew={preview.data?.added.some(a => a.booking_id === stop.booking_id)}
//                         index={i}
//                         total={pickupStops.length}
//                         isDraggable
//                         isDragging={dragList === 'pickup' && dragIndex === i}
//                         isOver={overList === 'pickup' && overIndex === i}
//                         onDragStart={(e) => handleDragStart(e, 'pickup', i)}
//                         onDragOver={(e) => handleDragOver(e, 'pickup', i)}
//                         onDrop={(e) => handleDrop(e, 'pickup', i)}
//                         onDragEnd={handleDragEnd}
//                       />
//                     ))}

//                     {/* Horizontal border between pickups and dropoffs */}
//                     {pickupStops.length > 0 && dropStops.length > 0 && (
//                       <div className="w-full border-t border-[#E5E5E5] my-2" />
//                     )}

//                     {dropStops.map((stop, i) => (
//                       <PreviewStopRow
//                         key={`upd-d-${stop.id}`}
//                         label={i === dropStops.length - 1 ? 'Final Drop-off' : `Drop-off-${i + 1}`}
//                         address={stop.address}
//                         variant="drop"
//                         isLast={i === dropStops.length - 1}
//                         isNew={preview.data?.added.some(a => a.booking_id === stop.booking_id)}
//                         index={i}
//                         total={dropStops.length}
//                         isDraggable
//                         isDragging={dragList === 'dropoff' && dragIndex === i}
//                         isOver={overList === 'dropoff' && overIndex === i}
//                         onDragStart={(e) => handleDragStart(e, 'dropoff', i)}
//                         onDragOver={(e) => handleDragOver(e, 'dropoff', i)}
//                         onDrop={(e) => handleDrop(e, 'dropoff', i)}
//                         onDragEnd={handleDragEnd}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Bottom Panel - Driver Levels (Scrolls with the page) */}
//               <div className="px-6 pt-6 pb-6 bg-white">
//                 <div className="rounded-[15px] border border-[#E5E5E5] bg-white p-4 py-[9.2px] shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)]">
//                   <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr_1fr] gap-x-4">
//                     {/* Left labels column */}
//                     <div className="flex flex-col">
//                       <div className="flex h-[40px] items-center px-4 text-[14px] font-bold text-[#333333] border-b border-[#E5E5E5]">
//                         Driver Levels
//                       </div>
//                       <div className="flex h-[40px] items-center px-4 text-[14px] font-bold text-[#333333] border-b border-[#E5E5E5]">
//                         Current Driver Payout
//                       </div>
//                       <div className="flex h-[40px] items-center px-4 text-[14px] font-bold text-[#333333]">
//                         Updated Driver Payout
//                       </div>
//                     </div>

//                     {/* Level columns */}
//                     {DRIVER_LEVELS.map(({ id, name, icon: Icon, bg, currentPay, margin, isAccepted }, i) => (
//                       <div key={id} className={`flex flex-col ${i !== DRIVER_LEVELS.length - 1 ? "border-r border-[#E5E5E5] pr-4" : ""}`}>
//                         {/* Level Header */}
//                         <div className={`relative flex h-[40px] items-center  gap-2 rounded-[10px] px-4 text-[16px] font-semibold text-[#1C1C1C] shadow-[0_0.96px_3.2px_0_rgba(0,0,0,0.05)] ${bg} `}>
//                           <Icon className="size-5" strokeWidth={1.5} />
//                           {name}
//                           {isAccepted && (
//                           <span className="absolute top-2.5 right-2 rounded-[5px] bg-[#3B82F6] px-[9px] py-[3.5px] text-[10px] font-semibold text-white">
//                                   Accepted
//                                 </span>
//                           )}
//                         </div>
                        
//                         {/* Current Payout */}
//                         <div className="flex h-[40px] items-center justify-between px-2 ">
//                           <span className="text-[16px] font-bold text-[#1C1C1C]">${currentPay}</span>
//                           <span className={`text-[14px] font-semibold ${margin > 0 ? 'text-[#00A431]' : margin < 0 ? 'text-[#DD4132]' : 'text-[#FFB500]'}`}>
//                             ${Math.abs(margin)} Margin
//                           </span>
//                         </div>

//                         {/* Updated Payout */}
//                         <div className="flex h-[40px]  max-w-[204px] overflow-hidden rounded-[10px] border border-[#6B6B6B] bg-white">
//                           {/* $ block */}
//                           <div className="flex w-[40px] shrink-0 items-center justify-center bg-[#6B6B6B]">
//                             <span className="text-[18px] font-semibold leading-none text-[#D0FF13]">$</span>
//                           </div>

//                           {/* Input */}
//                           <input
//                             type="number"
//                             value={updatedPayouts[id] ?? ''}
//                             onChange={(e) => handlePayoutChange(id, e.target.value)}
//                             className="min-w-0 flex-1 bg-white px-3 text-[16px] font-medium text-[#1C1C1C] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
//                           />

//                           {/* Margin */}
//                           <div
//                             className={`flex shrink-0 items-center justify-center whitespace-nowrap px-[8.3px] ${
//                               margin > 0 ? 'bg-[#E2FFEB]' : margin < 0 ? 'bg-[#FFEAE8]' : 'bg-[#FFF6E6]'
//                             }`}
//                           >
//                             <span
//                               className={`text-[14px] font-semibold ${
//                                 margin > 0 ? 'text-[#00A431]' : margin < 0 ? 'text-[#DD4132]' : 'text-[#FFB500]'
//                               }`}
//                             >
//                               ${Math.abs(margin)} Margin
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Footer */}
//                 <div className="mt-6 flex items-center justify-between">
//                   <label className="flex cursor-pointer items-center gap-2.5">
//                     <span className={cn(
//                       "flex size-[16px] items-center justify-center rounded-[3px] border border-[#1C1C1C] transition-colors", 
//                       notifyDriver ? "bg-[#1C1C1C]" : "bg-transparent"
//                     )}>
//                       {notifyDriver && <Check size={12} className="text-white" strokeWidth={3} />}
//                     </span>
//                     <input type="checkbox" className="hidden" checked={notifyDriver} onChange={() => setNotifyDriver(!notifyDriver)} />
//                     <span className="text-[14px] font-semibold text-[#1C1C1C]">
//                       Notify driver about route changes
//                     </span>
//                   </label>

//                   <button
//                     type="button"
//                     onClick={() => addMutation.mutate()}
//                     disabled={preview.isFetching || addMutation.isPending || isActionDisabled}
//                     className="flex h-[50px] w-[200px] items-center justify-center rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white hover:bg-[#333] disabled:opacity-50"
//                   >
//                      {addMutation.isPending ? 'Sending…' : 'Send Request'}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// function PreviewStopRow({ 
//   label, address, variant, isLast, isNew, isDraggable = false,
//   index, total, isDragging, isOver, onDragStart, onDragOver, onDrop, onDragEnd
// }: { 
//   label: string; address: string; variant: 'pickup' | 'drop'; isLast: boolean; isNew?: boolean; isDraggable?: boolean;
//   index: number; total: number;
//   isDragging?: boolean; isOver?: boolean;
//   onDragStart?: (e: React.DragEvent) => void;
//   onDragOver?: (e: React.DragEvent) => void;
//   onDrop?: (e: React.DragEvent) => void;
//   onDragEnd?: (e: React.DragEvent) => void;
// }) {
//   // Icon stop ki position ke hisaab se: first = top, last = bottom, beech wale = middle
//   const handleIcon =
//     total <= 1 ? reorderMiddle : index === 0 ? reorderTop : index === total - 1 ? reorderBottom : reorderMiddle;

//   return (
//     <div
//       draggable={isDraggable}
//       onDragStart={isDraggable ? onDragStart : undefined}
//       onDragOver={isDraggable ? onDragOver : undefined}
//       onDrop={isDraggable ? onDrop : undefined}
//       onDragEnd={isDraggable ? onDragEnd : undefined}
//       className={cn(
//         'flex items-center gap-3 py-1',
//         isDragging && 'opacity-40',
//         isOver && !isDragging && 'bg-[#F7F7F7] rounded-md'
//       )}
//     >
//       {/* Dot & Connector */}
//       <div className="relative flex w-[20px] shrink-0 items-center justify-center self-stretch">
//         <span className={cn(
//           'z-10 size-[20px] shrink-0',
//           variant === 'pickup' ? 'bg-[#00A431] rounded-full' : 'bg-[#DD4132] rounded-[4px]'
//         )} />
//         {!isLast && <span className="absolute top-[16px] bottom-[-8px] w-px border-l border-dashed border-[#A3A3A3]" />}
//       </div>

//       {/* Label */}
//       <p className="w-[70px] shrink-0 text-[10px] text-[#6B6B6B]">{label}</p>

//       {/* Vertical separator line */}
//       <span className="h-[16px] w-px shrink-0 bg-[#1C1C1C]" />

//       {/* Address */}
//       <p className="min-w-0 flex-1 text-[14px] font-semibold text-[#1C1C1C]">{address}</p>

//       {/* New Badge */}
//       {isNew && (
//         <span className="rounded-[4px] bg-[#E8F1FF] px-2 py-0.5 text-[10px] font-semibold text-[#3B82F6]">
//           New
//         </span>
//       )}

//       {/* Right Drag Handle */}
//       <div className={cn('flex w-[24px] shrink-0 justify-center', isDraggable ? 'cursor-grab active:cursor-grabbing' : 'cursor-default')}>
//         <img src={handleIcon} alt="drag" className="size-[16px]" draggable={false} />
//       </div>
//     </div>
//   );
// }

// function formatSchedule(iso: string | null | undefined): string {
//   if (!iso) return '--';
//   const d = new Date(iso);
//   if (Number.isNaN(d.getTime())) return iso;
//   return d.toLocaleString('en-US', {
//     day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true,
//   });
// }


// src/components/bookings/components/current-group/route-setup-dialog.tsx
/* eslint-disable react-hooks/set-state-in-effect */
// src/components/bookings/components/current-group/route-setup-dialog.tsx
/* eslint-disable react-hooks/set-state-in-effect */
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ChevronDown, RefreshCw, X, Shield, Award, Crown, Gem, Minus, Plus, Check } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';

import { getErrorMessage } from '@/apis/client';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { queryKeys } from '@/config/query-keys';
import type { GroupBooking } from '@/types/current-group.types';
import type { RouteStop} from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';

import reorderMiddle from '@/assets/icons/cityMedium.svg';
import reorderTop from '@/assets/icons/citytop.svg';
import reorderBottom from '@/assets/icons/citybottom.svg';
import { 
  addToRoute, 
  findRouteByGroupId,
  previewAddition, 
  requestAddToRoute, 
  fetchAddRequest,
} from '../../apis/ride-routes.api';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  booking?: GroupBooking | null;
}

type DragList = 'pickup' | 'dropoff' | 'curr-pickup' | 'curr-dropoff';

const SCROLL_HIDDEN =
  '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';


const LEVEL_STYLES = [
  { id: 'silver', name: "Silver", icon: Shield, bg: "bg-gradient-to-r from-[#E5EDEF] to-[#B3C4CC]" },
  { id: 'gold', name: "Gold", icon: Award, bg: "bg-gradient-to-r from-[#F1E8D9] to-[#EAC986]" },
  { id: 'platinum', name: "Platinum", icon: Crown, bg: "bg-gradient-to-r from-[#EDE7F3] to-[#D6CFF9]" },
  { id: 'diamond', name: "Diamond", icon: Gem, bg: "bg-gradient-to-r from-[#E4EDEB] to-[#9CE5EC]" },
];

type LevelStyle = (typeof LEVEL_STYLES)[number];
type LevelRow = LevelStyle & {
  driverLevelId: string;
  currentPay: string;
};

// ✅ Added this helper function for consistent margin colors
function marginTone(m: number) {
  if (m > 0) return { text: 'text-[#00A431]', bg: 'bg-[#E2FFEB]' };
  if (m < 0) return { text: 'text-[#DD4132]', bg: 'bg-[#FFEAE8]' };
  return { text: 'text-[#FFB500]', bg: 'bg-[#FFF6E6]' };
}

function toISO(input: string | null | undefined, defaultYear?: number): string | undefined {
  if (!input) return undefined;
  const trimmed = input.trim();
  if (trimmed === '--') return undefined;

  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    const parsed = new Date(trimmed);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
  }

  const yearToUse = defaultYear ?? new Date().getFullYear();
  const match1 = trimmed.match(/^(\w+)\s+(\d{1,2}),\s+(\d{1,2}):(\d{2})\s+(AM|PM)$/i);
  if (match1) {
    const monthStr = match1[1] ?? '';
    const day = match1[2] ?? '';
    const hourStr = match1[3] ?? '';
    const minuteStr = match1[4] ?? '';
    const period = match1[5] ?? '';

    const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    const month = months.indexOf(monthStr.toLowerCase());
    if (month === -1) return undefined;

    let hour = Number(hourStr);
    if (period.toUpperCase() === 'PM' && hour !== 12) hour += 12;
    if (period.toUpperCase() === 'AM' && hour === 12) hour = 0;

    const d = new Date(yearToUse, month, Number(day), hour, Number(minuteStr));
    return Number.isNaN(d.getTime()) ? undefined : d.toISOString();
  }

  const match2 = trimmed.match(/^(\d{1,2})\s+(\w+),\s+(\d{1,2}):(\d{2})\s+(AM|PM)$/i);
  if (match2) {
    const day = match2[1] ?? '';
    const monthStr = match2[2] ?? '';
    const hourStr = match2[3] ?? '';
    const minuteStr = match2[4] ?? '';
    const period = match2[5] ?? '';

    const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    const month = months.indexOf(monthStr.toLowerCase());
    if (month === -1) return undefined;

    let hour = Number(hourStr);
    if (period.toUpperCase() === 'PM' && hour !== 12) hour += 12;
    if (period.toUpperCase() === 'AM' && hour === 12) hour = 0;

    const d = new Date(yearToUse, month, Number(day), hour, Number(minuteStr));
    return Number.isNaN(d.getTime()) ? undefined : d.toISOString();
  }

  return undefined;
}

function formatDecimal(val: string | null | undefined): string | null {
  if (!val || !val.trim()) return null;
  const num = Number(val);
  return Number.isNaN(num) ? null : num.toFixed(2);
}

export function RouteSetupDialog({ open, onOpenChange, booking }: Props) {
  const [routeInput, setRouteInput] = useState('');
  const [submittedRouteId, setSubmittedRouteId] = useState<number | null>(null);
  const [isResolving, setIsResolving] = useState(false);
  const [lookupError, setLookupError] = useState<Error | null>(null);

  const [firstPickupAt, setFirstPickupAt] = useState<string | undefined>();
  const [routeMinutes, setRouteMinutes] = useState<string>('');
  const [distanceKm, setDistanceKm] = useState<string>('');
  
  const [notifyDriver, setNotifyDriver] = useState(true);
  const [notifyTouched, setNotifyTouched] = useState(false);
  
  const [updatedPayouts, setUpdatedPayouts] = useState<Record<string, string>>({});

  // Save the original route's user_total to show on the left side
  const [currentUserTotal, setCurrentUserTotal] = useState<number>(0);

  const [edited, setEdited] = useState<Set<'firstPickupAt' | 'routeMinutes' | 'distanceKm'>>(new Set());
  const markEdited = (field: 'firstPickupAt' | 'routeMinutes' | 'distanceKm') =>
    setEdited((was) => (was.has(field) ? was : new Set(was).add(field)));

  const sentFirstPickupAt = () => {
    if (!edited.has('firstPickupAt')) return undefined;
    const original = preview.data?.route?.first_pickup_at;
    let yearToUse = new Date().getFullYear();
    if (original) {
      const d = new Date(original);
      if (!Number.isNaN(d.getTime())) yearToUse = d.getFullYear();
    }
    return toISO(firstPickupAt, yearToUse);
  };
  const sentRouteMinutes = () =>
    edited.has('routeMinutes') ? (routeMinutes ? Number(routeMinutes) : null) : undefined;
  const sentDistanceKm = () => (edited.has('distanceKm') ? formatDecimal(distanceKm) : undefined);

  // Updated Route (right side) stops
  const [pickupStops, setPickupStops] = useState<RouteStop[]>([]);
  const [dropStops, setDropStops] = useState<RouteStop[]>([]);

  // Current Route (left side) stops
  const [currPickupStops, setCurrPickupStops] = useState<RouteStop[]>([]);
  const [currDropStops, setCurrDropStops] = useState<RouteStop[]>([]);

  // Drag and drop state
  const [dragList, setDragList] = useState<DragList | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overList, setOverList] = useState<DragList | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const queryClient = useQueryClient();

  useEffect(() => {
    if (!open) {
      setRouteInput('');
      setSubmittedRouteId(null);
      setLookupError(null);
      setIsResolving(false);
      setFirstPickupAt(undefined);
      setRouteMinutes('');
      setDistanceKm('');
      setUpdatedPayouts({});
      setEdited(new Set());
      setPickupStops([]);
      setDropStops([]);
      setCurrPickupStops([]);
      setCurrDropStops([]);
      setNotifyDriver(true);
      setNotifyTouched(false);
      setCurrentUserTotal(0);
    }
  }, [open]);

  /* ────────────────────────────────────────────────────────────────────────────
   * PREVIEW API — Includes level_pay to recalculate margins on the fly
   * ──────────────────────────────────────────────────────────────────────────── */
  const preview = useQuery({
    queryKey: [
      'add-to-route-preview',
      submittedRouteId,
      booking?.id,
      firstPickupAt,
      routeMinutes,
      distanceKm,
      updatedPayouts, // Add this to trigger refetch when rates change
    ],
    queryFn: () =>
      previewAddition(submittedRouteId!, {
        booking_ids: [booking!.id],
        first_pickup_at: sentFirstPickupAt(),
        route_minutes: sentRouteMinutes(),
        distance_km: sentDistanceKm(),
        driver_pay: null,
        // §9.1: Send proposed level pays
        level_pay: Object.entries(updatedPayouts).map(([id, amount]) => ({
          driver_level_id: Number(id),
          amount: amount || '0',
        })),
      }),
    enabled: submittedRouteId !== null && !!booking && open,
    placeholderData: keepPreviousData, 
  });

  const liveRequestQuery = useQuery({
    queryKey: ['add-request', submittedRouteId],
    queryFn: ({ signal }) => fetchAddRequest(submittedRouteId!, signal),
    enabled: submittedRouteId !== null && open,
  });

  const routeState = preview.data?.route?.state;
  const isRequestNeeded = (routeState === 'accepted' || routeState === 'enroute') && Boolean(preview.data?.route?.driver_id);
  const isActionDisabled = routeState === 'completed' || routeState === 'cancelled';

  // Dynamic Level Rows based on API response
  const levelRows: LevelRow[] = useMemo(() => {
    if (!preview.data?.updated_level_pay) return [];
    
    return preview.data.updated_level_pay
      .slice()
      .sort((a, b) => a.position - b.position)
      .map((lp, i) => {
        const style = LEVEL_STYLES[i] ?? LEVEL_STYLES[0]!;
        const currentLp = preview.data?.current_level_pay?.find(
          (c) => c.driver_level_id === lp.driver_level_id
        );
        
        return {
          ...style,
          driverLevelId: String(lp.driver_level_id),
          name: lp.driver_level_name || style.name,
          currentPay: String(currentLp?.amount ?? '0'),
        };
      });
  }, [preview.data]);

  const updatedUserTotal = Number(preview.data?.route?.user_total ?? currentUserTotal);

  /* ────────────────────────────────────────────────────────────────────────────
   * ADD / REQUEST MUTATION — §9.1 Endpoint switch
   * ──────────────────────────────────────────────────────────────────────────── */
  const addMutation = useMutation({
    mutationFn: async () => {
      const plan = [
        ...pickupStops.map((s, i) => ({
          kind: 'pickup' as const,
          position: i + 1,
          stop_id: s.id || null,
          booking_id: s.booking_id,
        })),
        ...dropStops.map((s, i) => ({
          kind: 'dropoff' as const,
          position: i + 1,
          stop_id: s.id || null,
          booking_id: s.booking_id,
        })),
      ];

      // Pick the pay for the driver's current level, or Gold by default
      const driverPayStr = updatedPayouts[levelRows[1]?.driverLevelId || ''] || String(levelRows[1]?.currentPay || '');

      const level_pay = Object.entries(updatedPayouts).map(([id, amount]) => ({
        driver_level_id: Number(id),
        amount: amount || '0',
      }));

      if (isRequestNeeded) {
        await requestAddToRoute(submittedRouteId!, {
          booking_ids: [booking!.id],
          plan,
          first_pickup_at: sentFirstPickupAt(),
          route_minutes: sentRouteMinutes(),
          distance_km: sentDistanceKm(),
          driver_pay: formatDecimal(driverPayStr),
          level_pay,
          ...(notifyTouched ? { notify_driver: notifyDriver } : {}),
        });
        return { type: 'request' };
      } else {
        await addToRoute(submittedRouteId!, {
          booking_ids: [booking!.id],
          first_pickup_at: sentFirstPickupAt(),
          route_minutes: sentRouteMinutes(),
          distance_km: sentDistanceKm(),
          driver_pay: formatDecimal(driverPayStr),
          level_pay,
          ...(notifyTouched ? { notify_driver: notifyDriver } : {}),
        });

        return { type: 'write' };
      }
    },
    onSuccess: async (data) => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      
      if (data.type === 'write') {
        toast.success('Booking added successfully!');
        onOpenChange(false);
      } else {
        toast.success('Request sent to driver!');
        void liveRequestQuery.refetch(); 
      }
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  useEffect(() => {
    if (!preview.data || !open) return;
    const r = preview.data.route;
    
    if (!edited.has('firstPickupAt') && firstPickupAt === undefined && r.first_pickup_at) {
      setFirstPickupAt(formatSchedule(r.first_pickup_at));
    }
    if (!edited.has('routeMinutes') && routeMinutes === '' && r.route_minutes !== null) setRouteMinutes(String(r.route_minutes));
    if (!edited.has('distanceKm') && distanceKm === '' && r.distance_km) setDistanceKm(r.distance_km);
    
    // Seed updatedPayouts from API
    if (Object.keys(updatedPayouts).length === 0 && preview.data.updated_level_pay) {
      const initialPayouts: Record<string, string> = {};
      preview.data.updated_level_pay.forEach(lp => {
        initialPayouts[String(lp.driver_level_id)] = String(lp.amount || '0');
      });
      setUpdatedPayouts(initialPayouts);
    }
  }, [open, preview.data, firstPickupAt, routeMinutes, distanceKm, edited, updatedPayouts]);

  useEffect(() => {
    if (!preview.data || !open) return;
    const pickups = preview.data.route.stops
      .filter((s) => s.kind === 'pickup')
      .sort((a, b) => a.position - b.position);
    const drops = preview.data.route.stops
      .filter((s) => s.kind === 'dropoff')
      .sort((a, b) => a.position - b.position);
    setPickupStops(pickups);
    setDropStops(drops);
    setCurrPickupStops(pickups);
    setCurrDropStops(drops);
  }, [open, preview.data]);

  const handleFetch = async () => {
    const q = routeInput.trim();
    if (q === '') return;
    setIsResolving(true);
    setLookupError(null);
    try {
      const found = await findRouteByGroupId(q);
      if (found === null) {
        setSubmittedRouteId(null);
        setLookupError(new Error(`No route found for ${q}. Check the Group ID, or build the route first.`));
        return;
      }
      setSubmittedRouteId(found.id);
      // Save current user total for the left side UI
      setCurrentUserTotal(Number(found.user_total || 0));
    } catch (err) {
      setSubmittedRouteId(null);
      setLookupError(err instanceof Error ? err : new Error('Could not look up that Group ID.'));
    } finally {
      setIsResolving(false);
    }
  };

  const handlePayoutChange = (levelId: string, value: string) => {
    setUpdatedPayouts(prev => ({ ...prev, [levelId]: value }));
  };

  // Drag and drop handlers
  const resetDrag = () => {
    setDragList(null);
    setDragIndex(null);
    setOverList(null);
    setOverIndex(null);
  };

  const handleDragStart = (e: React.DragEvent, list: DragList, index: number) => {
    setDragList(list);
    setDragIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(index));
  };

  const handleDragOver = (e: React.DragEvent, list: DragList, index: number) => {
    e.preventDefault();
    if (dragList === list) {
      setOverList(list);
      setOverIndex(index);
    }
  };

  const handleDrop = (e: React.DragEvent, list: DragList, index: number) => {
    e.preventDefault();
    if (dragList !== list || dragIndex === null || dragIndex === index) {
      resetDrag();
      return;
    }

    const move = (prev: RouteStop[]) => {
      const next = [...prev];
      const [moved] = next.splice(dragIndex, 1);
      if (moved) next.splice(index, 0, moved);
      return next;
    };

    if (list === 'pickup') setPickupStops(move);
    else if (list === 'dropoff') setDropStops(move);
    else if (list === 'curr-pickup') setCurrPickupStops(move);
    else setCurrDropStops(move);

    resetDrag();
  };

  const handleDragEnd = () => resetDrag();

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v);
        if (!v) setSubmittedRouteId(null);
      }}
    >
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
        <DialogTitle className="sr-only">Route Setup</DialogTitle>
        <DialogDescription className="sr-only">
          Find the group, adjust timing, and arrange the stop order.
        </DialogDescription>

        {/* Left Floating Badge */}
        <div
          className={cn(
            'absolute -top-[35px] left-0 z-[60] h-[35px] px-6',
            'flex items-center justify-center gap-1.5 rounded-t-[10px]',
            'bg-[#1C1C1C] text-[14px] font-medium text-white',
          )}
        >
          Route Setup - Find the group, adjust timing, and arrange the stop order.
        </div>

        {/* Right Floating Close Button */}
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

        {/* ─── Body ─── */}
        <div className="flex flex-1 flex-col overflow-hidden bg-white">
          {!submittedRouteId ? (
            /* Centered Initial View */
            <div className="flex flex-1 items-center justify-center">
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-2.5">
                  <label className="text-[14px] font-medium text-[#1C1C1C] mx-[5px]">Group ID :</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={routeInput}
                      onChange={(e) => setRouteInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') void handleFetch();
                      }}
                      placeholder="Select or Enter Group ID"
                      className="h-[40px] w-[470px] rounded-[10px] border border-[#E5E5E5] bg-white px-4 text-[14px] text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
                    />
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 size-[18px] text-[#6B6B6B]" />
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleFetch()}
                    disabled={!routeInput.trim() || isResolving}
                    className={cn(
                      'flex h-[40px] items-center gap-2 rounded-[10px] bg-[#E5E5E5] px-[25px]',
                      'text-[14px] font-semibold text-[#1C1C1C] hover:bg-[#E5E5E5]',
                      'disabled:cursor-not-allowed disabled:opacity-50',
                    )}
                  >
                    <RefreshCw className={cn('size-[16px]', isResolving && 'animate-spin')} strokeWidth={2} />
                    Fetch Route
                  </button>
                </div>
                {lookupError && (
                  <p className="mt-4 rounded-[8px] bg-[#FEF2F2] px-4 py-2 text-[13px] text-[#B91C1C]">
                    {getErrorMessage(lookupError)}
                  </p>
                )}
              </div>
            </div>
          ) : (
            /* Single Scrollable Container for everything */
            <div className={cn("flex-1 overflow-y-auto", SCROLL_HIDDEN)}>
              
              {/* Top Split View */}
              <div className="grid grid-cols-[6fr_5fr] items-stretch">
                {/* Left Side - Current Route */}
                <div className="flex flex-col  p-5">
                  <div className="flex items-center justify-between mb-2.5">
                    <h3 className="text-[14px] font-semibold text-[#1C1C1C]">Current Route</h3>
                    <span className="text-[12px] font-medium text-[#3B82F6]">User Total : ${currentUserTotal}</span>
                  </div>
                  
                  {preview.data && (
                    <div className="grid grid-cols-[1fr_1fr_1fr_1.5fr_1.5fr] gap-1 rounded-[10px] bg-[#E5E5E5] px-4 py-[9px] mb-12">
                      <div className="text-center">
                        <p className="text-[12px] text-[#1C1C1C]">Group ID</p>
                        <p className="text-[16px] font-bold text-[#1C1C1C]">{preview.data.route.group_id}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[12px] text-[#1C1C1C]">Status</p>
                        <span className="inline-block rounded-[5px] bg-[#D0FF13] px-[14.5px] py-0.5 text-[12px] font-medium text-[#1C1C1C] capitalize">
                          {preview.data.route.state}
                        </span>
                      </div>
                      <div className="text-center">
                        <p className="text-[12px] text-[#1C1C1C]">Passengers</p>
                        <p className="text-[16px] font-bold text-[#1C1C1C]">{String(preview.data.route.passengers ?? '--').padStart(2, '0')}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[12px] text-[#1C1C1C]">First Pickup Time</p>
                        <p className="text-[16px] font-bold text-[#1C1C1C]">{formatSchedule(preview.data.route.first_pickup_at)}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[12px] text-[#1C1C1C]">Trip Estimate</p>
                        <p className="text-[16px] font-bold text-[#1C1C1C]">{preview.data.route.route_minutes} min | {preview.data.route.distance_km} Km</p>
                      </div>
                    </div>
                  )}

                  {/* Current Stop List with Drag and Drop */}
                  <div className="space-y-3">
                    {currPickupStops.map((stop, i) => (
                      <PreviewStopRow
                        key={`curr-p-${stop.id}`}
                        label={`Pickup-${i + 1}`}
                        address={stop.address}
                        variant="pickup"
                        isLast={i === currPickupStops.length - 1}
                        index={i}
                        total={currPickupStops.length}
                        isDraggable
                        isDragging={dragList === 'curr-pickup' && dragIndex === i}
                        isOver={overList === 'curr-pickup' && overIndex === i}
                        onDragStart={(e) => handleDragStart(e, 'curr-pickup', i)}
                        onDragOver={(e) => handleDragOver(e, 'curr-pickup', i)}
                        onDrop={(e) => handleDrop(e, 'curr-pickup', i)}
                        onDragEnd={handleDragEnd}
                      />
                    ))}
                    
                    {/* Horizontal border between pickups and dropoffs */}
                    {currPickupStops.length > 0 && currDropStops.length > 0 && (
                      <div className="w-full border-t border-[#E5E5E5] my-2" />
                    )}

                    {currDropStops.map((stop, i) => (
                      <PreviewStopRow
                        key={`curr-d-${stop.id}`}
                        label={i === currDropStops.length - 1 ? 'Final Drop-off' : `Drop-off-${i + 1}`}
                        address={stop.address}
                        variant="drop"
                        isLast={i === currDropStops.length - 1}
                        index={i}
                        total={currDropStops.length}
                        isDraggable
                        isDragging={dragList === 'curr-dropoff' && dragIndex === i}
                        isOver={overList === 'curr-dropoff' && overIndex === i}
                        onDragStart={(e) => handleDragStart(e, 'curr-dropoff', i)}
                        onDragOver={(e) => handleDragOver(e, 'curr-dropoff', i)}
                        onDrop={(e) => handleDrop(e, 'curr-dropoff', i)}
                        onDragEnd={handleDragEnd}
                      />
                    ))}
                  </div>
                </div>

                {/* Right Side - Updated Route */}
                <div className="flex flex-col p-5 bg-white">
                  <div className="flex items-center justify-between mb-2.5">
                    <h3 className="text-[14px] font-semibold text-[#1C1C1C]">Updated Route</h3>
                    <span className="text-[12px] font-medium text-[#3B82F6]">User Total : ${updatedUserTotal}</span>
                  </div>

                  {/* Dark Bar Inputs with vertical borders */}
                  <div className="grid grid-cols-[1.2fr_1fr_1fr] divide-x divide-[#6B6B6B] rounded-[10px] bg-[#333333] p-3 py-[9px] mb-6">
                    <div className="pr-4">
                      <p className="text-[12px] text-[#E5E5E5] text-center mb-1">First Pickup Time (New)</p>
                      <div className="relative">
                        <input
                          type="text"
                          value={firstPickupAt ?? ''}
                          onChange={(e) => {
                            markEdited('firstPickupAt');
                            setFirstPickupAt(e.target.value);
                          }}
                          className="h-[40px] w-full rounded-[10px] bg-white px-3 text-[16px]  text-[#1C1C1C] outline-none"
                        />
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-[16px] text-[#1C1C1C]" />
                      </div>
                    </div>

                    <div className="px-4">
                      <p className="text-[12px] text-[#E5E5E5] text-center mb-1">Route Time (New)</p>
                      <div className="flex h-[40px] items-center justify-center gap-[5px]">
                        <button type="button" onClick={() => setRouteMinutes(m => String(Number(m) - 5))} className="text-[#D0FF13] hover:opacity-70"><Minus size={16}/></button>
                        <input
                          type="number"
                          value={routeMinutes}
                          onChange={(e) => {
                            markEdited('routeMinutes');
                            setRouteMinutes(e.target.value);
                          }}
                          className="w-[40px] h-[30px] text-center text-[16px] font-bold text-[#1C1C1C] outline-none bg-transparent rounded-[7px] bg-white"
                        />
                        <button type="button" onClick={() => setRouteMinutes(m => String(Number(m) + 5))} className="text-[#D0FF13] hover:opacity-70"><Plus size={16}/></button>
                        <span className="text-[16px] text-[#FFFFFF]  pr-1">Min</span>
                      </div>
                    </div>

                    <div className="pl-4">
                      <p className="text-[12px] text-[#E5E5E5] text-center mb-1">Distance (New)</p>
                      <div className="flex h-[40px] items-center gap-[5px] justify-center ">
                        <input
                          type="number"
                          step="0.01"
                          value={distanceKm}
                          onChange={(e) => {
                            markEdited('distanceKm');
                            setDistanceKm(e.target.value);
                          }}
                          className="w-[70px] rounded-[10px] text-center text-[16px] bg-white h-full px-1 text-[#1C1C1C] outline-none bg-transparent"
                        />
                        <span className="text-[16px] text-[#FFFFFF] ">Km</span>
                      </div>
                    </div>
                  </div>

                  {/* Updated Stop List with Drag and Drop */}
                  <div className="space-y-3 relative">
                    {pickupStops.map((stop, i) => (
                      <PreviewStopRow
                        key={`upd-p-${stop.id}`}
                        label={`Pickup-${i + 1}`}
                        address={stop.address}
                        variant="pickup"
                        isLast={i === pickupStops.length - 1}
                        isNew={preview.data?.added.some(a => a.booking_id === stop.booking_id)}
                        index={i}
                        total={pickupStops.length}
                        isDraggable
                        isDragging={dragList === 'pickup' && dragIndex === i}
                        isOver={overList === 'pickup' && overIndex === i}
                        onDragStart={(e) => handleDragStart(e, 'pickup', i)}
                        onDragOver={(e) => handleDragOver(e, 'pickup', i)}
                        onDrop={(e) => handleDrop(e, 'pickup', i)}
                        onDragEnd={handleDragEnd}
                      />
                    ))}

                    {/* Horizontal border between pickups and dropoffs */}
                    {pickupStops.length > 0 && dropStops.length > 0 && (
                      <div className="w-full border-t border-[#E5E5E5] my-2" />
                    )}

                    {dropStops.map((stop, i) => (
                      <PreviewStopRow
                        key={`upd-d-${stop.id}`}
                        label={i === dropStops.length - 1 ? 'Final Drop-off' : `Drop-off-${i + 1}`}
                        address={stop.address}
                        variant="drop"
                        isLast={i === dropStops.length - 1}
                        isNew={preview.data?.added.some(a => a.booking_id === stop.booking_id)}
                        index={i}
                        total={dropStops.length}
                        isDraggable
                        isDragging={dragList === 'dropoff' && dragIndex === i}
                        isOver={overList === 'dropoff' && overIndex === i}
                        onDragStart={(e) => handleDragStart(e, 'dropoff', i)}
                        onDragOver={(e) => handleDragOver(e, 'dropoff', i)}
                        onDrop={(e) => handleDrop(e, 'dropoff', i)}
                        onDragEnd={handleDragEnd}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Panel - Driver Levels (Scrolls with the page) */}
              <div className="px-6 pt-6 pb-6 bg-white">
                <div className="rounded-[15px] border border-[#E5E5E5] bg-white p-4 py-[9.2px] shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)]">
                  <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr_1fr] gap-x-4">
                    {/* Left labels column */}
                    <div className="flex flex-col">
                      <div className="flex h-[40px] items-center px-4 text-[14px] font-bold text-[#333333] border-b border-[#E5E5E5]">
                        Driver Levels
                      </div>
                      <div className="flex h-[40px] items-center px-4 text-[14px] font-bold text-[#333333] border-b border-[#E5E5E5]">
                        Current Driver Payout
                      </div>
                      <div className="flex h-[40px] items-center px-4 text-[14px] font-bold text-[#333333]">
                        Updated Driver Payout
                      </div>
                    </div>

                    {/* Level columns */}
                    {levelRows.map((level, i) => {
                      const Icon = level.icon;
                      const currentMargin = currentUserTotal - Number(level.currentPay);
                      const updatedMargin = updatedUserTotal - Number(updatedPayouts[level.driverLevelId] || 0);
                      
                      // ✅ Get colors from the helper function
                      const currentTone = marginTone(currentMargin);
                      const updatedTone = marginTone(updatedMargin);

                      return (
                        <div key={level.driverLevelId} className={cn("flex flex-col", i !== levelRows.length - 1 && "border-r border-[#E5E5E5] pr-4")}>
                          {/* Level Header */}
                          <div className={cn(
                            "relative flex h-[40px] items-center gap-2 rounded-[10px] px-4 text-[16px] font-semibold text-[#1C1C1C] shadow-[0_0.96px_3.2px_0_rgba(0,0,0,0.05)]",
                            level.bg
                          )}>
                            <Icon className="size-5" strokeWidth={1.5} />
                            {level.name}
                            {/* Driver's Current Accepted Level Badge */}
                            {preview.data?.route?.driver?.level?.id != null && 
                             String(preview.data.route.driver.level.id) === level.driverLevelId && (
                              <span className="absolute top-2.5 right-2 rounded-[5px] bg-[#3B82F6] px-[9px] py-[3.5px] text-[10px] font-semibold text-white">
                                Accepted
                              </span>
                            )}
                          </div>
                          
                          {/* Current Payout */}
                          <div className="flex h-[40px] items-center justify-between px-2 ">
                            <span className="text-[16px] font-bold text-[#1C1C1C]">${level.currentPay}</span>
                            {/* ✅ Applied currentTone.text here */}
                            <span className={cn("text-[14px] font-semibold", currentTone.text)}>
                              ${Math.abs(currentMargin)} Margin
                            </span>
                          </div>

                          {/* Updated Payout */}
                          <div className="flex h-[40px]  max-w-[204px] overflow-hidden rounded-[10px] border border-[#6B6B6B] bg-white">
                            {/* $ block */}
                            <div className="flex w-[40px] shrink-0 items-center justify-center bg-[#6B6B6B]">
                              <span className="text-[18px] font-semibold leading-none text-[#D0FF13]">$</span>
                            </div>

                            {/* Input */}
                            <input
                              type="number"
                              value={updatedPayouts[level.driverLevelId] ?? ''}
                              onChange={(e) => handlePayoutChange(level.driverLevelId, e.target.value)}
                              className="min-w-0 flex-1 bg-white px-3 text-[16px] font-medium text-[#1C1C1C] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                            />

                            {/* Margin */}
                            {/* ✅ Applied updatedTone.bg and updatedTone.text here */}
                            <div
                              className={cn(
                                "flex shrink-0 items-center justify-center whitespace-nowrap px-[8.3px]",
                                updatedTone.bg
                              )}
                            >
                              <span
                                className={cn(
                                  "text-[14px] font-semibold",
                                  updatedTone.text
                                )}
                              >
                                ${Math.abs(updatedMargin)} Margin
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-6 flex items-center justify-between">
                  <label 
                    className="flex cursor-pointer items-center gap-2.5"
                    onClick={() => {
                      setNotifyTouched(true);
                      setNotifyDriver(!notifyDriver);
                    }}
                  >
                    <span className={cn(
                      "flex size-[16px] items-center justify-center rounded-[3px] border border-[#1C1C1C] transition-colors", 
                      notifyDriver ? "bg-[#1C1C1C]" : "bg-transparent"
                    )}>
                      {notifyDriver && <Check size={12} className="text-white" strokeWidth={3} />}
                    </span>
                    <input type="checkbox" className="hidden" checked={notifyDriver} onChange={() => {}} />
                    <span className="text-[14px] font-semibold text-[#1C1C1C]">
                      Notify driver about route changes
                    </span>
                  </label>

                  <button
                    type="button"
                    onClick={() => addMutation.mutate()}
                    disabled={preview.isFetching || addMutation.isPending || isActionDisabled}
                    className="flex h-[50px] w-[200px] items-center justify-center rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white hover:bg-[#333] disabled:opacity-50"
                  >
                     {addMutation.isPending ? 'Sending…' : isRequestNeeded ? 'Send Request' : 'Add to Route'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function PreviewStopRow({ 
  label, address, variant, isLast, isNew, isDraggable = false,
  index, total, isDragging, isOver, onDragStart, onDragOver, onDrop, onDragEnd
}: { 
  label: string; address: string; variant: 'pickup' | 'drop'; isLast: boolean; isNew?: boolean; isDraggable?: boolean;
  index: number; total: number;
  isDragging?: boolean; isOver?: boolean;
  onDragStart?: (e: React.DragEvent) => void;
  onDragOver?: (e: React.DragEvent) => void;
  onDrop?: (e: React.DragEvent) => void;
  onDragEnd?: (e: React.DragEvent) => void;
}) {
  const handleIcon =
    total <= 1 ? reorderMiddle : index === 0 ? reorderTop : index === total - 1 ? reorderBottom : reorderMiddle;

  return (
    <div
      draggable={isDraggable}
      onDragStart={isDraggable ? onDragStart : undefined}
      onDragOver={isDraggable ? onDragOver : undefined}
      onDrop={isDraggable ? onDrop : undefined}
      onDragEnd={isDraggable ? onDragEnd : undefined}
      className={cn(
        'flex items-center gap-3 py-1',
        isDragging && 'opacity-40',
        isOver && !isDragging && 'bg-[#F7F7F7] rounded-md'
      )}
    >
      {/* Dot & Connector */}
      <div className="relative flex w-[20px] shrink-0 items-center justify-center self-stretch">
        <span className={cn(
          'z-10 size-[20px] shrink-0',
          variant === 'pickup' ? 'bg-[#00A431] rounded-full' : 'bg-[#DD4132] rounded-[4px]'
        )} />
        {!isLast && <span className="absolute top-[16px] bottom-[-8px] w-px border-l border-dashed border-[#A3A3A3]" />}
      </div>

      {/* Label */}
      <p className="w-[70px] shrink-0 text-[10px] text-[#6B6B6B]">{label}</p>

      {/* Vertical separator line */}
      <span className="h-[16px] w-px shrink-0 bg-[#1C1C1C]" />

      {/* Address */}
      <p className="min-w-0 flex-1 text-[14px] font-semibold text-[#1C1C1C]">{address}</p>

      {/* New Badge */}
      {isNew && (
        <span className="rounded-[4px] bg-[#E8F1FF] px-2 py-0.5 text-[10px] font-semibold text-[#3B82F6]">
          New
        </span>
      )}

      {/* Right Drag Handle */}
      <div className={cn('flex w-[24px] shrink-0 justify-center', isDraggable ? 'cursor-grab active:cursor-grabbing' : 'cursor-default')}>
        <img src={handleIcon} alt="drag" className="size-[16px]" draggable={false} />
      </div>
    </div>
  );
}

function formatSchedule(iso: string | null | undefined): string {
  if (!iso) return '--';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-US', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true,
  });
}