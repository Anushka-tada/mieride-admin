// // // src/components/bookings/components/complete-details/settlement-detail.tsx
// // import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// // import { ArrowLeft, Car, Check, Download, Flag, MapPin } from 'lucide-react';
// // import { useState } from 'react';
// // import { generatePath, useNavigate, useParams } from 'react-router';

// // import { getErrorMessage } from '@/apis/client';
// // import { ErrorState } from '@/components/common/feedback/error-state';
// // import { NotFound } from '@/components/common/feedback/not-found';
// // import { Badge } from '@/components/common/ui/badge';
// // import { Button } from '@/components/common/ui/button';
// // import {
// //   Dialog,
// //   DialogContent,
// //   DialogDescription,
// //   DialogHeader,
// //   DialogTitle,
// // } from '@/components/common/ui/dialog';
// // import { Input } from '@/components/common/ui/input';
// // import { Label } from '@/components/common/ui/label';
// // import { Skeleton } from '@/components/common/ui/skeleton';
// // import { paths } from '@/config/paths';
// // import { queryKeys } from '@/config/query-keys';
// // import type { Route, Settlement } from '@/types/ride-routes.types';
// // import { cn } from '@/utils/cn';
// // import { formatInstant, formatInstantTime } from '@/utils/date-time';

// // import { adjustRoute, completeRoute, settlementQuery, type SettleBody } from '../../apis/ride-routes.api';
// // import { ReceiptDialog } from '../../receipt-dialog';
// // import { RideTypeChip } from '../../route-cells';
// // import { CELL, HEAD, bookingLabel, twoDigits } from '../../utils/route-labels';

// // import { DriverCard, RouteSummaryBar } from '../../route-summary-bar';

// // const VERDICT: Record<string, { label: string; tone: string }> = {
// //   profit: { label: 'Profit Ride', tone: 'bg-emerald-100 text-emerald-700' },
// //   loss: { label: 'Loss Ride', tone: 'bg-rose-100 text-rose-700' },
// //   break_even: { label: 'Break-even Ride', tone: 'bg-amber-100 text-amber-700' },
// // };

// // /** "25.50" → 2550, so the column totals cannot drift the way adding decimals does. */
// // const cents = (amount: string): number => Math.round(Number(amount) * 100);
// // const money = (value: number): string => `$${(value / 100).toFixed(2)}`;

// // /**
// //  * Complete Ride Details: the rider charges, the driver's payout and the settlement.
// //  *
// //  * It serves TWO STATES. On a route still enroute the figures are a proposal and the page settles
// //  * it; on a settled route they are history and the page only reports. Which one it is comes from
// //  * the route's own state, never from how the desk arrived here.
// //  */
// // export function SettlementDetail() {
// //   const { routeId } = useParams();
// //   const id = Number(routeId);

// //   const settlement = useQuery({ ...settlementQuery(id), enabled: Number.isInteger(id) && id > 0 });

// //   if (!Number.isInteger(id) || id <= 0) return <NotFound />;
// //   if (settlement.isPending) return <Skeleton className="my-6 h-[40rem] w-full" />;
// //   if (settlement.isError) {
// //     return (
// //       <div className="py-10">
// //         <ErrorState
// //           title="Couldn't load this settlement"
// //           error={settlement.error}
// //           onRetry={() => void settlement.refetch()}
// //         />
// //       </div>
// //     );
// //   }

// //   // KEYED ON THE ROUTE AND ITS STATE: settling turns the editable figures into history, and the
// //   // form seeds itself from props rather than from an effect watching the query.
// //   return (
// //     <SettlementView
// //       key={`${settlement.data.route.id}-${settlement.data.route.state}`}
// //       id={id}
// //       data={settlement.data}
// //     />
// //   );
// // }

// // function SettlementView({ id, data }: { id: number; data: Settlement }) {
// //   const navigate = useNavigate();
// //   const queryClient = useQueryClient();
// //   const { route } = data;

// //   const [pay, setPay] = useState(route.driver_pay ?? '');
// //   const [waiting, setWaiting] = useState(route.waiting_charge);
// //   const [bonus, setBonus] = useState(route.driver_bonus);
// //   const [hst, setHst] = useState(route.driver_hst);
// //   const [adjusting, setAdjusting] = useState(false);
// //   const [receipt, setReceipt] = useState(false);

// //   const settle = useMutation({
// //     mutationFn: (body: SettleBody) => completeRoute(id, body),
// //     onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all }),
// //   });

// //   const done = route.state === 'completed';
// //   const verdict = data.score.verdict === null ? null : VERDICT[data.score.verdict];

// //   const finalToDriver = cents(pay || '0') + cents(waiting || '0') + cents(bonus || '0') + cents(hst || '0');

// //   return (
// //     <div className="space-y-5 py-6">
// //       <div className="flex flex-wrap items-start justify-between gap-4">
// //         <div>
// //           <h1 className="text-2xl font-semibold">Complete Ride Details</h1>
// //           <p className="text-sm text-muted-foreground">
// //             Review the trip, rider charges, driver payout and final settlement.
// //           </p>
// //         </div>
// //         {done && verdict && (
// //           <span className={cn('rounded-lg px-4 py-2 text-sm font-semibold', verdict.tone)}>
// //             {verdict.label}
// //           </span>
// //         )}
// //       </div>

// //       <RouteSummaryBar route={route} settled={done} />

// //       <section>
// //         <h2 className="mb-2 text-lg font-semibold">Rider Booking Breakdown</h2>
// //         <div className="overflow-x-auto">
// //           <table className="w-full min-w-[1150px] table-fixed border-separate border-spacing-0 text-left text-xs">
// //             <colgroup>
// //               <col className="w-12" />
// //               <col className="w-32" />
// //               <col className="w-24" />
// //               <col className="w-44" />
// //               <col className="w-44" />
// //               <col className="w-20" />
// //               <col className="w-20" />
// //               <col className="w-28" />
// //               <col className="w-32" />
// //               <col className="w-20" />
// //               <col className="w-20" />
// //               <col className="w-24" />
// //               <col className="w-24" />
// //             </colgroup>
// //             <thead>
// //               <tr className="h-10">
// //                 <th className={cn(HEAD, 'rounded-l-lg')}>Sr.No</th>
// //                 <th className={HEAD}>Rider Details</th>
// //                 <th className={HEAD}>Booking ID</th>
// //                 <th className={HEAD}>Source</th>
// //                 <th className={HEAD}>Destination</th>
// //                 <th className={HEAD}>Base Fare</th>
// //                 <th className={HEAD}>Passengers</th>
// //                 <th className={HEAD}>Ride Category</th>
// //                 <th className={HEAD}>Ride Type</th>
// //                 <th className={HEAD}>HST</th>
// //                 <th className={HEAD}>Total</th>
// //                 <th className={HEAD}>Drop-off time</th>
// //                 <th className={cn(HEAD, 'rounded-r-lg')}>Paid Via</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {data.bookings.map((booking, i) => (
// //                 <tr key={booking.booking_id} className="border-b border-border/60">
// //                   <td className={CELL}>{i + 1}.</td>
// //                   <td className={CELL}>{booking.rider}</td>
// //                   <td className={CELL}>{bookingLabel(booking.booking_id)}</td>
// //                   <td className={cn(CELL, 'truncate text-left')} title={booking.source}>
// //                     {booking.source}
// //                   </td>
// //                   <td className={cn(CELL, 'truncate text-left')} title={booking.destination}>
// //                     {booking.destination}
// //                   </td>
// //                   <td className={CELL}>${booking.base_fare}</td>
// //                   <td className={CELL}>{twoDigits(booking.passengers)}</td>
// //                   <td className={CELL}>{booking.category}</td>
// //                   <td className={CELL}>
// //                     <RideTypeChip name={booking.ride_type} accent={booking.accent} />
// //                   </td>
// //                   <td className={CELL}>${booking.hst}</td>
// //                   <td className={CELL}>${booking.total}</td>
// //                   <td className={CELL}>{formatInstantTime(booking.dropoff_time) ?? '--'}</td>
// //                   <td className={CELL}>{booking.paid_via ?? '--'}</td>
// //                 </tr>
// //               ))}
// //               <tr className="bg-foreground text-background">
// //                 <td className={cn(CELL, 'rounded-l-lg text-left')} colSpan={5}>
// //                   Total
// //                 </td>
// //                 <td className={CELL}>${data.rider_base}</td>
// //                 <td className={CELL}>{twoDigits(data.bookings.reduce((sum, b) => sum + b.passengers, 0))}</td>
// //                 <td className={CELL} colSpan={2} />
// //                 <td className={CELL}>${data.rider_hst}</td>
// //                 <td className={CELL}>${data.rider_total}</td>
// //                 <td className={cn(CELL, 'rounded-r-lg')} colSpan={2} />
// //               </tr>
// //             </tbody>
// //           </table>
// //         </div>
// //       </section>

// //       <div className="grid gap-5 xl:grid-cols-[1fr_20rem_22rem]">
// //         <div className="grid gap-3 sm:grid-cols-2">
// //           <Stat value={`$${data.rider_total}`} label="Rider Total" />
// //           <Stat value={route.driver_pay === null ? '--' : `$${route.driver_pay}`} label="Driver Pay" />
// //           <Stat value={`$${data.net_collection}`} label="Net Collection (Admin)" />
// //           <Stat value={`$${route.adjustment}`} label="Adjustment" />
// //           <Stat value={formatInstant(route.first_pickup_at) ?? '--'} label="Scheduled Pickup" />
// //           <Stat
// //             value={
// //               formatInstant(
// //                 data.bookings.reduce<string | null>(
// //                   (latest, b) =>
// //                     b.dropoff_time && (latest === null || b.dropoff_time > latest) ? b.dropoff_time : latest,
// //                   null,
// //                 ),
// //               ) ?? '--'
// //             }
// //             label="Actual Completion"
// //           />
// //         </div>

// //         <DriverCard route={route} />

