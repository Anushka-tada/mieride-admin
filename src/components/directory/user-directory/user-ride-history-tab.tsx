
// // src/components/directory/user-directory/user-ride-history-tab.tsx


// import { useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { Search, ArrowRight, Download, Copy,  Info, ShieldCheck,  Star} from 'lucide-react';
// import { cn } from '@/utils/cn';
// import car from '@/assets/icons/car.svg';
// import { userRidesQuery } from '../hooks/use-directory';
// import type { Ride } from '@/types/directory.types';
// import userBg from '@/assets/icons/user-bg-new.svg';
// import carFill from '@/assets/icons/carFill.svg';
// import greenCheck from '@/assets/icons/tickNeon.svg';
// import cancelCircle from '@/assets/icons/cancel-circle.svg';

// type RideStatus = 'Complete' | 'Cancelled' | 'Refunded' | 'No-show';
// type CancelledBy = 'User' | 'Driver' | 'Admin' | 'System';
// type TimeStatus = 'on_the_way' | 'arrived' | 'not_assigned';

// export interface RideStop {
//   label: string; // "9 Iguana Trail, Brampton, ON"
//   time?: string; // "09:10 AM"
// }

// export interface RideCancellation {
//   cancelledBy: CancelledBy;
//   time: string; // "2:00 PM"
//   timeStatus?: TimeStatus;
//   arrivedTime?: string; // "01:55 PM"  (driver arrived case)
//   cancelledAtTime?: string; // "01:58 PM"
//   infoMessage?: string; // top info line (override)
//   // group not completed (admin)
//   groupNotCompleted?: { joined: number; required: number; message: string };
//   // payment
//   paymentMode?: 'refund' | 'authorisation';
//   cancellationFee?: number;
//   refundAmount?: number;
//   compensation?: number; // assured compensation
//   refundMethod?: string; // "Apple Pay" | "Mie Wallet"
//   refundStatus?: string; // "Full refund issued" | "Partial refund issued" | "Refund not eligible" | "Refunded"
//   refundId?: string;
//   creditedTo?: string;
//   creditStatus?: string;
//   authorisationStatus?: string; // "Released"
//   authorisationId?: string;
//   message?: string; // grey footer note
// }

// export type RideDetail = Ride & {
//   passengersCount?: number;
//   deal?: { label: string; percent?: number };
//   stops?: RideStop[];
//   vehicleSize?: string;
//   driverRating?: string | number;
//   timeline?: { driverArrived?: string; pickedUp?: string; droppedOff?: string };
//   isCorporate?: boolean;
//   dropoffBy?: string;
//   scheduledDropoff?: string;
//   payerName?: string;
//   cancellation?: RideCancellation & Record<string, any>;
// };

// /* ------------------------------------------------------------------ */
// /* CONSTANTS + HELPERS                                                 */
// /* ------------------------------------------------------------------ */

// const FILTERS = ['All Rides', 'Completed', 'Cancelled', 'Refunded', 'No-Show'] as const;

// const FILTER_TO_STATUS: Record<string, RideStatus | null> = {
//   'All Rides': null,
//   Completed: 'Complete',
//   Cancelled: 'Cancelled',
//   Refunded: 'Refunded',
//   'No-Show': 'No-show',
// };

// const STATUS_STYLES: Record<string, string> = {
//   Complete: 'bg-[#E2FFEB] text-[#00A431]',
//   Cancelled: 'bg-[#FFECEB] text-[#DD4132]',
//   Refunded: 'bg-[#E3EFFF] text-[#3B82F6]',
//   'No-show': 'bg-[#FFF4DD] text-[#F5A524]',
// };

// const fmt = (n?: number | null) => `$${(n ?? 0).toFixed(2)}`;
// const initials = (name?: string) =>
//   (name || 'JD')
//     .split(' ')
//     .map((p) => p[0])
//     .slice(0, 2)
//     .join('')
//     .toUpperCase();
// const firstPart = (s?: string) => s?.split(',')[0] ?? '';

// /* ------------------------------------------------------------------ */
// /* MAIN TAB                                                            */
// /* ------------------------------------------------------------------ */

// export function UserRideHistoryTab({ userId }: { userId: string }) {
//   const [selectedRideId, setSelectedRideId] = useState<string | null>(null);
//   const [activeFilter, setActiveFilter] = useState<string>('All Rides');
//   const [search, setSearch] = useState('');

//   const { data: rides = [], isLoading } = useQuery(userRidesQuery(userId));
//   const typedRides = rides as RideDetail[];

//   const wantedStatus = FILTER_TO_STATUS[activeFilter];
//   const q = search.trim().toLowerCase();

//   const filteredRides = typedRides.filter((ride) => {
//     if (wantedStatus && ride.status !== wantedStatus) return false;
//     if (!q) return true;
//     return [ride.id, ride.pickupLocation, ride.dropoffLocation, ride.rideType]
//       .filter(Boolean)
//       .some((v) => String(v).toLowerCase().includes(q));
//   });

//   const selectedRide = filteredRides.find((r) => r.id === selectedRideId);

//   const groupedRides = filteredRides.reduce<{ date: string; items: RideDetail[] }[]>((acc, ride) => {
//     const last = acc[acc.length - 1];
//     if (last && last.date === ride.date) last.items.push(ride);
//     else acc.push({ date: ride.date, items: [ride] });
//     return acc;
//   }, []);

//   if (isLoading) return <div className="p-10 text-center">Loading Rides...</div>;

//    return (
//     // 👇 Parent container ko fixed height dein (apne modal ke hisaab se adjust karein)
//     // Agar yeh modal ke andar hai, toh 'h-full' kaam karega, warna 'h-[calc(100vh-200px)]' use karein
//     <div className="flex flex-col gap-5 w-full h-full max-h-[calc(100vh-200px)]">
      
//       {/* Header (Fixed - Scroll nahi hoga) */}
//       <div className="flex items-center justify-between shrink-0">
//         <div className="flex bg-[#F7F7F7] rounded-[20px]">
//           {FILTERS.map((f) => (
//             <button
//               key={f}
//               onClick={() => setActiveFilter(f)}
//               className={cn(
//                 'px-[35.5px] py-[8.5px] rounded-[21.8px] text-[12px] font-medium transition-colors',
//                 activeFilter === f ? 'bg-[#353535] text-white' : 'text-[#1C1C1E] hover:bg-[#E5E5E5]'
//               )}
//             >
//               {f}
//             </button>
//           ))}
//         </div>
//         <div className="relative w-[350px]">
//           <Search className="absolute left-2 top-1/2 size-6 -translate-y-1/2 text-[#1C1C1C]" strokeWidth={1.5} />
//           <input
//             type="text"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search..."
//             className="w-full h-[35px] pl-8 pr-3 rounded-full border border-[#6B6B6B] border-[0.5px] text-[12px] outline-none placeholder:text-[#1C1C1C]"
//           />
//         </div>
//       </div>

//       {/* Body: Left List & Right Details */}
//       {/* 👇 Body ko flex-1 aur min-h-0 dena zaroori hai taaki bacche hue space ko le sake aur scroll ho sake */}
//       <div className="flex gap-5 flex-1 min-h-0">
        
//         {/* LEFT COLUMN: Rides List (Independent Scroll) */}
//         <div className="flex-1 flex flex-col gap-4 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
//           {groupedRides.length === 0 && (
//             <p className="p-10 text-center text-[12px] text-[#6B6B6B]">No rides found.</p>
//           )}
//           {groupedRides.map((group) => (
//             <div key={group.date} className="flex flex-col gap-2">
//               <p className="text-[12px] font-medium text-[#6B6B6B]">{group.date}</p>
//               <div className="rounded-[15px] p-2.5 border border-[#E5E5E5] bg-white">
//                 {group.items.map((ride, idx) => {
//                   const isSelected = selectedRideId === ride.id;
//                   const amount =
//                     ride.status === 'Cancelled' || ride.status === 'Refunded'
//                       ? (ride.cancellation?.refundAmount ?? ride.fare?.total ?? 0)
//                       : (ride.fare?.total ?? 0);
//                   return (
//                     <div key={ride.id}>
//                       <div
//                         onClick={() => setSelectedRideId(ride.id)}
//                         className={cn(
//                           'flex items-center gap-3 py-1.5 px-2.5 cursor-pointer transition-colors rounded-[15px]',
//                           isSelected ? 'bg-[#E5E5E5]' : 'hover:bg-[#E5E5E5]'
//                         )}
//                       >
//                         <div className="size-10 rounded-[10px] bg-[#F3FFC4] text-[#1C1C1C] flex items-center justify-center font-bold text-[14px] shrink-0">
//                           {initials(ride.passengerName)}
//                         </div>
//                         <div className="flex-1 min-w-0">
//                           <p className="text-[14px] font-semibold text-[#1C1C1C]">
//                             {firstPart(ride.pickupLocation)} → {firstPart(ride.dropoffLocation)}
//                           </p>
//                           <p className="text-[12px] text-[#6B6B6B]">
//                             BID-{ride.id?.split('-')[1]} • {ride.rideType}
//                           </p>
//                           <p className="text-[12px] text-[#6B6B6B]">{ride.scheduledPickup}</p>
//                         </div>
//                         <div className="flex flex-col items-end gap-2 shrink-0">
//                           <div className="flex items-center gap-3">
//                             <span className="text-[16px] font-bold text-[#1C1C1C]">{fmt(amount)}</span>
//                             <span
//                               className={cn(
//                                 'px-3.5 py-0.5 rounded-[5px] text-[12px] font-medium',
//                                 STATUS_STYLES[ride.status as string] ?? 'bg-[#F0F0F0] text-[#1C1C1C]'
//                               )}
//                             >
//                               {ride.status}
//                             </span>
//                           </div>
//                           <button className="text-[12px] font-medium text-[#1C1C1C] flex items-center gap-1 hover:underline">
//                             View details <ArrowRight className="size-3" />
//                           </button>
//                         </div>
//                       </div>
//                       {idx < group.items.length - 1 && <div className="mx-4 border-b border-[#E5E5E5]" />}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* RIGHT COLUMN: Details (Independent Scroll) */}
//       <div className="w-[450px] shrink-0 bg-white border border-[#E5E5E5] rounded-[20px] p-5 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
//           {selectedRide ? (
//             <RideDetailsPanel ride={selectedRide} />
//           ) : (
//             <div className="flex flex-col items-center justify-center h-full text-center px-10 pb-20 pt-10">
//               <div className="relative mb-6">
//                 <div className="absolute inset-0 bg-[#D0FF13] blur-[50px] opacity-60 rounded-full" />
//                 <div className="relative size-[100px] rounded-full bg-[#D0FF13] flex items-center justify-center">
//                   <img src={car} alt="Car" />
//                 </div>
//               </div>
//               <h3 className="text-[20px] font-bold text-[#1C1C1C] mb-2">No Ride Selected</h3>
//               <p className="text-[16px] font-medium text-[#1C1C1C] max-w-[300px] leading-relaxed">
//                 Please select a ride from list to view detail and more info.
//               </p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ------------------------------------------------------------------ */
// /* SMALL SHARED PIECES                                                 */
// /* ------------------------------------------------------------------ */

