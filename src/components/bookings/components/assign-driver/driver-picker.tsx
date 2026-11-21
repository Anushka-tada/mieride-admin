
// // src/components/bookings/components/assign-driver/driver-picker.tsx
// import { useQuery } from '@tanstack/react-query';
// import carFill from '@/assets/icons/carFill.svg'
// import { http } from '@/apis/client';

// import { Avatar,  AvatarImage } from '@/components/common/ui/avatar';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import { cn } from '@/utils/cn';
// import { storageUrl } from '@/utils/storage-url';

// import { TableSkeleton } from '../../route-cells';
// import { AssignPagination, AssignSearch } from './assign-controls';
// import Crown from '@/assets/icons/crown.svg';
// import privateRide from '@/assets/icons/privateRide.svg';
// import sharedRide from '@/assets/icons/sharedRide.svg';

// const TABS = [
//   { key: 'elaya', label: 'ELAYA Matches', ready: true },
//   { key: 'available', label: 'Available Drivers',  ready: true  },
//   { key: 'all', label: 'All Drivers', ready: true },
// ] as const;

// function seats(size: string | number | null | undefined): string {
//   if (size == null) return '--';
//   const str = String(size).trim();
//   return /^\d+$/.test(str) ? `${str}-Seater` : str;
// }

// /**
//  * The two reasons a tick changes nothing, in the words an operator needs.
//  *
//  * ============================================================================================
//  * ONLY THE ONES THAT SURVIVE A RIDE BOARD INVITE BELONG HERE
//  * ============================================================================================
//  *
//  * Ticking a driver and pressing Post to Ride Board puts the posting on their board past their own
//  * work preferences, distance range and shared availability — so naming those would read as a
//  * warning about something that has already been handled.
//  *
//  * These two are not the driver's to declare and are not lifted. A driver on another ride at that
//  * hour cannot take this one, and a blocked driver is serving a penalty with its own screen. Both
//  * would make the tick a silent no-op, which is the one outcome the operator cannot see.
//  */
// const BLOCKING_REASON: Record<string, string> = {
//   on_route: 'On another ride at this time',
//   suspended: 'Blocked from dispatch',
// };

// const TH = 'bg-[#E5E5E5] px-1 py-[9px] text-[12px] font-semibold text-[#1C1C1C] whitespace-nowrap';
// const TD = 'px-3 py-2 align-middle text-[12px] text-[#1C1C1C] font-medium border-b border-b-[#E5E5E5]';

// interface CandidateDriver {
//   driver_id: number;
//   name: string;
//   image: string | null;
//   vehicle_no?: string | null;
//   vehicle_size?: string | null;
//   total_rides?: number | null;
//  start_city?: string | null;
//    max_distance_km?: number | null; 
//    ride_preferences?: { 
//     name: string;
//     is_shared: boolean;
//     is_asap: boolean;
//     is_premium: boolean;
//   }[];
//   distance_range?: string | null;
//   pickup_proximity?: string | null;
//   seats?:  number | string  | null;
//    deadhead_km?: number | null; 
//   /**
//    * Why this driver is not a clean choice, on the All Drivers tab only.
//    *
//    * `preference` | `capacity` | `distance` | `availability` | `on_route` | `suspended` |
//    * `unprofitable`, or null. Every row is still assignable: the tab answers with the whole
//    * approved pool and says what is wrong with each one, rather than leaving a short table
//    * unexplained.
//    */
//   rejection?: string | null;
// }

// interface CandidatesResponse {
//   data: CandidateDriver[];
//   current_page?: number;
//   last_page?: number;
//   total?: number;
//   meta?: {
//     page?: number;
//     total_pages?: number;
//     total?: number;
//     perPage?: number;
//   };
// }

// interface Props {
//   routeId: number;
//   tab: string;
//   onTabChange: (tab: string) => void;
//   q: string;
//   onQChange: (q: string) => void;
//   page: number;
//   onPageChange: (page: number) => void;
//   selected: Set<number>;
//   onToggle: (driverId: number) => void;
// }

// export function DriverPicker({
//   routeId,
//   tab,
//   onTabChange,
//   q,
//   onQChange,
//   page,
//   onPageChange,
//   selected,
//   onToggle,
// }: Props) {
//   const candidates = useQuery({
//     queryKey: ['route-candidates', routeId, tab, q, page],
//     queryFn: async ({ signal }) => {
//       const { data } = await http.get<CandidatesResponse>(
//         `/admin/ride-routes/${routeId}/candidates`,
//         { params: { tab, page, ...(q ? { q } : {}) }, signal }
//       );
//       return data;
//     },
//     enabled: !!routeId,
//   });

//   const rows = candidates.data?.data || [];
//    const currentPage = candidates.data?.current_page || candidates.data?.meta?.page || 1;
  

//   const total = candidates.data?.total ?? candidates.data?.meta?.total ?? 0;
//   const perPage = candidates.data?.meta?.perPage ?? 15; 
//   const calculatedLastPage = Math.max(1, Math.ceil(total / perPage));
  
