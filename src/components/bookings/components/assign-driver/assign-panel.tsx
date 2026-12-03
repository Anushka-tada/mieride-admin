

// // src/components/bookings/components/assign-driver/assign-panel.tsx
// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import { useState } from 'react';
// import { generatePath, useNavigate, useParams } from 'react-router';

// import { getErrorMessage } from '@/apis/client';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import { NotFound } from '@/components/common/feedback/not-found';
// import { Button } from '@/components/common/ui/button';
// import { paths } from '@/config/paths';
// import { queryKeys } from '@/config/query-keys';
// import type { PaySuggestion } from '@/types/ride-routes.types';
// import { cn } from '@/utils/cn';
// import { formatInstant } from '@/utils/date-time';

// import { assignRoute, assignmentPanelQuery, postToBoard } from '../../apis/ride-routes.api';
// import { RouteOverviewSheet } from '../../route-overview-sheet';

// import { DriverPicker } from './driver-picker';
// import backArrow from '@/assets/icons/back-arrow.svg'
// import crown from '@/assets/icons/crown.svg'
// import privateRide from '@/assets/icons/privateRide.svg';
// import sharedRide from '@/assets/icons/sharedRide.svg'

// const SUGGESTION_LABEL: Record<PaySuggestion['kind'], string> = {
//   standard: 'Standard Pay',
//   break_even: 'Break-Even Pay',
//   priority: 'Priority Pay',
// };

// /**
//  * Per-kind row tint from the Figma: Standard stays neutral, Break-Even reads as the safe
//  * green option, Priority as the amber "aggressive" one. The picked state only thickens the
//  * border — the tint is the kind's, not the pick's, so the three rows never look identical.
//  */
// const ROW_PALETTE: Record<
//   PaySuggestion['kind'],
//   { bg: string; baseBorder: string; pickedBorder: string }
// > = {
//   standard: {
//     bg: 'bg-white',
//     baseBorder: 'border-[#E5E5E5]',
//     pickedBorder: 'border-[#B8E62E]',
//   },
//   break_even: {
//     bg: 'bg-[#ECFFF2]',
//     baseBorder: 'border-[#ECFFF2]',
//     pickedBorder: 'border-[#8DC63F]',
//   },
//   priority: {
//     bg: 'bg-[#FFFBF1]',
//     baseBorder: 'border-[#FFB500]',
//     pickedBorder: 'border-[#E8B923]',
//   },
// };
// /** Acceptance dot — the design's Low / Medium / High led by colour. */
// function acceptanceDot(acceptance: string | null): string {
//   const a = (acceptance ?? '').toLowerCase();
//   if (a === 'low') return 'bg-[#DD4132]';
//   if (a === 'medium') return 'bg-[#FFB500]';
//   if (a === 'high') return 'bg-[#3B82F6]';
//   return 'bg-[#C9C9C9]';
// }

// /** Acceptance TEXT colour, same palette as the dot — so the word and the dot read as one signal. */
// function acceptanceTone(acceptance: string | null): string {
//   const a = (acceptance ?? '').toLowerCase();
//   if (a === 'low') return 'text-[#DD4132]';
//   if (a === 'medium') return 'text-[#FFB500]';
//   if (a === 'high') return 'text-[#3B82F6]';
//   return 'text-[#6B6B6B]';
// }

// const getRideTypeIcon = (rideType: string) => {
//   const type = (rideType || '').toLowerCase();
//   if (type.includes('share') || type.includes('sharing')) {
//     return sharedRide;
//   }
//   if (type.includes('private') || type.includes('personal')) {
//     return privateRide;
//   }
//   return crown;
// };

// export function AssignPanel() {
//   const { routeId } = useParams();
//   const id = Number(routeId);
//   const navigate = useNavigate();
//   const queryClient = useQueryClient();

//   const [drivers, setDrivers] = useState<Set<number>>(new Set());
//   const [tab, setTab] = useState('all');
//   const [q, setQ] = useState('');
//   const [page, setPage] = useState(1);
//   const [typedPay, setTypedPay] = useState<string | null>(null);
//   const [chosen, setChosen] = useState<string | undefined>();
//   const [showRoute, setShowRoute] = useState(false);

//   const panel = useQuery({ ...assignmentPanelQuery(id), enabled: Number.isInteger(id) && id > 0 });

//   // const standard = panel.data?.suggestions.find((s) => s.kind === 'standard');
//   // const pay = typedPay ?? standard?.amount ?? '';
//   // const picked = typedPay === null ? standard?.kind : chosen;

   
//   const apiDriverPay = panel.data?.route?.driver_pay;
//   const defaultPay = apiDriverPay !== null && apiDriverPay !== undefined ? apiDriverPay : '';
  
//   const pay = typedPay ?? defaultPay;
//   const picked = chosen;

//   function setPay(amount: string, suggestion?: string) {
//     setTypedPay(amount);
//     setChosen(suggestion);
//   }

//   const back = () => void navigate(generatePath(paths.bookingsTab, { tab: 'manual' }));

//   const assign = useMutation({
//     mutationFn: () =>
//      assignRoute(id, { driver_ids: [...drivers], pay: formatPay(pay), ...(picked ? { suggestion: picked } : {}) }),
//     onSuccess: async () => {
//       await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
//       void navigate(generatePath(paths.bookingsTab, { tab: 'assigned' }));
//     },
//   });