// function CopyBtn({ value }: { value: string }) {
//   return (
//     <button onClick={() => navigator.clipboard.writeText(value)} className="text-[#6B6B6B] hover:text-[#1C1C1C]">
//       <Copy className="size-3.5" />
//     </button>
//   );
// }

// function InfoRow({
//   label,
//   children,
//   copy,
// }: {
//   label: string;
//   children: React.ReactNode;
//   copy?: string;
// }) {
//   return (
//     <div className="flex justify-between items-center text-[12px]">
//       <span className="text-[#1C1C1C]">{label}</span>
//       <div className="flex items-center gap-2">
//         <span className="font-semibold text-[#1C1C1C] text-[14px]">{children}</span>
//         {copy && <CopyBtn value={copy} />}
//       </div>
//     </div>
//   );
// }

// function Pill({ children }: { children: React.ReactNode }) {
//   return (
//     <span className="px-[10px] py-[2px] rounded-[4px] bg-[#1C1C1C] text-[#D0FF13] text-[12px] font-medium">
//       {children}
//     </span>
//   );
// }

// function Hint({ text }: { text: string }) {
//   return (
//     <div className="flex items-start gap-2">
//       <Info className="size-3.5 text-[#6B6B6B] shrink-0 mt-0.5" />
//       <p className="text-[12px] text-[#6B6B6B] leading-snug">{text}</p>
//     </div>
//   );
// }

// function NoteBox({ children }: { children: React.ReactNode }) {
//   return (
//     <div className="bg-[#E5E5E5] p-3 py-[6.2px] rounded-[7px] text-[12px] font-medium text-[#1C1C1C] leading-relaxed text-center">
//       {children}
//     </div>
//   );
// }

// function RouteCard({
//   from,
//   fromAddr,
//   to,
//   toAddr,
//   footerText,
//   badge,
// }: {
//   from: string;
//   fromAddr?: string;
//   to: string;
//   toAddr?: string;
//   footerText?: string;
//   badge?: number;
// }) {
//   return (
//     <div className="rounded-[10px] bg-white p-4 py-[9.5px] shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)]">
//       <div className="flex items-center justify-between">
//         <div className="flex flex-col gap-0.5 min-w-0">
//           <span className="text-[14px] font-semibold text-[#1C1C1C]">{from}</span>
//           <span className="text-[12px] text-[#1C1C1C] w-[120px] truncate">{fromAddr}</span>
//         </div>
//         <ArrowRight className="size-6 text-[#1C1C1C]" strokeWidth={1} />
//         <div className="flex flex-col gap-0.5 items-end min-w-0">
//           <span className="text-[14px] font-semibold text-[#1C1C1C]">{to}</span>
//           <span className="text-[12px] text-[#1C1C1C] w-[120px] truncate text-right">{toAddr}</span>
//         </div>
//       </div>
//       {(footerText || badge) && (
//         <div className="flex items-center justify-between mt-3">
//           <span className="text-[12px] text-[#6B6B6B]">{footerText}</span>
//           {!!badge && (
//             <div className="bg-[#E5E5E5] px-1 w-[47px] h-[22px] rounded-[4px] flex items-center gap-1">
//              <img src={userBg}></img>
//               <span className="text-[12px] font-semibold text-[#1C1C1C]">{String(badge).padStart(2, '0')}</span>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// function DriverCard({ ride }: { ride: RideDetail }) {
//   if (!ride.driverName) return null;
//   return (
//     <div className="flex items-center justify-between rounded-[10px] border border-[#E5E5E5] p-2.5">
//       <div className="flex items-center gap-[5px]">
//         <img src="https://i.pravatar.cc/150?u=john" className="size-10 rounded-full" alt="driver" />
//         <div className="flex flex-col">
//           <div className="flex items-center gap-1.5">
//             <span className="text-[14px] font-semibold text-[#1C1C1C]">{ride.driverName}</span>
//             {ride.driverRating && (
//               <span className="flex items-center gap-0.5 text-[12px] font-medium text-[#1C1C1C]">
//                 <Star className="size-2.5 fill-[#FFB500] text-[#FFB500]" /> {ride.driverRating}
//               </span>
//             )}
//           </div>
//           <span className="text-[12px] font-medium text-[#1C1C1C]">{ride.vehicleModel}</span>
//         </div>
//       </div>
//       {ride.vehiclePlate && (
//         <div className="bg-[#E5E5E5] px-3 py-1.5 w-[150px] justify-center rounded-[15px] flex items-center gap-1.5">
//          <img src={carFill}/>
//           <span className="text-[14px] font-bold leading-tight text-[#1C1C1C]">{ride.vehiclePlate}</span>
//         </div>
//       )}
//     </div>
//   );
// }

// function PaymentTable({
//   title = 'Payment breakdown',
//   rows,
//   total,
// }: {
//   title?: string;
//   rows: { label: string; value: string; tone?: 'red' | 'green' }[];
//   total: { label: string; value: string };
// }) {
//   return (
//     <div className="flex flex-col gap-2">
//       <span className="text-[16px] font-semibold text-[#1C1C1C]">{title}</span>
//       <div className="text-[12px]">
//         <div className="grid grid-cols-2 bg-[#E5E5E5] py-[5.5px] text-center font-medium text-[#1C1C1C] font-semibold text-[13px]">
//           <span>Description</span>
//           <span>Amount</span>
//         </div>
//         {rows.map((r) => (
//           <div key={r.label} className="grid grid-cols-2 py-1.5 text-center border-b border-[#EDEDED]">
//             <span className="text-[#1C1C1C] text-[12px]">{r.label}</span>
//          <span
//   className={cn(
//     'font-semibold text-[13px]',
//     r.tone === 'red' && 'text-[#DD4132]',
//     r.tone === 'green' && 'text-[#00A431]',
//     !r.tone && 'text-[#1C1C1C]'
//   )}
// >
//   {r.value}
// </span>
//           </div>
//         ))}
//         <div className="grid grid-cols-2 py-1.5 text-center text-[13px] bg-[#D0FF13] font-semibold text-[#1C1C1C]">
//           <span>{total.label}</span>
//           <span className='font-bold'>{total.value}</span>
//         </div>
//       </div>
//     </div>
//   );
// }

// function DownloadButton() {
//   return (
//     <button className="w-full h-[50px] bg-[#1C1C1C] hover:bg-black transition-colors text-white rounded-[10px] text-[16px] font-semibold flex items-center justify-center gap-2 mt-2 shadow-md">
//       <Download className="size-4" /> Download Receipt
//     </button>
//   );
// }

// function PanelHeader({ ride }: { ride: RideDetail }) {
//   return (
//     <div className="flex items-center justify-between">
//       <span className="bg-[#1C1C1C] text-white text-[12px] font-medium px-[13.2px] py-[6px] rounded-[7px]">
//         Booking ID • {ride.id}
//       </span>
//       <span
//         className={cn(
//           'px-4 py-1.5 rounded-[7px] w-[100px] text-[12px] font-medium text-center',
//           STATUS_STYLES[ride.status as string] ?? 'bg-[#F0F0F0] text-[#1C1C1C]'
//         )}
//       >
//         {ride.status}
//       </span>
//     </div>
//   );
// }

// /* ------------------------------------------------------------------ */
// /* TIMELINE / STOPS                                                    */
// /* ------------------------------------------------------------------ */

// function TimelineDot({ variant }: { variant: 'done' | 'cancelled' }) {
//   return (
//     <div
//       className={cn(
//         'size-[25px] rounded-full border-2 flex items-center justify-center',
//         variant === 'done' ? 'border-[#1C1C1C] bg-[#1C1C1C]' : 'border-[#DD4132] bg-[#DD4132]'
//       )}
//     >
//       {variant === 'done' ? (
//         // <Check className="size-3.5 text-[#1C1C1C]" strokeWidth={3} />
//         <img src={greenCheck}></img>
//       ) : (
//        <img src={cancelCircle}></img>
//       )}
//     </div>
//   );
// }

