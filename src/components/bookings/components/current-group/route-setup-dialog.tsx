

// // logic changed of route add

// /* eslint-disable react-hooks/set-state-in-effect */

// // src/components/bookings/components/current-group/route-setup-dialog.tsx
// /* eslint-disable react-hooks/set-state-in-effect */

// // src/components/bookings/components/current-group/route-setup-dialog.tsx
// import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import { RefreshCw, X } from 'lucide-react';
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
// import { Skeleton } from '@/components/common/ui/skeleton';
// import { queryKeys } from '@/config/query-keys';
// import type { GroupBooking } from '@/types/current-group.types';
// import type { AddToRoutePreview, RouteStop } from '@/types/ride-routes.types';
// import { cn } from '@/utils/cn';

// import reorderTop from '@/assets/icons/citytop.svg';
// import reorderMiddle from '@/assets/icons/cityMedium.svg';
// import reorderBottom from '@/assets/icons/citybottom.svg';


// import { 
//   addToRoute, 
//   findRouteByGroupId,
//   previewAddition, 
//   requestAddToRoute, 
//   fetchAddRequest,
//   withdrawAddRequest,
//   type RouteAddRequest 
// } from '../../apis/ride-routes.api';

// interface Props {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   booking?: GroupBooking | null;
// }

// const SCROLL_HIDDEN =
//   '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

// function toISO(input: string | null | undefined): string | undefined {
//   if (!input) return undefined;
//   const trimmed = input.trim();

//   const direct = new Date(trimmed);
//   if (!Number.isNaN(direct.getTime()) && /^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
//     return direct.toISOString();
//   }

//   const match = trimmed.match(/^(\d{1,2})\s+(\w+),\s+(\d{1,2}):(\d{2})\s+(AM|PM)$/i);
//   if (!match) return undefined;

//   const day = match[1];
//   const monthStr = match[2];
//   const hourStr = match[3];
//   const minuteStr = match[4];
//   const period = match[5];

//   if (!day || !monthStr || !hourStr || !minuteStr || !period) return undefined;

//   const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
//   const month = months.indexOf(monthStr.toLowerCase());
//   if (month === -1) return undefined;
  
//   let hour = Number(hourStr);
//   if (period.toUpperCase() === 'PM' && hour !== 12) hour += 12;
//   if (period.toUpperCase() === 'AM' && hour === 12) hour = 0;
//   const now = new Date();
//   const d = new Date(now.getFullYear(), month, Number(day), hour, Number(minuteStr));
//   return Number.isNaN(d.getTime()) ? undefined : d.toISOString();
// }

// function formatDecimal(val: string | null | undefined): string | null {
//   if (!val || !val.trim()) return null;
//   const num = Number(val);
//   return Number.isNaN(num) ? null : num.toFixed(2);
// }

// export function RouteSetupDialog({ open, onOpenChange, booking }: Props) {
//   const [routeInput, setRouteInput] = useState('');
//   const [submittedRouteId, setSubmittedRouteId] = useState<number | null>(null);
//   // The Group ID box resolves what the operator typed to a route BEFORE anything is fetched by id.
//   // These two carry that step's own state: it can fail on its own, with its own message.
//   const [isResolving, setIsResolving] = useState(false);
//   const [lookupError, setLookupError] = useState<Error | null>(null);

//   const [firstPickupAt, setFirstPickupAt] = useState<string | undefined>();
//   const [routeMinutes, setRouteMinutes] = useState<string>('');
//   const [distanceKm, setDistanceKm] = useState<string>('');
//   const [driverPay, setDriverPay] = useState<string>('');
//   const [notifyDriver, setNotifyDriver] = useState(true); // 👈 New state for toggle

//   // ============================================================================================
//   // WHICH FIGURES THE OPERATOR ACTUALLY TYPED — NOT WHICH ONES THIS PANEL IS SHOWING
//   // ============================================================================================
//   //
//   // The three boxes are PREFILLED from the preview, which answers with the route as it stands
//   // WITHOUT the joiner, so sending them back claims the desk set figures it never touched.
//   //
//   // THE RE-PLAN REPLACES ALL THREE EITHER WAY — the provider's answer is the route — so this is
//   // not what makes the numbers correct. It matters when the provider CANNOT be reached: the add
//   // still lands, and a blank box that went as `null` would have cleared the route's distance on
//   // the way past, leaving it emptier than before the booking joined. A field nobody edited is
//   // not sent, so nothing of the route's is written over on a call that could not measure it.
//   const [edited, setEdited] = useState<Set<'firstPickupAt' | 'routeMinutes' | 'distanceKm'>>(new Set());
//   const markEdited = (field: 'firstPickupAt' | 'routeMinutes' | 'distanceKm') =>
//     setEdited((was) => (was.has(field) ? was : new Set(was).add(field)));

//   /** `undefined` is "not sent", which is the only way to ask the server to work a figure out. */
//   const sentFirstPickupAt = () => (edited.has('firstPickupAt') ? toISO(firstPickupAt) : undefined);
//   const sentRouteMinutes = () =>
//     edited.has('routeMinutes') ? (routeMinutes ? Number(routeMinutes) : null) : undefined;
//   const sentDistanceKm = () => (edited.has('distanceKm') ? formatDecimal(distanceKm) : undefined);

//   const [pickupStops, setPickupStops] = useState<RouteStop[]>([]);
//   const [dropStops, setDropStops] = useState<RouteStop[]>([]);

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
//       setDriverPay('');
//       setEdited(new Set());
//       setPickupStops([]);
//       setDropStops([]);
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
//       driverPay,
//     ],
//     queryFn: () =>
//       previewAddition(submittedRouteId!, {
//         booking_ids: [booking!.id],
//         first_pickup_at: sentFirstPickupAt(),
//         route_minutes: sentRouteMinutes(),
//         distance_km: sentDistanceKm(),
//         driver_pay: formatDecimal(driverPay),
//       }),
//     enabled: submittedRouteId !== null && !!booking && open,
//      placeholderData: keepPreviousData, 
//   });

//   // 👇 New Query to check for a live pending request
//   const liveRequestQuery = useQuery({
//     queryKey: ['add-request', submittedRouteId],
//     queryFn: ({ signal }) => fetchAddRequest(submittedRouteId!, signal),
//     enabled: submittedRouteId !== null && open,
//   });

//   const pendingRequest = liveRequestQuery.data?.find((r) => r.status === 'pending');

//   const routeState = preview.data?.route?.state;
//   const isRequestNeeded = routeState === 'accepted' || routeState === 'enroute';
//   const isActionDisabled = routeState === 'completed' || routeState === 'cancelled';

//   // 👇 Withdraw Mutation
//   const withdrawMutation = useMutation({
//     mutationFn: () => withdrawAddRequest(submittedRouteId!, pendingRequest!.id),
//     onSuccess: () => {
//       toast.success('Request withdrawn');
//       void liveRequestQuery.refetch();
//     },
//     onError: (err) => toast.error(getErrorMessage(err)),
//   });

//   // 👇 Single Merged Add Mutation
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

//       if (isRequestNeeded) {
//         await requestAddToRoute(submittedRouteId!, {
//           booking_ids: [booking!.id],
//           plan,
//           first_pickup_at: sentFirstPickupAt(),
//           route_minutes: sentRouteMinutes(),
//           distance_km: sentDistanceKm(),
//           driver_pay: formatDecimal(driverPay),
//           notify_driver: notifyDriver, // 👈 Pass toggle state
//         });
//         return { type: 'request' };
//       } else {
//         await addToRoute(submittedRouteId!, {
//           booking_ids: [booking!.id],
//           first_pickup_at: sentFirstPickupAt(),
//           route_minutes: sentRouteMinutes(),
//           distance_km: sentDistanceKm(),
//           driver_pay: formatDecimal(driverPay),
//         });

//         // ====================================================================================
//         // NO FOLLOW-UP EDIT. `POST :id/stops` HAS ALREADY PLANNED THE ROUTE
//         // ====================================================================================
//         //
//         // This used to PATCH the stop list afterwards to impose the panel's arrangement. It no
//         // longer can mean anything: a re-plan takes the order from the provider, so a sequence
//         // sent here would be replaced by the same answer a second provider call away.
//         //
//         // AND IT WAS THE DANGEROUS CALL ON THIS SCREEN. `PATCH :id` reads `stops` as THE WHOLE
//         // LIST — a stop left out is deleted and a booking that loses both is detached — while
//         // `orderProblem` only checks the positions it is GIVEN, so a short list was accepted in
//         // silence. That is how an add could appear to have never happened.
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
//         // 👈 Do NOT close the panel for a request. Just refetch to show pending state.
//         void liveRequestQuery.refetch(); 
//       }
//     },
//     onError: (err) => toast.error(getErrorMessage(err)),
//   });