// //         <section>
// //           <h2 className="mb-2 text-lg font-semibold">Settlement Summary</h2>
// //           <table className="w-full border-separate border-spacing-0 text-left text-xs">
// //             <thead>
// //               <tr className="h-9">
// //                 <th className={cn(HEAD, 'rounded-l-lg text-left')}>Description</th>
// //                 <th className={cn(HEAD, 'rounded-r-lg')}>Amount</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               <SummaryRow label="Total Amount Collected" value={`$${data.rider_total}`} />
// //               <SummaryRow
// //                 label="Driver Share"
// //                 value={done ? `$${route.driver_pay ?? '0.00'}` : undefined}
// //                 editable={!done}
// //                 input={pay}
// //                 onInput={setPay}
// //               />
// //               <SummaryRow
// //                 label="Waiting Charge"
// //                 value={done ? `$${route.waiting_charge}` : undefined}
// //                 editable={!done}
// //                 input={waiting}
// //                 onInput={setWaiting}
// //               />
// //               <SummaryRow
// //                 label="Bonus / Compensation"
// //                 value={done ? `$${route.driver_bonus}` : undefined}
// //                 editable={!done}
// //                 input={bonus}
// //                 onInput={setBonus}
// //               />
// //               <SummaryRow
// //                 label="Driver HST"
// //                 value={done ? `$${route.driver_hst}` : undefined}
// //                 editable={!done}
// //                 input={hst}
// //                 onInput={setHst}
// //               />
// //               <tr>
// //                 <td className="bg-accent px-3 py-2 font-semibold text-accent-foreground">
// //                   Final Paid To Driver
// //                 </td>
// //                 <td className="bg-accent px-3 py-2 text-right font-semibold text-accent-foreground">
// //                   {money(finalToDriver)}
// //                 </td>
// //               </tr>
// //               <tr>
// //                 <td className="rounded-bl-lg bg-foreground px-3 py-2 font-semibold text-background">
// //                   Net Collection (Admin)
// //                 </td>
// //                 <td className="rounded-br-lg bg-foreground px-3 py-2 text-right font-semibold text-background">
// //                   ${data.net_collection}
// //                 </td>
// //               </tr>
// //             </tbody>
// //           </table>
// //           {/* `net_collection` is BEFORE the fixed cost, so it is not the margin — the verdict is. */}
// //           <p className="mt-2 text-[11px] text-muted-foreground">{data.score.note}</p>
// //         </section>
// //       </div>

// //       <StopTimeline route={route} />

// //       {settle.isError && (
// //         <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
// //           {getErrorMessage(settle.error)}
// //         </p>
// //       )}

// //       <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
// //         <div className="flex items-center gap-2">
// //           <Button
// //             variant="ghost"
// //             onClick={() =>
// //               void navigate(generatePath(paths.bookingsTab, { tab: done ? 'completed' : 'enroute' }))
// //             }
// //           >
// //             <ArrowLeft /> Back
// //           </Button>
// //           {done && <Button onClick={() => setAdjusting(true)}>Post-Ride Adjustment</Button>}
// //           {!done && (
// //             <Button
// //               variant="accent"
// //               disabled={settle.isPending || pay.trim() === ''}
// //               onClick={() =>
// //                 settle.mutate({
// //                   driver_pay: pay.trim(),
// //                   waiting_charge: waiting.trim() || '0.00',
// //                   driver_bonus: bonus.trim() || '0.00',
// //                   driver_hst: hst.trim() || '0.00',
// //                 })
// //               }
// //             >
// //               {settle.isPending ? 'Settling…' : 'Complete & Settle'}
// //             </Button>
// //           )}
// //         </div>
// //         <div className="flex items-center gap-2">
// //           <Button variant="outline" onClick={() => setReceipt(true)}>
// //             <Download /> Receipts
// //           </Button>
// //           {verdict && !done && <Badge>{verdict.label}</Badge>}
// //         </div>
// //       </div>

// //       <AdjustmentDialog
// //         routeId={id}
// //         open={adjusting}
// //         onOpenChange={setAdjusting}
// //         current={route.adjustment}
// //       />
// //       <ReceiptDialog scope="route" id={id} open={receipt} onOpenChange={setReceipt} />
// //     </div>
// //   );
// // }

// // /**
// //  * The band across the bottom of the design: one card per stop, in the order they were driven,
// //  * with the times the driver and the rider each recorded.
// //  *
// //  * A SETTLED ROUTE, SO EVERY TIME IS KNOWN — these are `arrived_at` and `completed_at` as they were
// //  * written at the stop, not estimates. A stop still missing one prints `--` rather than borrowing
// //  * the other, because the two answer different questions: when the car got there, and when the
// //  * rider got in or out.
// //  */
// // function StopTimeline({ route }: { route: Route }) {
// //   const ordered = [
// //     ...route.stops.filter((s) => s.kind === 'pickup'),
// //     ...route.stops.filter((s) => s.kind === 'dropoff'),
// //   ];
// //   if (ordered.length === 0) return null;

// //   const dropoffs = ordered.filter((s) => s.kind === 'dropoff');

// //   return (
// //     <section className="overflow-x-auto rounded-xl border border-border px-5 py-5">
// //       <ol className="flex min-w-max items-start gap-0">
// //         {ordered.map((stop) => {
// //           const done = stop.completed_at !== null;
// //           const last = stop.kind === 'dropoff' && stop === dropoffs[dropoffs.length - 1];
// //           return (
// //             <li key={stop.id} className="flex w-56 shrink-0 flex-col">
// //               <div className="flex items-center">
// //                 <span
// //                   className={cn(
// //                     'grid size-8 shrink-0 place-items-center rounded-full border-2',
// //                     done
// //                       ? stop.kind === 'pickup'
// //                         ? 'border-accent bg-emerald-500 text-white'
// //                         : 'border-accent bg-rose-500 text-white'
// //                       : 'border-border bg-surface text-muted-foreground',
// //                   )}
// //                 >
// //                   {done && stop.kind === 'pickup' ? (
// //                     <Check className="size-4" aria-hidden />
// //                   ) : (
// //                     <MapPin className="size-4" aria-hidden />
// //                   )}
// //                 </span>
// //                 <span className={cn('h-1 flex-1', done ? 'bg-accent' : 'bg-border')} aria-hidden />
// //               </div>

// //               <div className="mt-3 mr-3 rounded-lg border border-border px-3 py-2">
// //                 <p className="text-[12px] leading-tight" title={stop.address}>
// //                   {stop.address}
// //                 </p>
// //                 <div className="mt-2 space-y-1">
// //                   {stop.kind === 'pickup' && (
// //                     <Chip tone="bg-sky-50 text-sky-700" label="Driver arrived" at={stop.arrived_at} />
// //                   )}
// //                   <Chip
// //                     tone={
// //                       stop.kind === 'pickup' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
// //                     }
// //                     label={stop.kind === 'pickup' ? 'Picked up' : last ? 'Final Drop-off' : 'Drop-off'}
// //                     at={stop.completed_at}
// //                   />
// //                 </div>
// //               </div>
// //             </li>
// //           );
// //         })}
// //         <li className="flex flex-col">
// //           <span
// //             className={cn(
// //               'grid size-8 place-items-center rounded-full border-2',
// //               route.all_delivered ? 'border-accent bg-accent' : 'border-border bg-surface',
// //             )}
// //           >
// //             <Flag className="size-4" aria-hidden />
// //           </span>
// //         </li>
// //       </ol>
// //       {/* The design also puts a Trip Chat button under each pickup. There is no chat endpoint —
// //           see BACKEND-NOTES.md — so the card carries only what was actually recorded. */}
// //     </section>
// //   );
// // }

// // function Chip({ tone, label, at }: { tone: string; label: string; at: string | null }) {
// //   return (
// //     <div className={cn('flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] font-semibold', tone)}>
// //       <Car className="size-3 shrink-0" aria-hidden />
// //       <span>{label}</span>
// //       <span className="ml-auto">{formatInstantTime(at) ?? '--'}</span>
// //     </div>
// //   );
// // }

// // function Stat({ value, label }: { value: string; label: string }) {
// //   return (
// //     <div className="rounded-xl border border-border px-4 py-4">
// //       <div className="text-xl font-semibold">{value}</div>
// //       <div className="text-xs text-muted-foreground">{label}</div>
// //     </div>
// //   );
// // }

// // function SummaryRow({
// //   label,
// //   value,
// //   editable = false,
// //   input,
// //   onInput,
// // }: {
// //   label: string;
// //   value?: string;
// //   editable?: boolean;
// //   input?: string;
// //   onInput?: (value: string) => void;
// // }) {
// //   return (
// //     <tr className="border-b border-border/60">
// //       <td className="px-3 py-2">{label}</td>
// //       <td className="px-3 py-2 text-right">
// //         {editable ? (
// //           <Input
// //             inputMode="decimal"
// //             className="ml-auto h-8 w-24 text-right"
// //             placeholder="0.00"
// //             value={input ?? ''}
// //             onChange={(e) => onInput?.(e.target.value)}
// //           />
// //         ) : (
// //           value
// //         )}
// //       </td>
// //     </tr>
// //   );
// // }

// // /** A delta BESIDE the settlement — it never rewrites it, and the route stays completed. */
// // function AdjustmentDialog({
// //   routeId,
// //   open,
// //   onOpenChange,
// //   current,
// // }: {
// //   routeId: number;
// //   open: boolean;
// //   onOpenChange: (open: boolean) => void;
// //   current: string;
// // }) {
// //   const queryClient = useQueryClient();
// //   const [amount, setAmount] = useState('');
// //   const [reason, setReason] = useState('');

// //   const adjust = useMutation({
// //     mutationFn: () => adjustRoute(routeId, { amount: amount.trim(), ...(reason ? { reason } : {}) }),
// //     onSuccess: async () => {
// //       await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
// //       setAmount('');
// //       setReason('');
// //       onOpenChange(false);
// //     },
// //   });

// //   return (
// //     <Dialog open={open} onOpenChange={onOpenChange}>
// //       <DialogContent className="w-[min(94vw,440px)] p-6">
// //         <DialogHeader>
// //           <DialogTitle>Post-Ride Adjustment</DialogTitle>
// //           <DialogDescription>
// //             A signed correction beside the settlement. The ride stays completed and the original figures stay
// //             as they were. Current adjustment: ${current}.
// //           </DialogDescription>
// //         </DialogHeader>
// //         <div className="space-y-3 pt-2">
// //           <div className="space-y-1">
// //             <Label htmlFor="adjust-amount">Amount</Label>
// //             <Input
// //               id="adjust-amount"
// //               inputMode="decimal"
// //               placeholder="-5.00 to take back, 5.00 to pay more"
// //               value={amount}
// //               onChange={(e) => setAmount(e.target.value)}
// //             />
// //           </div>
// //           <div className="space-y-1">
// //             <Label htmlFor="adjust-reason">Reason</Label>
// //             <Input
// //               id="adjust-reason"
// //               placeholder="Why the figure moved"
// //               value={reason}
// //               onChange={(e) => setReason(e.target.value)}
// //             />
// //           </div>
// //           {adjust.isError && (
// //             <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
// //               {getErrorMessage(adjust.error)}
// //             </p>
// //           )}
// //           <Button
// //             variant="accent"
// //             className="w-full"
// //             disabled={adjust.isPending || amount.trim() === ''}
// //             onClick={() => adjust.mutate()}
// //           >
// //             {adjust.isPending ? 'Saving…' : 'Save adjustment'}
// //           </Button>
// //         </div>
// //       </DialogContent>
// //     </Dialog>
// //   );
// // }


// // design fixed

