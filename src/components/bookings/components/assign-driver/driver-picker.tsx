// // src/components/bookings/components/assign-driver/driver-picker.tsx
// import { useQuery } from '@tanstack/react-query';
// import { Car } from 'lucide-react';

// import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import { Pagination } from '@/components/common/ui/pagination';
// import { SearchInput } from '@/components/common/ui/search-input';
// import { Tabs, TabsList, TabsTrigger } from '@/components/common/ui/tabs';
// import { queryKeys } from '@/config/query-keys';
// import { cn } from '@/utils/cn';
// import { storageUrl } from '@/utils/storage-url';

// import { searchDrivers } from '../../apis/drivers.api';
// import { TableSkeleton } from '../../route-cells';
// import { CELL, HEAD } from '../../utils/route-labels';

// /**
//  * The design's three tabs. Only All Drivers has data behind it: ELAYA Matches needs a ranking
//  * model and Available Drivers needs the route-relative availability join — see BACKEND-NOTES.md.
//  */
// /** `4` prints as `4-Seater`; anything the desk typed in full prints as it was stored. */
// function seats(size: string | null): string {
//   if (size === null) return '--';
//   return /^\d+$/.test(size.trim()) ? `${size.trim()}-Seater` : size;
// }

// const TABS = [
//   { key: 'all', label: 'All Drivers', ready: true },
//   { key: 'elaya', label: 'ELAYA Matches', ready: false },
//   { key: 'available', label: 'Available Drivers', ready: false },
// ] as const;

// interface Props {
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
//   tab,
//   onTabChange,
//   q,
//   onQChange,
//   page,
//   onPageChange,
//   selected,
//   onToggle,
// }: Props) {
//   const ready = TABS.find((t) => t.key === tab)?.ready ?? false;
//   const drivers = useQuery({
//     queryKey: queryKeys.dispatch.drivers({ page, q }),
//     queryFn: ({ signal }) => searchDrivers({ page, q }, signal),
//     enabled: ready,
//   });

//   return (
//     <div className="space-y-4">
//       <div className="flex flex-wrap items-center gap-3">
//         <Tabs value={tab} onValueChange={onTabChange}>
//           <TabsList aria-label="Which drivers">
//             {TABS.map((item) => (
//               <TabsTrigger key={item.key} value={item.key}>
//                 {item.label}
//               </TabsTrigger>
//             ))}
//           </TabsList>
//         </Tabs>
//         <SearchInput value={q} onChange={onQChange} placeholder="Search a driver" />
//         {drivers.data && (
//           <div className="ml-auto">
//             <Pagination
//               page={drivers.data.page}
//               totalPages={drivers.data.lastPage}
//               onPageChange={onPageChange}
//             />
//           </div>
//         )}
//       </div>