//   useEffect(() => {
//     if (!preview.data) return;
//     const r = preview.data.route;
//     if (firstPickupAt === undefined && r.first_pickup_at) setFirstPickupAt(r.first_pickup_at);
//     if (routeMinutes === '' && r.route_minutes !== null) setRouteMinutes(String(r.route_minutes));
//     if (distanceKm === '' && r.distance_km) setDistanceKm(r.distance_km);
//     if (driverPay === '' && r.driver_pay) setDriverPay(r.driver_pay);
//   }, [preview.data, firstPickupAt, routeMinutes, distanceKm, driverPay]);

//   useEffect(() => {
//     if (!preview.data) return;
//     const pickups = preview.data.route.stops
//       .filter((s) => s.kind === 'pickup')
//       .sort((a, b) => a.position - b.position);
//     const drops = preview.data.route.stops
//       .filter((s) => s.kind === 'dropoff')
//       .sort((a, b) => a.position - b.position);
//     setPickupStops(pickups);
//     setDropStops(drops);
//   }, [preview.data]);

//   // ============================================================================================
//   // THE TYPED TEXT IS SEARCHED FOR, NOT TREATED AS A ROUTE ID
//   // ============================================================================================
//   //
//   // This used to strip `GRP` and the padding and put the bare number straight into the URL. That
//   // is right only when the operator copied the id off a route tab. Current Group's own Group ID
//   // column prints the rider-side POOL id, so an operator moving a booking onto that group typed
//   // `21` and the panel answered "route id 21 doesn't exist" — an id they had never typed, about a
//   // resource they had not named.
//   //
//   // So the box asks the server to find it. `findRouteByGroupId` sends no `state`, which is what
//   // lets one box find a group whatever tab its route is on.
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
//           'flex flex-col p-0',
//           'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
//         )}
//       >
//         <DialogTitle className="sr-only">Route Setup</DialogTitle>
//         <DialogDescription className="sr-only">
//           Find the group, adjust timing, and arrange the stop order.
//         </DialogDescription>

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

//         <div className="grid h-full grid-cols-[63fr_37fr] overflow-hidden bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.15)]">
//           <RouteSetupColumn
//             routeInput={routeInput}
//             onRouteInputChange={setRouteInput}
//             onFetch={() => void handleFetch()}
//             isLoading={isResolving || preview.isLoading}
//             // ANY non-blank text, because the server resolves three forms of it and `21` is one.
//             canFetch={routeInput.trim() !== ''}
//             preview={preview.data}
//             error={lookupError ?? preview.error}
//             firstPickupAt={firstPickupAt ?? ''}
//             onFirstPickupAtChange={(v) => {
//               markEdited('firstPickupAt');
//               setFirstPickupAt(v);
//             }}
//             routeMinutes={routeMinutes}
//             onRouteMinutesChange={(v) => {
//               markEdited('routeMinutes');
//               setRouteMinutes(v);
//             }}
//             distanceKm={distanceKm}
//             onDistanceKmChange={(v) => {
//               markEdited('distanceKm');
//               setDistanceKm(v);
//             }}
//             driverPay={driverPay}
//             onDriverPayChange={setDriverPay}
//             pickupStops={pickupStops}
//             setPickupStops={setPickupStops}
//             dropStops={dropStops}
//             setDropStops={setDropStops}
//           />

//           <RoutePreviewColumn
//             preview={preview.data}
//             isFetching={preview.isFetching}
//             onSubmit={() => addMutation.mutate()}
//             isSubmitting={addMutation.isPending}
//             submitError={addMutation.error}
//             isRequestNeeded={isRequestNeeded}
//             isActionDisabled={isActionDisabled}
//             // 👇 New Props passed down
//             pendingRequest={pendingRequest}
//             onWithdraw={() => withdrawMutation.mutate()}
//             isWithdrawing={withdrawMutation.isPending}
//             notifyDriver={notifyDriver}
//             setNotifyDriver={setNotifyDriver}
//           />
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// /* ──────────────────── Left: Route Setup ──────────────────── */

// interface SetupProps {
//   routeInput: string;
//   onRouteInputChange: (v: string) => void;
//   onFetch: () => void;
//   isLoading: boolean;
//   canFetch: boolean;
//   preview?: AddToRoutePreview;
//   error: unknown;
//   firstPickupAt: string;
//   onFirstPickupAtChange: (v: string) => void;
//   routeMinutes: string;
//   onRouteMinutesChange: (v: string) => void;
//   distanceKm: string;
//   onDistanceKmChange: (v: string) => void;
//   driverPay: string;
//   onDriverPayChange: (v: string) => void;
//   pickupStops: RouteStop[];
//   setPickupStops: React.Dispatch<React.SetStateAction<RouteStop[]>>;
//   dropStops: RouteStop[];
//   setDropStops: React.Dispatch<React.SetStateAction<RouteStop[]>>;
// }

// function RouteSetupColumn(props: SetupProps) {
//   const {
//     routeInput, onRouteInputChange, onFetch, isLoading, canFetch, preview, error,
//     firstPickupAt, onFirstPickupAtChange, routeMinutes, onRouteMinutesChange,
//     distanceKm, onDistanceKmChange, driverPay, onDriverPayChange,
//     pickupStops, setPickupStops, dropStops, setDropStops,
//   } = props;

//   return (
//     <section className="flex h-full min-h-0 flex-col border-r border-[#E5E5E5]">
//       <div className="mb-1 shrink-0 p-[20px]">
//         <h2 className="text-[20px] font-bold text-[#1C1C1C]">Route Setup</h2>
//         <p className="text-[14px] font-medium text-[#000000]">
//           Find the group, adjust timing, and arrange the stop order.
//         </p>
//       </div>

//       <div className={cn('min-h-0 flex-1 overflow-y-auto px-[20px] pb-5', SCROLL_HIDDEN)}>
//         <div className="flex items-center gap-2.5">
//           <label className="text-[14px] font-medium text-[#1C1C1C]">Group ID :</label>
//           <div className="relative flex-1">
//             <input
//               type="text"
//               value={routeInput}
//               onChange={(e) => onRouteInputChange(e.target.value)}
//               placeholder="Select or Enter Group ID"
//               className="h-[40px] w-full rounded-[10px] border border-[0.5px] border-[#E5E5E5] bg-white px-3.5 text-[13px] text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
//             />
//           </div>
//           <button
//             type="button"
//             onClick={onFetch}
//             disabled={!canFetch || isLoading}
//             className={cn(
//               'flex h-[40px] items-center gap-2.5 rounded-[10px] px-4',
//               'bg-[#1C1C1C] text-[13px] font-semibold text-[#FFFFFF]',
//               'disabled:cursor-not-allowed disabled:opacity-50',
//             )}
//           >
//             <RefreshCw className={cn('size-[15px]', isLoading && 'animate-spin')} strokeWidth={1.8} />
//             Fetch Route
//           </button>
//         </div>

//         {error != null && (
//           <p className="mt-3 rounded-[8px] bg-[#FEF2F2] px-3 py-2 text-[12px] text-[#B91C1C]">
//             {getErrorMessage(error)}
//           </p>
//         )}

//         {isLoading && <RouteSetupSkeleton />}

//         {preview && !isLoading && (
//           <RouteSetupBody
//             preview={preview}
//             firstPickupAt={firstPickupAt}
//             onFirstPickupAtChange={onFirstPickupAtChange}
//             routeMinutes={routeMinutes}
//             onRouteMinutesChange={onRouteMinutesChange}
//             distanceKm={distanceKm}
//             onDistanceKmChange={onDistanceKmChange}
//             driverPay={driverPay}
//             onDriverPayChange={onDriverPayChange}
//             pickupStops={pickupStops}
//             setPickupStops={setPickupStops}
//             dropStops={dropStops}
//             setDropStops={setDropStops}
//           />
//         )}
//       </div>
//     </section>
//   );
// }