// // src/components/bookings/components/complete-details/settlement-detail.tsx
// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import { ArrowLeft, Check, Download } from 'lucide-react';
// import { useState } from 'react';
// import { generatePath, useNavigate, useParams } from 'react-router';

// import { getErrorMessage } from '@/apis/client';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import { NotFound } from '@/components/common/feedback/not-found';
// import { Button } from '@/components/common/ui/button';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/common/ui/dialog';
// import { Input } from '@/components/common/ui/input';
// import { Label } from '@/components/common/ui/label';
// import { Skeleton } from '@/components/common/ui/skeleton';
// import { paths } from '@/config/paths';
// import { queryKeys } from '@/config/query-keys';
// import type { Route, Settlement } from '@/types/ride-routes.types';
// import { cn } from '@/utils/cn';
// import { formatInstant, formatInstantTime } from '@/utils/date-time';
// import { storageUrl } from '@/utils/storage-url';

// import {
//   TripChatDialog,
//   SAMPLE_TRIP_MESSAGES,
// } from './trip-chat-dialog';

// import sourceIcon from '@/assets/icons/green_location.svg';
// import destinationIcon from '@/assets/icons/red_location.svg';
// import tripTime from '@/assets/icons/tripTime.svg';
// import adjustment from '@/assets/icons/adjusment.svg';
// import schedulePickup from '@/assets/icons/schedulePickup.svg';
// import actualCompletion from '@/assets/icons/actualCompletion.svg';
// import rideTotal from '@/assets/icons/rideTotal.svg';
// import driverPay from '@/assets/icons/driverPay.svg';
// import netCollection from '@/assets/icons/netCollection.svg';
// import carFillWhite from '@/assets/icons/carFillWhite.svg';
// import redLocation from '@/assets/icons/red_location.svg';
// import redFlag from '@/assets/icons/redFlag.svg';
// import messages from '@/assets/icons/messages.svg';
// import dropoff from '@/assets/icons/dropoff.svg';
// import pickedUp from '@/assets/icons/pickedUp.svg';
// import driverArrived from '@/assets/icons/driverArrived.svg';

// import {
//   adjustRoute,
//   completeRoute,
//   settlementQuery,
//   type SettleBody,
// } from '../../apis/ride-routes.api';
// import { ReceiptDialog } from '../../receipt-dialog';
// import { RideTypeChip } from '../../route-cells';
// import { bookingLabel, twoDigits } from '../../utils/route-labels';

// /** "25.50" → 2550, so column totals cannot drift. */
// const cents = (amount: string): number => Math.round(Number(amount) * 100);
// const money = (value: number): string => `$${(value / 100).toFixed(2)}`;

// /**
//  * Complete Ride Details: the rider charges, the driver's payout and the settlement.
//  * Serves TWO states — enroute (editable, settles) and completed (read-only, reports).
//  */
// export function SettlementDetail() {
//   const { routeId } = useParams();
//   const id = Number(routeId);

//   const settlement = useQuery({ ...settlementQuery(id), enabled: Number.isInteger(id) && id > 0 });

//   if (!Number.isInteger(id) || id <= 0) return <NotFound />;
//   if (settlement.isPending) return <Skeleton className="my-6 h-[40rem] w-full" />;
//   if (settlement.isError) {
//     return (
//       <div className="py-10">
//         <ErrorState
//           title="Couldn't load this settlement"
//           error={settlement.error}
//           onRetry={() => void settlement.refetch()}
//         />
//       </div>
//     );
//   }

//   return (
//     <SettlementView
//       key={`${settlement.data.route.id}-${settlement.data.route.state}`}
//       id={id}
//       data={settlement.data}
//     />
//   );
// }

// /* ─────────────── View ─────────────── */

// function SettlementView({ id, data }: { id: number; data: Settlement }) {
//   const [chatOpen, setChatOpen] = useState(false);
//   const navigate = useNavigate();
//   const queryClient = useQueryClient();
//   const { route } = data;

//   const [pay, setPay] = useState(route.driver_pay ?? '');
//   const [waiting, setWaiting] = useState(route.waiting_charge);
//   const [bonus, setBonus] = useState(route.driver_bonus);
//   const [hst, setHst] = useState(route.driver_hst);
//   const [adjusting, setAdjusting] = useState(false);
//   const [receipt, setReceipt] = useState(false);

//   const settle = useMutation({
//     mutationFn: (body: SettleBody) => completeRoute(id, body),
//     onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all }),
//   });

//   const done = route.state === 'completed';
//   const finalToDriver =
//     cents(pay || '0') + cents(waiting || '0') + cents(bonus || '0') + cents(hst || '0');

//   return (
//     <div className="space-y-5">
//       {/* Header + Complete button */}
//       <div className="flex flex-wrap items-start justify-between gap-4">
//         <div>
//           <h1 className="text-[20px] font-bold text-[#1C1C1C]">Complete Ride Details</h1>
//           <p className="text-[14px] font-medium text-[#1C1C1C]">
//             Review the trip, rider charges, driver payout and final settlement.
//           </p>
//         </div>
//         {!done && (
//           <Button
//             variant="outline"
//             disabled={settle.isPending || pay.trim() === ''}
//             onClick={() =>
//               settle.mutate({
//                 driver_pay: pay.trim(),
//                 waiting_charge: waiting.trim() || '0.00',
//                 driver_bonus: bonus.trim() || '0.00',
//                 driver_hst: hst.trim() || '0.00',
//               })
//             }
//             className="h-[30px] w-[130px] rounded-[7px] border border-[#00A431] bg-[#E2FFEB] px-6 text-center text-[12px] font-semibold text-[#00A431] hover:bg-[#E6F9EC]"
//           >
//             {settle.isPending ? 'Settling…' : 'Complete'}
//           </Button>
//         )}
//       </div>

//       {/* Lime summary banner */}
//       <RouteSummaryBanner route={route} />

//       {/* Rider Booking Breakdown */}
//       <section>
//         <h2 className="mb-3 text-[16px] font-semibold text-[#1C1C1C]">Rider Booking Breakdown</h2>
//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[1050px] table-fixed border-separate border-spacing-0 text-left text-[11px]">
//             <colgroup>
//               <col className="w-[50px]" />
//               <col className="w-[100px]" />
//               <col className="w-[90px]" />
//               <col className="w-[140px]" />
//               <col className="w-[140px]" />
//               <col className="w-[70px]" />
//               <col className="w-[70px]" />
//               <col className="w-[90px]" />
//               <col className="w-[120px]" />
//               <col className="w-[70px]" />
//               <col className="w-[70px]" />
//               <col className="w-[90px]" />
//               <col className="w-[90px]" />
//             </colgroup>
//             <thead>
//               <tr>
//                 <th className={TABLE_HEAD}>Sr.No</th>
//                 <th className={TABLE_HEAD}>Rider Details</th>
//                 <th className={TABLE_HEAD}>Booking ID</th>
//                 <th className={TABLE_HEAD}>Source</th>
//                 <th className={TABLE_HEAD}>Destination</th>
//                 <th className={TABLE_HEAD}>Base Fare</th>
//                 <th className={TABLE_HEAD}>Passengers</th>
//                 <th className={TABLE_HEAD}>Ride Category</th>
//                 <th className={TABLE_HEAD}>Ride Type</th>
//                 <th className={TABLE_HEAD}>HST</th>
//                 <th className={TABLE_HEAD}>Total</th>
//                 <th className={TABLE_HEAD}>Drop-off time</th>
//                 <th className={TABLE_HEAD}>Paid Via</th>
//               </tr>
//             </thead>
//             <tbody>
//               {data.bookings.map((booking, i) => (
//                 <tr key={booking.booking_id} className="bg-white">
//                   <td className={cn(TABLE_CELL, 'text-center font-medium text-[12px]')}>{i + 1}.</td>
//                   <td className={cn(TABLE_CELL, 'text-center')}>{booking.rider}</td>
//                   <td className={cn(TABLE_CELL, 'text-center')}>
//                     {bookingLabel(booking.booking_id)}
//                   </td>
//                   <td className={TABLE_CELL}>
//                     <div className="flex text-center">
//                       <span
//                         className="max-w-[80px] text-[10px] leading-snug text-[#1C1C1C]"
//                         title={booking.source}
//                       >
//                         {booking.source}
//                       </span>
//                     </div>
//                   </td>
//                   <td className={TABLE_CELL}>
//                     <div className="flex text-center">
//                       <span
//                         className="max-w-[80px] text-[10px] leading-snug text-[#1C1C1C]"
//                         title={booking.destination}
//                       >
//                         {booking.destination}
//                       </span>
//                     </div>
//                   </td>
//                   <td className={cn(TABLE_CELL, 'text-center')}>${booking.base_fare}</td>
//                   <td className={cn(TABLE_CELL, 'text-center')}>{twoDigits(booking.passengers)}</td>
//                   <td className={cn(TABLE_CELL, 'text-center')}>{booking.category}</td>
//                   <td className={cn(TABLE_CELL, 'text-center')}>
//                     <RideTypeChip name={booking.ride_type} accent={booking.accent} />
//                   </td>
//                   <td className={cn(TABLE_CELL, 'text-center font-semibold')}>${booking.hst}</td>
//                   <td className={cn(TABLE_CELL, 'text-center font-semibold')}>${booking.total}</td>
//                   <td className={cn(TABLE_CELL, 'text-center')}>
//                     {formatInstantTime(booking.dropoff_time) ?? '--'}
//                   </td>
//                   <td className={cn(TABLE_CELL, 'text-center')}>{booking.paid_via ?? '--'}</td>
//                 </tr>
//               ))}
//               {/* Black Totals row */}
//               <tr className="bg-[#1C1C1C] text-white">
//                 <td className={cn(TOTAL_CELL, 'text-left font-bold')} colSpan={5}>
//                   Total
//                 </td>
//                 <td className={cn(TOTAL_CELL, 'text-center')}>${data.rider_base}</td>
//                 <td className={cn(TOTAL_CELL, 'text-center')}>
//                   {twoDigits(data.bookings.reduce((sum, b) => sum + b.passengers, 0))}
//                 </td>
//                 <td className={TOTAL_CELL} colSpan={2} />
//                 <td className={cn(TOTAL_CELL, 'text-center')}>${data.rider_hst}</td>
//                 <td className={cn(TOTAL_CELL, 'text-center')}>${data.rider_total}</td>
//                 <td className={TOTAL_CELL} colSpan={2} />
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </section>