//       {!ready ? (
//         <p className="rounded-lg border border-dashed border-border px-4 py-10 text-center text-xs text-muted-foreground">
//           This tab ranks drivers against the route. The backend does not return that ranking yet, so pick from{' '}
//           <strong>All Drivers</strong> for now.
//         </p>
//       ) : drivers.isPending ? (
//         <TableSkeleton rows={10} />
//       ) : drivers.isError ? (
//         <ErrorState
//           title="Couldn't load drivers"
//           error={drivers.error}
//           onRetry={() => void drivers.refetch()}
//         />
//       ) : drivers.data.drivers.length === 0 ? (
//         <p className="py-10 text-center text-xs text-muted-foreground">No approved driver matches.</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[640px] table-fixed border-separate border-spacing-0 text-left text-xs">
//             <colgroup>
//               <col className="w-56" />
//               <col className="w-36" />
//               <col className="w-32" />
//               <col className="w-36" />
//               <col className="w-16" />
//             </colgroup>
//             <thead>
//               <tr className="h-10">
//                 <th className={cn(HEAD, 'rounded-l-lg text-left')}>Driver</th>
//                 <th className={HEAD}>Vehicle No.</th>
//                 <th className={HEAD}>Vehicle Capacity</th>
//                 {/* The design's fourth column is Total Rides, which this list does not carry —
//                     see BACKEND-NOTES.md. Start City is real and useful, so it takes the place. */}
//                 <th className={HEAD}>Start City</th>
//                 <th className={cn(HEAD, 'rounded-r-lg')}>
//                   <span className="sr-only">Select</span>
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {drivers.data.drivers.map((driver) => (
//                 <tr
//                   key={driver.id}
//                   className={cn('border-b border-border/60', selected.has(driver.id) && 'bg-accent/10')}
//                 >
//                   <td className={cn(CELL, 'text-left')}>
//                     <span className="flex items-center gap-2">
//                       <Avatar className="size-7">
//                         <AvatarImage src={storageUrl(driver.image)} alt="" />
//                         <AvatarFallback>{driver.name.slice(0, 2).toUpperCase()}</AvatarFallback>
//                       </Avatar>
//                       <span className="min-w-0">
//                         <span className="block truncate">{driver.name}</span>
//                         {driver.unique_id && (
//                           <span className="block text-[10px] text-muted-foreground">{driver.unique_id}</span>
//                         )}
//                       </span>
//                     </span>
//                   </td>
//                   <td className={CELL}>
//                     {driver.vehicle_no ? (
//                       <span className="inline-flex items-center gap-1.5">
//                         <Car className="size-3.5 text-muted-foreground" />
//                         {driver.vehicle_no}
//                       </span>
//                     ) : (
//                       <span className="text-muted-foreground">--</span>
//                     )}
//                   </td>
//                   <td className={CELL}>{seats(driver.vehicle_size)}</td>
//                   <td className={CELL}>{driver.city ?? '--'}</td>
//                   <td className={CELL}>
//                     <input
//                       type="checkbox"
//                       aria-label={`Offer this route to ${driver.name}`}
//                       checked={selected.has(driver.id)}
//                       onChange={() => onToggle(driver.id)}
//                       className="size-3.5 accent-primary"
//                     />
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }


// design fixed
// src/components/bookings/components/assign-driver/driver-picker.tsx
import { useQuery } from '@tanstack/react-query';
import carFill from '@/assets/icons/carFill.svg'
import { http } from '@/apis/client';

import { Avatar,  AvatarImage } from '@/components/common/ui/avatar';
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
  { key: 'available', label: 'Available Drivers',  ready: true  },
  { key: 'all', label: 'All Drivers', ready: true },
] as const;

function seats(size: string | number | null | undefined): string {
  if (size == null) return '--';
  const str = String(size).trim();
  return /^\d+$/.test(str) ? `${str}-Seater` : str;
}

/**
 * The two reasons a tick changes nothing, in the words an operator needs.
 *
 * ============================================================================================
 * ONLY THE ONES THAT SURVIVE A RIDE BOARD INVITE BELONG HERE
 * ============================================================================================
 *
 * Ticking a driver and pressing Post to Ride Board puts the posting on their board past their own
 * work preferences, distance range and shared availability — so naming those would read as a
 * warning about something that has already been handled.
 *
 * These two are not the driver's to declare and are not lifted. A driver on another ride at that
 * hour cannot take this one, and a blocked driver is serving a penalty with its own screen. Both
 * would make the tick a silent no-op, which is the one outcome the operator cannot see.
 */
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
  seats?:  number | string  | null;
   deadhead_km?: number | null; 
  /**
   * Why this driver is not a clean choice, on the All Drivers tab only.
   *
   * `preference` | `capacity` | `distance` | `availability` | `on_route` | `suspended` |
   * `unprofitable`, or null. Every row is still assignable: the tab answers with the whole
   * approved pool and says what is wrong with each one, rather than leaving a short table
   * unexplained.
   */
  rejection?: string | null;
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
          <div >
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
        <p className="py-10 text-center text-xs text-[#000000]">No approved driver matches.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] table-fixed border-separate border-spacing-0 text-left">
            {tab === 'available' ? (
              <>
                <colgroup>
                  <col className="w-[25%]" />
                  <col className="w-[15%]" />
                  <col className="w-[20%]" />
                  <col className="w-[15%]" />
                  <col className="w-[15%]" />
                  <col className="w-[10%]" />
                </colgroup>
                <thead className='mb-2.5'>
                  <tr>
                    <th className={cn(TH, 'rounded-l-[10px] text-center')}>Driver</th>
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
                  <col className="w-[30%]" />
                  <col className="w-[20%]" />
                  <col className="w-[30%]" />
                  <col className="w-[10%]" />
                  <col className="w-[10%]" />
                </colgroup>
                <thead className='mb-2.5'>
                  <tr>
                    <th className={cn(TH, 'rounded-l-[10px] text-center')}>Driver</th>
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
                        <span className="inline-flex h-[20px] min-w-[25px] p-0 items-center justify-center rounded-[5px] bg-[#1C1C1C]  text-[12px] font-semibold tabular-nums text-[#D0FF13]">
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
                            <p className=" text-[12px] font-medium text-[#1C1C1C]">
                              {driver.name}
                            </p>
                          </div>
                        </div>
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
                  <col className="w-[180px]" />
                  <col className="w-[150px]" />
                  <col className="w-[150px]" />
                  <col className="w-[110px]" />
                  <col className="w-[120px]" />
                </colgroup>
                <thead className='mb-2.5'>
                  <tr>
                    <th className={cn(TH, 'rounded-l-[10px] text-center')}>Driver</th>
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
                        <span className="inline-flex h-[20px] min-w-[25px] p-0 items-center justify-center rounded-[5px] bg-[#1C1C1C]  text-[12px] font-semibold tabular-nums text-[#D0FF13]">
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
                            <p className=" text-[12px] font-medium text-[#1C1C1C]">
                              {driver.name}
                            </p>
                            {/* Said once, beside the name, because it is a fact about this driver
                                and not about the column it would otherwise need. */}
                            {driver.rejection && BLOCKING_REASON[driver.rejection] && (
                              <p className="text-[10px] font-medium text-[#DD4132]">
                                {BLOCKING_REASON[driver.rejection]}
                              </p>
                            )}
                          </div>
                        </div>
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