/* eslint-disable @typescript-eslint/no-explicit-any */
// // src/components/directory/user-directory/user-ride-history-tab.tsx

// import { useState } from 'react';
// import { Search, ArrowRight, Download, Copy } from 'lucide-react';
// import { cn } from '@/utils/cn';
// import car from '@/assets/icons/car.svg';

// // --- MOCK DATA (Figma ke hisaab se) ---
// const MOCK_RIDES = [
//   {
//     id: 'BID-00005',
//     route: 'Brampton → Bolton',
//     tags: 'Standard Ride • Sharing Assured • 3 Passenger',
//     schedule: 'Scheduled • 09:40 AM',
//     amount: '$5.00',
//     status: 'Complete',
//     date: '02 Nov 2026',
//     statusColor: 'bg-[#E2FFEB] text-[#00A431]',
//     driverArrived: '01:55 PM',
//     pickedUp: '02:00 PM',
//     droppedOff: '02:45 PM',
//     pickupLocation: '9 Iguna Trail...',
//     dropoffLocation: '12258 Coleraine Dr...',
//     pickupDate: '10 Nov 2026 (10:05 PM)',
//     rideCategory: 'Standard',
//     rideType: 'Mie Sharing Assured',
//     scheduledPickup: '10 Nov 2026 • 09:40 PM',
//     rideDuration: '45 Min • 20 Km',
//     paidVia: 'Apple Pay',
//     transactionId: '83dbq923hzz92Bzcxqp1f',
//     passengerName: 'John Doe',
//     passengerRating: '4.8'
//   },
//   {
//     id: 'BID-00006',
//     route: 'Caledon → Waterloo',
//     tags: 'Multi-Stop • Personal Saver • 4 Seater',
//     schedule: 'Scheduled • 09:40 AM',
//     amount: '$54.00',
//     status: 'Complete',
//     date: '02 Nov 2026',
//     statusColor: 'bg-[#E2FFEB] text-[#00A431]',
//     driverArrived: '10:20 AM',
//     pickedUp: '10:30 AM',
//     droppedOff: '11:15 AM',
//     pickupLocation: 'Caledon East...',
//     dropoffLocation: 'Waterloo University...',
//     pickupDate: '10 Nov 2026 (10:00 AM)',
//     rideCategory: 'Multi-Stop',
//     rideType: 'Personal Saver',
//     scheduledPickup: '10 Nov 2026 • 10:20 AM',
//     rideDuration: '45 Min • 40 Km',
//     paidVia: 'Credit Card',
//     transactionId: 'XXCD-998877',
//     passengerName: 'John Doe',
//     passengerRating: '4.8'
//   },
// ];

// const FILTERS = ['All Rides', 'Completed', 'Cancelled', 'Refunded', 'No-Show'];

// export function UserRideHistoryTab() {
//   const [selectedRideId, setSelectedRideId] = useState<string | null>(null);
//   const [activeFilter, setActiveFilter] = useState('All Rides');

//   const selectedRide = MOCK_RIDES.find(r => r.id === selectedRideId);

//   const groupedRides = MOCK_RIDES.reduce<{ date: string; items: typeof MOCK_RIDES }[]>((acc, ride) => {
//     const lastGroup = acc[acc.length - 1];
//     if (lastGroup && lastGroup.date === ride.date) {
//       lastGroup.items.push(ride);
//     } else {
//       acc.push({ date: ride.date, items: [ride] });
//     }
//     return acc;
//   }, []);

//   return (
//     <div className="flex flex-col gap-5 w-full">
      
//       {/* 👇 TOP HEADER: Filters & Search */}
//       <div className="flex items-center justify-between shrink-0">
//         <div className="flex bg-[#F7F7F7] rounded-[20px]">
//           {FILTERS.map((f) => (
//             <button
//               key={f}
//               onClick={() => setActiveFilter(f)}
//               className={cn(
//                 "px-[35.5px] py-[8.5px] rounded-[21.8px] text-[12px] font-medium transition-colors",
//                 activeFilter === f ? "bg-[#353535] text-white" : "text-[#1C1C1E] hover:bg-[#E5E5E5]"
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
//             placeholder="Search..."
//             className="w-full h-[35px] pl-8 pr-3 rounded-full border border-[#6B6B6B] border-[0.5px] text-[12px] outline-none placeholder:text-[#1C1C1C]"
//           />
//         </div>
//       </div>