//       {/* 3-column: Stats · Driver · Settlement */}
//       <div className="grid gap-5 xl:grid-cols-[1.7fr_1fr_1.3fr]">
//         {/* Stat cards — 2 × 3 */}
//         <div className="grid grid-cols-2 gap-[15px]">
//           <StatCard
//             value={`$${data.rider_total}`}
//             label="Rider Total"
//             icon={<img src={rideTotal} alt="" />}
//             tone="purple"
//           />
//           <StatCard
//             value={route.driver_pay === null ? '--' : `$${route.driver_pay}`}
//             label="Driver Pay"
//             icon={<img src={driverPay} alt="" />}
//             tone="green"
//           />
//           <StatCard
//             value={`$${data.net_collection}`}
//             label="Net Collection (Admin)"
//             icon={<img src={netCollection} alt="" />}
//             tone="blue"
//           />
//           <StatCard
//             value={`$${route.adjustment}`}
//             label="Adjustment"
//             icon={<img src={adjustment} alt="" />}
//             tone="amber"
//           />
//           <StatCard
//             value={formatInstant(route.first_pickup_at) ?? '--'}
//             label="Scheduled Pickup"
//             icon={<img src={schedulePickup} alt="" />}
//             tone="skyblue"
//           />
//           <StatCard
//             value={
//               formatInstant(
//                 data.bookings.reduce<string | null>(
//                   (latest, b) =>
//                     b.dropoff_time && (latest === null || b.dropoff_time > latest)
//                       ? b.dropoff_time
//                       : latest,
//                   null,
//                 ),
//               ) ?? '--'
//             }
//             label="Actual Completion"
//             icon={<img src={actualCompletion} alt="" />}
//             tone="red"
//           />
//         </div>

//         {/* Driver card */}
//         <DriverInfoCard route={route} />

//         {/* Settlement Summary */}
//         <section>
//           <h2 className="mb-2 mb-[10px] text-[16px] font-semibold text-[#1C1C1C]">
//             Settlement Summary
//           </h2>
//           <table className="w-full border-separate border-spacing-0 text-left text-[12px]">
//             <thead>
//               <tr>
//                 <th className="bg-[#E5E5E5] px-3 py-[6px] text-center text-[12px] font-semibold text-[#1C1C1C]">
//                   Description
//                 </th>
//                 <th className="bg-[#E5E5E5] px-3 py-[6px] text-center text-[12px] font-semibold text-[#1C1C1C]">
//                   Amount
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               <SummaryRow label="Total Amount Collected" value={`$${data.rider_total}`} />
//               <SummaryRow
//                 label="Driver Share"
//                 value={done ? `$${route.driver_pay ?? '0.00'}` : undefined}
//                 editable={!done}
//                 input={pay}
//                 onInput={setPay}
//               />
//               <SummaryRow
//                 label="Waiting Charge"
//                 value={done ? `$${route.waiting_charge}` : undefined}
//                 editable={!done}
//                 input={waiting}
//                 onInput={setWaiting}
//               />
//               <SummaryRow
//                 label="Bonus / Compensation"
//                 value={done ? `$${route.driver_bonus}` : undefined}
//                 editable={!done}
//                 input={bonus}
//                 onInput={setBonus}
//               />
//               <SummaryRow
//                 label="Driver HST"
//                 value={done ? `$${route.driver_hst}` : undefined}
//                 editable={!done}
//                 input={hst}
//                 onInput={setHst}
//               />

//               {/* Lime — Final Paid To Driver */}
//               <tr>
//                 <td className="border-b border-b-[5px] border-b-[#FFFFFF] bg-[#D0FF13] px-3 py-[3px] text-left text-[12px] font-medium text-[#1C1C1C]">
//                   Final Paid To Driver
//                 </td>
//                 <td className="border-b border-b-[5px] border-b-[#FFFFFF] bg-[#D0FF13] px-3 py-[3px] text-right text-[14px] font-semibold text-[#1C1C1C]">
//                   {money(finalToDriver)}
//                 </td>
//               </tr>

//               {/* Black — Net Collection */}
//               <tr>
//                 <td className="bg-[#1C1C1C] px-3 py-[3px] text-left text-[12px] font-medium text-white">
//                   Net Collection (Admin)
//                 </td>
//                 <td className="bg-[#1C1C1C] px-3 py-[3px] text-right text-[14px] font-semibold text-white">
//                   ${data.net_collection}
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </section>
//       </div>

//       {/* Timeline */}
//       <StopTimeline route={route} onOpenChat={() => setChatOpen(true)} />

//       {settle.isError && (
//         <p className="rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
//           {getErrorMessage(settle.error)}
//         </p>
//       )}

//       {/* Footer */}
//       <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5E5] pt-4">
//         <div className="flex items-center gap-2">
//           <Button
//             variant="outline"
//             onClick={() =>
//               void navigate(generatePath(paths.bookingsTab, { tab: done ? 'completed' : 'enroute' }))
//             }
//             className="h-[50px] rounded-[10px] border border-[#1C1C1C] bg-white px-7 text-[16px] font-semibold text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#F7F7F7]"
//           >
//             <ArrowLeft className="size-4" />
//             Back
//           </Button>
//           {done && (
//             <Button
//               onClick={() => setAdjusting(true)}
//               className="h-[50px] rounded-[10px] bg-[#1C1C1C] px-5 text-[16px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#333]"
//             >
//               Post-Ride Adjustment
//             </Button>
//           )}
//         </div>
//         <div className="flex items-center gap-2">
//           <Button
//           disabled
//             onClick={() => setReceipt(true)}
//             className="h-[50px] w-[180px] rounded-[10px] bg-[#1C1C1C] px-5 text-[16px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#333]"
//           >
//             <Download className="size-5" />
//             Admin Receipt
//           </Button>
//           <Button
//           disabled
//             onClick={() => setReceipt(true)}
//             className="h-[50px] w-[180px] rounded-[10px] bg-[#1C1C1C] px-5 text-[16px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#333]"
//           >
//             <Download className="size-5" />
//             Driver Receipt
//           </Button>
//         </div>
//       </div>

//       <AdjustmentDialog
//         routeId={id}
//         open={adjusting}
//         onOpenChange={setAdjusting}
//         current={route.adjustment}
//       />

//       {/* Trip Chat — opens as a bottom sheet, wired to sample messages for now */}
//       <TripChatDialog
//         open={chatOpen}
//         onOpenChange={setChatOpen}
//         rider={{
//           name: data.bookings[0]?.rider ?? 'Rider',
//           image: null,
//         }}
//         driver={{
//           name: route.driver?.name ?? 'Driver',
//           image: route.driver?.image ?? null,
//         }}
//         messages={SAMPLE_TRIP_MESSAGES}
//       />

//       <ReceiptDialog scope="route" id={id} open={receipt} onOpenChange={setReceipt} />
//     </div>
//   );
// }

// /* ─────────────── Lime summary banner ─────────────── */

// function RouteSummaryBanner({ route }: { route: Route }) {
//   return (
//     <div className="flex h-[80px] items-stretch bg-[#D0FF13] p-[10px]">
//       {/* Group ID — dark square, fixed width */}
//       <div className="flex h-[60px] min-w-[150px] shrink-0 flex-col justify-center bg-[#1C1C1C] px-4 text-white">
//         <span className="text-[12px] text-white/70">Group ID</span>
//         <span className="text-[16px] font-semibold leading-tight">{route.group_id}</span>
//       </div>

//       {/* Right side — 3 equal columns with vertical dividers */}
//       <div className="flex flex-1 items-stretch">
//         {/* Source → Destination */}
//         <div className="relative flex flex-1 items-center justify-center gap-6">
//           <div className="flex items-center gap-2.5">
//             <img src={sourceIcon} alt="" className="size-[16px]" />
//             <div>
//               <div className="text-[12px] font-medium text-[#6B6B6B]">Source</div>
//               <div className="text-[16px] font-bold text-[#1C1C1C]">{route.from_city}</div>
//             </div>
//           </div>
//           <span className="text-[22px] text-[#1C1C1C]">→</span>
//           <div className="flex items-center gap-2.5">
//             <img src={destinationIcon} alt="" className="size-[16px]" />
//             <div>
//               <div className="text-[12px] font-medium text-[#6B6B6B]">Destination</div>
//               <div className="text-[16px] font-bold text-[#1C1C1C]">{route.to_city}</div>
//             </div>
//           </div>
//           <span
//             aria-hidden
//             className="absolute right-0 top-[2px] bottom-[2px] w-px bg-[#6B6B6B]/50"
//           />
//         </div>

//         {/* Trip Estimate */}
//         <div className="relative flex items-center justify-center gap-2 px-10">
//           <img src={tripTime} alt="" />
//           <div>
//             <div className="text-[12px] font-medium text-[#6B6B6B]">Trip Estimate</div>
//             <div className="text-[16px] font-bold text-[#1C1C1C]">
//               {route.route_minutes ?? '--'} min | {route.distance_km ?? '--'} km
//             </div>
//           </div>
//           <span
//             aria-hidden
//             className="absolute right-0 top-[2px] bottom-[2px] w-px bg-[#6B6B6B]/50"
//           />
//         </div>

//         {/* Chips */}
//         <div className="flex items-center justify-center gap-2 pl-5">
//           <span className="rounded-[7px] border border-[#6B6B6B] bg-[#EFFF9F] px-6 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
//             {route.category ?? '--'}
//           </span>
//           <span className="rounded-[7px] border border-[#6B6B6B] bg-[#EFFF9F] px-6 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
//             {route.ride_type ?? '--'}
//           </span>
//           {route.passengers !== null && (
//             <span className="rounded-[7px] border border-[#6B6B6B] bg-[#EFFF9F] px-6 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
//               {twoDigits(route.passengers)} Passengers
//             </span>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ─────────────── Driver card ─────────────── */

// function DriverInfoCard({ route }: { route: Route }) {
//   const driver = route.driver;
//   if (!driver) return null;

//   const initials = driver.name
//     .split(/\s+/)
//     .slice(0, 2)
//     .map((w) => w[0]?.toUpperCase())
//     .join('');

//   const vehicle = driver.vehicle_name
//     ? `${driver.vehicle_name}${driver.vehicle_colour ? ` (${driver.vehicle_colour})` : ''}`
//     : '--';

//   const metaParts: string[] = [];
//   if (driver.routes_completed === 0) metaParts.push('New', '1st Ride');
//   else metaParts.push(`${driver.routes_completed} Rides`);
//   if (driver.acceptance_rate !== null) metaParts.push(`${driver.acceptance_rate}% AR`);

//   return (
//     <div className="rounded-[15px] border border-[#E5E5E5] bg-white p-5">
//       <div className="flex items-start gap-[8px]">
//         <div className="size-[65px] shrink-0 overflow-hidden rounded-[10px] bg-[#E5E5E5]">
//           {driver.image ? (
//             // <img src={driver.image} alt={driver.name} className="h-full w-full object-cover" />
//             <img  src={storageUrl(driver.image)}/>
//           ) : (
//             <div className="grid h-full place-items-center text-[20px] font-bold text-[#6B6B6B]">
//               {initials}
//             </div>
//           )}
//         </div>
//         <div className="min-w-0 flex-1">
//           <span className="inline-block rounded-[5px] bg-[#353535] px-4 py-[5px] text-[10px] font-medium text-white">
//             ID: {driver.unique_id ?? '--'}
//           </span>
//           <p className="mt-1 text-[16px] font-bold leading-tight text-[#1C1C1C]">{driver.name}</p>
//           <p className="text-[12px] font-medium text-[#1C1C1C]">{metaParts.join(' · ')}</p>
//         </div>
//       </div>