//   const lastPage = candidates.data?.last_page || candidates.data?.meta?.total_pages || calculatedLastPage;
//    const allSelected =
//     rows.length > 0 &&
//     rows.every((d: CandidateDriver) => selected.has(d.driver_id)); 

//   const toggleAll = () => {
//     if (!rows.length) return;
//     rows.forEach((d: CandidateDriver) => {
//       const has = selected.has(d.driver_id); 
//       if (allSelected ? has : !has) onToggle(d.driver_id); 
//     });
//   };

//   return (
//     <div className="space-y-4 pr-4">
//       <div className="flex flex-wrap items-center gap-3">
//         <div className="flex items-center gap-2">
//           {TABS.map((item) => (
//             <button
//               key={item.key}
//               type="button"
//               onClick={() => onTabChange(item.key)}
//               className={cn(
//                 'rounded-[7px] px-4.5 py-[7px] text-[12px] font-semibold transition-colors ',
//                 tab === item.key
//                   ? 'bg-[#353535] text-white'
//                   : 'text-[#1C1C1C] hover:text-[#1C1C1C]',
//               )}
//             >
//               {item.label}
//             </button>
//           ))}
//         </div>

//         <div className="w-[170px] shrink-0">
//           <AssignSearch
//             value={q}
//             onChange={(next) => {
//               onQChange(next);
//             }}
//           />
//         </div>

//         {candidates.data && (
//           <div >
//             <AssignPagination
//               page={currentPage}
//               totalPages={lastPage}
//               disabled={candidates.isPlaceholderData}
//               onPageChange={onPageChange}
//             />
//           </div>
//         )}
//       </div>