// function RouteSetupSkeleton() {
//   return (
//     <div className="mt-5 space-y-3">
//       <Skeleton className="h-[60px] w-full rounded-[10px]" />
//       <Skeleton className="h-[80px] w-full rounded-[15px]" />
//       <Skeleton className="h-[30px] w-full" />
//       <Skeleton className="h-[30px] w-full" />
//     </div>
//   );
// }

// interface BodyProps {
//   preview: AddToRoutePreview;
//   firstPickupAt: string;
//   onFirstPickupAtChange: (v: string) => void;
//   routeMinutes: string;
//   onRouteMinutesChange: (v: string) => void;
//   distanceKm: string;
//   onDistanceKmChange: (v: string) => void;
//   driverPay: string;
//   onDriverPayChange: (v: string) => void;
//   pickupStops: RouteStop[];
//   setPickupStops: React.Dispatch<React.SetStateAction<RouteStop[]>>;
//   dropStops: RouteStop[];
//   setDropStops: React.Dispatch<React.SetStateAction<RouteStop[]>>;
// }

// function RouteSetupBody({
//   preview, firstPickupAt, onFirstPickupAtChange, routeMinutes, onRouteMinutesChange,
//   distanceKm, onDistanceKmChange, driverPay, onDriverPayChange,
//   pickupStops, setPickupStops, dropStops, setDropStops,
// }: BodyProps) {
//   const { route, added } = preview;

//   const addedBookingIds = new Set(added.map((a) => a.booking_id));
//   const isNewStop = (s: RouteStop) => addedBookingIds.has(s.booking_id);

//   return (
//     <div className="mt-5 space-y-5">
//       <div className="grid grid-cols-6 items-center gap-1 rounded-[10px] bg-[#333333] px-4 py-[11px] text-white">
//         <SummaryCell label="Group ID" value={route.group_id} />
//         <SummaryCell label="Status">
//           <span className="rounded-[5px] bg-[#D0FF13] px-3 py-0.5 text-[12px] font-medium text-[#1C1C1C] capitalize">
//             {route.state}
//           </span>
//         </SummaryCell>
//         <SummaryCell label="Passengers" value={String(route.passengers ?? '--').padStart(2, '0')} />
//         <SummaryCell label="Driver Payout" value={route.driver_pay ? `$${route.driver_pay}` : '--'} />
//         <SummaryCell label="First Pickup Time" value={formatSchedule(route.first_pickup_at)} />
//         <SummaryCell label="Trip Estimate" value={`${route.route_minutes ?? '--'} min | ${route.distance_km ?? '--'} Km`} />
//       </div>

//       <div className="mb-8 grid grid-cols-[38.6%_21.2%_21.2%_15.8%] overflow-hidden rounded-[15px] border border-[#E5E5E5] bg-[#F7F7F7] py-3">
//         <div className="border-r border-[#E5E5E5] px-3">
//           <FieldBox label="First Pickup Time">
//             <div className="flex h-[40px] items-center justify-between rounded-[10px] border border-[#6B6B6B] bg-[#FFFFFF] px-2.5">
//               <input
//                 type="text"
//                 // value={formatSchedule(firstPickupAt)}
//                  value={firstPickupAt ?? ''}
//                 onChange={(e) => onFirstPickupAtChange(e.target.value)}
//                 className="w-full bg-transparent text-[13px] text-[#1C1C1C] outline-none"
//               />
//             </div>
//           </FieldBox>
//         </div>

//         <div className="border-r border-[#E5E5E5] px-3">
//           <FieldBox label="Trip Estimate (Time)">
//             <div className="flex items-center gap-2">
//               <div className="flex h-[40px] flex-1 items-center rounded-[10px] border border-[#6B6B6B] bg-[#FFFFFF] px-2.5">
//                 <input
//                   type="number"
//                   value={routeMinutes}
//                   onChange={(e) => onRouteMinutesChange(e.target.value)}
//                   className="w-full bg-transparent text-[13px] outline-none"
//                 />
//               </div>
//               <span className="shrink-0 text-[13px] text-[#6B6B6B]">Mins</span>
//             </div>
//           </FieldBox>
//         </div>

//         <div className="border-r border-[#E5E5E5] px-3">
//           <FieldBox label="Trip Estimate (Distance)">
//             <div className="flex items-center gap-2">
//               <div className="flex h-[40px] flex-1 items-center rounded-[10px] border border-[#6B6B6B] bg-[#FFFFFF] px-2.5">
//                 <input
//                   type="number"
//                   step="0.01"
//                   value={distanceKm}
//                   onChange={(e) => onDistanceKmChange(e.target.value)}
//                   className="w-full bg-transparent text-[13px] outline-none"
//                 />
//               </div>
//               <span className="shrink-0 text-[13px] text-[#6B6B6B]">Km</span>
//             </div>
//           </FieldBox>
//         </div>

//         <div className="px-3">
//           <FieldBox label="Driver Payout">
//             <div className="flex h-[40px] items-center justify-between rounded-[10px] border border-[#6B6B6B] bg-[#FFFFFF] px-2.5">
//               <span className="text-[13px] text-[#6B6B6B]">$</span>
//               <input
//                 type="number"
//                 step="0.01"
//                 value={driverPay}
//                 onChange={(e) => onDriverPayChange(e.target.value)}
//                 className="w-full bg-transparent pl-1 text-[13px] outline-none"
//               />
//             </div>
//           </FieldBox>
//         </div>
//       </div>

//       <div className="space-y-[15px]">
//         <RouteStopGroup kind="pickup" stops={pickupStops} setStops={setPickupStops} isNewStop={isNewStop} />
//         <hr className="h-px w-full border-0 bg-[#E5E5E5]" />
//         <RouteStopGroup kind="drop" stops={dropStops} setStops={setDropStops} isNewStop={isNewStop} />
//       </div>
//     </div>
//   );
// }

// function SummaryCell({ label, value, children }: { label: string; value?: string; children?: React.ReactNode }) {
//   return (
//     <div className="min-w-0 text-center">
//       <p className="truncate text-[12px] font-regular text-[#FFFFFF]">{label}</p>
//       {children ?? <p className="truncate text-[16px] font-bold text-white">{value}</p>}
//     </div>
//   );
// }

// function FieldBox({ label, children }: { label: string; children: React.ReactNode }) {
//   return (
//     <div className="min-w-0">
//       <p className="mb-1.5 text-[12px] text-[#1C1C1C]">{label}</p>
//       {children}
//     </div>
//   );
// }

// function RouteStopGroup({
//   kind, stops, setStops, isNewStop,
// }: {
//   kind: 'pickup' | 'drop';
//   stops: RouteStop[];
//   setStops: React.Dispatch<React.SetStateAction<RouteStop[]>>;
//   isNewStop: (s: RouteStop) => boolean;
// }) {
//   const [draggedId, setDraggedId] = useState<number | null>(null);

//   const handleDragStart = (e: React.DragEvent, id: number) => {
//     setDraggedId(id);
//     e.dataTransfer.effectAllowed = 'move';
//     e.dataTransfer.setData('text/plain', String(id));
//   };

//   const handleDragEnter = (id: number) => {
//     if (draggedId === null || draggedId === id) return;

//     setStops((prev) => {
//       const oldIndex = prev.findIndex((s) => s.id === draggedId);
//       const newIndex = prev.findIndex((s) => s.id === id);
//       if (oldIndex === -1 || newIndex === -1) return prev;

//       const draggedItem = prev[oldIndex];
//       const targetItem = prev[newIndex];

//       // 👇 RULE: A New row cannot be dragged above a completed one (PDF Section 3.3)
//       if (draggedItem && targetItem && oldIndex > newIndex) {
//         const isDraggedNew = isNewStop(draggedItem);
//         const isTargetCompleted = !!targetItem.completed_at;
        
//         if (isDraggedNew && isTargetCompleted) {
//           return prev; // Block the drop
//         }
//       }

//       const newStops = [...prev];
//       const [draggedItemSpliced] = newStops.splice(oldIndex, 1);
//       if (!draggedItemSpliced) return prev;
//       newStops.splice(newIndex, 0, draggedItemSpliced);
//       return newStops;
//     });
//   };

//   const handleDragEnd = () => setDraggedId(null);