// function StepTimeline({
//   steps,
// }: {
//   steps: { label: string; time?: string; variant?: 'done' | 'cancelled' }[];
// }) {
//   return (
//     <div className="flex flex-col gap-1.5 mb-[15px]">
//       <div className="flex items-center">
//         {steps.map((s, i) => (
//           <div key={s.label} className={cn('flex items-center', i < steps.length - 1 && 'flex-1')}>
//             <TimelineDot variant={s.variant ?? 'done'} />
//             {i < steps.length - 1 && (
//               <div
//                 className={cn(
//                   'h-[7px] flex-1',
//                 steps[i + 1]?.variant === 'cancelled'
//   ? 'bg-[linear-gradient(to_right,#1C1C1C_0%,#1C1C1C_60%,#E5E5E5_60%,#E5E5E5_100%)]'
//   : 'bg-[#1C1C1C]'
//                 )}
//               />
//             )}
//           </div>
//         ))}
//       </div>
//       <div className="flex justify-between">
//         {steps.map((s, i) => (
//           <div
//             key={s.label}
//             className={cn('flex flex-col', i === 0 && 'items-start', i === steps.length - 1 && 'items-end', i > 0 && i < steps.length - 1 && 'items-center')}
//           >
//             <span className="text-[14px] font-semibold text-[#1C1C1C]">{s.label}</span>
//             <span className="text-[12px] text-[#1C1C1C]">{s.time}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// function StopsTimeline({ stops }: { stops: RideStop[] }) {
//   return (
//     <div className="flex flex-col">
//       {stops.map((s, i) => {
//         const isFirst = i === 0;
//         const isLast = i === stops.length - 1;
//         return (
//           <div key={`${s.label}-${i}`} className="flex items-stretch gap-3">
//             <div className="flex flex-col items-center w-4">
//               {/* <div className="h-2 w-px border-l border-dashed border-[#C9C9C9] opacity-0" /> */}
//               {isFirst ? (
//                 <div className="size-5 rounded-full bg-[#1C1C1C]" />
//               ) : isLast ? (
//                 <div className="size-4 rounded-[3px] bg-[#1C1C1C]" />
//               ) : (
//                 <div className="size-5 rounded-full border border-[#C9C9C9] bg-white text-[12px] font-semibold flex items-center justify-center">
//                   {i}
//                 </div>
//               )}
//               {!isLast && <div className="flex-1 w-px border-l border-dashed border-[#C9C9C9]" />}
//             </div>
//             <div className="flex-1 flex items-start justify-between pb-5 text-[14px]">
//               <span className="text-[#1C1C1C] -mt-0.5 font-semibold">{s.label}</span>
//               <span className="text-[12px] font-medium text-[#6B6B6B]">{s.time}</span>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// /* ------------------------------------------------------------------ */
// /* DETAILS PANEL (router)                                              */
// /* ------------------------------------------------------------------ */

// function RideDetailsPanel({ ride }: { ride: RideDetail }) {
//   return ride.status === 'Cancelled' ? <CancelledDetails ride={ride} /> : <CompletedDetails ride={ride} />;
// }

// /* ------------------------------------------------------------------ */
// /* COMPLETED / REFUNDED / NO-SHOW                                      */
// /* ------------------------------------------------------------------ */

// function CompletedDetails({ ride }: { ride: RideDetail }) {
//   const isMultiStop = !!ride.stops?.length;
//   const isCorporate = !!ride.isCorporate;
//   const discount = ride.fare?.discounts ?? 0;

//   return (
//     <div className="flex flex-col gap-4">
//       <PanelHeader ride={ride} />

//       {/* Timeline OR multi-stop list */}
//       {isMultiStop ? (
//         <>
//           <StopsTimeline stops={ride.stops!} />
//           <hr className="border-[#E5E5E5]" />
//         </>
//       ) : (
//         <>
//           <StepTimeline
//             steps={[
//               { label: 'Driver arrived', time: ride.timeline?.driverArrived },
//               { label: 'Picked up', time: ride.timeline?.pickedUp },
//               { label: 'Dropped off', time: ride.timeline?.droppedOff },
//             ]}
//           />
//           <RouteCard
//             from={firstPart(ride.pickupLocation)}
//             fromAddr={ride.pickupLocation}
//             to={firstPart(ride.dropoffLocation)}
//             toAddr={ride.dropoffLocation}
//             footerText={
//               isCorporate
//                 ? ride.dropoffBy && `Drop-off by: ${ride.dropoffBy}`
//                 : ride.rideType?.toLowerCase().includes('premium')
//                   ? undefined
//                   : ride.scheduledPickup && `Pickup At: ${ride.scheduledPickup}`
//             }
//             badge={isCorporate ? undefined : ride.passengersCount}
//           />
//         </>
//       )}

//       {/* Info rows */}
//       <div className="flex flex-col gap-2.5">
//         <InfoRow label="Ride category">{ride.rideCategory}</InfoRow>
//         <InfoRow label="Ride type">{ride.rideType}</InfoRow>
//         {ride.deal && (
//           <InfoRow label="Deal">
//             {ride.deal.label}
//             {ride.deal.percent != null && <span className="text-[#DD4132]"> ({ride.deal.percent}%)</span>}
//           </InfoRow>
//         )}
//         {ride.vehicleSize && <InfoRow label="Vehicle Size">{ride.vehicleSize}</InfoRow>}
//         {!isMultiStop &&
//           (isCorporate ? (
//             <InfoRow label="Scheduled drop-off">{ride.scheduledDropoff ?? ride.scheduledPickup}</InfoRow>
//           ) : (
//             <InfoRow label="Scheduled pickup">{ride.scheduledPickup}</InfoRow>
//           ))}
//         <InfoRow label="Ride duration • distance">{ride.rideDuration}</InfoRow>
//         <InfoRow label="Paid via">{isCorporate ? (ride.payerName ?? ride.paidVia) : ride.paidVia}</InfoRow>
//         {ride.transactionId && (
//           <InfoRow label="Transaction ID" copy={ride.transactionId}>
//             {ride.transactionId}
//           </InfoRow>
//         )}
//       </div>

//       <DriverCard ride={ride} />

//       {/* Payment breakdown (Corporate me nahi aata) */}
//       {!isCorporate && (
//         <PaymentTable
//           rows={[
//             { label: 'Ride fare', value: fmt(ride.fare?.baseFare) },
//             { label: 'Waiting charges', value: fmt(ride.fare?.waitingCharges) },
//             {
//               label: 'Discounts / credits',
//               value: discount > 0 ? `-${fmt(discount)}` : fmt(0),
//               tone: discount > 0 ? 'red' : undefined,
//             },
//             { label: 'HST(0%)', value: fmt(ride.fare?.hst) },
//           ]}
//           total={{ label: 'Total paid', value: fmt(ride.fare?.total) }}
//         />
//       )}

//       <DownloadButton />
//     </div>
//   );
// }

// /* ------------------------------------------------------------------ */
// /* CANCELLED (user / admin / driver)                                   */
// /* ------------------------------------------------------------------ */

// function CancelledDetails({ ride }: { ride: RideDetail }) {
//   const c = (ride.cancellation ?? {}) as RideCancellation;
//   const byDriver = c.cancelledBy === 'Driver';
//   // const byUser = c.cancelledBy === 'You';
//   const byUser = c.cancelledBy === 'User';
//   const isMultiStop = !!ride.stops?.length;
//   const isAuthMode = c.paymentMode === 'authorisation';
//   const hasCompensation = (c.compensation ?? 0) > 0;
//   const driverArrived = byUser && c.timeStatus === 'arrived';

//   // top info line (Figma texts)
//   const defaultInfo = (() => {
//     if (byUser) {
//       if (c.timeStatus === 'on_the_way') return 'Your driver was on the way when you cancelled.';
//       if (c.timeStatus === 'arrived') return 'Your driver had arrived when you cancelled.';
//       if (c.timeStatus === 'not_assigned') return 'No driver was assigned when you cancelled.';
//     }
//     if (byDriver) return 'Your driver cancelled the ride. Your payment has been refunded in full.';
//     return undefined;
//   })();
//   const infoText = c.infoMessage ?? defaultInfo;

//  // const cancelledByLabel = byUser ? 'Cancelled by you' : `Cancelled by ${byDriver ? 'driver' : c.cancelledBy}`;
   
//  const cancelledByLabel = byUser
//   ? 'Cancelled by you'
//   : byDriver
//     ? 'Cancelled by driver'
//     : 'Cancelled by Mie Ride';

//   return (
//     <div className="flex flex-col gap-4">
//       <PanelHeader ride={ride} />

//       {/* Red banner */}
//       <div className="flex items-center gap-3 bg-[#FFE9E7] p-[15px] rounded-[10px]">
//         <div className="size-[50px] rounded-full bg-[#DD4132] flex items-center justify-center shrink-0">
//         <img src={cancelCircle} className='size-7.5'></img>
//         </div>
//         <div className="flex flex-col">
//           <p className="text-[16px] font-bold text-[#1C1C1C]">Ride cancelled</p>
//           <p className="text-[12px] font-semibold text-[#1C1C1C]">
//             {ride.cancelledDate ?? ride.date} • {c.time}
//           </p>
//           <p className="text-[12px] font-medium text-[#6B6B6B]">{cancelledByLabel}</p>
//         </div>
//       </div>

//       {/* Group not completed OR info line */}
//       {c.groupNotCompleted ? (
//         <div className="flex flex-col gap-1">
//           <div className="flex items-center justify-between">
//             <span className="text-[12px] font-bold text-[#1C1C1C]">Group not completed</span>
//             <span className="px-[18.5px] py-[2.5px] rounded-full bg-[#E5E5E5] text-[12px] text-[#1C1C1C]">
//               {c.groupNotCompleted.joined} of {c.groupNotCompleted.required} riders
//             </span>
//           </div>
//           <p className="text-[12px] text-[#6B6B6B]">{c.groupNotCompleted.message}</p>
//         </div>
//       ) : (
//         infoText && <Hint text={infoText} />
//       )}

//       {/* Driver arrived then user cancelled -> mini timeline */}
//       {driverArrived && (
//         <StepTimeline
//           steps={[
//             { label: 'Driver arrived', time: c.arrivedTime ?? ride.timeline?.driverArrived },
//             { label: 'Ride Cancelled', time: c.cancelledAtTime ?? c.time, variant: 'cancelled' },
//           ]}
//         />
//       )}