//       {/* 👇 BOTTOM SECTION: Left List & Right Details */}
//       <div className="flex gap-5 items-start">
        
//         {/* LEFT COLUMN: Rides List */}
//         <div className="flex-1 flex flex-col gap-4">
//           {groupedRides.map((group) => (
//             <div key={group.date} className="flex flex-col gap-2">
//               <p className="text-[12px] font-medium text-[#6B6B6B]">{group.date}</p>
//               <div className="rounded-[15px] border border-[#E5E5E5] bg-white">
//                 {group.items.map((ride, idx) => {
//                   const isSelected = selectedRideId === ride.id;
//                   return (
//                     <div key={ride.id}>
//                       <div
//                         onClick={() => setSelectedRideId(ride.id)}
//                         className={cn(
//                           "flex items-center gap-3 p-4 cursor-pointer transition-colors rounded-[15px]",
//                           isSelected ? "bg-[#F0F0F0]" : "hover:bg-[#F9F9F9]"
//                         )}
//                       >
//                         <div className="size-10 rounded-[10px] bg-[#F3FFC4] text-[#1C1C1C] flex items-center justify-center font-bold text-[14px] shrink-0">
//                           JD
//                         </div>
//                         <div className="flex-1 min-w-0">
//                           <p className="text-[14px] font-semibold text-[#1C1C1C]">{ride.route}</p>
//                           <p className="text-[12px] text-[#6B6B6B]">BID-{ride.id.split('-')[1]} • {ride.tags}</p>
//                           <p className="text-[12px] text-[#6B6B6B]">{ride.schedule}</p>
//                         </div>
//                         <div className="flex flex-col items-end gap-2 shrink-0">
//                           <div className="flex items-center gap-3">
//                             <span className="text-[16px] font-bold text-[#1C1C1C]">{ride.amount}</span>
//                             <span className={cn("px-3.5 py-0.5 rounded-[5px] text-[12px] font-medium", ride.statusColor)}>
//                               {ride.status}
//                             </span>
//                           </div>
//                           <button className="text-[12px] font-medium text-[#3B82F6] flex items-center gap-1 hover:underline">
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

//         {/* RIGHT COLUMN: Ride Details or Empty State */}
//         <div className="w-[450px] shrink-0 bg-white border border-[#E5E5E5] rounded-[20px] p-5">
//           {selectedRide ? (
//             <div className="flex flex-col gap-5">
//               {/* Header */}
//               <div className="flex items-center justify-between bg-[#353535] text-white px-4 py-2 rounded-[10px]">
//                 <span className="text-[12px] font-medium">Booking ID • {selectedRide.id}</span>
//                 <span className={cn("px-3 py-1 rounded-[5px] text-[12px] font-semibold", selectedRide.statusColor)}>
//                   {selectedRide.status}
//                 </span>
//               </div>

//               {/* Timeline Steps */}
//               <div className="flex items-center justify-between relative px-2 mt-2">
//                 <div className="absolute top-1/2 left-[10%] right-[10%] h-[2px] bg-[#1C1C1C] -z-10" />
                
//                 <div className="flex flex-col items-center gap-1 bg-white">
//                   <div className="size-5 rounded-full border-2 border-[#1C1C1C] flex items-center justify-center bg-white">
//                     <div className="size-2 rounded-full bg-[#D0FF13]" />
//                   </div>
//                   <span className="text-[11px] font-semibold text-[#1C1C1C]">Driver arrived</span>
//                   <span className="text-[10px] text-[#6B6B6B]">{selectedRide.driverArrived}</span>
//                 </div>
                
//                 <div className="flex flex-col items-center gap-1 bg-white">
//                   <div className="size-5 rounded-full border-2 border-[#1C1C1C] flex items-center justify-center bg-white">
//                     <div className="size-2 rounded-full bg-[#D0FF13]" />
//                   </div>
//                   <span className="text-[11px] font-semibold text-[#1C1C1C]">Picked up</span>
//                   <span className="text-[10px] text-[#6B6B6B]">{selectedRide.pickedUp}</span>
//                 </div>