//   return (
//     <div className="space-y-2.5">
//       {stops.map((stop, i) => (
//         <RouteStopRow
//           key={stop.id}
//           kind={kind}
//           stop={stop}
//           number={i + 1}
//           isFirst={i === 0}
//           isLast={i === stops.length - 1}
//           isNew={isNewStop(stop)}
//           onDragStart={(e) => handleDragStart(e, stop.id)}
//           onDragEnter={() => handleDragEnter(stop.id)}
//           onDragEnd={handleDragEnd}
//           isDragging={draggedId === stop.id}
//         />
//       ))}
//     </div>
//   );
// }

// function RouteStopRow({
//   kind, stop, number, isFirst, isLast, isNew, onDragStart, onDragEnter, onDragEnd, isDragging,
// }: {
//   kind: 'pickup' | 'drop';
//   stop: RouteStop;
//   number: number;
//   isFirst: boolean;
//   isLast: boolean;
//   isNew: boolean;
//   onDragStart: (e: React.DragEvent) => void;
//   onDragEnter: () => void;
//   onDragEnd: () => void;
//   isDragging: boolean;
// }) {
//   const isPickup = kind === 'pickup';
//   const handleIcon = isFirst ? reorderTop : isLast ? reorderBottom : reorderMiddle;
//   const label = isPickup ? 'Pickup' : isLast ? 'Final Drop-off' : 'Drop-off';

//   const isCompleted = !!stop.completed_at;

//   return (
//     <div
//       draggable={!isCompleted}
//       onDragStart={(e) => !isCompleted && onDragStart(e)}
//       onDragEnter={() => !isCompleted && onDragEnter()}
//       onDragEnd={() => !isCompleted && onDragEnd()}
//       onDragOver={(e) => e.preventDefault()}
//       className={cn(
//         'flex h-[30px] items-center gap-2.5 transition-opacity',
//         isDragging && 'opacity-40',
//         isCompleted && 'opacity-50 cursor-not-allowed',
//       )}
//     >
//       <span
//         className={cn(
//           'flex w-[24px] shrink-0 items-center justify-center',
//           isCompleted ? 'cursor-not-allowed opacity-30' : 'cursor-grab active:cursor-grabbing'
//         )}
//       >
//         <img src={handleIcon} alt="" className="size-[18px]" />
//       </span>

//       <div className="relative flex w-[24px] shrink-0 justify-center self-stretch">
//         <span
//           className={cn(
//             'z-10 mt-1 flex size-[24px] items-center justify-center rounded-full text-[12px] font-bold text-white',
//             isPickup ? 'bg-[#00A431]' : 'bg-[#DD4132]',
//           )}
//         >
//           {number}
//         </span>
//         {!isLast && (
//           <span className="absolute top-[30px] bottom-[-24px] left-1/2 -translate-x-1/2 border-l border-dashed border-[#1C1C1C]/60" />
//         )}
//       </div>

//       <span className="w-[110px] shrink-0 text-[12px] font-medium text-[#1C1C1C]">{label}</span>
//       <span className="shrink-0 text-[12px] text-[#1C1C1C]">Booking ID: {stop.booking_id}</span>
//       <span className="max-w-[350px] min-w-[200px] flex-1  text-center text-[12px] font-medium text-[#1C1C1C]">
//         {stop.address}
//       </span>

//       <span
//         className={cn(
//           'flex h-[20px] w-[50px] shrink-0 items-center justify-center rounded-[4px] text-[10px] font-medium',
//           isNew ? 'bg-[#3B82F6] text-white' : 'bg-[#E5E5E5] text-[#1C1C1C]',
//         )}
//       >
//         {isNew ? 'New' : 'Existing'}
//       </span>

//       <span className="w-[70px] shrink-0 text-right text-[12px] text-[#1C1C1C]">
//         {stop.scheduled_at ? formatTimeOnly(stop.scheduled_at) : '--'}
//       </span>
//     </div>
//   );
// }

// /* ──────────────────── Right: Route Preview ──────────────────── */

// function RoutePreviewColumn({
//   preview, isFetching, onSubmit, isSubmitting, submitError, isRequestNeeded, isActionDisabled,
//   pendingRequest, onWithdraw, isWithdrawing, notifyDriver, setNotifyDriver
// }: {
//   preview?: AddToRoutePreview;
//   isFetching: boolean;
//   onSubmit: () => void;
//   isSubmitting: boolean;
//   submitError: unknown;
//   isRequestNeeded: boolean;
//   isActionDisabled: boolean;
//   pendingRequest?: RouteAddRequest | null;
//   onWithdraw: () => void;
//   isWithdrawing: boolean;
//   notifyDriver: boolean;
//   setNotifyDriver: (v: boolean) => void;
// }) {
//   return (
//     <section className="flex h-full min-h-0 flex-col">
//       <div className="shrink-0 p-[20px]">
//         <h2 className="text-[20px] font-bold text-[#1C1C1C]">Route Preview</h2>
//         <p className="text-[13px] font-medium text-[#1C1C1C]">
//           Review the updated route, trip impact, and driver request.
//         </p>
//       </div>

//       <div className={cn('min-h-0 flex-1 overflow-y-auto px-7 pb-4', SCROLL_HIDDEN)}>
//         {preview ? <RoutePreviewBody preview={preview} /> : <RoutePreviewEmpty />}
//       </div>

//       {preview && (
//         <div className="shrink-0 space-y-4 border-t border-[#E5E5E5] px-7 py-5">
//           {submitError != null && (
//             <p className="rounded-[8px] bg-[#FEF2F2] px-3 py-2 text-[12px] text-[#B91C1C]">
//               {getErrorMessage(submitError)}
//             </p>
//           )}

//           {/* 👇 Pending Request Banner or Action Button */}
//           {pendingRequest ? (
//             <div className="rounded-[10px] border border-[#E5E5E5] bg-[#F7F7F7] p-4 text-center">
//               <p className="text-[14px] font-semibold text-[#1C1C1C]">
//                 Request Pending
//               </p>
//               <p className="mb-3 text-[12px] text-[#6B6B6B]">
//                 Waiting for the driver to accept this route change.
//               </p>
//               <button
//                 onClick={onWithdraw}
//                 disabled={isWithdrawing}
//                 className="flex h-[30px] w-full items-center justify-center rounded-[7px] border border-[#DD4132] bg-white text-[12px] font-medium text-[#DD4132] hover:bg-[#FFECEB] disabled:opacity-50"
//               >
//                 {isWithdrawing ? 'Withdrawing…' : 'Withdraw Request'}
//               </button>
//             </div>
//           ) : (
//             <>
//               <label
//                 className={cn(
//                   "flex items-center gap-2.5", 
//                   isActionDisabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
//                 )}
//                 title={isRequestNeeded ? "Send push notification to driver" : "Coming soon — the ROUTE_CHANGED notification is not built yet"}
//                 onClick={() => !isActionDisabled && setNotifyDriver(!notifyDriver)}
//               >
//                 <span className={cn(
//                   "flex size-[16px] items-center justify-center rounded-[3px] border border-[#1C1C1C] transition-colors", 
//                   notifyDriver ? "bg-[#1C1C1C]" : "bg-transparent"
//                 )}>
//                   {notifyDriver && (
//                     <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
//                       <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
//                     </svg>
//                   )}
//                 </span>
//                 <span className="text-[14px] font-semibold text-[#1C1C1C]">
//                   Notify driver about route changes
//                 </span>
//               </label>

//               <button
//                 type="button"
//                 onClick={onSubmit}
//                 disabled={isFetching || isSubmitting || isActionDisabled}
//                 className="flex h-[40px] w-full items-center justify-center rounded-[20px] bg-[#D0FF13] text-[16px] font-semibold text-[#1C1C1C] shadow-[2px_2px_4px_0px_rgba(0,0,0,0.25)] disabled:opacity-60"
//               >
//                 {isSubmitting ? 'Sending…' : isRequestNeeded ? 'Send Request' : 'Add to Route'}
//               </button>
//             </>
//           )}
//         </div>
//       )}
//     </section>
//   );
// }

// function RoutePreviewEmpty() {
//   return (
//     <div className="flex h-full items-center justify-center">
//       <p className="text-[13px] text-[#6B6B6B]">Fetch a group to see the route preview.</p>
//     </div>
//   );
// }

// function RoutePreviewBody({ preview }: { preview: AddToRoutePreview }) {
//   const { route, added, impact } = preview;