//       {/* Route: multi-stop => rows, else card */}
//       {isMultiStop ? (
//         <div className="flex flex-col gap-2.5">
//           {ride.stops!.map((s, i, arr) => (
//             <InfoRow
//               key={`${s.label}-${i}`}
//               label={i === 0 ? 'Pickup' : i === arr.length - 1 ? 'Drop-off' : `Stop-${i}`}
//             >
//               {s.label}
//             </InfoRow>
//           ))}
//         </div>
//       ) : (
//         <RouteCard
//           from={firstPart(ride.pickupLocation)}
//           fromAddr={ride.pickupLocation}
//           to={firstPart(ride.dropoffLocation)}
//           toAddr={ride.dropoffLocation}
//         />
//       )}

//       {/* Ride info rows */}
//       <div className="flex flex-col gap-2.5">
//         <InfoRow label="Ride category">{ride.rideCategory}</InfoRow>
//         <InfoRow label="Ride type">{ride.rideType}</InfoRow>
//         {ride.vehicleSize && <InfoRow label="Vehicle Size">{ride.vehicleSize}</InfoRow>}
//         {!isMultiStop && ride.scheduledPickup && <InfoRow label="Scheduled pickup">{ride.scheduledPickup}</InfoRow>}
//         {!!ride.passengersCount && !isMultiStop && !ride.vehicleSize && (
//           <InfoRow label="Passengers">{ride.passengersCount}</InfoRow>
//         )}
//       </div>

//       {/* Driver (sirf jab assign tha) */}
//       {c.timeStatus !== 'not_assigned' && <DriverCard ride={ride} />}

//       {/* Payment breakdown */}
//       {isAuthMode ? (
//         <PaymentTable
//           rows={[
//             { label: 'Preauthorised amount', value: fmt(ride.fare?.total) },
//             { label: 'Cancellation fee', value: fmt(c.cancellationFee) },
//           ]}
//           total={{ label: 'Total charged', value: fmt(0) }}
//         />
//       ) : (
//         <PaymentTable
//           rows={[
//             { label: 'Amount paid', value: fmt(ride.fare?.total) },
//             { label: 'Cancellation fee', value: fmt(c.cancellationFee) },
//             ...(hasCompensation
//               ? [{ label: 'Assured compensation', value: `+${fmt(c.compensation)}`, tone: 'green' as const }]
//               : []),
//           ]}
//           total={{
//             label: hasCompensation ? 'Total refund & compensation' : 'Refund amount',
//             value: fmt((c.refundAmount ?? 0) + (c.compensation ?? 0)),
//           }}
//         />
//       )}

//       {/* Payment / refund details */}
//       {isAuthMode ? (
//         <div className="flex flex-col gap-2.5">
//           <InfoRow label="Payment Method">{ride.paidVia}</InfoRow>
//           {c.authorisationStatus && (
//             <InfoRow label="Authorisation status">
//               <Pill>{c.authorisationStatus}</Pill>
//             </InfoRow>
//           )}
//           {c.authorisationId && (
//             <InfoRow label="Authorisation ID" copy={c.authorisationId}>
//               {c.authorisationId}
//             </InfoRow>
//           )}
//           <div className="bg-[#E9E9E9] p-3 rounded-[5px] flex flex-col items-center gap-1 text-center">
//             <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#1C1C1C]">
//               <ShieldCheck className="size-4" /> You haven&apos;t been charged
//             </div>
//             <p className="text-[11px] text-[#4A4A4A] leading-relaxed">
//               {c.message ??
//                 'Your payment hold has been released. Your bank may take some time to remove it from your account.'}
//             </p>
//           </div>
//         </div>
//       ) : (
//         <div className="flex flex-col gap-2.5">
//           {hasCompensation ? (
//             <>
//               <InfoRow label="Ride refund">{fmt(c.refundAmount)}</InfoRow>
//               <InfoRow label="Refunded to">{c.refundMethod}</InfoRow>
//               {c.refundStatus && (
//                 <InfoRow label="Refund status">
//                   <Pill>{c.refundStatus}</Pill>
//                 </InfoRow>
//               )}
//               {c.refundId && (
//                 <InfoRow label="Refund ID" copy={c.refundId}>
//                   {c.refundId}
//                 </InfoRow>
//               )}
//               <hr className="border-[#E5E5E5]" />
//               {c.creditedTo && <InfoRow label="Credited to">{c.creditedTo}</InfoRow>}
//               {c.creditStatus && <InfoRow label="Credit status">{c.creditStatus}</InfoRow>}
//               {c.authorisationId && (
//                 <InfoRow label="Authorisation ID" copy={c.authorisationId}>
//                   {c.authorisationId}
//                 </InfoRow>
//               )}
//             </>
//           ) : (
//             <>
//               <InfoRow label="Paid via">{ride.paidVia}</InfoRow>
//               {c.refundMethod && <InfoRow label="Refund to">{c.refundMethod}</InfoRow>}
//               {c.refundStatus && (
//                 <InfoRow label="Refund status">
//                   <Pill>{c.refundStatus}</Pill>
//                 </InfoRow>
//               )}
//               {c.refundId && (
//                 <InfoRow label="Refund ID" copy={c.refundId}>
//                   {c.refundId}
//                 </InfoRow>
//               )}
//             </>
//           )}
//           {c.message && <NoteBox>{c.message}</NoteBox>}
//         </div>
//       )}

//       <DownloadButton />
//     </div>
//   );
// }


/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-explicit-any */
// src/components/directory/user-directory/user-ride-history-tab.tsx

import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, ArrowRight, Download, Copy, Info, ShieldCheck, Star } from 'lucide-react';
import { cn } from '@/utils/cn';
import car from '@/assets/icons/car.svg';
import { riderRidesQuery, rideDetailsQuery } from '../hooks/use-directory';
import { getRideReceipt, } from '../apis/directory.api';
import {type RideTab} from '@/types/directory.types';
import type { Ride } from '@/types/directory.types';
import userBg from '@/assets/icons/user-bg-new.svg';
import carFill from '@/assets/icons/carFill.svg';
import greenCheck from '@/assets/icons/tickNeon.svg';
import cancelCircle from '@/assets/icons/cancel-circle.svg';
import { storageUrl } from '@/utils/storage-url';
import { downloadReceiptHtml } from './ride-receipt';
import { Pagination } from '@/components/common/ui/pagination';

type RideStatus = 'Complete' | 'Cancelled' | 'Refunded' | 'No-show' | 'Upcoming';
type CancelledBy = 'User' | 'Driver' | 'Admin' | 'System';
type TimeStatus = 'on_the_way' | 'arrived' | 'not_assigned';

export interface RideStop {
  label: string; // "9 Iguana Trail, Brampton, ON"
  time?: string; // "09:10 AM"
}

export interface RideCancellation {
  cancelledBy: CancelledBy;
  time: string; // "2:00 PM"
  timeStatus?: TimeStatus;
  arrivedTime?: string; // "01:55 PM"  (driver arrived case)
  cancelledAtTime?: string; // "01:58 PM"
  infoMessage?: string; // top info line (override)
  // group not completed (admin)
  groupNotCompleted?: { joined: number; required: number; message: string };
  // payment
  paymentMode?: 'refund' | 'authorisation';
  cancellationFee?: number;
  refundAmount?: number;
  compensation?: number; // assured compensation
  refundMethod?: string; // "Apple Pay" | "Mie Wallet"
  refundStatus?: string; // "Full refund issued" | "Partial refund issued" | "Refund not eligible" | "Refunded"
  refundId?: string;
  creditedTo?: string;
  creditStatus?: string;
  authorisationStatus?: string; // "Released"
  authorisationId?: string;
  message?: string; // grey footer note
}

export type RideDetail = Ride & {
  reference?: string; // "BID-00234"
  passengersCount?: number;
  deal?: { label: string; percent?: number };
  stops?: RideStop[];
  vehicleSize?: string;
  driverRating?: string | number;
  timeline?: { driverArrived?: string; pickedUp?: string; droppedOff?: string };
  isCorporate?: boolean;
  dropoffBy?: string;
  scheduledDropoff?: string;
  payerName?: string;
  cancellation?: RideCancellation & Record<string, any>;
    hstPercent?: number;
    driverPhoto?: string
};

/* ------------------------------------------------------------------ */
/* CONSTANTS + HELPERS                                                 */
/* ------------------------------------------------------------------ */

const FILTERS = ['All Rides', 'Completed', 'Cancelled', 'Refunded', 'No-Show'] as const;

const FILTER_TO_TAB: Record<string, RideTab> = {
  'All Rides': 'all',
  Completed: 'completed',
  Cancelled: 'cancelled',
  Refunded: 'refunded',
  'No-Show': 'no_show',
};

const STATUS_MAP: Record<string, RideStatus> = {
  completed: 'Complete',
  complete: 'Complete',
  cancelled: 'Cancelled',
  refunded: 'Refunded',
  no_show: 'No-show',
  upcoming: 'Upcoming',
};

const STATUS_STYLES: Record<string, string> = {
  Complete: 'bg-[#E2FFEB] text-[#00A431]',
  Cancelled: 'bg-[#FFECEB] text-[#DD4132]',
  Refunded: 'bg-[#E3EFFF] text-[#3B82F6]',
  'No-show': 'bg-[#FFF4DD] text-[#F5A524]',
  Upcoming: 'bg-[#E3EFFF] text-[#3B82F6]',
};

const fmt = (n?: number | null) => `$${(n ?? 0).toFixed(2)}`;
const initials = (name?: string) =>
  (name || 'JD')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
const firstPart = (s?: string) => s?.split(',')[0] ?? '';


const num = (v: any) => (v == null || v === '' ? 0 : Number(v));