//   /**
//    * Post to Ride Board carries the SAME tick boxes, meaning something different.
//    *
//    * On Assign Now they are the drivers being asked — an offer each, a countdown on every one. Here
//    * they are drivers the posting is made visible to, past the availability, distance limit and
//    * ride preferences that would have hidden it. Nothing is sent to them; claiming is their answer.
//    *
//    * SENT EVEN WHEN EMPTY, because this screen is a fresh decision each time it opens and the
//    * server reads an omitted list as "keep the last posting's".
//    */
//   const board = useMutation({
//     mutationFn: () =>
//       postToBoard(id, {
//         pay: formatPay(pay),
//         driver_ids: [...drivers],
//         ...(picked ? { suggestion: picked } : {}),
//       }),
//     onSuccess: async () => {
//       await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
//       void navigate(generatePath(paths.bookingsTab, { tab: 'assigned' }));
//     },
//   });

//   if (!Number.isInteger(id) || id <= 0) return <NotFound />;

//   if (panel.isPending) {
//     return (
//     <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr]">
//         <div className="h-[32rem] w-full animate-pulse rounded-xl bg-[#F5F5F5]" />
//         <div className="h-[32rem] w-full animate-pulse rounded-xl bg-[#F5F5F5]" />
//       </div>
//     );
//   }
//   if (panel.isError) {
//     return (
//       <div className="py-10">
//         <ErrorState
//           title="Couldn't load this route"
//           error={panel.error}
//           onRetry={() => void panel.refetch()}
//         />
//       </div>
//     );
//   }

//   const { route } = panel.data;
//   const margin = marginOf(panel.data.rider_total, panel.data.mie_reserve, pay);
//   const busy = assign.isPending || board.isPending;
//   const payable = pay.trim() !== '' && Number(pay) > 0;

//   return (
//     <div className="space-y-6 ">
//       {/* Header */}
//       <div className="flex flex-wrap items-start justify-between gap-4">
//         <div>
//           <h1 className="text-[20px] font-bold leading-tight text-[#1C1C1C]">
//             Manual Ride Assignment
//           </h1>
//           <p className=" text-[14px] text-[#000000] font-medium">
//             Select a driver, set the payment, and assign or post the ride.
//           </p>
//         </div>
//         <Button
//           variant="outline"
//           onClick={back}
//           className="h-[50px] rounded-[10px] border border-[#1C1C1C] bg-white px-7 text-[16px] text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#F7F7F7]"
//         >
//          <img src={backArrow}/>
//           Back to Manual
//         </Button>
//       </div>

//    <div className="relative grid  lg:grid-cols-[1.2fr_1fr]">
//         {/* <div
//     aria-hidden
//     className="pointer-events-none absolute inset-y-0 left-[calc((1.337/2.26)*100%-9px)] hidden w-[0.5px] bg-[#6B6B6B] lg:block"
//   /> */}


//         <DriverPicker
//           routeId={id}
//           tab={tab}
          
//           onTabChange={setTab}
//           q={q}
//           onQChange={(next) => {
//             setQ(next);
//             setPage(1);
//           }}
//           page={page}
//           onPageChange={setPage}
//           selected={drivers}
//           onToggle={(driverId) =>
//             setDrivers((current) => {
//               const next = new Set(current);
//               if (next.has(driverId)) next.delete(driverId);
//               else next.add(driverId);
//               return next;
//             })
//           }
//         />

//         <aside className="pl-4 space-y-4 border-l border-l-[#d2d2d2]">
//           {/* Group ID + route header — grey card */}
//           <div className="rounded-[10px] bg-[#FFFFFF] px-[15px] py-[10px]  flex flex-col justify-center ">
//             <div className="flex items-center justify-between gap-3 border-b border-b-[#E5E5E5] border-dashed py-1">
//               <span className="text-[14px] text-[#1C1C1C]">
//                 Group ID :{' '}
//                 <strong className="text-[14px] font-bold text-[#1C1C1C]">{route.group_id}</strong>
//               </span>
//               <button
//                 type="button"
//                 className="text-[14px] font-semibold text-[#3B82F6] underline"
//                 onClick={() => setShowRoute(true)}
//               >
//                 View Route
//               </button>
//             </div>
//             <div className="flex items-center justify-between gap-3 py-1">
//               <span className="text-[14px] font-bold uppercase tracking-tight text-[#1C1C1C]">
//                 {route.from_city} → {route.to_city}
//               </span>
//               <span className=" h-[24px] inline-flex items-center gap-[5px] rounded-[5px] bg-[#D0FF13] px-2.5 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
//                  <img src={getRideTypeIcon(route.ride_type)} alt="" />
//   {route.ride_type}
//               </span>
//             </div>
//           </div>

//           {/* Pickup time — black bar */}
//           <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] bg-[#353535] px-4 py-[9px]">
//             <span className="text-[14px] text-white">
//               First Pickup Time :{' '}
//               <strong className="text-[#D0FF13] font-bold">{formatInstant(route.first_pickup_at)}</strong>
//             </span>
//             <label className="flex items-center gap-[5px] text-[12px] text-white">
//               <input
//                 type="checkbox"
//                 className="size-[18px] accent-[#FFFFFF]"
//                 defaultChecked
//               />
//               <span>Pickup Extension</span>
//               <input
//                 type="text"
//                 defaultValue={String(route.pickup_extension_minutes ?? 20)}
//                 className="w-10 rounded-[5px] bg-[#FFFFFF] px-1.5 py-[1px] text-center text-[12px] text-[#1C1C1C] outline-none"
//               />
//               <span>min</span>
//             </label>
//           </div>