//   const tiles = [
//     { label: 'New Pickup Time', value: formatSchedule(route.first_pickup_at) },
//     { label: 'New Trip Estimate', value: `${route.route_minutes ?? '--'} min | ${route.distance_km ?? '--'} Km` },
//     { label: 'Passenger', value: String(route.passengers ?? '--').padStart(2, '0') },
//     { label: 'Driver Payout', value: route.driver_pay ? `$${route.driver_pay}` : '--' },
//   ];

//   const pickupStops = route.stops.filter((s) => s.kind === 'pickup').sort((a, b) => a.position - b.position);
//   const dropStops = route.stops.filter((s) => s.kind === 'dropoff').sort((a, b) => a.position - b.position);

//   return (
//     <div className="space-y-5">
//       <div className="grid grid-cols-[32%_28%_17%_22%] rounded-[10px] bg-[#00A431] p-2.5">
//         {tiles.map((t) => (
//           <div key={t.label} className="border-r border-r-[#E5E5E5] px-[3px] text-center">
//             <p className="text-[12px] leading-[13px] font-medium text-white/85">{t.label}</p>
//             <p className="mt-0.5 text-[14px] font-bold text-white">{t.value}</p>
//           </div>
//         ))}
//       </div>

//       <div>
//         <p className="mb-3 text-[14px] font-semibold text-[#1C1C1C]">Impact Summary</p>
//         <div className="flex h-[50px] items-center rounded-[10px] bg-[#EFFEF4]">
//           <div className="grid grid-cols-4 items-center divide-x divide-[#B8E5C7]">
//             <ImpactCell label="Pickup Shift" value={impact.pickup_shift ?? '--'} />
//             <ImpactCell label="Route Time" value={impact.route_time ?? '--'} />
//             <ImpactCell label="Distance" value={impact.distance ?? '--'} />
//             <ImpactCell label="Driver Payout" value={impact.driver_payout ?? '--'} />
//           </div>
//         </div>
//       </div>

//       <div className="space-y-1">
//         {pickupStops.map((stop, i) => (
//           <PreviewStopRow key={stop.id} label={`Pickup-${i + 1}`} address={stop.address} variant="pickup" isLast={i === pickupStops.length - 1} />
//         ))}
//       </div>

//       <div>
//         {dropStops.map((stop, i) => (
//           <PreviewStopRow key={stop.id} label={i === dropStops.length - 1 ? 'Final Drop-off' : `Drop-off-${i + 1}`} address={stop.address} variant="drop" isLast={i === dropStops.length - 1} />
//         ))}
//       </div>

//       {added.length > 0 && (
//         <div className="space-y-1">
//           {added.map((a) => (
//             <PreviewStopRow key={a.booking_id} label={`Added · ${a.booking_id}`} address={`${a.pickup_address} → ${a.dropoff_address}`} variant="pickup" isLast />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// function PreviewStopRow({ label, address, variant, isLast }: { label: string; address: string; variant: 'pickup' | 'drop'; isLast: boolean }) {
//   return (
//     <div className="flex gap-3">
//       <div className="relative flex w-[12px] shrink-0 flex-col items-center">
//         <span className={cn('z-10 size-[20px] shrink-0 bg-[#1C1C1C]', variant === 'pickup' ? 'rounded-full' : 'rounded-[3px]')} />
//         {!isLast && <span className="w-px flex-1 border-l border-dashed border-[#1C1C1C]" style={{ minHeight: '15px' }} />}
//       </div>

//       <p className="w-[80px] shrink-0 pt-1 text-[10px] text-[#6B6B6B]">{label}</p>
//       <span className="mt-[5px] h-[13px] w-px shrink-0 self-stretch bg-[#1C1C1C]" />
//       <p className="min-w-0 flex-1  text-[14px] font-semibold text-[#1C1C1C]">{address}</p>
//     </div>
//   );
// }

// function ImpactCell({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="px-3 text-center">
//       <p className="text-[12px] text-[#1C1C1C]">{label}</p>
//       <p className="text-[16px] font-bold text-[#00A431]">{value}</p>
//     </div>
//   );
// }

// /* ──────────────────── helpers ──────────────────── */

// function formatSchedule(iso: string | null | undefined): string {
//   if (!iso) return '--';
//   const d = new Date(iso);
//   if (Number.isNaN(d.getTime())) return iso;
//   return d.toLocaleString('en-US', {
//     day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true,
//   });
// }

// function formatTimeOnly(iso: string): string {
//   const d = new Date(iso);
//   if (Number.isNaN(d.getTime())) return '--';
//   return d.toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
// }

// logic changed of route add

/* eslint-disable react-hooks/set-state-in-effect */

// src/components/bookings/components/current-group/route-setup-dialog.tsx
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/set-state-in-effect */

// src/components/bookings/components/current-group/route-setup-dialog.tsx
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { RefreshCw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { getErrorMessage } from '@/apis/client';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { Skeleton } from '@/components/common/ui/skeleton';
import { queryKeys } from '@/config/query-keys';
import type { GroupBooking } from '@/types/current-group.types';
import type { AddToRoutePreview, RouteStop } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';

import reorderTop from '@/assets/icons/citytop.svg';
import reorderMiddle from '@/assets/icons/cityMedium.svg';
import reorderBottom from '@/assets/icons/citybottom.svg';

import { 
  addToRoute, 
  findRouteByGroupId,
  previewAddition, 
  requestAddToRoute, 
  fetchAddRequest,
  withdrawAddRequest,
  type RouteAddRequest 
} from '../../apis/ride-routes.api';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  booking?: GroupBooking | null;
}