//       <div className="mt-5 flex h-[35px] w-[160px] items-center justify-center gap-[6px] rounded-[5px] bg-[#1C1C1C] px-3 py-2 text-white">
//         <img src={carFillWhite} alt="" />
//         <span className="text-[16px] font-bold">{driver.vehicle_no ?? '--'}</span>
//       </div>
//       <p className="mt-2 text-[14px] font-semibold text-[#1C1C1C]">{vehicle}</p>
//     </div>
//   );
// }

// /* ─────────────── Stat card ─────────────── */

// const STAT_TONE: Record<string, { bg: string; fg: string }> = {
//   purple: { bg: 'bg-[#FAF5FF]', fg: 'text-[#A855F7]' },
//   green: { bg: 'bg-[#E2FFEB]', fg: 'text-[#00A431]' },
//   blue: { bg: 'bg-[#EFF6FF]', fg: 'text-[#3B82F6]' },
//   amber: { bg: 'bg-[#FBF4E1]', fg: 'text-[#FFB500]' },
//   red: { bg: 'bg-[#FFECEB]', fg: 'text-[#DD4132]' },
//   skyblue: { bg: 'bg-[#E5FCFF]', fg: 'text-[#65C6E9]' },
// };

// function StatCard({
//   value,
//   label,
//   icon,
//   tone,
// }: {
//   value: string;
//   label: string;
//   icon: React.ReactNode;
//   tone: keyof typeof STAT_TONE;
// }) {
//   const t = STAT_TONE[tone];

//   return (
//     <div className="flex h-[80px] w-[250px] items-center justify-between gap-3 rounded-[10px] border-[0.5px] border-[#E5E5E5] bg-white px-[15px]">
//       <div className="min-w-0">
//         <div className="truncate text-[20px] font-bold leading-tight text-[#1C1C1C]">{value}</div>
//         <div className="mt-0.5 text-[14px] font-medium leading-tight text-[#1C1C1C]">{label}</div>
//       </div>
//       <span
//         className={cn(
//           `grid size-[40px] shrink-0 place-items-center rounded-[10px] border ${t?.bg} ${t?.fg}`,
//         )}
//         style={{ borderColor: 'currentColor' }}
//       >
//         {icon}
//       </span>
//     </div>
//   );
// }

// /* ─────────────── Timeline ─────────────── */

// function StopTimeline({ route, onOpenChat }: { route: Route; onOpenChat: () => void }) {
//   const ordered = [
//     ...route.stops.filter((s) => s.kind === 'pickup'),
//     ...route.stops.filter((s) => s.kind === 'dropoff'),
//   ];
//   if (ordered.length === 0) return null;

//   const dropoffs = ordered.filter((s) => s.kind === 'dropoff');

//   const COL = 176;
//   const CIRCLE = 34;

//   return (
//     <section className="overflow-x-auto rounded-[15px] border border-[#E5E5E5] bg-white px-5 py-5">
//       <ol className="relative flex min-w-max items-start">
//         {/* Continuous lime line behind the circles */}
//         <span
//           aria-hidden
//           className="pointer-events-none absolute left-[8%] right-[8%] top-[calc(34px/2-2px)] h-[6px] bg-[#D0FF13]"
//         />

//         {ordered.map((stop) => {
//           const done = stop.completed_at !== null;
//           const last = stop.kind === 'dropoff' && stop === dropoffs[dropoffs.length - 1];
//           const isPickup = stop.kind === 'pickup';

//           return (
//             <li
//               key={stop.id}
//               className="relative flex shrink-0 flex-col items-center"
//               style={{ width: `${COL}px` }}
//             >
//               <span
//                 className={cn(
//                   'relative z-10 grid size-[34px] shrink-0 place-items-center rounded-full border-[3px] bg-white',
//                   done
//                     ? isPickup
//                       ? 'border-[#D0FF13]'
//                       : 'border-[#D0FF13]'
//                     : 'border-[#E5E5E5]',
//                 )}
//               >
//                 <div
//                   className={cn(
//                     'flex size-[20px] items-center justify-center rounded-full',
//                     done
//                       ? isPickup
//                         ? 'border-[#D0FF13] bg-[#00A431] text-white'
//                         : 'border-[#D0FF13] text-white'
//                       : 'border-[#E5E5E5] bg-white text-[#9B9B9B]',
//                   )}
//                 >
//                   {done && isPickup ? (
//                     <Check className="size-[13px]" strokeWidth={3} />
//                   ) : (
//                     <img src={redLocation} alt="" />
//                   )}
//                 </div>
//               </span>

//               {/* Card with upward pointer triangle */}
//               <div className="relative mt-[14px] w-[calc(100%-25px)] rounded-[10px] border border-[#E5E5E5] bg-white px-2 py-2">
//                 <span
//                   aria-hidden
//                   className="absolute left-1/2 top-[-8px] size-[14px] -translate-x-1/2 rotate-45 border-l border-t border-[#E5E5E5] bg-white"
//                 />

//                 <p
//                   className="relative text-[12px] font-semibold leading-snug text-[#1C1C1C]"
//                   title={stop.address}
//                 >
//                   {stop.address}
//                 </p>
//                 <div className="mt-2 space-y-1">
//                   {isPickup && (
//                     <TimeChip
//                       tone="bg-[#E8F1FF] text-[#3B82F6]"
//                       label="Driver arrived"
//                       at={stop.arrived_at}
//                     />
//                   )}
//                   <TimeChip
//                     tone={isPickup ? 'bg-[#E2FFEB] text-[#00A431]' : 'bg-[#F7F7F7] text-[#DD4132]'}
//                     label={isPickup ? 'Picked up' : last ? 'Final Drop-off' : 'Drop-off'}
//                     at={stop.completed_at}
//                   />
//                 </div>
//               </div>

//               {/* Trip Chat — pickups only */}
//               {isPickup && (
//                 <button
//                   type="button"
//                   onClick={onOpenChat}
//                   className="mt-2 inline-flex h-[30px] w-[calc(100%-24px)] items-center justify-center gap-1.5 rounded-[7px] bg-[#D0FF13] text-[12px] font-semibold text-[#1C1C1C] shadow-[1.5px_1.5px_7.5px_0px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#C4E80E]"
//                 >
//                   <img src={messages} className="brightness-0" alt="" />
//                   Trip Chat
//                 </button>
//               )}
//             </li>
//           );
//         })}

//         {/* Final flag circle */}
//         <li
//           className="relative ml-10 flex shrink-0 flex-col items-center"
//           style={{ width: `${CIRCLE}px` }}
//         >
//           <span
//             className={cn(
//               'relative z-10 grid size-[34px] place-items-center rounded-full border-[3px]',
//               route.all_delivered
//                 ? 'border-[#D0FF13] bg-white'
//                 : 'border-[#E5E5E5] bg-white',
//             )}
//           >
//             <img src={redFlag} className="size-[15px]" alt="" />
//           </span>
//         </li>
//       </ol>
//     </section>
//   );
// }

// function TimeChip({ tone, label, at }: { tone: string; label: string; at: string | null }) {
//   const icon =
//     label === 'Driver arrived' ? driverArrived : label === 'Picked up' ? pickedUp : dropoff;

//   return (
//     <div
//       className={cn(
//         'flex items-center gap-1.5 rounded-[6px] px-2 py-[2px] text-[10px] font-semibold',
//         tone,
//       )}
//     >
//       <img src={icon} className="size-[14px] shrink-0" alt="" />
//       <div className="min-w-0">
//         <p className="truncate text-[10px] font-medium">{label}</p>
//         <span className="ml-auto text-[10px] font-semibold text-[#1C1C1C]">
//           {formatInstantTime(at) ?? '--'}
//         </span>
//       </div>
//     </div>
//   );
// }

// /* ─────────────── Summary row ─────────────── */

// function SummaryRow({
//   label,
//   value,
//   editable = false,
//   input,
//   onInput,
// }: {
//   label: string;
//   value?: string;
//   editable?: boolean;
//   input?: string;
//   onInput?: (value: string) => void;
// }) {
//   return (
//     <tr className="border-b border-dashed border-[#E5E5E5] bg-white">
//       <td className="border-b border-b-[#E5E5E5] border-dashed px-3 py-[5px] text-center text-[12px] text-[#1C1C1C]">
//         {label}
//       </td>
//       <td className="border-b border-b-[#E5E5E5] border-dashed px-3 py-[5px] text-center text-[14px] font-semibold text-[#1C1C1C]">
//         <div className="border-l border-l-[#E5E5E5]">
//           {editable ? (
//             <Input
//               inputMode="decimal"
//               className="mx-auto h-7 w-20 text-center text-[12px]"
//               placeholder="0.00"
//               value={input ?? ''}
//               onChange={(e) => onInput?.(e.target.value)}
//             />
//           ) : (
//             value
//           )}
//         </div>
//       </td>
//     </tr>
//   );
// }

// /* ─────────────── Adjustment dialog ─────────────── */

// function AdjustmentDialog({
//   routeId,
//   open,
//   onOpenChange,
//   current,
// }: {
//   routeId: number;
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   current: string;
// }) {
//   const queryClient = useQueryClient();
//   const [amount, setAmount] = useState('');
//   const [reason, setReason] = useState('');

//   const adjust = useMutation({
//     mutationFn: () => adjustRoute(routeId, { amount: amount.trim(), ...(reason ? { reason } : {}) }),
//     onSuccess: async () => {
//       await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
//       setAmount('');
//       setReason('');
//       onOpenChange(false);
//     },
//   });

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="w-[min(94vw,440px)] p-6">
//         <DialogHeader>
//           <DialogTitle>Post-Ride Adjustment</DialogTitle>
//           <DialogDescription>
//             A signed correction beside the settlement. The ride stays completed and the original
//             figures stay as they were. Current adjustment: ${current}.
//           </DialogDescription>
//         </DialogHeader>
//         <div className="space-y-3 pt-2">
//           <div className="space-y-1">
//             <Label htmlFor="adjust-amount">Amount</Label>
//             <Input
//               id="adjust-amount"
//               inputMode="decimal"
//               placeholder="-5.00 to take back, 5.00 to pay more"
//               value={amount}
//               onChange={(e) => setAmount(e.target.value)}
//             />
//           </div>
//           <div className="space-y-1">
//             <Label htmlFor="adjust-reason">Reason</Label>
//             <Input
//               id="adjust-reason"
//               placeholder="Why the figure moved"
//               value={reason}
//               onChange={(e) => setReason(e.target.value)}
//             />
//           </div>
//           {adjust.isError && (
//             <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
//               {getErrorMessage(adjust.error)}
//             </p>
//           )}
//           <Button
//             variant="accent"
//             className="w-full"
//             disabled={adjust.isPending || amount.trim() === ''}
//             onClick={() => adjust.mutate()}
//           >
//             {adjust.isPending ? 'Saving…' : 'Save adjustment'}
//           </Button>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// /* ─────────────── Table chrome helpers ─────────────── */