//           {/* Money card — Rider Total + Mie Reserve */}
//           <div className="overflow-hidden rounded-[10px] border border-[#E5E5E5] border-[0.5px] bg-[#F7F7F7] px-[15px] py-[6px]">
//             <div className="flex items-center justify-between gap-3 py-0.5 ">
//               <div>
//                 <p className="text-[14px] font-semibold text-[#1C1C1C]">Rider Total</p>
//                 <p className="text-[12px] text-[#6B6B6B]">Total collected from riders</p>
//               </div>
//               <strong className="text-[16px] font-bold tabular-nums text-[#000000]">
//                 ${panel.data.rider_total}
//               </strong>
//             </div>
//             <div className="border-t border-[#E5E5E5] border-dashed py-0.5" />
//             <div className="flex items-center justify-between gap-3 ">
//               <div>
//                 <p className="text-[14px] font-semibold text-[#1C1C1C]">Mie Reserve</p>
//                 <p className="text-[12px] text-[#6B6B6B]">
//                   {panel.data.mie_reserve_note ?? 'Fixed operating and expense cost'}
//                 </p>
//               </div>
//               <strong className="text-[16px] font-bold tabular-nums text-[#000000]">
//                 {panel.data.mie_reserve === null ? '--' : `$${panel.data.mie_reserve}`}
//               </strong>
//             </div>
//           </div>


// {/* Pay + suggestions card — Figma exact match */}
// <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5">
//   {/* Row 1: Enter Driver Pay + input + margin */}
//   <div className="flex items-center justify-between gap-4">
   
//     <div className="flex items-center gap-4">
//        <span className="text-[14px] font-semibold text-[#1C1C1C]">Enter Driver Pay</span>

//       {/* Input: two segments with a vertical divider — [ $ | 82 ] */}
//       <div className="flex h-10 py-2 w-[190px] items-stretch overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-white">
//         <span className="flex w-11 items-center justify-center border-r border-[#E5E5E5] text-[18px] font-semibold text-[#1C1C1C]">
//           $
//         </span>
//               <input
//           inputMode="decimal"
//           className="w-24 border-0 bg-transparent px-3 text-[14px] font-medium tabular-nums text-[#1C1C1C] outline-none"
//           value={pay}
//           onChange={(e) => setPay(e.target.value)}
//           onBlur={() => setPay(formatPay(pay), picked)} 
//         />
//       </div>

    
//     </div>
//       {margin !== null && (
//         <span
//           className={cn(
//             'min-w-[90px] text-right text-[14px] font-bold leading-none tabular-nums',
//             margin.verdict === 'loss'
//               ? 'text-[#DD4132]'
//               : margin.verdict === 'profit'
//                 ? 'text-[#00A431]'
//                 : 'text-[#6B6B6B]',
//           )}
//         >
//           {margin.text}
//         </span>
//       )}
//   </div>

//   {/* Suggestions heading */}
//   <p className="mb-2 mt-4 text-[14px] font-semibold text-[#000000]">
//     ELAYA Pay Suggestions
//   </p>

//   {/* Suggestion rows — per-kind tint, with short vertical dividers between columns */}
// <ul className="space-y-2.5">
//   {panel.data.suggestions.map((suggestion) => {
//     const palette = ROW_PALETTE[suggestion.kind];
//     const isPicked = picked === suggestion.kind;

//     return (
//       <li key={suggestion.kind}>
//         <button
//           type="button"
//           disabled={suggestion.amount === null}
//           onClick={() => setPay(suggestion.amount as string, suggestion.kind)}
//           className={cn(
//             // gap-0 — spacing comes from inside each column so the dividers sit flush.
//             'grid w-full grid-cols-[1.1fr_1fr_1.1fr_1.4fr] items-stretch gap-0 rounded-2xl border px-4 py-2.5 text-left transition-colors',
//             isPicked ? palette.pickedBorder : palette.baseBorder,
//             palette.bg,
//             suggestion.amount === null && 'opacity-60',
//           )}
//         >
//           {/* ── Pay (no left divider) ── */}
//           <div className="flex min-w-0 items-center">
//             <div className="min-w-0">
//               <p className="text-[12px] leading-tight text-[#1C1C1C]">
//                 {SUGGESTION_LABEL[suggestion.kind]}
//               </p>
//               <strong className="mt-1 block text-[14px] font-bold leading-tight tabular-nums text-[#1C1C1C]">
//                 {suggestion.amount === null ? '--' : `$${suggestion.amount}`}
//               </strong>
//             </div>
//           </div>

//           {/* ── Acceptance (left divider) ── */}
//           <div className="flex min-w-0 items-stretch">
//             <span className="my-2 w-px shrink-0 self-stretch bg-[#E5E5E5]" />
//             <div className="flex min-w-0 flex-1 items-center pl-4">
//               <div className="min-w-0">
//                 <p className="text-[12px] leading-tight text-[#1C1C1C]">Acceptance</p>
//                 <span className="mt-1 inline-flex items-center gap-2">
//                   <span
//                     className={cn(
//                       'size-2 shrink-0 rounded-full',
//                       acceptanceDot(suggestion.acceptance),
//                     )}
//                   />
//                   <strong
//                     className={cn(
//                       'text-[14px] font-semibold capitalize leading-tight',
//                       acceptanceTone(suggestion.acceptance),
//                     )}
//                   >
//                     {suggestion.acceptance ?? '--'}
//                   </strong>
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* ── Margin (left divider) ── */}
//           <div className="flex min-w-0 items-stretch">
//             <span className="my-2 w-px shrink-0 self-stretch bg-[#E5E5E5]" />
//             <div className="flex min-w-0 flex-1 items-center pl-4">
//               <div className="min-w-0">
//                 <p className="text-[12px] leading-tight text-[#1C1C1C]">Margin</p>
//                 <strong
//                   className={cn(
//                     'mt-1 block text-[14px] font-semibold leading-tight tabular-nums',
//                     marginTone(suggestion.margin),
//                   )}
//                 >
//                   {marginText(suggestion.margin)}
//                 </strong>
//               </div>
//             </div>
//           </div>