const SCROLL_HIDDEN =
  '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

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
  const [driverPay, setDriverPay] = useState<string>('');
  const [notifyDriver, setNotifyDriver] = useState(true);

  const [edited, setEdited] = useState<Set<'firstPickupAt' | 'routeMinutes' | 'distanceKm' | 'driverPay'>>(new Set());
  const markEdited = (field: 'firstPickupAt' | 'routeMinutes' | 'distanceKm' | 'driverPay') =>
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

  const [pickupStops, setPickupStops] = useState<RouteStop[]>([]);
  const [dropStops, setDropStops] = useState<RouteStop[]>([]);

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
      setDriverPay('');
      setEdited(new Set());
      setPickupStops([]);
      setDropStops([]);
      setNotifyDriver(true);
    }
  }, [open]);

  const preview = useQuery({
    queryKey: [
      'add-to-route-preview',
      submittedRouteId,
      booking?.id,
      firstPickupAt,
      routeMinutes,
      distanceKm,
      driverPay,
    ],
    queryFn: () =>
      previewAddition(submittedRouteId!, {
        booking_ids: [booking!.id],
        first_pickup_at: sentFirstPickupAt(),
        route_minutes: sentRouteMinutes(),
        distance_km: sentDistanceKm(),
        driver_pay: formatDecimal(driverPay),
      }),
    enabled: submittedRouteId !== null && !!booking && open,
    placeholderData: keepPreviousData, 
  });

  const liveRequestQuery = useQuery({
    queryKey: ['add-request', submittedRouteId],
    queryFn: ({ signal }) => fetchAddRequest(submittedRouteId!, signal),
    enabled: submittedRouteId !== null && open,
  });

  const pendingRequest = liveRequestQuery.data?.find((r) => r.status === 'pending');

  const routeState = preview.data?.route?.state;
  const isRequestNeeded = routeState === 'accepted' || routeState === 'enroute';
  const isActionDisabled = routeState === 'completed' || routeState === 'cancelled';

  const withdrawMutation = useMutation({
    mutationFn: () => withdrawAddRequest(submittedRouteId!, pendingRequest!.id),
    onSuccess: () => {
      toast.success('Request withdrawn');
      void liveRequestQuery.refetch();
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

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

      if (isRequestNeeded) {
        await requestAddToRoute(submittedRouteId!, {
          booking_ids: [booking!.id],
          plan,
          first_pickup_at: sentFirstPickupAt(),
          route_minutes: sentRouteMinutes(),
          distance_km: sentDistanceKm(),
          driver_pay: formatDecimal(driverPay),
          notify_driver: notifyDriver,
        });
        return { type: 'request' };
      } else {
        await addToRoute(submittedRouteId!, {
          booking_ids: [booking!.id],
          first_pickup_at: sentFirstPickupAt(),
          route_minutes: sentRouteMinutes(),
          distance_km: sentDistanceKm(),
          driver_pay: formatDecimal(driverPay),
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
    if (!edited.has('driverPay') && driverPay === '' && r.driver_pay) setDriverPay(r.driver_pay);
  }, [open, preview.data, firstPickupAt, routeMinutes, distanceKm, driverPay, edited]);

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
    } catch (err) {
      setSubmittedRouteId(null);
      setLookupError(err instanceof Error ? err : new Error('Could not look up that Group ID.'));
    } finally {
      setIsResolving(false);
    }
  };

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
          'flex flex-col p-0',
          'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Route Setup</DialogTitle>
        <DialogDescription className="sr-only">
          Find the group, adjust timing, and arrange the stop order.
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

        <div className="grid h-full grid-cols-[63fr_37fr] overflow-hidden bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.15)]">
          <RouteSetupColumn
            routeInput={routeInput}
            onRouteInputChange={setRouteInput}
            onFetch={() => void handleFetch()}
            isLoading={isResolving || preview.isLoading}
            canFetch={routeInput.trim() !== ''}
            preview={submittedRouteId ? preview.data : undefined}
            error={lookupError ?? preview.error}
            firstPickupAt={firstPickupAt ?? ''}
            onFirstPickupAtChange={(v) => {
              markEdited('firstPickupAt');
              setFirstPickupAt(v);
            }}
            routeMinutes={routeMinutes}
            onRouteMinutesChange={(v) => {
              markEdited('routeMinutes');
              setRouteMinutes(v);
            }}
            distanceKm={distanceKm}
            onDistanceKmChange={(v) => {
              markEdited('distanceKm');
              setDistanceKm(v);
            }}
            driverPay={driverPay}
            onDriverPayChange={(v) => {
              markEdited('driverPay');
              setDriverPay(v);
            }}
            pickupStops={pickupStops}
            setPickupStops={setPickupStops}
            dropStops={dropStops}
            setDropStops={setDropStops}
          />

          <RoutePreviewColumn
            preview={submittedRouteId ? preview.data : undefined}
            isFetching={preview.isFetching}
            onSubmit={() => addMutation.mutate()}
            isSubmitting={addMutation.isPending}
            submitError={addMutation.error}
            isRequestNeeded={isRequestNeeded}
            isActionDisabled={isActionDisabled}
            pendingRequest={pendingRequest}
            onWithdraw={() => withdrawMutation.mutate()}
            isWithdrawing={withdrawMutation.isPending}
            notifyDriver={notifyDriver}
            setNotifyDriver={setNotifyDriver}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface SetupProps {
  routeInput: string;
  onRouteInputChange: (v: string) => void;
  onFetch: () => void;
  isLoading: boolean;
  canFetch: boolean;
  preview?: AddToRoutePreview;
  error: unknown;
  firstPickupAt: string;
  onFirstPickupAtChange: (v: string) => void;
  routeMinutes: string;
  onRouteMinutesChange: (v: string) => void;
  distanceKm: string;
  onDistanceKmChange: (v: string) => void;
  driverPay: string;
  onDriverPayChange: (v: string) => void;
  pickupStops: RouteStop[];
  setPickupStops: React.Dispatch<React.SetStateAction<RouteStop[]>>;
  dropStops: RouteStop[];
  setDropStops: React.Dispatch<React.SetStateAction<RouteStop[]>>;
}

function RouteSetupColumn(props: SetupProps) {
  const {
    routeInput, onRouteInputChange, onFetch, isLoading, canFetch, preview, error,
    firstPickupAt, onFirstPickupAtChange, routeMinutes, onRouteMinutesChange,
    distanceKm, onDistanceKmChange, driverPay, onDriverPayChange,
    pickupStops, setPickupStops, dropStops, setDropStops,
  } = props;

  return (
    <section className="flex h-full min-h-0 flex-col border-r border-[#E5E5E5]">
      <div className="mb-1 shrink-0 p-[20px]">
        <h2 className="text-[20px] font-bold text-[#1C1C1C]">Route Setup</h2>
        <p className="text-[14px] font-medium text-[#000000]">
          Find the group, adjust timing, and arrange the stop order.
        </p>
      </div>

      <div className={cn('min-h-0 flex-1 overflow-y-auto px-[20px] pb-5', SCROLL_HIDDEN)}>
        <div className="flex items-center gap-2.5">
          <label className="text-[14px] font-medium text-[#1C1C1C]">Group ID :</label>
          <div className="relative flex-1">
            <input
              type="text"
              value={routeInput}
              onChange={(e) => onRouteInputChange(e.target.value)}
              placeholder="Select or Enter Group ID"
              className="h-[40px] w-full rounded-[10px] border border-[0.5px] border-[#E5E5E5] bg-white px-3.5 text-[13px] text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
            />
          </div>
          <button
            type="button"
            onClick={onFetch}
            disabled={!canFetch || isLoading}
            className={cn(
              'flex h-[40px] items-center gap-2.5 rounded-[10px] px-4',
              'bg-[#1C1C1C] text-[13px] font-semibold text-[#FFFFFF]',
              'disabled:cursor-not-allowed disabled:opacity-50',
            )}
          >
            <RefreshCw className={cn('size-[15px]', isLoading && 'animate-spin')} strokeWidth={1.8} />
            Fetch Route
          </button>
        </div>

        {error != null && (
          <p className="mt-3 rounded-[8px] bg-[#FEF2F2] px-3 py-2 text-[12px] text-[#B91C1C]">
            {getErrorMessage(error)}
          </p>
        )}

        {isLoading && <RouteSetupSkeleton />}

        {preview && !isLoading && (
          <RouteSetupBody
            preview={preview}
            firstPickupAt={firstPickupAt}
            onFirstPickupAtChange={onFirstPickupAtChange}
            routeMinutes={routeMinutes}
            onRouteMinutesChange={onRouteMinutesChange}
            distanceKm={distanceKm}
            onDistanceKmChange={onDistanceKmChange}
            driverPay={driverPay}
            onDriverPayChange={onDriverPayChange}
            pickupStops={pickupStops}
            setPickupStops={setPickupStops}
            dropStops={dropStops}
            setDropStops={setDropStops}
          />
        )}
      </div>
    </section>
  );
}

function RouteSetupSkeleton() {
  return (
    <div className="mt-5 space-y-3">
      <Skeleton className="h-[60px] w-full rounded-[10px]" />
      <Skeleton className="h-[80px] w-full rounded-[15px]" />
      <Skeleton className="h-[30px] w-full" />
      <Skeleton className="h-[30px] w-full" />
    </div>
  );
}

interface BodyProps {
  preview: AddToRoutePreview;
  firstPickupAt: string;
  onFirstPickupAtChange: (v: string) => void;
  routeMinutes: string;
  onRouteMinutesChange: (v: string) => void;
  distanceKm: string;
  onDistanceKmChange: (v: string) => void;
  driverPay: string;
  onDriverPayChange: (v: string) => void;
  pickupStops: RouteStop[];
  setPickupStops: React.Dispatch<React.SetStateAction<RouteStop[]>>;
  dropStops: RouteStop[];
  setDropStops: React.Dispatch<React.SetStateAction<RouteStop[]>>;
}

function RouteSetupBody({
  preview, firstPickupAt, onFirstPickupAtChange, routeMinutes, onRouteMinutesChange,
  distanceKm, onDistanceKmChange, driverPay, onDriverPayChange,
  pickupStops, setPickupStops, dropStops, setDropStops,
}: BodyProps) {
  const { route, added } = preview;

  const addedBookingIds = new Set(added.map((a) => a.booking_id));
  const isNewStop = (s: RouteStop) => addedBookingIds.has(s.booking_id);

  return (
    <div className="mt-5 space-y-5">
      <div className="grid grid-cols-6 items-center gap-1 rounded-[10px] bg-[#333333] px-4 py-[11px] text-white">
        <SummaryCell label="Group ID" value={route.group_id} />
        <SummaryCell label="Status">
          <span className="rounded-[5px] bg-[#D0FF13] px-3 py-0.5 text-[12px] font-medium text-[#1C1C1C] capitalize">
            {route.state}
          </span>
        </SummaryCell>
        <SummaryCell label="Passengers" value={String(route.passengers ?? '--').padStart(2, '0')} />
        <SummaryCell label="Driver Payout" value={route.driver_pay ? `$${route.driver_pay}` : '--'} />
        <SummaryCell label="First Pickup Time" value={formatSchedule(route.first_pickup_at)} />
        <SummaryCell label="Trip Estimate" value={`${route.route_minutes ?? '--'} min | ${route.distance_km ?? '--'} Km`} />
      </div>

      <div className="mb-8 grid grid-cols-[38.6%_21.2%_21.2%_15.8%] overflow-hidden rounded-[15px] border border-[#E5E5E5] bg-[#F7F7F7] py-3">
        <div className="border-r border-[#E5E5E5] px-3">
          <FieldBox label="First Pickup Time">
            <div className="flex h-[40px] items-center justify-between rounded-[10px] border border-[#6B6B6B] bg-[#FFFFFF] px-2.5">
              <input
                type="text"
                value={firstPickupAt ?? ''}
                onChange={(e) => onFirstPickupAtChange(e.target.value)}
                className="w-full bg-transparent text-[13px] text-[#1C1C1C] outline-none"
              />
            </div>
          </FieldBox>
        </div>

        <div className="border-r border-[#E5E5E5] px-3">
          <FieldBox label="Trip Estimate (Time)">
            <div className="flex items-center gap-2">
              <div className="flex h-[40px] flex-1 items-center rounded-[10px] border border-[#6B6B6B] bg-[#FFFFFF] px-2.5">
                <input
                  type="number"
                  value={routeMinutes}
                  onChange={(e) => onRouteMinutesChange(e.target.value)}
                  className="w-full bg-transparent text-[13px] outline-none"
                />
              </div>
              <span className="shrink-0 text-[13px] text-[#6B6B6B]">Mins</span>
            </div>
          </FieldBox>
        </div>

        <div className="border-r border-[#E5E5E5] px-3">
          <FieldBox label="Trip Estimate (Distance)">
            <div className="flex items-center gap-2">
              <div className="flex h-[40px] flex-1 items-center rounded-[10px] border border-[#6B6B6B] bg-[#FFFFFF] px-2.5">
                <input
                  type="number"
                  step="0.01"
                  value={distanceKm}
                  onChange={(e) => onDistanceKmChange(e.target.value)}
                  className="w-full bg-transparent text-[13px] outline-none"
                />
              </div>
              <span className="shrink-0 text-[13px] text-[#6B6B6B]">Km</span>
            </div>
          </FieldBox>
        </div>

        <div className="px-3">
          <FieldBox label="Driver Payout">
            <div className="flex h-[40px] items-center justify-between rounded-[10px] border border-[#6B6B6B] bg-[#FFFFFF] px-2.5">
              <span className="text-[13px] text-[#6B6B6B]">$</span>
              <input
                type="number"
                step="0.01"
                value={driverPay}
                onChange={(e) => onDriverPayChange(e.target.value)}
                className="w-full bg-transparent pl-1 text-[13px] outline-none"
              />
            </div>
          </FieldBox>
        </div>
      </div>

      <div className="space-y-[15px]">
        <RouteStopGroup kind="pickup" stops={pickupStops} setStops={setPickupStops} isNewStop={isNewStop} />
        <hr className="h-px w-full border-0 bg-[#E5E5E5]" />
        <RouteStopGroup kind="drop" stops={dropStops} setStops={setDropStops} isNewStop={isNewStop} />
      </div>
    </div>
  );
}

function SummaryCell({ label, value, children }: { label: string; value?: string; children?: React.ReactNode }) {
  return (
    <div className="min-w-0 text-center">
      <p className="truncate text-[12px] font-regular text-[#FFFFFF]">{label}</p>
      {children ?? <p className="truncate text-[16px] font-bold text-white">{value}</p>}
    </div>
  );
}

function FieldBox({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 text-[12px] text-[#1C1C1C]">{label}</p>
      {children}
    </div>
  );
}

function RouteStopGroup({
  kind, stops, setStops, isNewStop,
}: {
  kind: 'pickup' | 'drop';
  stops: RouteStop[];
  setStops: React.Dispatch<React.SetStateAction<RouteStop[]>>;
  isNewStop: (s: RouteStop) => boolean;
}) {
  const [draggedId, setDraggedId] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, id: number) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(id));
  };

  const handleDragEnter = (id: number) => {
    if (draggedId === null || draggedId === id) return;

    setStops((prev) => {
      const oldIndex = prev.findIndex((s) => s.id === draggedId);
      const newIndex = prev.findIndex((s) => s.id === id);
      if (oldIndex === -1 || newIndex === -1) return prev;

      const draggedItem = prev[oldIndex];
      const targetItem = prev[newIndex];

      if (draggedItem && targetItem && oldIndex > newIndex) {
        const isDraggedNew = isNewStop(draggedItem);
        const isTargetCompleted = !!targetItem.completed_at;
        
        if (isDraggedNew && isTargetCompleted) {
          return prev;
        }
      }

      const newStops = [...prev];
      const [draggedItemSpliced] = newStops.splice(oldIndex, 1);
      if (!draggedItemSpliced) return prev;
      newStops.splice(newIndex, 0, draggedItemSpliced);
      return newStops;
    });
  };

  const handleDragEnd = () => setDraggedId(null);

  return (
    <div className="space-y-2.5">
      {stops.map((stop, i) => (
        <RouteStopRow
          key={stop.id}
          kind={kind}
          stop={stop}
          number={i + 1}
          isFirst={i === 0}
          isLast={i === stops.length - 1}
          isNew={isNewStop(stop)}
          onDragStart={(e) => handleDragStart(e, stop.id)}
          onDragEnter={() => handleDragEnter(stop.id)}
          onDragEnd={handleDragEnd}
          isDragging={draggedId === stop.id}
        />
      ))}
    </div>
  );
}