//       {candidates.isPending ? (
//         <TableSkeleton rows={10} />
//       ) : candidates.isError ? (
//         <ErrorState
//           title="Couldn't load drivers"
//           error={candidates.error}
//           onRetry={() => void candidates.refetch()}
//         />
//       ) : rows.length === 0 ? (
//         <p className="py-10 text-center text-xs text-[#000000]">No approved driver matches.</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[700px] table-fixed border-separate border-spacing-0 text-left">
//             {tab === 'available' ? (
//               <>
//                 <colgroup>
//                   <col className="w-[25%]" />
//                   <col className="w-[15%]" />
//                   <col className="w-[20%]" />
//                   <col className="w-[15%]" />
//                   <col className="w-[15%]" />
//                   <col className="w-[10%]" />
//                 </colgroup>
//                 <thead className='mb-2.5'>
//                   <tr>
//                     <th className={cn(TH, 'rounded-l-[10px] text-center')}>Driver</th>
//                     <th className={cn(TH, 'text-center')}>Start City</th>
//                     <th className={cn(TH, 'text-center')}>Ride Preferences</th>
//                     <th className={cn(TH, 'text-center')}>Distance Range</th>
//                     <th className={cn(TH, 'text-center')}>Total Rides</th>
//                     <th className={cn(TH, 'rounded-r-[10px]')}>
//                       <div className="flex items-center justify-center gap-2">
//                        <input
//   type="checkbox"
//   checked={allSelected}
//   onChange={toggleAll}
//   className="size-[15px] cursor-pointer appearance-none rounded-[2px] border border-[#000000] bg-white checked:border-[#1C1C1C] checked:bg-[#1C1C1C] relative checked:after:content-[''] checked:after:absolute checked:after:left-[4.5px] checked:after:top-[1.5px] checked:after:h-[8px] checked:after:w-[4px] checked:after:rotate-45 checked:after:border-b-2 checked:after:border-r-2 checked:after:border-white"
// />
//                         <span className="inline-flex h-[20px] min-w-[25px] p-0 items-center justify-center rounded-[5px] bg-[#1C1C1C] text-[12px] font-semibold tabular-nums text-[#D0FF13]">
//                           {String(selected.size).padStart(2, '0')}
//                         </span>
//                       </div>
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {rows.map((driver: CandidateDriver) => (
//                     <tr key={driver.driver_id} className="border-b border-[#F0F0F0] transition-colors hover:bg-[#FAFAFA]">
//                       <td className={cn(TD, 'text-left')}>
//                         <div className="flex items-center gap-2.5">
//                           <Avatar className="size-[30px] shrink-0">
//                             <AvatarImage src={storageUrl(driver.image)} alt="" />
//                           </Avatar>
//                           <div className="min-w-0 flex-1">
//                             <p className="text-[12px] font-medium text-[#000000] leading-tight break-words">
//                               {driver.name}
//                             </p>
//                           </div>
//                         </div>
//                       </td>
//                  <td className={cn(TD, 'text-center')}>{driver.start_city || '--'}</td>
                 
//                     <td className={cn(TD, 'text-center')}>
//   <div className="flex flex-col items-center justify-center gap-1">
//     {driver.ride_preferences && driver.ride_preferences.length > 0 ? (
//       driver.ride_preferences.map((pref, idx) => (
//         <RidePreferenceBadge key={idx} pref={pref} />
//       ))
//     ) : (
//       <span className="text-[#6B6B6B]">--</span>
//     )}
//   </div>
// </td>
//   <td className={cn(TD, 'text-center font-medium text-[10px] text-[#1C1C1E]')}>
//         {driver.max_distance_km != null ? `${driver.max_distance_km} Km` : '--'}
//       </td>
//                       <td className={cn(TD, 'text-center tabular-nums font-medium text-[10px] text-[#1C1C1E]')}>{driver.total_rides ?? '--'}</td>
//                       <td className={cn(TD, 'text-center')}>
//                        <input
//   type="checkbox"
//   checked={selected.has(driver.driver_id)}
//   onChange={() => onToggle(driver.driver_id)}
//   className="size-[15px] cursor-pointer appearance-none rounded-[2px] border border-[#000000] bg-white checked:border-[#1C1C1C] checked:bg-[#1C1C1C] relative checked:after:content-[''] checked:after:absolute checked:after:left-[4.5px] checked:after:top-[1.5px] checked:after:h-[8px] checked:after:w-[4px] checked:after:rotate-45 checked:after:border-b-2 checked:after:border-r-2 checked:after:border-white"
// />
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </>
//             ) : tab === 'elaya' ? (
//               <>
//                 <colgroup>
//                   <col className="w-[30%]" />
//                   <col className="w-[20%]" />
//                   <col className="w-[30%]" />
//                   <col className="w-[10%]" />
//                   <col className="w-[10%]" />
//                 </colgroup>
//                 <thead className='mb-2.5'>
//                   <tr>
//                     <th className={cn(TH, 'rounded-l-[10px] text-center')}>Driver</th>
//                     <th className={cn(TH, 'text-center')}>Vehicle No.</th>
//                     <th className={cn(TH, 'text-center')}>Pickup Proximity</th>
//                     <th className={cn(TH, 'text-center')}>Total Rides</th>
//                     <th className={cn(TH, 'rounded-r-[10px]')}>
//                       <div className="flex items-center justify-center gap-2">
//                      <input
//   type="checkbox"
//   checked={allSelected}
//   onChange={toggleAll}
//   className="size-[15px] cursor-pointer appearance-none rounded-[2px] border border-[#000000] bg-white checked:border-[#1C1C1C] checked:bg-[#1C1C1C] relative checked:after:content-[''] checked:after:absolute checked:after:left-[4.5px] checked:after:top-[1.5px] checked:after:h-[8px] checked:after:w-[4px] checked:after:rotate-45 checked:after:border-b-2 checked:after:border-r-2 checked:after:border-white"
// />
//                         <span className="inline-flex h-[20px] min-w-[25px] p-0 items-center justify-center rounded-[5px] bg-[#1C1C1C]  text-[12px] font-semibold tabular-nums text-[#D0FF13]">
//                           {String(selected.size).padStart(2, '0')}
//                         </span>
//                       </div>
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {rows.map((driver: CandidateDriver) => (
//                     <tr key={driver.driver_id} className="border-b border-[#F0F0F0] transition-colors">
//                       <td className={cn(TD, 'text-left')}>
//                         <div className="flex items-center gap-2.5">
//                           <Avatar className="size-[30px] shrink-0">
//                             <AvatarImage src={storageUrl(driver.image)} alt="" />
//                           </Avatar>
//                           <div className="min-w-0">
//                             <p className=" text-[12px] font-medium text-[#1C1C1C]">
//                               {driver.name}
//                             </p>
//                           </div>
//                         </div>
//                       </td>
//                       <td className={cn(TD, 'text-center')}>
//                         {driver.vehicle_no ? (
//                           <span className="inline-flex items-center gap-1.5 text-[12px] text-[#1C1C1C] font-medium">
//                             <img src={carFill} className='w-[15px]' alt="" />
//                             {driver.vehicle_no}
//                           </span>
//                         ) : (
//                           <span className="text-[#6B6B6B]">--</span>
//                         )}
//                       </td>
//                       <td className={cn(TD, 'text-center tabular-nums font-semibold text-[12px] text-[#1C1C1E]')}>
//                         {driver.deadhead_km != null 
//     ? `${Number(driver.deadhead_km).toFixed(2)} Km` 
//     : '--'}
//                       </td>
//                       <td className={cn(TD, 'text-center tabular-nums font-medium text-[10px] text-[#1C1C1E] ')}>
//                         {driver.total_rides ?? '--'}
//                       </td>
//                       <td className={cn(TD, 'text-center')}>
//                       <input
//   type="checkbox"
//   checked={selected.has(driver.driver_id)}
//   onChange={() => onToggle(driver.driver_id)}
//   className="size-[15px] cursor-pointer appearance-none rounded-[2px] border border-[#000000] bg-white checked:border-[#1C1C1C] checked:bg-[#1C1C1C] relative checked:after:content-[''] checked:after:absolute checked:after:left-[4.5px] checked:after:top-[1.5px] checked:after:h-[8px] checked:after:w-[4px] checked:after:rotate-45 checked:after:border-b-2 checked:after:border-r-2 checked:after:border-white"
// />
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </>
//             ) : (
//               <>
//                 <colgroup>
//                   <col className="w-[180px]" />
//                   <col className="w-[150px]" />
//                   <col className="w-[150px]" />
//                   <col className="w-[110px]" />
//                   <col className="w-[120px]" />
//                 </colgroup>
//                 <thead className='mb-2.5'>
//                   <tr>
//                     <th className={cn(TH, 'rounded-l-[10px] text-center')}>Driver</th>
//                     <th className={cn(TH, 'text-center')}>Vehicle No.</th>
//                     <th className={cn(TH, 'text-center')}>Vehicle Capacity</th>
//                     <th className={cn(TH, 'text-center')}>Total Rides</th>
//                     <th className={cn(TH, 'rounded-r-[10px]')}>
//                       <div className="flex items-center justify-center gap-2">
//                      <input
//   type="checkbox"
//   checked={allSelected}
//   onChange={toggleAll}
//   className="size-[15px] cursor-pointer appearance-none rounded-[2px] border border-[#000000] bg-white checked:border-[#1C1C1C] checked:bg-[#1C1C1C] relative checked:after:content-[''] checked:after:absolute checked:after:left-[4.5px] checked:after:top-[1.5px] checked:after:h-[8px] checked:after:w-[4px] checked:after:rotate-45 checked:after:border-b-2 checked:after:border-r-2 checked:after:border-white"
// />
//                         <span className="inline-flex h-[20px] min-w-[25px] p-0 items-center justify-center rounded-[5px] bg-[#1C1C1C]  text-[12px] font-semibold tabular-nums text-[#D0FF13]">
//                           {String(selected.size).padStart(2, '0')}
//                         </span>
//                       </div>
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {rows.map((driver: CandidateDriver) => (
//                     <tr key={driver.driver_id} className="border-b border-[#F0F0F0] transition-colors">
//                       <td className={cn(TD, 'text-left')}>
//                         <div className="flex items-center gap-2.5">
//                           <Avatar className="size-[30px] shrink-0">
//                             <AvatarImage src={storageUrl(driver.image)} alt="" />
//                           </Avatar>
//                           <div className="min-w-0">
//                             <p className=" text-[12px] font-medium text-[#1C1C1C]">
//                               {driver.name}
//                             </p>
//                             {/* Said once, beside the name, because it is a fact about this driver
//                                 and not about the column it would otherwise need. */}
//                             {driver.rejection && BLOCKING_REASON[driver.rejection] && (
//                               <p className="text-[10px] font-medium text-[#DD4132]">
//                                 {BLOCKING_REASON[driver.rejection]}
//                               </p>
//                             )}
//                           </div>
//                         </div>
//                       </td>
//                       <td className={cn(TD, 'text-center')}>
//                         {driver.vehicle_no ? (
//                           <span className="inline-flex items-center gap-1.5 text-[12px] text-[#1C1C1C] font-medium">
//                             <img src={carFill} className='w-[15px]' alt="" />
//                             {driver.vehicle_no}
//                           </span>
//                         ) : (
//                           <span className="text-[#6B6B6B]">--</span>
//                         )}
//                       </td>
//                       <td className={cn(TD, 'text-center font-medium text-[10px] text-[#1C1C1E]')}>{seats(driver?.seats ?? null)}</td>
//                       <td className={cn(TD, 'text-center tabular-nums font-medium text-[10px] text-[#1C1C1E] ')}>
//                         {driver.total_rides ?? '--'}
//                       </td>
//                       <td className={cn(TD, 'text-center')}>
//                       <input
//   type="checkbox"
//   checked={selected.has(driver.driver_id)}
//   onChange={() => onToggle(driver.driver_id)}
//   className="size-[15px] cursor-pointer appearance-none rounded-[2px] border border-[#000000] bg-white checked:border-[#1C1C1C] checked:bg-[#1C1C1C] relative checked:after:content-[''] checked:after:absolute checked:after:left-[4.5px] checked:after:top-[1.5px] checked:after:h-[8px] checked:after:w-[4px] checked:after:rotate-45 checked:after:border-b-2 checked:after:border-r-2 checked:after:border-white"
// />
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </>
//             )}
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }

// function RidePreferenceBadge({ 
//   pref 
// }: { 
//   pref: NonNullable<CandidateDriver['ride_preferences']>[number] 
// }) {
//   let icon = privateRide;
//   let text = 'Private Ride';

//   if (pref.is_premium) {
//     icon = Crown;
//     text = 'Premium Ride';
//   } else if (pref.is_shared) {
//     icon = sharedRide;
//     text = 'Shared Ride';
//   }

//   return (
//     <span className="inline-flex w-[110px] items-center justify-center gap-1.5 rounded-[5px] bg-[#D0FF13] px-2 py-[5px] text-[10px] font-semibold leading-none text-[#1C1C1C]">
//       <img src={icon} alt="" className="size-3.5" />
//       {text}
//     </span>
//   );
// }

// src/components/bookings/components/assign-driver/driver-picker.tsx
import { useQuery } from '@tanstack/react-query';
import carFill from '@/assets/icons/carFill.svg';
import { http } from '@/apis/client';

import { Avatar, AvatarImage } from '@/components/common/ui/avatar';
import { ErrorState } from '@/components/common/feedback/error-state';
import { cn } from '@/utils/cn';
import { storageUrl } from '@/utils/storage-url';

import { TableSkeleton } from '../../route-cells';
import { AssignPagination, AssignSearch } from './assign-controls';
import Crown from '@/assets/icons/crown.svg';
import privateRide from '@/assets/icons/privateRide.svg';
import sharedRide from '@/assets/icons/sharedRide.svg';

const TABS = [
  { key: 'elaya', label: 'ELAYA Matches', ready: true },
  { key: 'available', label: 'Available Drivers', ready: true },
  { key: 'all', label: 'All Drivers', ready: true },
] as const;

function seats(size: string | number | null | undefined): string {
  if (size == null) return '--';
  const str = String(size).trim();
  return /^\d+$/.test(str) ? `${str}-Seater` : str;
}

const BLOCKING_REASON: Record<string, string> = {
  on_route: 'On another ride at this time',
  suspended: 'Blocked from dispatch',
};

const TH = 'bg-[#E5E5E5] px-1 py-[9px] text-[12px] font-semibold text-[#1C1C1C] whitespace-nowrap';
const TD = 'px-3 py-2 align-middle text-[12px] text-[#1C1C1C] font-medium border-b border-b-[#E5E5E5]';

interface CandidateDriver {
  driver_id: number;
  name: string;
  image: string | null;
  vehicle_no?: string | null;
  vehicle_size?: string | null;
  total_rides?: number | null;
  start_city?: string | null;
  max_distance_km?: number | null;
  ride_preferences?: {
    name: string;
    is_shared: boolean;
    is_asap: boolean;
    is_premium: boolean;
  }[];
  distance_range?: string | null;
  pickup_proximity?: string | null;
  seats?: number | string | null;
  deadhead_km?: number | null;
  rejection?: string | null;
  // 👇 Nayi property Driver Level ke liye
  driver_level?: 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | string | null;
}

interface CandidatesResponse {
  data: CandidateDriver[];
  current_page?: number;
  last_page?: number;
  total?: number;
  meta?: {
    page?: number;
    total_pages?: number;
    total?: number;
    perPage?: number;
  };
}

interface Props {
  routeId: number;
  tab: string;
  onTabChange: (tab: string) => void;
  q: string;
  onQChange: (q: string) => void;
  page: number;
  onPageChange: (page: number) => void;
  selected: Set<number>;
  onToggle: (driverId: number) => void;
}

// 👇 Driver Level Badge Component (Figma gradients)
const DRIVER_LEVEL_STYLES: Record<string, string> = {
  Silver: 'bg-gradient-to-r from-[#E5EDEF] to-[#B3C4CC] text-[#1C1C1C]',
  Gold: 'bg-gradient-to-r from-[#F1E8D9] to-[#EAC986] text-[#1C1C1C]',
  Platinum: 'bg-gradient-to-r from-[#EDE7F3] to-[#D6CFF9] text-[#1C1C1C]',
  Diamond: 'bg-gradient-to-r from-[#E4EDEB] to-[#9CE5EC] text-[#1C1C1C]',
};

function DriverLevelBadge({ level }: { level?: string | null }) {
  if (!level) return <span className="text-[#6B6B6B]">--</span>;
  const style = DRIVER_LEVEL_STYLES[level] || 'bg-[#F0F0F0] text-[#1C1C1C]';
  
  return (
    <span
      className={cn(
        'inline-flex h-[22px] items-center justify-center rounded-[5px] px-3 text-[11px] font-medium leading-none',
        style,
      )}
    >
      {level}
    </span>
  );
}

export function DriverPicker({
  routeId,
  tab,
  onTabChange,
  q,
  onQChange,
  page,
  onPageChange,
  selected,
  onToggle,
}: Props) {
  const candidates = useQuery({
    queryKey: ['route-candidates', routeId, tab, q, page],
    queryFn: async ({ signal }) => {
      const { data } = await http.get<CandidatesResponse>(
        `/admin/ride-routes/${routeId}/candidates`,
        { params: { tab, page, ...(q ? { q } : {}) }, signal }
      );
      return data;
    },
    enabled: !!routeId,
  });

  const rows = candidates.data?.data || [];
  const currentPage = candidates.data?.current_page || candidates.data?.meta?.page || 1;

  const total = candidates.data?.total ?? candidates.data?.meta?.total ?? 0;
  const perPage = candidates.data?.meta?.perPage ?? 15;
  const calculatedLastPage = Math.max(1, Math.ceil(total / perPage));

  const lastPage = candidates.data?.last_page || candidates.data?.meta?.total_pages || calculatedLastPage;
  
  const allSelected =
    rows.length > 0 &&
    rows.every((d: CandidateDriver) => selected.has(d.driver_id));

  const toggleAll = () => {
    if (!rows.length) return;
    rows.forEach((d: CandidateDriver) => {
      const has = selected.has(d.driver_id);
      if (allSelected ? has : !has) onToggle(d.driver_id);
    });
  };

  return (
    <div className="space-y-4 pr-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          {TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onTabChange(item.key)}
              className={cn(
                'rounded-[7px] px-4.5 py-[7px] text-[12px] font-semibold transition-colors ',
                tab === item.key
                  ? 'bg-[#353535] text-white'
                  : 'text-[#1C1C1C] hover:text-[#1C1C1C]',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="w-[170px] shrink-0">
          <AssignSearch
            value={q}
            onChange={(next) => {
              onQChange(next);
            }}
          />
        </div>

        {candidates.data && (
          <div>
            <AssignPagination
              page={currentPage}
              totalPages={lastPage}
              disabled={candidates.isPlaceholderData}
              onPageChange={onPageChange}
            />
          </div>
        )}
      </div>

      {candidates.isPending ? (
        <TableSkeleton rows={10} />
      ) : candidates.isError ? (
        <ErrorState
          title="Couldn't load drivers"
          error={candidates.error}
          onRetry={() => void candidates.refetch()}
        />
      ) : rows.length === 0 ? (
         <div className="overflow-x-auto">
    <p className="min-w-[700px] py-10 text-center text-xs text-[#000000]">
      No approved driver matches.
    </p>
  </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] max-w-[660px] table-fixed border-separate border-spacing-0 text-left">
            {tab === 'available' ? (
              <>
                <colgroup>
                  {/* Adjust widths to fit the new column */}
                  <col className="w-[20%]" />
                  <col className="w-[15%]" /> {/* Driver Level */}
                  <col className="w-[15%]" />
                  <col className="w-[20%]" />
                  <col className="w-[15%]" />
                  <col className="w-[10%]" />
                  <col className="w-[5%]" />
                </colgroup>
                <thead className='mb-2.5'>
                  <tr>
                    <th className={cn(TH, 'rounded-l-[10px] text-center')}>Driver</th>
                    {/* 👇 Added Header */}
                    <th className={cn(TH, 'text-center')}>Driver Level</th>
                    <th className={cn(TH, 'text-center')}>Start City</th>
                    <th className={cn(TH, 'text-center')}>Ride Preferences</th>
                    <th className={cn(TH, 'text-center')}>Distance Range</th>
                    <th className={cn(TH, 'text-center')}>Total Rides</th>
                    <th className={cn(TH, 'rounded-r-[10px]')}>
                      <div className="flex items-center justify-center gap-2">
                        <input
                          type="checkbox"
                          checked={allSelected}
                          onChange={toggleAll}
                          className="size-[15px] cursor-pointer appearance-none rounded-[2px] border border-[#000000] bg-white checked:border-[#1C1C1C] checked:bg-[#1C1C1C] relative checked:after:content-[''] checked:after:absolute checked:after:left-[4.5px] checked:after:top-[1.5px] checked:after:h-[8px] checked:after:w-[4px] checked:after:rotate-45 checked:after:border-b-2 checked:after:border-r-2 checked:after:border-white"
                        />
                        <span className="inline-flex h-[20px] min-w-[25px] p-0 items-center justify-center rounded-[5px] bg-[#1C1C1C] text-[12px] font-semibold tabular-nums text-[#D0FF13]">
                          {String(selected.size).padStart(2, '0')}
                        </span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((driver: CandidateDriver) => (
                    <tr key={driver.driver_id} className="border-b border-[#F0F0F0] transition-colors hover:bg-[#FAFAFA]">
                      <td className={cn(TD, 'text-left')}>
                        <div className="flex items-center gap-2.5">
                          <Avatar className="size-[30px] shrink-0">
                            <AvatarImage src={storageUrl(driver.image)} alt="" />
                          </Avatar>
                          <div className="min-w-0 flex-1">
                            <p className="text-[12px] font-medium text-[#000000] leading-tight break-words">
                              {driver.name}
                            </p>
                          </div>
                        </div>
                      </td>
                      {/* 👇 Added Data Column */}
                      <td className={cn(TD, 'text-center')}>
                        <DriverLevelBadge level={driver.driver_level} />
                      </td>
                      <td className={cn(TD, 'text-center')}>{driver.start_city || '--'}</td>
                      <td className={cn(TD, 'text-center')}>
                        <div className="flex flex-col items-center justify-center gap-1">
                          {driver.ride_preferences && driver.ride_preferences.length > 0 ? (
                            driver.ride_preferences.map((pref, idx) => (
                              <RidePreferenceBadge key={idx} pref={pref} />
                            ))
                          ) : (
                            <span className="text-[#6B6B6B]">--</span>
                          )}
                        </div>
                      </td>
                      <td className={cn(TD, 'text-center font-medium text-[10px] text-[#1C1C1E]')}>
                        {driver.max_distance_km != null ? `${driver.max_distance_km} Km` : '--'}
                      </td>
                      <td className={cn(TD, 'text-center tabular-nums font-medium text-[10px] text-[#1C1C1E]')}>{driver.total_rides ?? '--'}</td>
                      <td className={cn(TD, 'text-center')}>
                        <input
                          type="checkbox"
                          checked={selected.has(driver.driver_id)}
                          onChange={() => onToggle(driver.driver_id)}
                          className="size-[15px] cursor-pointer appearance-none rounded-[2px] border border-[#000000] bg-white checked:border-[#1C1C1C] checked:bg-[#1C1C1C] relative checked:after:content-[''] checked:after:absolute checked:after:left-[4.5px] checked:after:top-[1.5px] checked:after:h-[8px] checked:after:w-[4px] checked:after:rotate-45 checked:after:border-b-2 checked:after:border-r-2 checked:after:border-white"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </>
            ) : tab === 'elaya' ? (
              <>
                <colgroup>
                  {/* Adjust widths to fit the new column */}
                  <col className="w-[25%]" />
                  <col className="w-[15%]" /> {/* Driver Level */}
                  <col className="w-[15%]" />
                  <col className="w-[20%]" />
                  <col className="w-[10%]" />
                  <col className="w-[15%]" />
                </colgroup>
                <thead className='mb-2.5'>
                  <tr>
                    <th className={cn(TH, 'rounded-l-[10px] text-center')}>Driver</th>
                    {/* 👇 Added Header */}
                    <th className={cn(TH, 'text-center')}>Driver Level</th>
                    <th className={cn(TH, 'text-center')}>Vehicle No.</th>
                    <th className={cn(TH, 'text-center')}>Pickup Proximity</th>
                    <th className={cn(TH, 'text-center')}>Total Rides</th>
                    <th className={cn(TH, 'rounded-r-[10px]')}>
                      <div className="flex items-center justify-center gap-2">
                        <input
                          type="checkbox"
                          checked={allSelected}
                          onChange={toggleAll}
                          className="size-[15px] cursor-pointer appearance-none rounded-[2px] border border-[#000000] bg-white checked:border-[#1C1C1C] checked:bg-[#1C1C1C] relative checked:after:content-[''] checked:after:absolute checked:after:left-[4.5px] checked:after:top-[1.5px] checked:after:h-[8px] checked:after:w-[4px] checked:after:rotate-45 checked:after:border-b-2 checked:after:border-r-2 checked:after:border-white"
                        />
                        <span className="inline-flex h-[20px] min-w-[25px] p-0 items-center justify-center rounded-[5px] bg-[#1C1C1C] text-[12px] font-semibold tabular-nums text-[#D0FF13]">
                          {String(selected.size).padStart(2, '0')}
                        </span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((driver: CandidateDriver) => (
                    <tr key={driver.driver_id} className="border-b border-[#F0F0F0] transition-colors">
                      <td className={cn(TD, 'text-left')}>
                        <div className="flex items-center gap-2.5">
                          <Avatar className="size-[30px] shrink-0">
                            <AvatarImage src={storageUrl(driver.image)} alt="" />
                          </Avatar>
                          <div className="min-w-0">
                            <p className="text-[12px] font-medium text-[#1C1C1C]">
                              {driver.name}
                            </p>
                          </div>
                        </div>
                      </td>
                      {/* 👇 Added Data Column */}
                      <td className={cn(TD, 'text-center')}>
                        <DriverLevelBadge level={driver.driver_level} />
                      </td>
                      <td className={cn(TD, 'text-center')}>
                        {driver.vehicle_no ? (
                          <span className="inline-flex items-center gap-1.5 text-[12px] text-[#1C1C1C] font-medium">
                            <img src={carFill} className='w-[15px]' alt="" />
                            {driver.vehicle_no}
                          </span>
                        ) : (
                          <span className="text-[#6B6B6B]">--</span>
                        )}
                      </td>
                      <td className={cn(TD, 'text-center tabular-nums font-semibold text-[12px] text-[#1C1C1E]')}>
                        {driver.deadhead_km != null 
                          ? `${Number(driver.deadhead_km).toFixed(2)} Km` 
                          : '--'}
                      </td>
                      <td className={cn(TD, 'text-center tabular-nums font-medium text-[10px] text-[#1C1C1E] ')}>
                        {driver.total_rides ?? '--'}
                      </td>
                      <td className={cn(TD, 'text-center')}>
                        <input
                          type="checkbox"
                          checked={selected.has(driver.driver_id)}
                          onChange={() => onToggle(driver.driver_id)}
                          className="size-[15px] cursor-pointer appearance-none rounded-[2px] border border-[#000000] bg-white checked:border-[#1C1C1C] checked:bg-[#1C1C1C] relative checked:after:content-[''] checked:after:absolute checked:after:left-[4.5px] checked:after:top-[1.5px] checked:after:h-[8px] checked:after:w-[4px] checked:after:rotate-45 checked:after:border-b-2 checked:after:border-r-2 checked:after:border-white"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </>
            ) : (
              <>
                <colgroup>
                  {/* Adjust widths to fit the new column */}
                
  <col className="w-[21%]" />
  <col className="w-[16%]" /> {/* Driver Level */}
  <col className="w-[18%]" />
  <col className="w-[18%]" />
  <col className="w-[13%]" />
  <col className="w-[14%]" />

                </colgroup>
                <thead className='mb-2.5'>
                  <tr>
                    <th className={cn(TH, 'rounded-l-[10px] text-center')}>Driver</th>
                    {/* 👇 Added Header */}
                    <th className={cn(TH, 'text-center')}>Driver Level</th>
                    <th className={cn(TH, 'text-center')}>Vehicle No.</th>
                    <th className={cn(TH, 'text-center')}>Vehicle Capacity</th>
                    <th className={cn(TH, 'text-center')}>Total Rides</th>
                    <th className={cn(TH, 'rounded-r-[10px]')}>
                      <div className="flex items-center justify-center gap-2">
                        <input
                          type="checkbox"
                          checked={allSelected}
                          onChange={toggleAll}
                          className="size-[15px] cursor-pointer appearance-none rounded-[2px] border border-[#000000] bg-white checked:border-[#1C1C1C] checked:bg-[#1C1C1C] relative checked:after:content-[''] checked:after:absolute checked:after:left-[4.5px] checked:after:top-[1.5px] checked:after:h-[8px] checked:after:w-[4px] checked:after:rotate-45 checked:after:border-b-2 checked:after:border-r-2 checked:after:border-white"
                        />
                        <span className="inline-flex h-[20px] min-w-[25px] p-0 items-center justify-center rounded-[5px] bg-[#1C1C1C] text-[12px] font-semibold tabular-nums text-[#D0FF13]">
                          {String(selected.size).padStart(2, '0')}
                        </span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((driver: CandidateDriver) => (
                    <tr key={driver.driver_id} className="border-b border-[#F0F0F0] transition-colors">
                      <td className={cn(TD, 'text-left')}>
                        <div className="flex items-center gap-2.5">
                          <Avatar className="size-[30px] shrink-0">
                            <AvatarImage src={storageUrl(driver.image)} alt="" />
                          </Avatar>
                          <div className="min-w-0">
                            <p className="text-[12px] font-medium text-[#1C1C1C]">
                              {driver.name}
                            </p>
                            {driver.rejection && BLOCKING_REASON[driver.rejection] && (
                              <p className="text-[10px] font-medium text-[#DD4132]">
                                {BLOCKING_REASON[driver.rejection]}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      {/* 👇 Added Data Column */}
                      <td className={cn(TD, 'text-center')}>
                        <DriverLevelBadge level={driver.driver_level} />
                      </td>
                      <td className={cn(TD, 'text-center')}>
                        {driver.vehicle_no ? (
                          <span className="inline-flex items-center gap-1.5 text-[12px] text-[#1C1C1C] font-medium">
                            <img src={carFill} className='w-[15px]' alt="" />
                            {driver.vehicle_no}
                          </span>
                        ) : (
                          <span className="text-[#6B6B6B]">--</span>
                        )}
                      </td>
                      <td className={cn(TD, 'text-center font-medium text-[10px] text-[#1C1C1E]')}>{seats(driver?.seats ?? null)}</td>
                      <td className={cn(TD, 'text-center tabular-nums font-medium text-[10px] text-[#1C1C1E] ')}>
                        {driver.total_rides ?? '--'}
                      </td>
                      <td className={cn(TD, 'text-center')}>
                        <input
                          type="checkbox"
                          checked={selected.has(driver.driver_id)}
                          onChange={() => onToggle(driver.driver_id)}
                          className="size-[15px] cursor-pointer appearance-none rounded-[2px] border border-[#000000] bg-white checked:border-[#1C1C1C] checked:bg-[#1C1C1C] relative checked:after:content-[''] checked:after:absolute checked:after:left-[4.5px] checked:after:top-[1.5px] checked:after:h-[8px] checked:after:w-[4px] checked:after:rotate-45 checked:after:border-b-2 checked:after:border-r-2 checked:after:border-white"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </>
            )}
          </table>
        </div>
      )}
    </div>
  );
}

function RidePreferenceBadge({ 
  pref 
}: { 
  pref: NonNullable<CandidateDriver['ride_preferences']>[number] 
}) {
  let icon = privateRide;
  let text = 'Private Ride';

  if (pref.is_premium) {
    icon = Crown;
    text = 'Premium Ride';
  } else if (pref.is_shared) {
    icon = sharedRide;
    text = 'Shared Ride';
  }

  return (
    <span className="inline-flex w-[110px] items-center justify-center gap-1.5 rounded-[5px] bg-[#D0FF13] px-2 py-[5px] text-[10px] font-semibold leading-none text-[#1C1C1C]">
      <img src={icon} alt="" className="size-3.5" />
      {text}
    </span>
  );
}