//           {/* ── Note (left divider) ── */}
//           <div className="flex min-w-0 items-stretch">
//             <span className="my-2 w-px shrink-0 self-stretch bg-[#E5E5E5]" />
//             <div className="flex min-w-0 flex-1 items-center pl-4">
//               <p className="min-w-0 text-[13px] leading-snug text-[#1C1C1C]">
//                 {suggestion.note}
//               </p>
//             </div>
//           </div>
//         </button>
//       </li>
//     );
//   })}
// </ul>
// </div>

//           {/* Errors */}
//           {(assign.isError || board.isError) && (
//             <p className="rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
//               {getErrorMessage(assign.error ?? board.error)}
//             </p>
//           )}

//           {/* Action buttons — dark + lime */}
//           <div className="flex gap-[15px] justify-end">
//             <Button
//               disabled={!payable || busy}
//               onClick={() => board.mutate()}
//               className="h-[50px] rounded-[10px] bg-[#1C1C1C] text-[16px]  text-white w-[200px] hover:bg-[#1C1C1C] disabled:opacity-50"
//             >
//               {board.isPending ? 'Posting…' : 'Post to Ride Board'}
//             </Button>
//             <Button
//               disabled={!payable || drivers.size === 0 || busy}
//               onClick={() => assign.mutate()}
//               className="h-[50px] rounded-[10px] bg-[#D0FF13] text-[16px] font-semibold text-[#1C1C1C] hover:bg-[#D0FF13]  w-[200px]  disabled:opacity-50"
//             >
//               {assign.isPending ? 'Assigning…' : 'Assign Now'}
//             </Button>
//           </div>
//           {/* What each button will do with the ticks as they stand. The two are not alternatives
//               for the same action: one asks, the other opens. */}
//           <p className="text-[11px] text-[#6B6B6B]">
//             {drivers.size === 0 ? (
//               'Assign Now needs at least one driver ticked. Post to Ride Board opens the ride to every eligible driver.'
//             ) : (
//               <>
//                 Assign Now asks {drivers.size === 1 ? 'this driver' : `these ${drivers.size} drivers`} directly, with a
//                 countdown. Post to Ride Board opens the ride to every eligible driver, and{' '}
//                 {drivers.size === 1 ? 'they see' : `these ${drivers.size} see`} it even where their own
//                 availability, distance range or ride preferences would hide it.
//               </>
//             )}
//           </p>
//         </aside>
//       </div>

//       <RouteOverviewSheet route={route} open={showRoute} onOpenChange={setShowRoute} />
//     </div>
//   );
// }

// /* ─────────────── helpers (unchanged logic) ─────────────── */

// function cents(amount: string): number {
//   return Math.round(Number(amount) * 100);
// }

// function marginOf(
//   riderTotal: string,
//   reserve: string | null,
//   pay: string,
// ): { text: string; verdict: 'profit' | 'loss' | 'break_even' } | null {
//   if (reserve === null || pay.trim() === '' || !Number.isFinite(Number(pay))) return null;
//   const left = cents(riderTotal) - cents(reserve) - cents(pay);
//   if (left === 0) return { text: '$0.00 Break-Even', verdict: 'break_even' };
//   const money = `$${(Math.abs(left) / 100).toFixed(2)}`;
//   return left > 0
//     ? { text: `+${money} Profit`, verdict: 'profit' }
//     : { text: `-${money} Loss`, verdict: 'loss' };
// }

// function marginText(margin: string | null): string {
//   if (margin === null) return '--';
//   const value = cents(margin);
//   if (value === 0) return '$0.00';
//   const money = `$${(Math.abs(value) / 100).toFixed(2)}`;
//   return value > 0 ? `+${money} Profit` : `-${money} Loss`;
// }

// function marginTone(margin: string | null): string {
//   if (margin === null) return '';
//   const value = cents(margin);
//   if (value === 0) return 'text-[#6B6B6B]';
//   return value > 0 ? 'text-[#00A431]' : 'text-[#DD4132]';
// }


// const formatPay = (val: string) => {
//   if (!val || val.trim() === '') return '';
//   const num = Number(val);
//   if (Number.isNaN(num)) return val;
//   return num.toFixed(2);
// };

// src/components/bookings/components/assign-driver/assign-panel.tsx
// src/components/bookings/components/assign-driver/assign-panel.tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { generatePath, useNavigate, useParams } from 'react-router';

import { getErrorMessage } from '@/apis/client';
import { ErrorState } from '@/components/common/feedback/error-state';
import { NotFound } from '@/components/common/feedback/not-found';
import { Button } from '@/components/common/ui/button';
import { paths } from '@/config/paths';
import { queryKeys } from '@/config/query-keys';
import type { LevelSuggestions, PaySuggestion } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { formatInstant } from '@/utils/date-time';