function RouteStopRow({
  kind, stop, number, isFirst, isLast, isNew, onDragStart, onDragEnter, onDragEnd, isDragging,
}: {
  kind: 'pickup' | 'drop';
  stop: RouteStop;
  number: number;
  isFirst: boolean;
  isLast: boolean;
  isNew: boolean;
  onDragStart: (e: React.DragEvent) => void;
  onDragEnter: () => void;
  onDragEnd: () => void;
  isDragging: boolean;
}) {
  const isPickup = kind === 'pickup';
  const handleIcon = isFirst ? reorderTop : isLast ? reorderBottom : reorderMiddle;
  const label = isPickup ? 'Pickup' : isLast ? 'Final Drop-off' : 'Drop-off';

  const isCompleted = !!stop.completed_at;

  return (
    <div
      draggable={!isCompleted}
      onDragStart={(e) => !isCompleted && onDragStart(e)}
      onDragEnter={() => !isCompleted && onDragEnter()}
      onDragEnd={() => !isCompleted && onDragEnd()}
      onDragOver={(e) => e.preventDefault()}
      className={cn(
        'flex h-[30px] items-center gap-2.5 transition-opacity',
        isDragging && 'opacity-40',
        isCompleted && 'opacity-50 cursor-not-allowed',
      )}
    >
      <span
        className={cn(
          'flex w-[24px] shrink-0 items-center justify-center',
          isCompleted ? 'cursor-not-allowed opacity-30' : 'cursor-grab active:cursor-grabbing'
        )}
      >
        <img src={handleIcon} alt="" className="size-[18px]" />
      </span>

      <div className="relative flex w-[24px] shrink-0 justify-center self-stretch">
        <span
          className={cn(
            'z-10 mt-1 flex size-[24px] items-center justify-center rounded-full text-[12px] font-bold text-white',
            isPickup ? 'bg-[#00A431]' : 'bg-[#DD4132]',
          )}
        >
          {number}
        </span>
        {!isLast && (
          <span className="absolute top-[30px] bottom-[-24px] left-1/2 -translate-x-1/2 border-l border-dashed border-[#1C1C1C]/60" />
        )}
      </div>

      <span className="w-[110px] shrink-0 text-[12px] font-medium text-[#1C1C1C]">{label}</span>
      <span className="shrink-0 text-[12px] text-[#1C1C1C]">Booking ID: {stop.booking_id}</span>
      <span className="max-w-[350px] min-w-[200px] flex-1  text-center text-[12px] font-medium text-[#1C1C1C]">
        {stop.address}
      </span>

      <span
        className={cn(
          'flex h-[20px] w-[50px] shrink-0 items-center justify-center rounded-[4px] text-[10px] font-medium',
          isNew ? 'bg-[#3B82F6] text-white' : 'bg-[#E5E5E5] text-[#1C1C1C]',
        )}
      >
        {isNew ? 'New' : 'Existing'}
      </span>

      <span className="w-[70px] shrink-0 text-right text-[12px] text-[#1C1C1C]">
        {stop.scheduled_at ? formatTimeOnly(stop.scheduled_at) : '--'}
      </span>
    </div>
  );
}