const API_DT_RE = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const fmtDay = (iso?: string | null) => {
  const m = iso?.match(API_DT_RE);
  return m ? `${m[3]} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : '';
};

const fmtClock = (iso?: string | null) => {
  const m = iso?.match(API_DT_RE);
  if (!m) return '';
  const h = Number(m[4]);
  return `${String(h % 12 || 12).padStart(2, '0')}:${m[5]} ${h >= 12 ? 'PM' : 'AM'}`;
};


const fmtDateOnly = (d: string) =>
  new Date(`${d}T00:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });


const to12 = (t?: string | null) => {
  if (!t) return '';

  const [h = 0, m = 0] = t.split(':').map(Number);

  if (!Number.isFinite(h) || !Number.isFinite(m)) return '';

  return `${String(h % 12 || 12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
};


const defined = <T extends object>(o: T) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

function useDebounce<T>(value: T, delay = 400) {
  const [d, setD] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setD(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return d;
}

/* ------------------------------------------------------------------ */
/* RESPONSE MAPPERS                                                    */
           
/* ------------------------------------------------------------------ */


function mapRide(r: any): RideDetail {
  const day = r.depart_date ? fmtDateOnly(r.depart_date) : fmtDay(r.created_at);
  const isCancelled = !!r.cancelled_at;
  const fee = num(r.cancellation_fee);

  return {
    id: String(r.id), 
    reference: r.reference, 
    status: STATUS_MAP[String(r.status ?? '').toLowerCase()] ?? r.status,
    date: day,
    scheduledPickup: r.depart_date ? `${day} • ${to12(r.depart_time)}` : 'ASAP',
    pickupLocation: r.pickup_address,
    dropoffLocation: r.dropoff_address,
    rideType: r.ride_name,
    rideCategory: r.category,
    passengersCount: r.passengers,
    vehicleSize: r.vehicle_size ?? undefined,
    paidVia: r.payment_method,
    deal: r.deal_title ? { label: r.deal_title, percent: num(r.discount_percent) } : undefined,
    driverName: r.driver?.name,
    driverPhoto: r.driver?.photo ?? undefined,
    driverRating: r.driver?.rating != null ? Number(r.driver.rating).toFixed(1) : undefined,
    vehicleModel: r.driver?.vehicle,
    vehiclePlate: r.driver?.vehicle_no,
    fare: {
      baseFare: num(r.base_fare),
      hst: num(r.hst),
      discounts: num(r.discount_amount),
      total: num(r.fare_total),
    },
    cancellation: isCancelled
      ? {
          time: fmtClock(r.cancelled_at),
          cancellationFee: fee,
          refundAmount: Math.max(num(r.fare_total) - fee, 0),
        }
      : undefined,
    cancelledDate: isCancelled ? fmtDay(r.cancelled_at) : undefined,
  } as RideDetail;
}
const CANCELLED_BY: Record<string, CancelledBy> = {
  rider: 'User',
  user: 'User',
  driver: 'Driver',
  admin: 'Admin',
  system: 'System',
};

function mapRideDetails(d: any): Partial<RideDetail> {
  if (!d?.ride) return {};
  const r = d.ride;
  const p = d.payment ?? {};
  const c = d.cancellation;
  const tl: any[] = d.timeline ?? [];
  const pickup = tl.find((t) => t.kind === 'pickup');
  const dropoff = tl.find((t) => t.kind === 'dropoff');


  const stopSrc: any[] = d.stops?.length ? d.stops : tl.length > 2 ? tl : [];
  const stops = stopSrc.map((s) => ({
    label: s.address ?? s.label,
    time: fmtClock(s.scheduled_at ?? s.time),
  }));

  const mins = d.duration_minutes;
  const km = r.distance_km ? `${r.distance_km} km` : '';
  const rideDuration = [mins != null ? `${mins} min` : '', km].filter(Boolean).join(' • ');

  const cancelledBy = CANCELLED_BY[String(c?.cancelled_by ?? '').toLowerCase()] ?? 'System';
  const joined = num(c?.group_joined);
  const required = num(c?.group_min_to_confirm);
  const groupNotCompleted =
    c && cancelledBy !== 'User' && cancelledBy !== 'Driver' && required > 0 && joined < required
      ? { joined, required, message: c.note ?? '' }
      : undefined;

  return {
    stops: stops.length ? stops : undefined,
    rideDuration: rideDuration || undefined,
    paidVia: p.method,
    transactionId: p.transaction_ref,
    hstPercent: num(p.hst_percent),
    timeline: {
      driverArrived: fmtClock(pickup?.arrived_at),
      pickedUp: fmtClock(pickup?.completed_at),
      droppedOff: fmtClock(dropoff?.completed_at),
    },
    fare: {
      baseFare: num(p.base_fare_before_discount ?? p.base_fare),
      waitingCharges: num(p.waiting_charge),
      discounts: num(p.discount_amount),
      hst: num(p.hst),
      total: num(p.amount_paid ?? r.fare_total),
    },
    cancellation: c
      ? {
          cancelledBy,
          time: fmtClock(c.cancelled_at),
          timeStatus: c.driver_arrived_at ? 'arrived' : r.driver ? 'on_the_way' : 'not_assigned',
          arrivedTime: fmtClock(c.driver_arrived_at),
          cancelledAtTime: fmtClock(c.cancelled_at),
          infoMessage: c.note ?? undefined,
          groupNotCompleted,
          paymentMode: p.authorisation_id || p.authorisation_status ? 'authorisation' : 'refund',
          authorisationStatus: p.authorisation_status ?? undefined,
          authorisationId: p.authorisation_id ?? undefined,
          cancellationFee: num(c.cancellation_fee),
          refundAmount: num(c.refund_amount),
          compensation: num(c.compensation_amount),
          refundMethod: c.refund_to === 'Wallet' ? 'Mie Wallet' : c.refund_to,
          refundStatus: c.refund_status,
          refundId: c.refund_ref,
          creditedTo: c.compensation_to ?? undefined,
          message: c.refund_note ?? undefined,
        }
      : undefined,
  } as Partial<RideDetail>;
}

/* ------------------------------------------------------------------ */
/* MAIN TAB                                                            */
/* ------------------------------------------------------------------ */

export function UserRideHistoryTab({ userId }: { userId: string | number }) {
  const [selectedRideId, setSelectedRideId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All Rides');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search);

  const [prevSearch, setPrevSearch] = useState(debouncedSearch);
if (prevSearch !== debouncedSearch) {
  setPrevSearch(debouncedSearch);
  setPage(1);
  setSelectedRideId(null);
}

const { data, isLoading, isFetching } = useQuery(
  riderRidesQuery(userId, {
    page,
    limit: 20,
    tab: FILTER_TO_TAB[activeFilter] ?? 'all',
    search: debouncedSearch,
  })
);


const lastPage = data?.last_page ?? 1;

// Show skeleton only when there is nothing to show yet (first load).
// For refetches, keep the old rows visible + dim them.
const rawItems: any[] = data?.data ?? [];
const showListSkeleton = isLoading || (isFetching && rawItems.length === 0);
const dimList = isFetching && rawItems.length > 0;
 
  const filteredRides = rawItems.map(mapRide);

 

  const groupedRides = filteredRides.reduce<{ date: string; items: RideDetail[] }[]>((acc, ride) => {
    const last = acc[acc.length - 1];
    if (last && last.date === ride.date) last.items.push(ride);
    else acc.push({ date: ride.date, items: [ride] });
    return acc;
  }, []);

  const { data: rawDetails, isFetching: detailsFetching } = useQuery(
  rideDetailsQuery(userId, selectedRideId)
);

const listRide = filteredRides.find((r) => r.id === selectedRideId);
const detailsReady = !!rawDetails && !detailsFetching;
const selectedRide: RideDetail | undefined =
  listRide && detailsReady ? { ...listRide, ...defined(mapRideDetails(rawDetails)) } : undefined;

// While the details query is in flight for a newly selected ride:
const showDetailsSkeleton = !!selectedRideId && listRide && !detailsReady;

  return (
    // 👇 Parent container ko fixed height dein (apne modal ke hisaab se adjust karein)
    <div className="flex flex-col gap-5 w-full h-full max-h-[calc(100vh-200px)]">
      {/* Header (Fixed - Scroll nahi hoga) */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex bg-[#F7F7F7] rounded-[20px]">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => {
                setActiveFilter(f);
                setPage(1);
                setSelectedRideId(null);
              }}
              className={cn(
                'px-[35.5px] py-[8.5px] rounded-[21.8px] text-[12px] font-medium transition-colors',
                activeFilter === f ? 'bg-[#353535] text-white' : 'text-[#1C1C1E] hover:bg-[#E5E5E5]'
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <div className='flex gap-3'>
           <Pagination
            page={page}
totalPages={lastPage}
            disabled={isFetching}
            onPageChange={setPage}
          />
        <div className="relative w-[240px]">
          <Search className="absolute left-2 top-1/2 size-6 -translate-y-1/2 text-[#1C1C1C]" strokeWidth={1.5} />
          <input
            type="text"
            value={search}
onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full h-[35px] pl-8 pr-3 rounded-full border border-[#6B6B6B] border-[0.5px] text-[12px] outline-none placeholder:text-[#1C1C1C]"
          />
        </div>
        </div>
      
      </div>

      {/* Body: Left List & Right Details */}
      <div className="flex gap-5 flex-1 min-h-0">
        {/* LEFT COLUMN: Rides List (Independent Scroll) */}
       <div
  className={cn(
    'flex-1 flex flex-col gap-4 overflow-y-auto transition-opacity [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden',
    dimList && 'opacity-60'
  )}
>
     {showListSkeleton ? (
  <RideListSkeleton groups={3} rowsPerGroup={3} />
) : groupedRides.length === 0 ? (
  <p className="p-10 text-center text-[12px] text-[#6B6B6B]">No rides found.</p>
) : null}
          {groupedRides.map((group) => (
            <div key={group.date} className="flex flex-col gap-2">
              <p className="text-[12px] font-medium text-[#6B6B6B]">{group.date}</p>
              <div className="rounded-[15px] p-2.5 border border-[#E5E5E5] bg-white">
                {group.items.map((ride, idx) => {
                  const isSelected = selectedRideId === ride.id;
                  const amount =
                    ride.status === 'Cancelled' || ride.status === 'Refunded'
                      ? (ride.cancellation?.refundAmount ?? ride.fare?.total ?? 0)
                      : (ride.fare?.total ?? 0);
                  return (
                    <div key={ride.id}>
                      <div
                        onClick={() => setSelectedRideId(ride.id)}
                        className={cn(
                          'flex items-center gap-3 py-1.5 px-2.5 cursor-pointer transition-colors rounded-[15px]',
                          isSelected ? 'bg-[#E5E5E5]' : 'hover:bg-[#E5E5E5]'
                        )}
                      >
                        <div className="size-10 rounded-[10px] bg-[#F3FFC4] text-[#1C1C1C] flex items-center justify-center font-bold text-[14px] shrink-0">
                          {initials(ride.passengerName)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[14px] font-semibold text-[#1C1C1C]">
                            {firstPart(ride.pickupLocation)} → {firstPart(ride.dropoffLocation)}
                          </p>
                          <p className="text-[12px] text-[#6B6B6B]">
                            {ride.reference} • {ride.rideType}
                          </p>
                          <p className="text-[12px] text-[#6B6B6B]">{ride.scheduledPickup}</p>
                        </div>
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <div className="flex items-center gap-3">
                            <span className="text-[16px] font-bold text-[#1C1C1C]">{fmt(amount)}</span>
                            <span
                              className={cn(
                                'px-3.5 py-0.5 rounded-[5px] text-[12px] font-medium',
                                STATUS_STYLES[ride.status as string] ?? 'bg-[#F0F0F0] text-[#1C1C1C]'
                              )}
                            >
                              {ride.status}
                            </span>
                          </div>
                          <button className="text-[12px] font-medium text-[#1C1C1C] flex items-center gap-1 hover:underline">
                            View details <ArrowRight className="size-3" />
                          </button>
                        </div>
                      </div>
                      {idx < group.items.length - 1 && <div className="mx-4 border-b border-[#E5E5E5]" />}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

        
        </div>

        {/* RIGHT COLUMN: Details (Independent Scroll) */}
        <div className="w-[450px] shrink-0 bg-white border border-[#E5E5E5] rounded-[20px] p-5 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {showDetailsSkeleton ? (
  <RideDetailsSkeleton />
) : selectedRide ? (
  <RideDetailsPanel ride={selectedRide} riderId={userId} />
) : (
  <div className="flex flex-col items-center justify-center h-full text-center px-10 pb-20 pt-10">
    <div className="relative mb-6">
      <div className="absolute inset-0 bg-[#D0FF13] blur-[50px] opacity-60 rounded-full" />
      <div className="relative size-[100px] rounded-full bg-[#D0FF13] flex items-center justify-center">
        <img src={car} alt="Car" />
      </div>
    </div>
    <h3 className="text-[20px] font-bold text-[#1C1C1C] mb-2">No Ride Selected</h3>
    <p className="text-[16px] font-medium text-[#1C1C1C] max-w-[300px] leading-relaxed">
      Please select a ride from list to view detail and more info.
    </p>
  </div>
)}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// SKELETONS
// ==========================================
function SkeletonBox({ className }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-[#E5E5E5] ${className ?? ''}`} />;
}