// const TABLE_HEAD =
//   'bg-[#E5E5E5] px-3 py-[8px] text-center text-[10px] font-semibold text-[#1C1C1C] whitespace-nowrap first:rounded-l-[6px] last:rounded-r-[6px]';

// const TABLE_CELL =
//   'h-[35px] border-t-[5px] border-t-[#F9FAF4] border-b border-b-[#E5E5E5] bg-white px-3 align-middle text-[10px] font-medium text-[#1C1C1C]';

// const TOTAL_CELL =
//   'h-[30px] border-t-[5px] border-t-[#F9FAF4] px-3 align-middle text-[10px] font-semibold';

// src/components/bookings/components/complete-details/settlement-detail.tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Check, Download } from 'lucide-react';
import { useState } from 'react';
import { generatePath, useNavigate, useParams } from 'react-router';

import { getErrorMessage } from '@/apis/client';
import { ErrorState } from '@/components/common/feedback/error-state';
import { NotFound } from '@/components/common/feedback/not-found';
import { Button } from '@/components/common/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { Input } from '@/components/common/ui/input';
import { Label } from '@/components/common/ui/label';
import { Skeleton } from '@/components/common/ui/skeleton';
import { paths } from '@/config/paths';
import { queryKeys } from '@/config/query-keys';
import type { Route, Settlement } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import {  formatInstantTime } from '@/utils/date-time';
import { storageUrl } from '@/utils/storage-url';

import { TripChatDialog } from './trip-chat-dialog'; 


import sourceIcon from '@/assets/icons/green_location.svg';
import destinationIcon from '@/assets/icons/red_location.svg';
import tripTime from '@/assets/icons/tripTime.svg';
import adjustment from '@/assets/icons/adjusment.svg';
// import schedulePickup from '@/assets/icons/schedulePickup.svg';
import actualCompletion from '@/assets/icons/actualCompletion.svg';
import rideTotal from '@/assets/icons/rideTotal.svg';
import driverPay from '@/assets/icons/driverPay.svg';
import netCollection from '@/assets/icons/netCollection.svg';
import carFillWhite from '@/assets/icons/carFillWhite.svg';
import redLocation from '@/assets/icons/red_location.svg';
import redFlag from '@/assets/icons/redFlag.svg';
import messages from '@/assets/icons/messages.svg';
import dropoff from '@/assets/icons/dropoff.svg';
import pickedUp from '@/assets/icons/pickedUp.svg';
import driverArrived from '@/assets/icons/driverArrived.svg';

import {
  adjustRoute,
  completeRoute,
  settlementQuery,
  type SettleBody,
} from '../../apis/ride-routes.api';
import { ReceiptDialog } from '../../receipt-dialog';
import { bookingLabel, twoDigits } from '../../utils/route-labels';


function parseRawDateTime(isoStr: string | null | undefined) {
  if (!isoStr) return { date: '--', time: '--' };
  const [datePart, timePart] = isoStr.split('T');
  if (!datePart || !timePart) return { date: isoStr, time: '--' };
  
  const [ month, day] = datePart.split('-');
  const [hourStr, minuteStr] = timePart.split(':');
  
  let hours = Number(hourStr);
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthName = months[Number(month) - 1];
  
  return {
    date: `${Number(day)} ${monthName}`, // "5 Oct" (Year removed, leading zero removed)
    time: `${hours.toString().padStart(2, '0')}:${minuteStr} ${ampm}` // "03:00 PM" (Padding added)
  };
}

/** "25.50" → 2550, so column totals cannot drift. */
const cents = (amount: string): number => Math.round(Number(amount) * 100);
const money = (value: number): string => `$${(value / 100).toFixed(2)}`;

/**
 * Complete Ride Details: the rider charges, the driver's payout and the settlement.
 * Serves TWO states — enroute (editable, settles) and completed (read-only, reports).
 */
export function SettlementDetail() {
  const { routeId } = useParams();
  const id = Number(routeId);

  const settlement = useQuery({ ...settlementQuery(id), enabled: Number.isInteger(id) && id > 0 });

  if (!Number.isInteger(id) || id <= 0)   return <NotFound />;
  if (settlement.isPending) return <Skeleton className="my-6 h-[40rem] w-full" />;
  if (settlement.isError) {
    return (
      <div className="py-10">
        <ErrorState
          title="Couldn't load this settlement"
          error={settlement.error}
          onRetry={() => void settlement.refetch()}
        />
      </div>
    );
  }

  return (
    <SettlementView
      key={`${settlement.data.route.id}-${settlement.data.route.state}`}
      id={id}
      data={settlement.data}
    />
  );
}

/* ─────────────── View ─────────────── */