//                 <div className="flex flex-col items-center gap-1 bg-white">
//                   <div className="size-5 rounded-full border-2 border-[#1C1C1C] flex items-center justify-center bg-white">
//                     <div className="size-2 rounded-full bg-[#D0FF13]" />
//                   </div>
//                   <span className="text-[11px] font-semibold text-[#1C1C1C]">Dropped off</span>
//                   <span className="text-[10px] text-[#6B6B6B]">{selectedRide.droppedOff}</span>
//                 </div>
//               </div>

//               {/* Locations */}
//               <div className="flex items-center justify-between">
//                 <div className="flex flex-col gap-1">
//                   <span className="text-[12px] font-semibold text-[#1C1C1C]">Brampton</span>
//                   <span className="text-[10px] text-[#6B6B6B] w-[120px] truncate">{selectedRide.pickupLocation}</span>
//                   <span className="text-[10px] text-[#6B6B6B]">Pickup At: {selectedRide.pickupDate}</span>
//                 </div>
//                 <ArrowRight className="size-4 text-[#1C1C1C]" />
//                 <div className="flex flex-col gap-1 items-end">
//                   <span className="text-[12px] font-semibold text-[#1C1C1C]">Bolton</span>
//                   <span className="text-[10px] text-[#6B6B6B] w-[120px] truncate text-right">{selectedRide.dropoffLocation}</span>
//                   <div className="bg-[#F0F9C5] text-[#1C1C1C] px-2 py-0.5 rounded-[5px] flex items-center gap-1 mt-1">
//                     <span className="text-[10px] font-bold">🚗</span>
//                     <span className="text-[10px] font-bold">03</span>
//                   </div>
//                 </div>
//               </div>

//               <hr className="border-[#E5E5E5]" />

//               {/* Ride Info Rows */}
//               <div className="flex flex-col gap-3 text-[12px]">
//                 <div className="flex justify-between">
//                   <span className="text-[#6B6B6B]">Ride category</span>
//                   <span className="font-semibold text-[#1C1C1C]">{selectedRide.rideCategory}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-[#6B6B6B]">Ride type</span>
//                   <span className="font-semibold text-[#1C1C1C]">{selectedRide.rideType}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-[#6B6B6B]">Scheduled pickup</span>
//                   <span className="font-semibold text-[#1C1C1C]">{selectedRide.scheduledPickup}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-[#6B6B6B]">Ride duration • distance</span>
//                   <span className="font-semibold text-[#1C1C1C]">{selectedRide.rideDuration}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-[#6B6B6B]">Paid via</span>
//                   <span className="font-semibold text-[#1C1C1C]">{selectedRide.paidVia}</span>
//                 </div>
//                 <div className="flex justify-between items-center">
//                   <span className="text-[#6B6B6B]">Transaction ID</span>
//                   <div className="flex items-center gap-2">
//                     <span className="font-semibold text-[#1C1C1C]">{selectedRide.transactionId}</span>
//                     <button
//                       onClick={() => navigator.clipboard.writeText(selectedRide.transactionId)}
//                       className="text-[#6B6B6B] hover:text-[#1C1C1C]"
//                     >
//                       <Copy className="size-3.5" />
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               <hr className="border-[#E5E5E5]" />

//               {/* Passenger Info */}
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center gap-2">
//                   <img src="https://i.pravatar.cc/150?u=john" className="size-8 rounded-full" alt="avatar" />
//                   <span className="text-[12px] font-semibold text-[#1C1C1C]">{selectedRide.passengerName}</span>
//                   <span className="bg-[#FFB500] text-white text-[10px] px-1.5 rounded-[3px] flex items-center gap-0.5">
//                     ⭐ {selectedRide.passengerRating}
//                   </span>
//                 </div>
//               </div>

//               <button className="w-full h-[45px] bg-[#1C1C1C] hover:bg-black transition-colors text-white rounded-[10px] text-[14px] font-semibold flex items-center justify-center gap-2 mt-2">
//                 <Download className="size-4" /> Download Receipt
//               </button>
//             </div>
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

// src/components/directory/user-directory/user-ride-history-tab.tsx


import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, ArrowRight, Download, Copy, Check, Info, ShieldCheck, Car, Star, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import car from '@/assets/icons/car.svg';
import { userRidesQuery } from '../hooks/use-directory';
import type { Ride } from '@/types/directory.types';


type RideStatus = 'Complete' | 'Cancelled' | 'Refunded' | 'No-show';
type CancelledBy = 'You' | 'Mie Ride' | 'Driver';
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
};