function RoutePreviewColumn({
  preview, isFetching, onSubmit, isSubmitting, submitError, isRequestNeeded, isActionDisabled,
  pendingRequest, onWithdraw, isWithdrawing, notifyDriver, setNotifyDriver
}: {
  preview?: AddToRoutePreview;
  isFetching: boolean;
  onSubmit: () => void;
  isSubmitting: boolean;
  submitError: unknown;
  isRequestNeeded: boolean;
  isActionDisabled: boolean;
  pendingRequest?: RouteAddRequest | null;
  onWithdraw: () => void;
  isWithdrawing: boolean;
  notifyDriver: boolean;
  setNotifyDriver: (v: boolean) => void;
}) {
  return (
    <section className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 p-[20px]">
        <h2 className="text-[20px] font-bold text-[#1C1C1C]">Route Preview</h2>
        <p className="text-[13px] font-medium text-[#1C1C1C]">
          Review the updated route, trip impact, and driver request.
        </p>
      </div>

      <div className={cn('min-h-0 flex-1 overflow-y-auto px-7 pb-4', SCROLL_HIDDEN)}>
        {preview ? <RoutePreviewBody preview={preview} /> : <RoutePreviewEmpty />}
      </div>

      {preview && (
        <div className="shrink-0 space-y-4 border-t border-[#E5E5E5] px-7 py-5">
          {submitError != null && (
            <p className="rounded-[8px] bg-[#FEF2F2] px-3 py-2 text-[12px] text-[#B91C1C]">
              {getErrorMessage(submitError)}
            </p>
          )}

          {pendingRequest ? (
            <div className="rounded-[10px] border border-[#E5E5E5] bg-[#F7F7F7] p-4 text-center">
              <p className="text-[14px] font-semibold text-[#1C1C1C]">
                Request Pending
              </p>
              <p className="mb-3 text-[12px] text-[#6B6B6B]">
                Waiting for the driver to accept this route change.
              </p>
              <button
                onClick={onWithdraw}
                disabled={isWithdrawing}
                className="flex h-[30px] w-full items-center justify-center rounded-[7px] border border-[#DD4132] bg-white text-[12px] font-medium text-[#DD4132] hover:bg-[#FFECEB] disabled:opacity-50"
              >
                {isWithdrawing ? 'Withdrawing…' : 'Withdraw Request'}
              </button>
            </div>
          ) : (
            <>
              <label
                className={cn(
                  "flex items-center gap-2.5", 
                  isActionDisabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
                )}
                title={isRequestNeeded ? "Send push notification to driver" : "Coming soon — the ROUTE_CHANGED notification is not built yet"}
                onClick={() => !isActionDisabled && setNotifyDriver(!notifyDriver)}
              >
                <span className={cn(
                  "flex size-[16px] items-center justify-center rounded-[3px] border border-[#1C1C1C] transition-colors", 
                  notifyDriver ? "bg-[#1C1C1C]" : "bg-transparent"
                )}>
                  {notifyDriver && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <span className="text-[14px] font-semibold text-[#1C1C1C]">
                  Notify driver about route changes
                </span>
              </label>

              <button
                type="button"
                onClick={onSubmit}
                disabled={isFetching || isSubmitting || isActionDisabled}
                className="flex h-[40px] w-full items-center justify-center rounded-[20px] bg-[#D0FF13] text-[16px] font-semibold text-[#1C1C1C] shadow-[2px_2px_4px_0px_rgba(0,0,0,0.25)] disabled:opacity-60"
              >
                {isSubmitting ? 'Sending…' : isRequestNeeded ? 'Send Request' : 'Add to Route'}
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
}

function RoutePreviewEmpty() {
  return (
    <div className="flex h-full items-center justify-center">
      <p className="text-[13px] text-[#6B6B6B]">Fetch a group to see the route preview.</p>
    </div>
  );
}

function RoutePreviewBody({ preview }: { preview: AddToRoutePreview }) {
  const { route, added, impact } = preview;

  const tiles = [
    { label: 'New Pickup Time', value: formatSchedule(route.first_pickup_at) },
    { label: 'New Trip Estimate', value: `${route.route_minutes ?? '--'} min | ${route.distance_km ?? '--'} Km` },
    { label: 'Passenger', value: String(route.passengers ?? '--').padStart(2, '0') },
    { label: 'Driver Payout', value: route.driver_pay ? `$${route.driver_pay}` : '--' },
  ];

  const pickupStops = route.stops.filter((s) => s.kind === 'pickup').sort((a, b) => a.position - b.position);
  const dropStops = route.stops.filter((s) => s.kind === 'dropoff').sort((a, b) => a.position - b.position);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-[32%_28%_17%_22%] rounded-[10px] bg-[#00A431] p-2.5">
        {tiles.map((t) => (
          <div key={t.label} className="border-r border-r-[#E5E5E5] px-[3px] text-center">
            <p className="text-[12px] leading-[13px] font-medium text-white/85">{t.label}</p>
            <p className="mt-0.5 text-[14px] font-bold text-white">{t.value}</p>
          </div>
        ))}
      </div>

      <div>
        <p className="mb-3 text-[14px] font-semibold text-[#1C1C1C]">Impact Summary</p>
        <div className="flex h-[50px] items-center rounded-[10px] bg-[#EFFEF4]">
          <div className="grid grid-cols-4 items-center divide-x divide-[#B8E5C7]">
            <ImpactCell label="Pickup Shift" value={impact.pickup_shift ?? '--'} />
            <ImpactCell label="Route Time" value={impact.route_time ?? '--'} />
            <ImpactCell label="Distance" value={impact.distance ?? '--'} />
            <ImpactCell label="Driver Payout" value={impact.driver_payout ?? '--'} />
          </div>
        </div>
      </div>

      <div className="space-y-1">
        {pickupStops.map((stop, i) => (
          <PreviewStopRow key={stop.id} label={`Pickup-${i + 1}`} address={stop.address} variant="pickup" isLast={i === pickupStops.length - 1} />
        ))}
      </div>

      <div>
        {dropStops.map((stop, i) => (
          <PreviewStopRow key={stop.id} label={i === dropStops.length - 1 ? 'Final Drop-off' : `Drop-off-${i + 1}`} address={stop.address} variant="drop" isLast={i === dropStops.length - 1} />
        ))}
      </div>

      {added.length > 0 && (
        <div className="space-y-1">
          {added.map((a) => (
            <PreviewStopRow key={a.booking_id} label={`Added · ${a.booking_id}`} address={`${a.pickup_address} → ${a.dropoff_address}`} variant="pickup" isLast />
          ))}
        </div>
      )}
    </div>
  );
}

function PreviewStopRow({ label, address, variant, isLast }: { label: string; address: string; variant: 'pickup' | 'drop'; isLast: boolean }) {
  return (
    <div className="flex gap-3">
      <div className="relative flex w-[12px] shrink-0 flex-col items-center">
        <span className={cn('z-10 size-[20px] shrink-0 bg-[#1C1C1C]', variant === 'pickup' ? 'rounded-full' : 'rounded-[3px]')} />
        {!isLast && <span className="w-px flex-1 border-l border-dashed border-[#1C1C1C]" style={{ minHeight: '15px' }} />}
      </div>

      <p className="w-[80px] shrink-0 pt-1 text-[10px] text-[#6B6B6B]">{label}</p>
      <span className="mt-[5px] h-[13px] w-px shrink-0 self-stretch bg-[#1C1C1C]" />
      <p className="min-w-0 flex-1  text-[14px] font-semibold text-[#1C1C1C]">{address}</p>
    </div>
  );
}

function ImpactCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-3 text-center">
      <p className="text-[12px] text-[#1C1C1C]">{label}</p>
      <p className="text-[16px] font-bold text-[#00A431]">{value}</p>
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

function formatTimeOnly(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '--';
  return d.toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
}