function RideRowSkeleton() {
  return (
    <div className="flex items-center gap-3 py-1.5 px-2.5 animate-pulse">
      <SkeletonBox className="size-10 rounded-[10px] shrink-0" />
      <div className="flex-1 min-w-0 flex flex-col gap-1.5">
        <SkeletonBox className="h-3.5 w-3/5" />
        <SkeletonBox className="h-2.5 w-2/5" />
        <SkeletonBox className="h-2.5 w-1/3" />
      </div>
      <div className="flex flex-col items-end gap-2 shrink-0">
        <div className="flex items-center gap-3">
          <SkeletonBox className="h-4 w-14" />
          <SkeletonBox className="h-[22px] w-[78px] rounded-[5px]" />
        </div>
        <SkeletonBox className="h-3 w-20" />
      </div>
    </div>
  );
}

function RideListSkeleton({ groups = 3, rowsPerGroup = 3 }: { groups?: number; rowsPerGroup?: number }) {
  return (
    <>
      {Array.from({ length: groups }).map((_, g) => (
        <div key={g} className="flex flex-col gap-2">
          <SkeletonBox className="h-3 w-20 animate-pulse" />
          <div className="rounded-[15px] p-2.5 border border-[#E5E5E5] bg-white">
            {Array.from({ length: rowsPerGroup }).map((_, r) => (
              <div key={r}>
                <RideRowSkeleton />
                {r < rowsPerGroup - 1 && <div className="mx-4 border-b border-[#E5E5E5]" />}
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

function RideDetailsSkeleton() {
  return (
    <div className="flex flex-col gap-4 animate-pulse">
      {/* Panel header */}
      <div className="flex items-center justify-between">
        <SkeletonBox className="h-[26px] w-32 rounded-[7px]" />
        <SkeletonBox className="h-[26px] w-[100px] rounded-[7px]" />
      </div>

      {/* Step timeline */}
      <div className="flex items-center">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center flex-1 last:flex-none">
            <SkeletonBox className="size-[25px] rounded-full" />
            {i < 2 && <SkeletonBox className="h-[7px] flex-1 rounded-none" />}
          </div>
        ))}
      </div>

      {/* Route card */}
      <div className="rounded-[10px] bg-white p-4 py-[9.5px] border border-[#E5E5E5]">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <SkeletonBox className="h-3.5 w-24" />
            <SkeletonBox className="h-2.5 w-28" />
          </div>
          <SkeletonBox className="h-4 w-6" />
          <div className="flex flex-col gap-1.5 items-end">
            <SkeletonBox className="h-3.5 w-24" />
            <SkeletonBox className="h-2.5 w-28" />
          </div>
        </div>
      </div>

      {/* Info rows */}
      <div className="flex flex-col gap-2.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex justify-between items-center">
            <SkeletonBox className="h-3 w-24" />
            <SkeletonBox className="h-3.5 w-20" />
          </div>
        ))}
      </div>

      {/* Driver card */}
      <div className="flex items-center justify-between rounded-[10px] border border-[#E5E5E5] p-2.5">
        <div className="flex items-center gap-[5px]">
          <SkeletonBox className="size-10 rounded-full" />
          <div className="flex flex-col gap-1.5">
            <SkeletonBox className="h-3.5 w-24" />
            <SkeletonBox className="h-2.5 w-20" />
          </div>
        </div>
        <SkeletonBox className="h-[30px] w-[150px] rounded-[15px]" />
      </div>

      {/* Payment table */}
      <div className="flex flex-col gap-2">
        <SkeletonBox className="h-5 w-40" />
        <SkeletonBox className="h-[26px] w-full rounded-none" />
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="grid grid-cols-2 py-1.5 border-b border-[#EDEDED]">
            <SkeletonBox className="h-3 w-24 mx-auto" />
            <SkeletonBox className="h-3 w-14 mx-auto" />
          </div>
        ))}
        <SkeletonBox className="h-[28px] w-full rounded-none" />
      </div>

      {/* Download button */}
      <SkeletonBox className="h-[50px] w-full rounded-[10px] mt-2" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SMALL SHARED PIECES                                                 */
/* ------------------------------------------------------------------ */

function CopyBtn({ value }: { value: string }) {
  return (
    <button onClick={() => navigator.clipboard.writeText(value)} className="text-[#6B6B6B] hover:text-[#1C1C1C]">
      <Copy className="size-3.5" />
    </button>
  );
}

function InfoRow({
  label,
  children,
  copy,
}: {
  label: string;
  children: React.ReactNode;
  copy?: string;
}) {
  return (
    <div className="flex justify-between items-center text-[12px]">
      <span className="text-[#1C1C1C]">{label}</span>
      <div className="flex items-center gap-2">
        <span className="font-semibold text-[#1C1C1C] text-[14px]">{children}</span>
        {copy && <CopyBtn value={copy} />}
      </div>
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-[10px] py-[2px] rounded-[4px] bg-[#1C1C1C] text-[#D0FF13] text-[12px] font-medium">
      {children}
    </span>
  );
}

function Hint({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-2">
      <Info className="size-3.5 text-[#6B6B6B] shrink-0 mt-0.5" />
      <p className="text-[12px] text-[#6B6B6B] leading-snug">{text}</p>
    </div>
  );
}

function NoteBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#E5E5E5] p-3 py-[6.2px] rounded-[7px] text-[12px] font-medium text-[#1C1C1C] leading-relaxed text-center">
      {children}
    </div>
  );
}