function SettlementView({ id, data }: { id: number; data: Settlement }) {

  const [chatBookingId, setChatBookingId] = useState<number | null>(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { route } = data;

  const [pay, setPay] = useState(route.driver_pay ?? '');
  const [waiting, setWaiting] = useState(route.waiting_charge);
  const [bonus, setBonus] = useState(route.driver_bonus);
  const [hst, setHst] = useState(route.driver_hst);
  const [adjusting, setAdjusting] = useState(false);
  const [receipt, setReceipt] = useState(false);

  const settle = useMutation({
    mutationFn: (body: SettleBody) => completeRoute(id, body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all }),
  });

  const done = route.state === 'completed';
  const finalToDriver =
    cents(pay || '0') + cents(waiting || '0') + cents(bonus || '0') + cents(hst || '0');

  return (
    <div className="space-y-5">
      {/* Header + Complete button */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-bold text-[#1C1C1C]">Complete Ride Details</h1>
          <p className="text-[14px] font-medium text-[#1C1C1C]">
            Review the trip, rider charges, driver payout and final settlement.
          </p>
        </div>
        {!done && (
          <Button
            variant="outline"
            disabled={settle.isPending || pay.trim() === ''}
            onClick={() =>
              settle.mutate({
                driver_pay: pay.trim(),
                waiting_charge: waiting.trim() || '0.00',
                driver_bonus: bonus.trim() || '0.00',
                driver_hst: hst.trim() || '0.00',
              })
            }
            className="h-[30px] w-[130px] rounded-[7px] border border-[#00A431] bg-[#E2FFEB] px-6 text-center text-[12px] font-semibold text-[#00A431] hover:bg-[#E6F9EC]"
          >
            {settle.isPending ? 'Settling…' : 'Complete'}
          </Button>
        )}
      </div>

      {/* Lime summary banner */}
      <RouteSummaryBanner route={route} />

      {/* Rider Booking Breakdown */}
      <section>
        <h2 className="mb-3 text-[16px] font-semibold text-[#1C1C1C]">Rider Booking Breakdown</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] table-fixed border-separate border-spacing-0 text-left text-[11px]">
            <colgroup>
              <col className="w-[50px]" />
              <col className="w-[100px]" />
              <col className="w-[90px]" />
              <col className="w-[140px]" />
              <col className="w-[140px]" />
              <col className="w-[70px]" />
              <col className="w-[70px]" />
              <col className="w-[90px]" />
              <col className="w-[120px]" />
              <col className="w-[70px]" />
              <col className="w-[70px]" />
              <col className="w-[90px]" />
              <col className="w-[90px]" />
            </colgroup>
            <thead>
              <tr>
                <th className={TABLE_HEAD}>Sr.No</th>
                <th className={TABLE_HEAD}>Rider Details</th>
                <th className={TABLE_HEAD}>Booking ID</th>
                <th className={TABLE_HEAD}>Source</th>
                <th className={TABLE_HEAD}>Destination</th>
                <th className={TABLE_HEAD}>Base Fare</th>
                <th className={TABLE_HEAD}>Passengers</th>
                <th className={TABLE_HEAD}>Ride Category</th>
                <th className={TABLE_HEAD}>Ride Type</th>
                <th className={TABLE_HEAD}>HST</th>
                <th className={TABLE_HEAD}>Total</th>
                <th className={TABLE_HEAD}>Drop-off time</th>
                <th className={TABLE_HEAD}>Paid Via</th>
              </tr>
            </thead>
            <tbody>
              {data.bookings.map((booking, i) => (
                <tr key={booking.booking_id} className="bg-white">
                  <td className={cn(TABLE_CELL, 'text-center font-medium text-[12px]')}>{i + 1}.</td>
                  <td className={cn(TABLE_CELL, 'text-center')}>{booking.rider}</td>
                  <td className={cn(TABLE_CELL, 'text-center')}>
                    {bookingLabel(booking.booking_id)}
                  </td>
                  <td className={TABLE_CELL}>
                    <div className="flex text-center">
                      <span
                        className="max-w-[80px] text-[10px] leading-snug text-[#1C1C1C]"
                        title={booking.source}
                      >
                        {booking.source}
                      </span>
                    </div>
                  </td>
                  <td className={TABLE_CELL}>
                    <div className="flex text-center">
                      <span
                        className="max-w-[80px] text-[10px] leading-snug text-[#1C1C1C]"
                        title={booking.destination}
                      >
                        {booking.destination}
                      </span>
                    </div>
                  </td>
                  <td className={cn(TABLE_CELL, 'text-center')}>${booking.base_fare}</td>
                  <td className={cn(TABLE_CELL, 'text-center')}>{twoDigits(booking.passengers)}</td>
                  <td className={cn(TABLE_CELL, 'text-center')}>{booking.category}</td>
                                   <td className={cn(TABLE_CELL, 'text-center')}>
                    <span
                      className="inline-block whitespace-nowrap rounded-[5px] px-2.5 py-1 text-[10px] font-medium leading-[14px]"
                      style={{
                        backgroundColor: booking.accent ?? '#F7F7F7',
                        color: booking.ride_type.includes('Saver') ? '#FFB500' : 
                               booking.ride_type.includes('Premium') ? '#8B57ED' : 
                               booking.ride_type.includes('Personal Express') ? '#3B82F6' : 
                               booking.ride_type.includes('Personal Saver') ? '#00A431' : '#1C1C1C'
                      }}
                    >
                      {booking.ride_type}
                    </span>
                  </td>
                  <td className={cn(TABLE_CELL, 'text-center font-semibold')}>${booking.hst}</td>
                  <td className={cn(TABLE_CELL, 'text-center font-semibold')}>${booking.total}</td>
                  <td className={cn(TABLE_CELL, 'text-center')}>
  {booking.dropoff_time ? parseRawDateTime(booking.dropoff_time).time : '--'}
</td>
                  <td className={cn(TABLE_CELL, 'text-center')}>{booking.paid_via ?? '--'}</td>
                </tr>
              ))}
              {/* Black Totals row */}
              <tr className="bg-[#1C1C1C] text-white">
                <td className={cn(TOTAL_CELL, 'text-left font-bold')} colSpan={5}>
                  Total
                </td>
                <td className={cn(TOTAL_CELL, 'text-center')}>${data.rider_base}</td>
                <td className={cn(TOTAL_CELL, 'text-center')}>
                  {twoDigits(data.bookings.reduce((sum, b) => sum + b.passengers, 0))}
                </td>
                <td className={TOTAL_CELL} colSpan={2} />
                <td className={cn(TOTAL_CELL, 'text-center')}>${data.rider_hst}</td>
                <td className={cn(TOTAL_CELL, 'text-center')}>${data.rider_total}</td>
                <td className={TOTAL_CELL} colSpan={2} />
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 3-column: Stats · Driver · Settlement */}
      <div className="grid gap-5 xl:grid-cols-[1.7fr_1fr_1.3fr]">
        {/* Stat cards — 2 × 3 */}
        <div className="grid grid-cols-2 gap-[15px]">
          <StatCard
            value={`$${data.rider_total}`}
            label="Rider Total"
            icon={<img src={rideTotal} alt="" />}
            tone="purple"
          />
          <StatCard
            value={route.driver_pay === null ? '--' : `$${route.driver_pay}`}
            label="Driver Pay"
            icon={<img src={driverPay} alt="" />}
            tone="green"
          />
          <StatCard
            value={`$${data.net_collection}`}
            label="Net Collection (Admin)"
            icon={<img src={netCollection} alt="" />}
            tone="blue"
          />
          <StatCard
            value={`$${route.adjustment}`}
            label="Adjustment"
            icon={<img src={adjustment} alt="" />}
            tone="amber"
          />
        <StatCard
  value={(() => {
    const latest = data.bookings.reduce<string | null>(
      (latest, b) => b.dropoff_time && (latest === null || b.dropoff_time > latest) ? b.dropoff_time : latest,
      null,
    );
    if (!latest) return '--';
    const parsed = parseRawDateTime(latest);
    return `${parsed.date} | ${parsed.time}`;
  })()}
  label="Actual Completion"
  icon={<img src={actualCompletion} alt="" />}
  tone="red"
/>
        <StatCard
  value={(() => {
    const latest = data.bookings.reduce<string | null>(
      (latest, b) => b.dropoff_time && (latest === null || b.dropoff_time > latest) ? b.dropoff_time : latest,
      null,
    );
    if (!latest) return '--';
    const parsed = parseRawDateTime(latest);
    return `${parsed.date}, ${parsed.time}`;
  })()}
  label="Actual Completion"
            icon={<img src={actualCompletion} alt="" />}
            tone="red"
          />
        </div>

        {/* Driver card */}
        <DriverInfoCard route={route} />

        {/* Settlement Summary */}
        <section>
          <h2 className="mb-2 mb-[10px] text-[16px] font-semibold text-[#1C1C1C]">
            Settlement Summary
          </h2>
          <table className="w-full border-separate border-spacing-0 text-left text-[12px]">
            <thead>
              <tr>
                <th className="bg-[#E5E5E5] px-3 py-[6px] text-center text-[12px] font-semibold text-[#1C1C1C]">
                  Description
                </th>
                <th className="bg-[#E5E5E5] px-3 py-[6px] text-center text-[12px] font-semibold text-[#1C1C1C]">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              <SummaryRow label="Total Amount Collected" value={`$${data.rider_total}`} />
              <SummaryRow
                label="Driver Share"
                value={done ? `$${route.driver_pay ?? '0.00'}` : undefined}
                editable={!done}
                input={pay}
                onInput={setPay}
              />
              <SummaryRow
                label="Waiting Charge"
                value={done ? `$${route.waiting_charge}` : undefined}
                editable={!done}
                input={waiting}
                onInput={setWaiting}
              />
              <SummaryRow
                label="Bonus / Compensation"
                value={done ? `$${route.driver_bonus}` : undefined}
                editable={!done}
                input={bonus}
                onInput={setBonus}
              />
              <SummaryRow
                label="Driver HST"
                value={done ? `$${route.driver_hst}` : undefined}
                editable={!done}
                input={hst}
                onInput={setHst}
              />

              {/* Lime — Final Paid To Driver */}
              <tr>
                <td className="border-b border-b-[5px] border-b-[#FFFFFF] bg-[#D0FF13] px-3 py-[3px] text-left text-[12px] font-medium text-[#1C1C1C]">
                  Final Paid To Driver
                </td>
                <td className="border-b border-b-[5px] border-b-[#FFFFFF] bg-[#D0FF13] px-3 py-[3px] text-right text-[14px] font-semibold text-[#1C1C1C]">
                  {money(finalToDriver)}
                </td>
              </tr>

              {/* Black — Net Collection */}
              <tr>
                <td className="bg-[#1C1C1C] px-3 py-[3px] text-left text-[12px] font-medium text-white">
                  Net Collection (Admin)
                </td>
                <td className="bg-[#1C1C1C] px-3 py-[3px] text-right text-[14px] font-semibold text-white">
                  ${data.net_collection}
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>

    <StopTimeline route={route} onOpenChat={(bookingId) => setChatBookingId(bookingId)} />


      {settle.isError && (
        <p className="rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
          {getErrorMessage(settle.error)}
        </p>
      )}

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5E5] pt-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() =>
              void navigate(generatePath(paths.bookingsTab, { tab: done ? 'completed' : 'enroute' }))
            }
            className="h-[50px] rounded-[10px] border border-[#1C1C1C] bg-white px-7 text-[16px] font-semibold text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#F7F7F7]"
          >
            <ArrowLeft className="size-4" />
            Back
          </Button>
          {done && (
            <Button
              onClick={() => setAdjusting(true)}
              className="h-[50px] rounded-[10px] bg-[#1C1C1C] px-5 text-[16px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#333]"
            >
              Post-Ride Adjustment
            </Button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
          disabled
            onClick={() => setReceipt(true)}
            className="h-[50px] w-[180px] rounded-[10px] bg-[#1C1C1C] px-5 text-[16px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#333]"
          >
            <Download className="size-5" />
            Admin Receipt
          </Button>
          <Button
          disabled
            onClick={() => setReceipt(true)}
            className="h-[50px] w-[180px] rounded-[10px] bg-[#1C1C1C] px-5 text-[16px] font-semibold text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#333]"
          >
            <Download className="size-5" />
            Driver Receipt
          </Button>
        </div>
      </div>

      <AdjustmentDialog
        routeId={id}
        open={adjusting}
        onOpenChange={setAdjusting}
        current={route.adjustment}
      />

      {/* Trip Chat — opens as a bottom sheet, wired to sample messages for now */}
       <TripChatDialog
        open={chatBookingId !== null}
        onOpenChange={(open) => !open && setChatBookingId(null)}
        bookingId={chatBookingId}
        rider={{
          name: data.bookings.find((b) => b.booking_id === chatBookingId)?.rider ?? 'Rider',
          image: null,
        }}
        driver={{
          name: route.driver?.name ?? 'Driver',
          image: route.driver?.image ?? null,
        }}
      />

      <ReceiptDialog scope="route" id={id} open={receipt} onOpenChange={setReceipt} />
    </div>
  );
}

/* ─────────────── Lime summary banner ─────────────── */