import { assignRoute, assignmentPanelQuery, postToBoard } from '../../apis/ride-routes.api';
import { RouteOverviewSheet } from '../../route-overview-sheet';

import { DriverPicker } from './driver-picker';
import backArrow from '@/assets/icons/back-arrow.svg';
import crown from '@/assets/icons/crown.svg';
import privateRide from '@/assets/icons/privateRide.svg';
import sharedRide from '@/assets/icons/sharedRide.svg';


/** Acceptance TEXT colour — Low / Medium / High. */
function acceptanceTone(acceptance: string | null): string {
  const a = (acceptance ?? '').toLowerCase();
  if (a === 'low') return 'text-[#DD4132]';
  if (a === 'medium') return 'text-[#FFB500]';
  if (a === 'high') return 'text-[#3B82F6]';
  return 'text-[#6B6B6B]';
}

const getRideTypeIcon = (rideType: string) => {
  const type = (rideType || '').toLowerCase();
  if (type.includes('share') || type.includes('sharing')) {
    return sharedRide;
  }
  if (type.includes('private') || type.includes('personal')) {
    return privateRide;
  }
  return crown;
};

const getRideTypeLabel = (rideType: string) => {
  const type = (rideType || '').toLowerCase();
  if (type.includes('premium')) return 'Premium Ride';
  if (type.includes('share') || type.includes('sharing')) return 'Shared Ride';
  if (type.includes('private') || type.includes('personal')) return 'Private Ride';
  return rideType || 'Ride';
};