function RouteCard({
  from,
  fromAddr,
  to,
  toAddr,
  footerText,
  badge,
}: {
  from: string;
  fromAddr?: string;
  to: string;
  toAddr?: string;
  footerText?: string;
  badge?: number;
}) {
  return (
    <div className="rounded-[10px] bg-white p-4 py-[9.5px] shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)]">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="text-[14px] font-semibold text-[#1C1C1C]">{from}</span>
          <span className="text-[12px] text-[#1C1C1C] w-[120px] truncate">{fromAddr}</span>
        </div>
        <ArrowRight className="size-6 text-[#1C1C1C]" strokeWidth={1} />
        <div className="flex flex-col gap-0.5 items-end min-w-0">
          <span className="text-[14px] font-semibold text-[#1C1C1C]">{to}</span>
          <span className="text-[12px] text-[#1C1C1C] w-[120px] truncate text-right">{toAddr}</span>
        </div>
      </div>
      {(footerText || badge) && (
        <div className="flex items-center justify-between mt-3">
          <span className="text-[12px] text-[#6B6B6B]">{footerText}</span>
          {!!badge && (
            <div className="bg-[#E5E5E5] px-1 w-[47px] h-[22px] rounded-[4px] flex items-center gap-1">
              <img src={userBg}></img>
              <span className="text-[12px] font-semibold text-[#1C1C1C]">{String(badge).padStart(2, '0')}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DriverCard({ ride }: { ride: RideDetail }) {
  if (!ride.driverName) return null;
  return (
    <div className="flex items-center justify-between rounded-[10px] border border-[#E5E5E5] p-2.5">
      <div className="flex items-center gap-[5px]">
       <img
  src={
    ride.driverPhoto
      ? storageUrl(ride.driverPhoto)
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(ride.driverName ?? 'D')}&background=e5e7eb&color=6b7280`
  }
  onError={(e) => {
    e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(ride.driverName ?? 'D')}&background=e5e7eb&color=6b7280`;
  }}
  className="size-10 rounded-full object-cover"
  alt="driver"
/>
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="text-[14px] font-semibold text-[#1C1C1C]">{ride.driverName}</span>
            {ride.driverRating && (
              <span className="flex items-center gap-0.5 text-[12px] font-medium text-[#1C1C1C]">
                <Star className="size-2.5 fill-[#FFB500] text-[#FFB500]" /> {ride.driverRating}
              </span>
            )}
          </div>
          <span className="text-[12px] font-medium text-[#1C1C1C]">{ride.vehicleModel}</span>
        </div>
      </div>
      {ride.vehiclePlate && (
        <div className="bg-[#E5E5E5] px-3 py-1.5 w-[150px] justify-center rounded-[15px] flex items-center gap-1.5">
          <img src={carFill} />
          <span className="text-[14px] font-bold leading-tight text-[#1C1C1C]">{ride.vehiclePlate}</span>
        </div>
      )}
    </div>
  );
}

function PaymentTable({
  title = 'Payment breakdown',
  rows,
  total,
}: {
  title?: string;
  rows: { label: string; value: string; tone?: 'red' | 'green' }[];
  total: { label: string; value: string };
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[16px] font-semibold text-[#1C1C1C]">{title}</span>
      <div className="text-[12px]">
        <div className="grid grid-cols-2 bg-[#E5E5E5] py-[5.5px] text-center font-medium text-[#1C1C1C] font-semibold text-[13px]">
          <span>Description</span>
          <span>Amount</span>
        </div>
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-2 py-1.5 text-center border-b border-[#EDEDED]">
            <span className="text-[#1C1C1C] text-[12px]">{r.label}</span>
            <span
              className={cn(
                'font-semibold text-[13px]',
                r.tone === 'red' && 'text-[#DD4132]',
                r.tone === 'green' && 'text-[#00A431]',
                !r.tone && 'text-[#1C1C1C]'
              )}
            >
              {r.value}
            </span>
          </div>
        ))}
        <div className="grid grid-cols-2 py-1.5 text-center text-[13px] bg-[#D0FF13] font-semibold text-[#1C1C1C]">
          <span>{total.label}</span>
          <span className="font-bold">{total.value}</span>
        </div>
      </div>
    </div>
  );
}

function DownloadButton({ riderId, rideId }: { riderId: string | number; rideId: string }) {
  const [loading, setLoading] = useState(false);

const handleDownload = async () => {
  try {
    setLoading(true);
    const data = await getRideReceipt(riderId, rideId);
    downloadReceiptHtml(data, `receipt-${data?.reference ?? rideId}.html`);
  } finally {
    setLoading(false);
  }
};

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      className="w-full h-[50px] bg-[#1C1C1C] hover:bg-black transition-colors text-white rounded-[10px] text-[16px] font-semibold flex items-center justify-center gap-2 mt-2 shadow-md disabled:opacity-60"
    >
      <Download className="size-4" /> {loading ? 'Preparing…' : 'Download Receipt'}
    </button>
  );
}

function PanelHeader({ ride }: { ride: RideDetail }) {
  return (
    <div className="flex items-center justify-between">
      <span className="bg-[#1C1C1C] text-white text-[12px] font-medium px-[13.2px] py-[6px] rounded-[7px]">
        Booking ID • {ride.reference}
      </span>
      <span
        className={cn(
          'px-4 py-1.5 rounded-[7px] w-[100px] text-[12px] font-medium text-center',
          STATUS_STYLES[ride.status as string] ?? 'bg-[#F0F0F0] text-[#1C1C1C]'
        )}
      >
        {ride.status}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* TIMELINE / STOPS                                                    */
/* ------------------------------------------------------------------ */

function TimelineDot({ variant }: { variant: 'done' | 'cancelled' }) {
  return (
    <div
      className={cn(
        'size-[25px] rounded-full border-2 flex items-center justify-center',
        variant === 'done' ? 'border-[#1C1C1C] bg-[#1C1C1C]' : 'border-[#DD4132] bg-[#DD4132]'
      )}
    >
      {variant === 'done' ? <img src={greenCheck}></img> : <img src={cancelCircle}></img>}
    </div>
  );
}

function StepTimeline({
  steps,
}: {
  steps: { label: string; time?: string; variant?: 'done' | 'cancelled' }[];
}) {
  return (
    <div className="flex flex-col gap-1.5 mb-[15px]">
      <div className="flex items-center">
        {steps.map((s, i) => (
          <div key={s.label} className={cn('flex items-center', i < steps.length - 1 && 'flex-1')}>
            <TimelineDot variant={s.variant ?? 'done'} />
            {i < steps.length - 1 && (
              <div
                className={cn(
                  'h-[7px] flex-1',
                  steps[i + 1]?.variant === 'cancelled'
                    ? 'bg-[linear-gradient(to_right,#1C1C1C_0%,#1C1C1C_60%,#E5E5E5_60%,#E5E5E5_100%)]'
                    : 'bg-[#1C1C1C]'
                )}
              />
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between">
        {steps.map((s, i) => (
          <div
            key={s.label}
            className={cn(
              'flex flex-col',
              i === 0 && 'items-start',
              i === steps.length - 1 && 'items-end',
              i > 0 && i < steps.length - 1 && 'items-center'
            )}
          >
            <span className="text-[14px] font-semibold text-[#1C1C1C]">{s.label}</span>
            <span className="text-[12px] text-[#1C1C1C]">{s.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StopsTimeline({ stops }: { stops: RideStop[] }) {
  return (
    <div className="flex flex-col">
      {stops.map((s, i) => {
        const isFirst = i === 0;
        const isLast = i === stops.length - 1;
        return (
          <div key={`${s.label}-${i}`} className="flex items-stretch gap-3">
            <div className="flex flex-col items-center w-4">
              {isFirst ? (
                <div className="size-5 rounded-full bg-[#1C1C1C]" />
              ) : isLast ? (
                <div className="size-4 rounded-[3px] bg-[#1C1C1C]" />
              ) : (
                <div className="size-5 rounded-full border border-[#C9C9C9] bg-white text-[12px] font-semibold flex items-center justify-center">
                  {i}
                </div>
              )}
              {!isLast && <div className="flex-1 w-px border-l border-dashed border-[#C9C9C9]" />}
            </div>
            <div className="flex-1 flex items-start justify-between pb-5 text-[14px]">
              <span className="text-[#1C1C1C] -mt-0.5 font-semibold">{s.label}</span>
              <span className="text-[12px] font-medium text-[#6B6B6B]">{s.time}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* DETAILS PANEL (router)                                              */
/* ------------------------------------------------------------------ */

function RideDetailsPanel({ ride, riderId }: { ride: RideDetail; riderId: string | number }) {
  return ride.status === 'Cancelled' || ride.status === 'Refunded' ? (
    <CancelledDetails ride={ride} riderId={riderId} />
  ) : (
    <CompletedDetails ride={ride} riderId={riderId} />
  );
}

/* ------------------------------------------------------------------ */
/* COMPLETED / REFUNDED / NO-SHOW                                      */
/* ------------------------------------------------------------------ */

function CompletedDetails({ ride, riderId }: { ride: RideDetail; riderId: string | number }) {
  const isMultiStop = !!ride.stops?.length;
  const isCorporate = !!ride.isCorporate;
  const discount = ride.fare?.discounts ?? 0;

  return (
    <div className="flex flex-col gap-4">
      <PanelHeader ride={ride} />

      {/* Timeline OR multi-stop list */}
      {isMultiStop ? (
        <>
          <StopsTimeline stops={ride.stops!} />
          <hr className="border-[#E5E5E5]" />
        </>
      ) : (
        <>
          <StepTimeline
            steps={[
              { label: 'Driver arrived', time: ride.timeline?.driverArrived },
              { label: 'Picked up', time: ride.timeline?.pickedUp },
              { label: 'Dropped off', time: ride.timeline?.droppedOff },
            ]}
          />
          <RouteCard
            from={firstPart(ride.pickupLocation)}
            fromAddr={ride.pickupLocation}
            to={firstPart(ride.dropoffLocation)}
            toAddr={ride.dropoffLocation}
            footerText={
              isCorporate
                ? ride.dropoffBy && `Drop-off by: ${ride.dropoffBy}`
                : ride.rideType?.toLowerCase().includes('premium')
                  ? undefined
                  : ride.scheduledPickup && `Pickup At: ${ride.scheduledPickup}`
            }
            badge={isCorporate ? undefined : ride.passengersCount}
          />
        </>
      )}

      {/* Info rows */}
      <div className="flex flex-col gap-2.5">
        <InfoRow label="Ride category">{ride.rideCategory}</InfoRow>
        <InfoRow label="Ride type">{ride.rideType}</InfoRow>
        {ride.deal && (
          <InfoRow label="Deal">
            {ride.deal.label}
            {ride.deal.percent != null && <span className="text-[#DD4132]"> ({ride.deal.percent}%)</span>}
          </InfoRow>
        )}
        {ride.vehicleSize && <InfoRow label="Vehicle Size">{ride.vehicleSize}</InfoRow>}
        {!isMultiStop &&
          (isCorporate ? (
            <InfoRow label="Scheduled drop-off">{ride.scheduledDropoff ?? ride.scheduledPickup}</InfoRow>
          ) : (
            <InfoRow label="Scheduled pickup">{ride.scheduledPickup}</InfoRow>
          ))}
        <InfoRow label="Ride duration • distance">{ride.rideDuration}</InfoRow>
        <InfoRow label="Paid via">{isCorporate ? (ride.payerName ?? ride.paidVia) : ride.paidVia}</InfoRow>
        {ride.transactionId && (
          <InfoRow label="Transaction ID" copy={ride.transactionId}>
            {ride.transactionId}
          </InfoRow>
        )}
      </div>

      <DriverCard ride={ride} />

      {/* Payment breakdown (Corporate me nahi aata) */}
      {!isCorporate && (
        <PaymentTable
          rows={[
            { label: 'Ride fare', value: fmt(ride.fare?.baseFare) },
            { label: 'Waiting charges', value: fmt(ride.fare?.waitingCharges) },
            {
              label: 'Discounts / credits',
              value: discount > 0 ? `-${fmt(discount)}` : fmt(0),
              tone: discount > 0 ? 'red' : undefined,
            },
           { label: `HST(${ride.hstPercent ?? 0}%)`, value: fmt(ride.fare?.hst) },
          ]}
          total={{ label: 'Total paid', value: fmt(ride.fare?.total) }}
        />
      )}

      <DownloadButton riderId={riderId} rideId={ride.id} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CANCELLED (user / admin / driver)                                   */
/* ------------------------------------------------------------------ */

function CancelledDetails({ ride, riderId }: { ride: RideDetail; riderId: string | number }) {
  const c = (ride.cancellation ?? {}) as RideCancellation;
  const byDriver = c.cancelledBy === 'Driver';
  const byUser = c.cancelledBy === 'User';
  const isMultiStop = !!ride.stops?.length;
  const isAuthMode = c.paymentMode === 'authorisation';
  const hasCompensation = (c.compensation ?? 0) > 0;
  const driverArrived = byUser && c.timeStatus === 'arrived';

  // top info line (Figma texts)
  const defaultInfo = (() => {
    if (byUser) {
      if (c.timeStatus === 'on_the_way') return 'Your driver was on the way when you cancelled.';
      if (c.timeStatus === 'arrived') return 'Your driver had arrived when you cancelled.';
      if (c.timeStatus === 'not_assigned') return 'No driver was assigned when you cancelled.';
    }
    if (byDriver) return 'Your driver cancelled the ride. Your payment has been refunded in full.';
    return undefined;
  })();
  const infoText = c.infoMessage ?? defaultInfo;

  const cancelledByLabel = byUser
    ? 'Cancelled by you'
    : byDriver
      ? 'Cancelled by driver'
      : 'Cancelled by Mie Ride';

  return (
    <div className="flex flex-col gap-4">
      <PanelHeader ride={ride} />

      {/* Red banner */}
      <div className="flex items-center gap-3 bg-[#FFE9E7] p-[15px] rounded-[10px]">
        <div className="size-[50px] rounded-full bg-[#DD4132] flex items-center justify-center shrink-0">
          <img src={cancelCircle} className="size-7.5"></img>
        </div>
        <div className="flex flex-col">
          <p className="text-[16px] font-bold text-[#1C1C1C]">Ride cancelled</p>
          <p className="text-[12px] font-semibold text-[#1C1C1C]">
            {ride.cancelledDate ?? ride.date} • {c.time}
          </p>
          <p className="text-[12px] font-medium text-[#6B6B6B]">{cancelledByLabel}</p>
        </div>
      </div>

      {/* Group not completed OR info line */}
      {c.groupNotCompleted ? (
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-[#1C1C1C]">Group not completed</span>
            <span className="px-[18.5px] py-[2.5px] rounded-full bg-[#E5E5E5] text-[12px] text-[#1C1C1C]">
              {c.groupNotCompleted.joined} of {c.groupNotCompleted.required} riders
            </span>
          </div>
          <p className="text-[12px] text-[#6B6B6B]">{c.groupNotCompleted.message}</p>
        </div>
      ) : (
        infoText && <Hint text={infoText} />
      )}

      {/* Driver arrived then user cancelled -> mini timeline */}
      {driverArrived && (
        <StepTimeline
          steps={[
            { label: 'Driver arrived', time: c.arrivedTime ?? ride.timeline?.driverArrived },
            { label: 'Ride Cancelled', time: c.cancelledAtTime ?? c.time, variant: 'cancelled' },
          ]}
        />
      )}

      {/* Route: multi-stop => rows, else card */}
      {isMultiStop ? (
        <div className="flex flex-col gap-2.5">
          {ride.stops!.map((s, i, arr) => (
            <InfoRow
              key={`${s.label}-${i}`}
              label={i === 0 ? 'Pickup' : i === arr.length - 1 ? 'Drop-off' : `Stop-${i}`}
            >
              {s.label}
            </InfoRow>
          ))}
        </div>
      ) : (
        <RouteCard
          from={firstPart(ride.pickupLocation)}
          fromAddr={ride.pickupLocation}
          to={firstPart(ride.dropoffLocation)}
          toAddr={ride.dropoffLocation}
        />
      )}

      {/* Ride info rows */}
      <div className="flex flex-col gap-2.5">
        <InfoRow label="Ride category">{ride.rideCategory}</InfoRow>
        <InfoRow label="Ride type">{ride.rideType}</InfoRow>
        {ride.vehicleSize && <InfoRow label="Vehicle Size">{ride.vehicleSize}</InfoRow>}
        {!isMultiStop && ride.scheduledPickup && <InfoRow label="Scheduled pickup">{ride.scheduledPickup}</InfoRow>}
        {!!ride.passengersCount && !isMultiStop && !ride.vehicleSize && (
          <InfoRow label="Passengers">{ride.passengersCount}</InfoRow>
        )}
      </div>

      {/* Driver (sirf jab assign tha) */}
      {c.timeStatus !== 'not_assigned' && <DriverCard ride={ride} />}

      {/* Payment breakdown */}
      {isAuthMode ? (
        <PaymentTable
          rows={[
            { label: 'Preauthorised amount', value: fmt(ride.fare?.total) },
            { label: 'Cancellation fee', value: fmt(c.cancellationFee) },
          ]}
          total={{ label: 'Total charged', value: fmt(0) }}
        />
      ) : (
        <PaymentTable
          rows={[
            { label: 'Amount paid', value: fmt(ride.fare?.total) },
            { label: 'Cancellation fee', value: fmt(c.cancellationFee) },
            ...(hasCompensation
              ? [{ label: 'Assured compensation', value: `+${fmt(c.compensation)}`, tone: 'green' as const }]
              : []),
          ]}
          total={{
            label: hasCompensation ? 'Total refund & compensation' : 'Refund amount',
            value: fmt((c.refundAmount ?? 0) + (c.compensation ?? 0)),
          }}
        />
      )}

      {/* Payment / refund details */}
      {isAuthMode ? (
        <div className="flex flex-col gap-2.5">
          <InfoRow label="Payment Method">{ride.paidVia}</InfoRow>
          {c.authorisationStatus && (
            <InfoRow label="Authorisation status">
              <Pill>{c.authorisationStatus}</Pill>
            </InfoRow>
          )}
          {c.authorisationId && (
            <InfoRow label="Authorisation ID" copy={c.authorisationId}>
              {c.authorisationId}
            </InfoRow>
          )}
          <div className="bg-[#E9E9E9] p-3 rounded-[5px] flex flex-col items-center gap-1 text-center">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#1C1C1C]">
              <ShieldCheck className="size-4" /> You haven&apos;t been charged
            </div>
            <p className="text-[11px] text-[#4A4A4A] leading-relaxed">
              {c.message ??
                'Your payment hold has been released. Your bank may take some time to remove it from your account.'}
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {hasCompensation ? (
            <>
              <InfoRow label="Ride refund">{fmt(c.refundAmount)}</InfoRow>
              <InfoRow label="Refunded to">{c.refundMethod}</InfoRow>
              {c.refundStatus && (
                <InfoRow label="Refund status">
                  <Pill>{c.refundStatus}</Pill>
                </InfoRow>
              )}
              {c.refundId && (
                <InfoRow label="Refund ID" copy={c.refundId}>
                  {c.refundId}
                </InfoRow>
              )}
              <hr className="border-[#E5E5E5]" />
              {c.creditedTo && <InfoRow label="Credited to">{c.creditedTo}</InfoRow>}
              {c.creditStatus && <InfoRow label="Credit status">{c.creditStatus}</InfoRow>}
              {c.authorisationId && (
                <InfoRow label="Authorisation ID" copy={c.authorisationId}>
                  {c.authorisationId}
                </InfoRow>
              )}
            </>
          ) : (
            <>
              <InfoRow label="Paid via">{ride.paidVia}</InfoRow>
              {c.refundMethod && <InfoRow label="Refund to">{c.refundMethod}</InfoRow>}
              {c.refundStatus && (
                <InfoRow label="Refund status">
                  <Pill>{c.refundStatus}</Pill>
                </InfoRow>
              )}
              {c.refundId && (
                <InfoRow label="Refund ID" copy={c.refundId}>
                  {c.refundId}
                </InfoRow>
              )}
            </>
          )}
          {c.message && <NoteBox>{c.message}</NoteBox>}
        </div>
      )}

      <DownloadButton riderId={riderId} rideId={ride.id} />
    </div>
  );
}