function RouteSummaryBanner({ route }: { route: Route }) {
  return (
    <div className="flex h-[80px] items-stretch bg-[#D0FF13] p-[10px]">
      {/* Group ID — dark square, fixed width */}
      <div className="flex h-[60px] min-w-[150px] shrink-0 flex-col justify-center bg-[#1C1C1C] px-4 text-white">
        <span className="text-[12px] text-white/70">Group ID</span>
        <span className="text-[16px] font-semibold leading-tight">{route.group_id}</span>
      </div>

      {/* Right side — 3 equal columns with vertical dividers */}
      <div className="flex flex-1 items-stretch">
        {/* Source → Destination */}
        <div className="relative flex flex-1 items-center justify-center gap-6">
          <div className="flex items-center gap-2.5">
            <img src={sourceIcon} alt="" className="size-[16px]" />
            <div>
              <div className="text-[12px] font-medium text-[#6B6B6B]">Source</div>
              <div className="text-[16px] font-bold text-[#1C1C1C]">{route.from_city}</div>
            </div>
          </div>
          <span className="text-[22px] text-[#1C1C1C]">→</span>
          <div className="flex items-center gap-2.5">
            <img src={destinationIcon} alt="" className="size-[16px]" />
            <div>
              <div className="text-[12px] font-medium text-[#6B6B6B]">Destination</div>
              <div className="text-[16px] font-bold text-[#1C1C1C]">{route.to_city}</div>
            </div>
          </div>
          <span
            aria-hidden
            className="absolute right-0 top-[2px] bottom-[2px] w-px bg-[#6B6B6B]/50"
          />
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
        <div className="flex items-center justify-center gap-2 pl-5">
          <span className="rounded-[7px] border border-[#6B6B6B] bg-[#EFFF9F] px-6 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
            {route.category ?? '--'}
          </span>
          <span className="rounded-[7px] border border-[#6B6B6B] bg-[#EFFF9F] px-6 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
            {route.ride_type ?? '--'}
          </span>
          {route.passengers !== null && (
            <span className="rounded-[7px] border border-[#6B6B6B] bg-[#EFFF9F] px-6 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
              {twoDigits(route.passengers)} Passengers
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────── Driver card ─────────────── */

function DriverInfoCard({ route }: { route: Route }) {
  const driver = route.driver;
  if (!driver) return null;

  const initials = driver.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const vehicle = driver.vehicle_name
    ? `${driver.vehicle_name}${driver.vehicle_colour ? ` (${driver.vehicle_colour})` : ''}`
    : '--';

  const metaParts: string[] = [];
  if (driver.routes_completed === 0) metaParts.push('New', '1st Ride');
  else metaParts.push(`${driver.routes_completed} Rides`);
  if (driver.acceptance_rate !== null) metaParts.push(`${driver.acceptance_rate}% AR`);

  return (
    <div className="rounded-[15px] border border-[#E5E5E5] bg-white p-5">
      <div className="flex items-start gap-[8px]">
        <div className="size-[65px] shrink-0 overflow-hidden rounded-[10px] bg-[#E5E5E5]">
          {driver.image ? (
            // <img src={driver.image} alt={driver.name} className="h-full w-full object-cover" />
            <img  src={storageUrl(driver.image)}/>
          ) : (
            <div className="grid h-full place-items-center text-[20px] font-bold text-[#6B6B6B]">
              {initials}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <span className="inline-block rounded-[5px] bg-[#353535] px-4 py-[5px] text-[10px] font-medium text-white">
            ID: {driver.unique_id ?? '--'}
          </span>
          <p className="mt-1 text-[16px] font-bold leading-tight text-[#1C1C1C]">{driver.name}</p>
          <p className="text-[12px] font-medium text-[#1C1C1C]">{metaParts.join(' · ')}</p>
        </div>
      </div>

      <div className="mt-5 flex h-[35px] w-[160px] items-center justify-center gap-[6px] rounded-[5px] bg-[#1C1C1C] px-3 py-2 text-white">
        <img src={carFillWhite} alt="" />
        <span className="text-[16px] font-bold">{driver.vehicle_no ?? '--'}</span>
      </div>
      <p className="mt-2 text-[14px] font-semibold text-[#1C1C1C]">{vehicle}</p>
    </div>
  );
}

/* ─────────────── Stat card ─────────────── */

const STAT_TONE: Record<string, { bg: string; fg: string }> = {
  purple: { bg: 'bg-[#FAF5FF]', fg: 'text-[#A855F7]' },
  green: { bg: 'bg-[#E2FFEB]', fg: 'text-[#00A431]' },
  blue: { bg: 'bg-[#EFF6FF]', fg: 'text-[#3B82F6]' },
  amber: { bg: 'bg-[#FBF4E1]', fg: 'text-[#FFB500]' },
  red: { bg: 'bg-[#FFECEB]', fg: 'text-[#DD4132]' },
  skyblue: { bg: 'bg-[#E5FCFF]', fg: 'text-[#65C6E9]' },
};

function StatCard({
  value,
  label,
  icon,
  tone,
}: {
  value: string;
  label: string;
  icon: React.ReactNode;
  tone: keyof typeof STAT_TONE;
}) {
  const t = STAT_TONE[tone];

  return (
    <div className="flex h-[80px] w-[250px] items-center justify-between gap-3 rounded-[10px] border-[0.5px] border-[#E5E5E5] bg-white px-[15px]">
      <div className="min-w-0">
        <div className="truncate text-[20px] font-bold leading-tight text-[#1C1C1C]">{value}</div>
        <div className="mt-0.5 text-[14px] font-medium leading-tight text-[#1C1C1C]">{label}</div>
      </div>
      <span
        className={cn(
          `grid size-[40px] shrink-0 place-items-center rounded-[10px] border ${t?.bg} ${t?.fg}`,
        )}
        style={{ borderColor: 'currentColor' }}
      >
        {icon}
      </span>
    </div>
  );
}

/* ─────────────── Timeline ─────────────── */

function StopTimeline({ route, onOpenChat }: { route: Route; onOpenChat: (bookingId: number) => void }) {
  const ordered = [
    ...route.stops
      .filter((s) => s.kind === 'pickup')
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0)), 
    ...route.stops
      .filter((s) => s.kind === 'dropoff')
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0)), 
  ];
  if (ordered.length === 0) return null;

  const dropoffs = ordered.filter((s) => s.kind === 'dropoff');

  const COL = 176;
  const CIRCLE = 34;

  return (
    <section className="overflow-x-auto rounded-[15px] border border-[#E5E5E5] bg-white px-5 py-5">
    <ol className="relative flex w-full min-w-max items-start justify-between">
        {/* Continuous lime line behind the circles */}
       <span
  aria-hidden
  className="pointer-events-none absolute top-[calc(34px/2-2px)] h-[6px] bg-[#D0FF13]"
  style={{ left: COL / 2, right: CIRCLE / 2 }}
/>

        {ordered.map((stop) => {
          const done = stop.completed_at !== null;
          const last = stop.kind === 'dropoff' && stop === dropoffs[dropoffs.length - 1];
          const isPickup = stop.kind === 'pickup';

          return (
            <li
              key={stop.id}
              className="relative flex shrink-0 flex-col items-center"
              style={{ width: `${COL}px` }}
            >
              <span
                className={cn(
                  'relative z-10 grid size-[34px] shrink-0 place-items-center rounded-full border-[3px] bg-white',
                  done
                    ? isPickup
                      ? 'border-[#D0FF13]'
                      : 'border-[#D0FF13]'
                    : 'border-[#E5E5E5]',
                )}
              >
                <div
                  className={cn(
                    'flex size-[20px] items-center justify-center rounded-full',
                    done
                      ? isPickup
                        ? 'border-[#D0FF13] bg-[#00A431] text-white'
                        : 'border-[#D0FF13] text-white'
                      : 'border-[#E5E5E5] bg-white text-[#9B9B9B]',
                  )}
                >
                  {done && isPickup ? (
                    <Check className="size-[13px]" strokeWidth={3} />
                  ) : (
                    <img src={redLocation} alt="" />
                  )}
                </div>
              </span>

              {/* Card with upward pointer triangle */}
              <div className="relative mt-[14px] w-[calc(100%-25px)] rounded-[10px] border border-[#E5E5E5] bg-white px-2 py-2">
                <span
                  aria-hidden
                  className="absolute left-1/2 top-[-8px] size-[14px] -translate-x-1/2 rotate-45 border-l border-t border-[#E5E5E5] bg-white"
                />

                <p
                  className="relative text-[12px] font-semibold leading-snug text-[#1C1C1C]"
                  title={stop.address}
                >
                  {stop.address}
                </p>
                <div className="mt-2 space-y-1">
                  {isPickup && (
                    <TimeChip
                      tone="bg-[#E8F1FF] text-[#3B82F6]"
                      label="Driver arrived"
                      at={stop.arrived_at}
                    />
                  )}
                  <TimeChip
                    tone={isPickup ? 'bg-[#E2FFEB] text-[#00A431]' : 'bg-[#F7F7F7] text-[#DD4132]'}
                    label={isPickup ? 'Picked up' : last ? 'Final Drop-off' : 'Drop-off'}
                    at={stop.completed_at}
                  />
                </div>
              </div>

              {/* Trip Chat — pickups only */}
              {isPickup && (
                <button
                  type="button"
               onClick={() => onOpenChat(stop.booking_id)}
                  className="mt-2 inline-flex h-[30px] w-[calc(100%-24px)] items-center justify-center gap-1.5 rounded-[7px] bg-[#D0FF13] text-[12px] font-semibold text-[#1C1C1C] shadow-[1.5px_1.5px_7.5px_0px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#C4E80E]"
                >
                  <img src={messages} className="brightness-0" alt="" />
                  Trip Chat
                </button>
              )}
            </li>
          );
        })}

        {/* Final flag circle */}
        <li
        className="relative flex shrink-0 flex-col items-center"
          style={{ width: `${CIRCLE}px` }}
        >
          <span
            className={cn(
              'relative z-10 grid size-[34px] place-items-center rounded-full border-[3px]',
              route.all_delivered
                ? 'border-[#D0FF13] bg-white'
                : 'border-[#E5E5E5] bg-white',
            )}
          >
            <img src={redFlag} className="size-[15px]" alt="" />
          </span>
        </li>
      </ol>
    </section>
  );
}

function TimeChip({ tone, label, at }: { tone: string; label: string; at: string | null }) {
  const icon =
    label === 'Driver arrived' ? driverArrived : label === 'Picked up' ? pickedUp : dropoff;

  return (
    <div
      className={cn(
        'flex items-center gap-1.5 rounded-[6px] px-2 py-[2px] text-[10px] font-semibold',
        tone,
      )}
    >
      <img src={icon} className="size-[14px] shrink-0" alt="" />
      <div className="min-w-0">
        <p className="truncate text-[10px] font-medium">{label}</p>
        <span className="ml-auto text-[10px] font-semibold text-[#1C1C1C]">
          {formatInstantTime(at) ?? '--'}
        </span>
      </div>
    </div>
  );
}

/* ─────────────── Summary row ─────────────── */

function SummaryRow({
  label,
  value,
  editable = false,
  input,
  onInput,
}: {
  label: string;
  value?: string;
  editable?: boolean;
  input?: string;
  onInput?: (value: string) => void;
}) {
  return (
    <tr className="border-b border-dashed border-[#E5E5E5] bg-white">
      <td className="border-b border-b-[#E5E5E5] border-dashed px-3 py-[5px] text-center text-[12px] text-[#1C1C1C]">
        {label}
      </td>
      <td className="border-b border-b-[#E5E5E5] border-dashed px-3 py-[5px] text-center text-[14px] font-semibold text-[#1C1C1C]">
        <div className="border-l border-l-[#E5E5E5]">
          {editable ? (
            <Input
              inputMode="decimal"
              className="mx-auto h-7 w-20 text-center text-[12px]"
              placeholder="0.00"
              value={input ?? ''}
              onChange={(e) => onInput?.(e.target.value)}
            />
          ) : (
            value
          )}
        </div>
      </td>
    </tr>
  );
}

/* ─────────────── Adjustment dialog ─────────────── */

function AdjustmentDialog({
  routeId,
  open,
  onOpenChange,
  current,
}: {
  routeId: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  current: string;
}) {
  const queryClient = useQueryClient();
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');

  const adjust = useMutation({
    mutationFn: () => adjustRoute(routeId, { amount: amount.trim(), ...(reason ? { reason } : {}) }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      setAmount('');
      setReason('');
      onOpenChange(false);
    },
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[min(94vw,440px)] p-6">
        <DialogHeader>
          <DialogTitle>Post-Ride Adjustment</DialogTitle>
          <DialogDescription>
            A signed correction beside the settlement. The ride stays completed and the original
            figures stay as they were. Current adjustment: ${current}.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 pt-2">
          <div className="space-y-1">
            <Label htmlFor="adjust-amount">Amount</Label>
            <Input
              id="adjust-amount"
              inputMode="decimal"
              placeholder="-5.00 to take back, 5.00 to pay more"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="adjust-reason">Reason</Label>
            <Input
              id="adjust-reason"
              placeholder="Why the figure moved"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>
          {adjust.isError && (
            <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
              {getErrorMessage(adjust.error)}
            </p>
          )}
          <Button
            variant="accent"
            className="w-full"
            disabled={adjust.isPending || amount.trim() === ''}
            onClick={() => adjust.mutate()}
          >
            {adjust.isPending ? 'Saving…' : 'Save adjustment'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ─────────────── Table chrome helpers ─────────────── */

const TABLE_HEAD =
  'bg-[#E5E5E5] px-3 py-[8px] text-center text-[10px] font-semibold text-[#1C1C1C] whitespace-nowrap first:rounded-l-[6px] last:rounded-r-[6px]';

const TABLE_CELL =
  'h-[35px] border-t-[5px] border-t-[#F9FAF4] border-b border-b-[#E5E5E5] bg-white px-3 align-middle text-[10px] font-medium text-[#1C1C1C]';

const TOTAL_CELL =
  'h-[30px] border-t-[5px] border-t-[#F9FAF4] px-3 align-middle text-[10px] font-semibold';