export function AssignPanel() {
  const { routeId } = useParams();
  const id = Number(routeId);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [drivers, setDrivers] = useState<Set<number>>(new Set());
  const [tab, setTab] = useState('all');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [showRoute, setShowRoute] = useState(false);

  // Pay state: either a selected suggestion (default Standard) or a custom typed amount.
  const [customOn, setCustomOn] = useState(false);
  const [customPay, setCustomPay] = useState('');
  const [chosen, setChosen] = useState<PaySuggestion['kind']>('standard');

  const panel = useQuery({ ...assignmentPanelQuery(id), enabled: Number.isInteger(id) && id > 0 });


const matrixLevels = panel.data?.levels ?? [];

const baseLevel = matrixLevels[0];
const selectedAmount =
  baseLevel?.suggestions.find((s) => s.kind === chosen)?.amount ?? '';
const pay = customOn ? customPay : selectedAmount;
const picked = customOn ? undefined : chosen;



  const back = () => void navigate(generatePath(paths.bookingsTab, { tab: 'manual' }));

  const assign = useMutation({
    mutationFn: () =>
      assignRoute(id, {
        driver_ids: [...drivers],
        pay: formatPay(pay),
        ...(picked ? { suggestion: picked } : {}),
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      void navigate(generatePath(paths.bookingsTab, { tab: 'assigned' }));
    },
  });

  /**
   * Post to Ride Board carries the SAME tick boxes, meaning something different.
   *
   * On Assign Now they are the drivers being asked — an offer each, a countdown on every one. Here
   * they are drivers the posting is made visible to, past the availability, distance limit and
   * ride preferences that would have hidden it. Nothing is sent to them; claiming is their answer.
   *
   * SENT EVEN WHEN EMPTY, because this screen is a fresh decision each time it opens and the
   * server reads an omitted list as "keep the last posting's".
   */
  const board = useMutation({
    mutationFn: () =>
      postToBoard(id, {
        pay: formatPay(pay),
        driver_ids: [...drivers],
        ...(picked ? { suggestion: picked } : {}),
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      void navigate(generatePath(paths.bookingsTab, { tab: 'assigned' }));
    },
  });

  if (!Number.isInteger(id) || id <= 0) return <NotFound />;

  if (panel.isPending) {
    return (
      <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="h-[32rem] w-full animate-pulse rounded-xl bg-[#F5F5F5]" />
        <div className="h-[32rem] w-full animate-pulse rounded-xl bg-[#F5F5F5]" />
      </div>
    );
  }
  if (panel.isError) {
    return (
      <div className="py-10">
        <ErrorState
          title="Couldn't load this route"
          error={panel.error}
          onRetry={() => void panel.refetch()}
        />
      </div>
    );
  }

  const { route } = panel.data;
  const margin = marginOf(panel.data.rider_total, panel.data.mie_reserve, pay);
  const busy = assign.isPending || board.isPending;
  const payable = pay.trim() !== '' && Number(pay) > 0;

  return (
    <div className="space-y-6 ">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-bold leading-tight text-[#1C1C1C]">
            Manual Ride Assignment
          </h1>
          <p className=" text-[14px] text-[#000000] font-medium">
            Select a driver, set the payment, and assign or post the ride.
          </p>
        </div>
     
      </div>

      <div className="relative grid  lg:grid-cols-[1.1fr_1fr]">
        <DriverPicker
          routeId={id}
          tab={tab}
          onTabChange={setTab}
          q={q}
          onQChange={(next) => {
            setQ(next);
            setPage(1);
          }}
          page={page}
          onPageChange={setPage}
          selected={drivers}
          onToggle={(driverId) =>
            setDrivers((current) => {
              const next = new Set(current);
              if (next.has(driverId)) next.delete(driverId);
              else next.add(driverId);
              return next;
            })
          }
        />

        <aside className="pl-4 space-y-4 border-l border-l-[#d2d2d2]">
          {/* Group ID + route header */}
          <div className="rounded-[10px] bg-[#FFFFFF] px-[15px] py-[10px]  flex flex-col justify-center ">
            <div className="flex items-center justify-between gap-3 border-b border-b-[#E5E5E5] border-dashed py-1">
              <span className="text-[14px] text-[#1C1C1C]">
                Group ID :{' '}
                <strong className="text-[14px] font-bold text-[#1C1C1C]">{route.group_id}</strong>
              </span>
              <button
                type="button"
                className="text-[14px] font-semibold text-[#3B82F6] underline"
                onClick={() => setShowRoute(true)}
              >
                View Route
              </button>
            </div>
            <div className="flex items-center justify-between gap-3 py-1">
              <span className="text-[14px] font-bold uppercase tracking-tight text-[#1C1C1C]">
                {route.from_city} → {route.to_city}
              </span>
              <span className=" h-[24px] inline-flex items-center gap-[5px] rounded-[5px] bg-[#D0FF13] px-2.5 py-[5px] text-[12px] font-medium text-[#1C1C1C]">
                <img src={getRideTypeIcon(route.ride_type)} alt="" />
                  {getRideTypeLabel(route.ride_type)}
              </span>
            </div>
          </div>

          {/* Pickup time — black bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] bg-[#353535] px-4 py-[9px]">
            <span className="text-[14px] text-white">
              First Pickup Time :{' '}
              <strong className="text-[#D0FF13] font-bold">
                {formatInstant(route.first_pickup_at)}
              </strong>
            </span>
            <label className="flex items-center gap-[5px] text-[12px] text-white">
              <input type="checkbox" className="size-[18px] accent-[#FFFFFF]" defaultChecked />
              <span>Pickup Extension</span>
              <input
                type="text"
                defaultValue={String(route.pickup_extension_minutes ?? 20)}
                className="w-10 rounded-[5px] bg-[#FFFFFF] px-1.5 py-[1px] text-center text-[12px] text-[#1C1C1C] outline-none"
              />
              <span>min</span>
            </label>
          </div>

          {/* Money card — Rider Total + Mie Reserve */}
          <div className="overflow-hidden rounded-[10px] border border-[#E5E5E5] border-[0.5px] bg-[#F7F7F7] px-[15px] py-[6px]">
            <div className="flex items-center justify-between gap-3 py-0.5 ">
              <div>
                <p className="text-[14px] font-semibold text-[#1C1C1C]">Rider Total</p>
                <p className="text-[12px] text-[#6B6B6B]">Total collected from riders</p>
              </div>
              <strong className="text-[16px] font-bold tabular-nums text-[#000000]">
                ${panel.data.rider_total}
              </strong>
            </div>
            <div className="border-t border-[#E5E5E5] border-dashed py-0.5" />
            <div className="flex items-center justify-between gap-3 ">
              <div>
                <p className="text-[14px] font-semibold text-[#1C1C1C]">Mie Reserve</p>
                <p className="text-[12px] text-[#6B6B6B]">
                  {panel.data.mie_reserve_note ?? 'Fixed operating and expense cost'}
                </p>
              </div>
              <strong className="text-[16px] font-bold tabular-nums text-[#000000]">
                {panel.data.mie_reserve === null ? '--' : `$${panel.data.mie_reserve}`}
              </strong>
            </div>
          </div>

          

          {/* Pay suggestions + custom pay — Figma */}
          <PayCard
             levels={panel.data.levels ?? []}
          
            chosen={chosen}
            onChoose={setChosen}
            customOn={customOn}
            onCustomOn={setCustomOn}
            customPay={customPay}
            onCustomPay={setCustomPay}
            margin={margin}
          />

          {/* Errors */}
          {(assign.isError || board.isError) && (
            <p className="rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
              {getErrorMessage(assign.error ?? board.error)}
            </p>
          )}

          {/* Action buttons — dark + lime */}
          <div className="flex gap-[15px] justify-end">
               <Button
          variant="outline"
          onClick={back}
          className="h-[50px] rounded-[10px] border border-[#1C1C1C] bg-white px-7 text-[16px] text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#F7F7F7]"
        >
          <img src={backArrow} alt="" />
          Manual
        </Button>
            <Button
              disabled={!payable || busy}
              onClick={() => board.mutate()}
              className="h-[50px] rounded-[10px] bg-[#1C1C1C] text-[16px]  text-white w-[190px] hover:bg-[#1C1C1C] disabled:opacity-50"
            >
              {board.isPending ? 'Posting…' : 'Post to Ride Board'}
            </Button>
            <Button
              disabled={!payable || drivers.size === 0 || busy}
              onClick={() => assign.mutate()}
              className="h-[50px] rounded-[10px] bg-[#D0FF13] text-[16px] font-semibold text-[#1C1C1C] hover:bg-[#D0FF13]  w-[145px]  disabled:opacity-50"
            >
              {assign.isPending ? 'Assigning…' : 'Assign Now'}
            </Button>
          </div>
          {/* What each button will do with the ticks as they stand. The two are not alternatives
              for the same action: one asks, the other opens. */}
          <p className="text-[11px] text-[#6B6B6B]">
            {drivers.size === 0 ? (
              'Assign Now needs at least one driver ticked. Post to Ride Board opens the ride to every eligible driver.'
            ) : (
              <>
                Assign Now asks {drivers.size === 1 ? 'this driver' : `these ${drivers.size} drivers`}{' '}
                directly, with a countdown. Post to Ride Board opens the ride to every eligible
                driver, and {drivers.size === 1 ? 'they see' : `these ${drivers.size} see`} it even
                where their own availability, distance range or ride preferences would hide it.
              </>
            )}
          </p>
        </aside>
      </div>

      <RouteOverviewSheet route={route} open={showRoute} onOpenChange={setShowRoute} />
    </div>
  );
}

/* ─────────────── Pay suggestions card ─────────────── */


const short = (value: string | number): string => {
  const n = Number(value);
  return Number.isInteger(n) ? String(n) : n.toFixed(2);
};



function marginLabel(margin: string | null): { text: string; tone: string } {
  if (margin === null) return { text: '--', tone: 'text-[#6B6B6B]' };
  const n = Number(margin);
  const text = `$${short(Math.abs(n))} Margin`;
  if (n === 0) return { text, tone: 'text-[#FFB500]' };
  return { text, tone: n > 0 ? 'text-[#00A431]' : 'text-[#DD4132]' };
}

/* ─────────────── Pay suggestions matrix (guide §5) ─────────────── */

const STRATEGY_COLUMNS: { kind: PaySuggestion['kind']; label: string }[] = [
  { kind: 'standard',   label: 'Standard Pay' },
  { kind: 'break_even', label: 'Break Even' },
  { kind: 'priority',   label: 'Priority' },
];

const MATRIX_GRID = 'grid grid-cols-[0.9fr_1.1fr_1.1fr_1.1fr]';

// Selected-column outline position — must match MATRIX_GRID (0.9 + 1.1 + 1.1 + 1.1 = 4.2fr)
const COL_WIDTH = (1.1 / 4.2) * 100;
const COL_LEFT: Record<PaySuggestion['kind'], number> = {
  standard:   (0.9 / 4.2) * 100,
  break_even: ((0.9 + 1.1) / 4.2) * 100,
  priority:   ((0.9 + 2.2) / 4.2) * 100,
};

const LEVEL_GRADIENTS: Record<number, string> = {
  1: 'bg-gradient-to-r from-[#E5EDEF] to-[#B3C4CC]', // Silver
  2: 'bg-gradient-to-r from-[#F1E8D9] to-[#EAC986]', // Gold
  3: 'bg-gradient-to-r from-[#EDE7F3] to-[#D6CFF9]', // Platinum
  4: 'bg-gradient-to-r from-[#E4EDEB] to-[#9CE5EC]', // Diamond
};


function PayCard({
  levels, chosen, onChoose,
  customOn, onCustomOn, customPay, onCustomPay, margin,
}: {
  levels: LevelSuggestions[];
  chosen: PaySuggestion['kind'];
  onChoose: (kind: PaySuggestion['kind']) => void;
  customOn: boolean;
  onCustomOn: (on: boolean) => void;
  customPay: string;
  onCustomPay: (v: string) => void;
  margin: { text: string; verdict: 'profit' | 'loss' | 'break_even' } | null;
}) {
  // Guide: acceptance null => row hide karo (kisi bhi level pe non-null ho to dikhao)
  const showAcceptance = levels.some((l) => l.suggestions.some((s) => s.acceptance !== null));

    const isColumnDisabled = (kind: PaySuggestion['kind']) => {
    return levels.every((l) => {
      const cell = l.suggestions.find((s) => s.kind === kind);
      return cell?.amount === null || cell?.amount === undefined;
    });
  };

  return (
    <div className="rounded-[10px] border border-[#E5E5E5] bg-white p-[15px]">
      <p className="mb-3 text-[14px] font-semibold text-[#000000]">ELAYA Pay Suggestions</p>

      <div className={cn('transition', customOn && 'pointer-events-none select-none opacity-70 blur-[2px]')}>
        {/* Table part (header → last level row) — wrapped so the outline covers it fully */}
        <div className="relative">
          {/* Selected column outline — one box around the whole column */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 z-10 border border-[#D0FF13] transition-all"
            style={{ left: `${COL_LEFT[chosen]}%`, width: `${COL_WIDTH}%` }}
          />

          {/* Header */}
          <div className={MATRIX_GRID}>
            <div className="flex h-[30px] items-center justify-center rounded-l-[6px] bg-[#E5E5E5] text-[12px] font-medium text-[#1C1C1C]">
              Driver Level
            </div>
            {STRATEGY_COLUMNS.map(({ kind, label }) => {
              const selected = chosen === kind;
              return (
                <div key={kind} className={cn(
                  'flex h-[30px] items-center justify-center text-[12px] font-medium text-[#1C1C1C]',
                  selected ? 'bg-[#F7FEE4]' : 'bg-[#E5E5E5]',
                )}>
                  {label}
                </div>
              );
            })}
          </div>

          {/* Acceptance row (hidden if all null) */}
          {showAcceptance && (
            <div className={MATRIX_GRID}>
              <div className="flex h-[28px] items-center justify-center text-[11px] text-[#6B6B6B]">
                Acceptance
              </div>
              {STRATEGY_COLUMNS.map(({ kind }) => {
                const cell = levels[0]?.suggestions.find((s) => s.kind === kind);
                const selected = chosen === kind;
                return (
                  <div key={kind} className={cn(
                    'flex h-[28px] items-center justify-center text-[11px] font-medium capitalize',
                    acceptanceTone(cell?.acceptance ?? null),
                    selected && 'bg-[#F7FEE4]',
                  )}>
                    {cell?.acceptance ?? '--'}
                  </div>
                );
              })}
            </div>
          )}

          {/* One row per level */}
          {levels.map((level) => (
            <div key={level.driver_level_id} className={MATRIX_GRID}>
                <div className="flex h-[36px] items-center justify-center">
        <span className={cn(
          "inline-flex h-[22px] w-[74px] items-center justify-center rounded-[5px] text-[11px] font-medium text-[#1C1C1C]",
          LEVEL_GRADIENTS[level.position] ?? 'bg-[#F0F0F0]' 
        )}>
          {level.driver_level_name}
        </span>
      </div>
              {STRATEGY_COLUMNS.map(({ kind }) => {
                const cell = level.suggestions.find((s) => s.kind === kind);
                const selected = chosen === kind;
                return (
                  <div key={kind} className={cn(
                    'flex h-[36px] flex-col items-center justify-center whitespace-nowrap text-[10px] font-medium tabular-nums',
                    selected && 'bg-[#F7FEE4]',
                  )}>
                    {cell?.amount === null ? (
                      // Guide: amount null => note dikhao, 0 nahi
                      <span className="px-1 text-center text-[10px] leading-tight text-[#6B6B6B]" title={cell?.note}>
                        {/* {cell?.note ?? '--'} */}
                        --
                      </span>
                    ) : (
                      <span className="text-[#1C1C1C]">
                        ${short(cell?.amount ?? '')}
                        {cell?.margin != null && (
                          <>
                            <span className="mx-1 text-[#C9C9C9]">•</span>
                            <span className={marginLabel(cell.margin).tone}>
                              {marginLabel(cell.margin).text}
                            </span>
                          </>
                        )}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

              {/* Select buttons — ONE PER COLUMN */}
        <div className={cn(MATRIX_GRID, 'mt-3')}>
          <div />
          {STRATEGY_COLUMNS.map(({ kind }) => {
            const selected = chosen === kind;
            const disabled = isColumnDisabled(kind); 

            return (
              <div key={kind} className="px-2">
                <button
                  type="button"
                  onClick={() => onChoose(kind)}
                  disabled={disabled} 
                  className={cn(
                    'h-[30px] w-full rounded-[6px] border text-[12px] font-medium transition-colors',
                    selected && !disabled
                      ? 'border-[#1C1C1C] bg-[#1C1C1C] text-white'
                      : 'border-[#E5E5E5] bg-white text-[#1C1C1C] hover:bg-[#F7F7F7]',
                    disabled && 'opacity-50 cursor-not-allowed hover:bg-white' 
                  )}
                >
                  {selected && !disabled ? 'Selected' : 'Select'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <hr className="my-4 border-[#E5E5E5]" />

      {/* Custom Driver Pay */}
      <div className="flex items-center justify-between gap-3">
        <label className="flex cursor-pointer items-center gap-3">
          <input type="checkbox" checked={customOn} onChange={(e) => onCustomOn(e.target.checked)}
                 className="size-[18px] accent-[#1C1C1C]" />
          <span className="text-[14px] font-semibold text-[#1C1C1C]">Enter Custom Driver Pay</span>
        </label>

        <div className={cn(
          'flex h-10 w-[150px] items-stretch overflow-hidden rounded-[10px] border border-[#6B6B6B]/50 bg-white',
          !customOn && 'opacity-60',
        )}>
          <span className="flex w-10 items-center justify-center border-r border-[#E5E5E5] text-[18px] font-semibold text-[#1C1C1C]">$</span>
          <input
            inputMode="decimal" disabled={!customOn} placeholder="0" value={customPay}
            onChange={(e) => {
              const v = e.target.value;
              if (v === '' || /^\d*\.?\d{0,2}$/.test(v)) onCustomPay(v);
            }}
            onBlur={() => onCustomPay(formatPay(customPay))}
            className="w-full min-w-0 border-0 bg-transparent px-3 text-[14px] font-medium tabular-nums text-[#1C1C1C] outline-none placeholder:text-[#6B6B6B]"
          />
        </div>

        {customOn && margin !== null && (
          <span className={cn(
            'whitespace-nowrap text-[14px] font-bold tabular-nums',
            margin.verdict === 'loss' ? 'text-[#DD4132]'
              : margin.verdict === 'profit' ? 'text-[#00A431]'
              : 'text-[#6B6B6B]',
          )}>
            {margin.text}
          </span>
        )}
      </div>
    </div>
  );
}



/* ─────────────── helpers ─────────────── */

function cents(amount: string): number {
  return Math.round(Number(amount) * 100);
}

function marginOf(
  riderTotal: string,
  reserve: string | null,
  pay: string,
): { text: string; verdict: 'profit' | 'loss' | 'break_even' } | null {
  if (reserve === null || pay.trim() === '' || !Number.isFinite(Number(pay))) return null;
  const left = cents(riderTotal) - cents(reserve) - cents(pay);
  if (left === 0) return { text: '$0 Break-Even', verdict: 'break_even' };
  const money = `$${short(Math.abs(left) / 100)}`;
  return left > 0
    ? { text: `+${money} Profit`, verdict: 'profit' }
    : { text: `-${money} Loss`, verdict: 'loss' };
}

const formatPay = (val: string) => {
  if (!val || val.trim() === '') return '';
  const num = Number(val);
  if (Number.isNaN(num)) return val;
  return num.toFixed(2);
};