/* ------------------------------------------------------------------ */
/* CONSTANTS + HELPERS                                                 */
/* ------------------------------------------------------------------ */

const FILTERS = ['All Rides', 'Completed', 'Cancelled', 'Refunded', 'No-Show'] as const;

const FILTER_TO_STATUS: Record<string, RideStatus | null> = {
  'All Rides': null,
  Completed: 'Complete',
  Cancelled: 'Cancelled',
  Refunded: 'Refunded',
  'No-Show': 'No-show',
};

const STATUS_STYLES: Record<string, string> = {
  Complete: 'bg-[#E2FFEB] text-[#00A431]',
  Cancelled: 'bg-[#FFECEB] text-[#DD4132]',
  Refunded: 'bg-[#E3EFFF] text-[#3B82F6]',
  'No-show': 'bg-[#FFF4DD] text-[#F5A524]',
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

/* ------------------------------------------------------------------ */
/* MAIN TAB                                                            */
/* ------------------------------------------------------------------ */

export function UserRideHistoryTab({ userId }: { userId: string }) {
  const [selectedRideId, setSelectedRideId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All Rides');
  const [search, setSearch] = useState('');

  const { data: rides = [], isLoading } = useQuery(userRidesQuery(userId));
  const typedRides = rides as RideDetail[];

  const wantedStatus = FILTER_TO_STATUS[activeFilter];
  const q = search.trim().toLowerCase();

  const filteredRides = typedRides.filter((ride) => {
    if (wantedStatus && ride.status !== wantedStatus) return false;
    if (!q) return true;
    return [ride.id, ride.pickupLocation, ride.dropoffLocation, ride.rideType]
      .filter(Boolean)
      .some((v) => String(v).toLowerCase().includes(q));
  });

  const selectedRide = filteredRides.find((r) => r.id === selectedRideId);

  const groupedRides = filteredRides.reduce<{ date: string; items: RideDetail[] }[]>((acc, ride) => {
    const last = acc[acc.length - 1];
    if (last && last.date === ride.date) last.items.push(ride);
    else acc.push({ date: ride.date, items: [ride] });
    return acc;
  }, []);

  if (isLoading) return <div className="p-10 text-center">Loading Rides...</div>;

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex bg-[#F7F7F7] rounded-[20px]">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={cn(
                'px-[35.5px] py-[8.5px] rounded-[21.8px] text-[12px] font-medium transition-colors',
                activeFilter === f ? 'bg-[#353535] text-white' : 'text-[#1C1C1E] hover:bg-[#E5E5E5]'
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-[350px]">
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

      <div className="flex gap-5 items-start">
        {/* Left List */}
        <div className="flex-1 flex flex-col gap-4">
          {groupedRides.length === 0 && (
            <p className="p-10 text-center text-[12px] text-[#6B6B6B]">No rides found.</p>
          )}
          {groupedRides.map((group) => (
            <div key={group.date} className="flex flex-col gap-2">
              <p className="text-[12px] font-medium text-[#6B6B6B]">{group.date}</p>
              <div className="rounded-[15px] border border-[#E5E5E5] bg-white">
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
                          'flex items-center gap-3 p-4 cursor-pointer transition-colors rounded-[15px]',
                          isSelected ? 'bg-[#F0F0F0]' : 'hover:bg-[#F9F9F9]'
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
                            BID-{ride.id?.split('-')[1]} • {ride.rideType}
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

        {/* Right Panel */}
        <div className="w-[450px] shrink-0 bg-white border border-[#E5E5E5] rounded-[20px] p-5">
          {selectedRide ? (
            <RideDetailsPanel ride={selectedRide} />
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
        <span className="font-semibold text-[#1C1C1C]">{children}</span>
        {copy && <CopyBtn value={copy} />}
      </div>
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-2 py-0.5 rounded-[4px] bg-[#1C1C1C] text-[#D0FF13] text-[10px] font-semibold">
      {children}
    </span>
  );
}

function Hint({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-2">
      <Info className="size-3.5 text-[#6B6B6B] shrink-0 mt-0.5" />
      <p className="text-[11px] text-[#6B6B6B] leading-snug">{text}</p>
    </div>
  );
}

function NoteBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#E9E9E9] p-3 rounded-[5px] text-[11px] text-[#4A4A4A] leading-relaxed text-center">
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
    <div className="rounded-[10px] bg-white p-3 shadow-[0_2px_10px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="text-[12px] font-semibold text-[#1C1C1C]">{from}</span>
          <span className="text-[10px] text-[#1C1C1C] w-[120px] truncate">{fromAddr}</span>
        </div>
        <ArrowRight className="size-6 text-[#1C1C1C]" strokeWidth={1} />
        <div className="flex flex-col gap-0.5 items-end min-w-0">
          <span className="text-[12px] font-semibold text-[#1C1C1C]">{to}</span>
          <span className="text-[10px] text-[#1C1C1C] w-[120px] truncate text-right">{toAddr}</span>
        </div>
      </div>
      {(footerText || badge) && (
        <div className="flex items-center justify-between mt-3">
          <span className="text-[10px] text-[#6B6B6B]">{footerText}</span>
          {!!badge && (
            <div className="bg-[#EDEDED] px-2 py-0.5 rounded-[4px] flex items-center gap-1">
              <Car className="size-3 text-[#1C1C1C]" />
              <span className="text-[10px] font-bold text-[#1C1C1C]">{String(badge).padStart(2, '0')}</span>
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
    <div className="flex items-center justify-between rounded-[10px] border border-[#EDEDED] p-2.5">
      <div className="flex items-center gap-2">
        <img src="https://i.pravatar.cc/150?u=john" className="size-9 rounded-full" alt="driver" />
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="text-[12px] font-semibold text-[#1C1C1C]">{ride.driverName}</span>
            {ride.driverRating && (
              <span className="flex items-center gap-0.5 text-[10px] text-[#1C1C1C]">
                <Star className="size-2.5 fill-[#FFB500] text-[#FFB500]" /> {ride.driverRating}
              </span>
            )}
          </div>
          <span className="text-[10px] text-[#6B6B6B]">{ride.vehicleModel}</span>
        </div>
      </div>
      {ride.vehiclePlate && (
        <div className="bg-[#EDEDED] px-3 py-1.5 rounded-full flex items-center gap-1.5">
          <Car className="size-3.5 text-[#1C1C1C]" />
          <span className="text-[12px] font-bold text-[#1C1C1C]">{ride.vehiclePlate}</span>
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
      <span className="text-[13px] font-semibold text-[#1C1C1C]">{title}</span>
      <div className="text-[12px]">
        <div className="grid grid-cols-2 bg-[#E5E5E5] py-1.5 text-center font-medium text-[#1C1C1C]">
          <span>Description</span>
          <span>Amount</span>
        </div>
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-2 py-1.5 text-center border-b border-[#EDEDED]">
            <span className="text-[#1C1C1C]">{r.label}</span>
            <span
              className={cn(
                r.tone === 'red' && 'text-[#DD4132]',
                r.tone === 'green' && 'text-[#00A431]',
                !r.tone && 'text-[#1C1C1C]'
              )}
            >
              {r.value}
            </span>
          </div>
        ))}
        <div className="grid grid-cols-2 py-1.5 text-center bg-[#D0FF13] font-semibold text-[#1C1C1C]">
          <span>{total.label}</span>
          <span>{total.value}</span>
        </div>
      </div>
    </div>
  );
}

function DownloadButton() {
  return (
    <button className="w-full h-[45px] bg-[#1C1C1C] hover:bg-black transition-colors text-white rounded-[10px] text-[14px] font-semibold flex items-center justify-center gap-2 mt-2 shadow-md">
      <Download className="size-4" /> Download Receipt
    </button>
  );
}

function PanelHeader({ ride }: { ride: RideDetail }) {
  return (
    <div className="flex items-center justify-between">
      <span className="bg-[#1C1C1C] text-white text-[11px] font-medium px-3 py-1.5 rounded-[6px]">
        Booking ID • {ride.id}
      </span>
      <span
        className={cn(
          'px-4 py-1.5 rounded-[5px] text-[11px] font-medium',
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
        'size-6 rounded-full border-2 flex items-center justify-center',
        variant === 'done' ? 'border-[#1C1C1C] bg-[#D0FF13]' : 'border-[#DD4132] bg-white'
      )}
    >
      {variant === 'done' ? (
        <Check className="size-3.5 text-[#1C1C1C]" strokeWidth={3} />
      ) : (
        <X className="size-3.5 text-[#DD4132]" strokeWidth={3} />
      )}
    </div>
  );
}

function StepTimeline({
  steps,
}: {
  steps: { label: string; time?: string; variant?: 'done' | 'cancelled' }[];
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center">
        {steps.map((s, i) => (
          <div key={s.label} className={cn('flex items-center', i < steps.length - 1 && 'flex-1')}>
            <TimelineDot variant={s.variant ?? 'done'} />
            {i < steps.length - 1 && (
              <div
                className={cn(
                  'h-[3px] flex-1',
                 steps[i + 1]?.variant === 'cancelled' ? 'bg-gradient-to-r from-[#1C1C1C] to-[#E5E5E5]' : 'bg-[#1C1C1C]'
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
            className={cn('flex flex-col', i === 0 && 'items-start', i === steps.length - 1 && 'items-end', i > 0 && i < steps.length - 1 && 'items-center')}
          >
            <span className="text-[11px] font-semibold text-[#1C1C1C]">{s.label}</span>
            <span className="text-[10px] text-[#6B6B6B]">{s.time}</span>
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
              <div className="h-2 w-px border-l border-dashed border-[#C9C9C9] opacity-0" />
              {isFirst ? (
                <div className="size-4 rounded-full bg-[#1C1C1C]" />
              ) : isLast ? (
                <div className="size-3.5 rounded-[3px] bg-[#1C1C1C]" />
              ) : (
                <div className="size-4 rounded-full border border-[#C9C9C9] bg-white text-[9px] flex items-center justify-center">
                  {i}
                </div>
              )}
              {!isLast && <div className="flex-1 w-px border-l border-dashed border-[#C9C9C9]" />}
            </div>
            <div className="flex-1 flex items-start justify-between pb-4 text-[12px]">
              <span className="text-[#1C1C1C] -mt-0.5">{s.label}</span>
              <span className="text-[10px] text-[#6B6B6B]">{s.time}</span>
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

function RideDetailsPanel({ ride }: { ride: RideDetail }) {
  return ride.status === 'Cancelled' ? <CancelledDetails ride={ride} /> : <CompletedDetails ride={ride} />;
}

/* ------------------------------------------------------------------ */
/* COMPLETED / REFUNDED / NO-SHOW                                      */
/* ------------------------------------------------------------------ */

function CompletedDetails({ ride }: { ride: RideDetail }) {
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
            { label: 'HST(0%)', value: fmt(ride.fare?.hst) },
          ]}
          total={{ label: 'Total paid', value: fmt(ride.fare?.total) }}
        />
      )}

      <DownloadButton />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CANCELLED (user / admin / driver)                                   */
/* ------------------------------------------------------------------ */

function CancelledDetails({ ride }: { ride: RideDetail }) {
  const c = (ride.cancellation ?? {}) as RideCancellation;
  const byDriver = c.cancelledBy === 'Driver';
  const byUser = c.cancelledBy === 'You';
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

  const cancelledByLabel = byUser ? 'Cancelled by you' : `Cancelled by ${byDriver ? 'driver' : c.cancelledBy}`;

  return (
    <div className="flex flex-col gap-4">
      <PanelHeader ride={ride} />

      {/* Red banner */}
      <div className="flex items-center gap-3 bg-[#FFE9E7] p-3 rounded-[10px]">
        <div className="size-11 rounded-full bg-[#DD4132] flex items-center justify-center shrink-0">
          <X className="size-6 text-white" strokeWidth={2.5} />
        </div>
        <div className="flex flex-col">
          <p className="text-[14px] font-semibold text-[#1C1C1C]">Ride cancelled</p>
          <p className="text-[11px] font-medium text-[#1C1C1C]">
            {ride.cancelledDate ?? ride.date} • {c.time}
          </p>
          <p className="text-[10px] text-[#6B6B6B]">{cancelledByLabel}</p>
        </div>
      </div>

      {/* Group not completed OR info line */}
      {c.groupNotCompleted ? (
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold text-[#1C1C1C]">Group not completed</span>
            <span className="px-2 py-0.5 rounded-full bg-[#EDEDED] text-[10px] text-[#1C1C1C]">
              {c.groupNotCompleted.joined} of {c.groupNotCompleted.required} riders
            </span>
          </div>
          <p className="text-[11px] text-[#6B6B6B]">{c.groupNotCompleted.message}</p>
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

      <DownloadButton />
    </div>
  );
}