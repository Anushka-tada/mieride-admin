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

import { Avatar,  AvatarImage } from '@/components/common/ui/avatar';
import { ErrorState } from '@/components/common/feedback/error-state';
import { queryKeys } from '@/config/query-keys';
import { cn } from '@/utils/cn';
import { storageUrl } from '@/utils/storage-url';

import { searchDrivers } from '../../apis/drivers.api';
import { TableSkeleton } from '../../route-cells';
import { AssignPagination, AssignSearch } from './assign-controls';
import { Users, User } from 'lucide-react'; 
import Crown from '@/assets/icons/crown.svg';

const TABS = [
  { key: 'elaya', label: 'ELAYA Matches', ready: false },
  { key: 'available', label: 'Available Drivers',  ready: true  },
  { key: 'all', label: 'All Drivers', ready: true },
] as const;


const DUMMY_AVAILABLE_DRIVERS = [
  { id: 101, name: 'John Doe John Doe', city: 'Brampton', pref: 'Shared', dist: '8 Km', rides: 68, img: 'https://i.pravatar.cc/150?u=1' },
  { id: 102, name: 'John Doe', city: 'Mississauga', pref: 'Private', dist: '16 Km', rides: 45, img: 'https://i.pravatar.cc/150?u=2' },
  { id: 103, name: 'John Doe', city: 'Bolton', pref: 'Premium', dist: '11 Km', rides: 22, img: 'https://i.pravatar.cc/150?u=3' },
];

function seats(size: string | null): string {
  if (size === null) return '--';
  return /^\d+$/.test(size.trim()) ? `${size.trim()}-Seater` : size;
}

const TH = 'bg-[#E5E5E5] px-3 py-[9px] text-[12px] font-semibold text-[#1C1C1C] whitespace-nowrap';
const TD = 'px-3 py-2 align-middle text-[12px] text-[#1C1C1C] font-medium border-b border-b-[#E5E5E5]';

interface Props {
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
  tab,
  onTabChange,
  q,
  onQChange,
  page,
  onPageChange,
  selected,
  onToggle,
}: Props) {
  const ready = TABS.find((t) => t.key === tab)?.ready ?? false;
  const drivers = useQuery({
    queryKey: queryKeys.dispatch.drivers({ page, q }),
    queryFn: ({ signal }) => searchDrivers({ page, q }, signal),
    enabled: ready,
  });

  const allSelected =
    !!drivers.data &&
    drivers.data.drivers.length > 0 &&
    drivers.data.drivers.every((d) => selected.has(d.id));

  const toggleAll = () => {
    if (!drivers.data) return;
    drivers.data.drivers.forEach((d) => {
      const has = selected.has(d.id);
      if (allSelected ? has : !has) onToggle(d.id);
    });
  };

  return (
    <div className="space-y-4 pr-4">
      {/* Single header row: tabs · search · pagination — all inline */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Tabs */}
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

        {/* Search — fixed width so pagination sits right after it */}
        <div className="w-[170px] shrink-0">
          <AssignSearch
            value={q}
            onChange={(next) => {
              onQChange(next);
            }}
          />
        </div>

        {/* Pagination — pushed to the right end of the row */}
        {drivers.data && (
          <div >
            <AssignPagination
              page={drivers.data.page}
              totalPages={drivers.data.lastPage}
              disabled={drivers.isPlaceholderData}
              onPageChange={onPageChange}
            />
          </div>
        )}
      </div>

           {tab === 'available' ? (
       
        <AvailableDriversTable selected={selected} onToggle={onToggle} />
      ) : !ready ? (
        <p className="rounded-lg border border-dashed border-[#E5E5E5] px-4 py-10 text-center text-xs text-[#6B6B6B]">
          This tab ranks drivers against the route. The backend does not return that ranking yet,
          so pick from <strong className="text-[#1C1C1C]">All Drivers</strong> for now.
        </p>
      ) : drivers.isPending ? (
        <TableSkeleton rows={10} />
      ) : drivers.isError ? (
        <ErrorState
          title="Couldn't load drivers"
          error={drivers.error}
          onRetry={() => void drivers.refetch()}
        />
      ) : drivers.data.drivers.length === 0 ? (
        <p className="py-10 text-center text-xs text-[#6B6B6B]">No approved driver matches.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[670px] table-fixed border-separate border-spacing-0 text-left">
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
                      aria-label="Select all drivers on this page"
                      checked={allSelected}
                      onChange={toggleAll}
                      className="size-[15px] accent-[#000000]  rounded-0"
                    />
                    <span className="inline-flex h-[20px] min-w-[25px] p-0 items-center justify-center rounded-[5px] bg-[#1C1C1C]  text-[12px] font-semibold tabular-nums text-[#D0FF13]">
                      {String(selected.size).padStart(2, '0')}
                    </span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {drivers.data.drivers.map((driver) => {
    //                console.log("Driver Image Path:", driver?.image);
    // console.log("Mapped URL:", storageUrl(driver?.image));

             return(   <tr
                  key={driver.id}
                  className={cn(
                    'border-b border-[#F0F0F0] transition-colors ',
                  )}
                >
                  <td className={cn(TD, 'text-left')}>
                    <div className="flex items-center gap-2.5">
                      <Avatar className="size-[30px] shrink-0">
                       
                        <AvatarImage src={storageUrl(driver?.image)} alt="" />
                        {/* <AvatarFallback className="bg-[#E5E5E5] text-[11px] font-semibold text-[#1C1C1C]">
                          {driver.name.slice(0, 2).toUpperCase()}
                        </AvatarFallback> */}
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
                        <img src={carFill} className='w-[15px]'/>
                        {driver.vehicle_no}
                      </span>
                    ) : (
                      <span className="text-[#6B6B6B]">--</span>
                    )}
                  </td>

                  <td className={cn(TD, 'text-center font-medium text-[10px] text-[#1C1C1E]')}>{seats(driver.vehicle_size)}</td>

                  <td className={cn(TD, 'text-center tabular-nums font-medium text-[10px] text-[#1C1C1E] ')}>
                    {(driver as { total_rides?: number }).total_rides ?? '--'}
                  </td>

                  <td className={cn(TD, 'text-center')}>
                    <input
                      type="checkbox"
                      aria-label={`Offer this route to ${driver.name}`}
                      checked={selected.has(driver.id)}
                      onChange={() => onToggle(driver.id)}
                      className="size-[15px] accent-[#000000]"
                    />
                  </td>
                </tr>)
})}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   AVAILABLE DRIVERS TABLE (Figma Match)
   ───────────────────────────────────────────────────────── */
function AvailableDriversTable({ selected, onToggle }: { selected: Set<number>, onToggle: (id: number) => void }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[700px] table-fixed border-separate border-spacing-0 text-left">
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
                <input type="checkbox" className="size-[15px] accent-[#000000] rounded-0" />
                <span className="inline-flex h-[20px] min-w-[25px] p-0 items-center justify-center rounded-[5px] bg-[#1C1C1C] text-[12px] font-semibold tabular-nums text-[#D0FF13]">
                  {String(selected.size || 6).padStart(2, '0')}
                </span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {DUMMY_AVAILABLE_DRIVERS.map((driver) => (
            <tr key={driver.id} className="border-b border-[#F0F0F0] transition-colors hover:bg-[#FAFAFA]">
              <td className={cn(TD, 'text-left')}>
                <div className="flex items-center gap-2.5">
                  <Avatar className="size-[30px] shrink-0">
                    <AvatarImage src={driver.img} alt="" />
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-medium text-[#1C1C1C] leading-tight break-words">
                      {driver.name}
                    </p>
                  </div>
                </div>
              </td>
              <td className={cn(TD, 'text-center')}>{driver.city}</td>
              <td className={cn(TD, 'text-center ')}><RidePreferenceBadge type={driver.pref} /></td>
              <td className={cn(TD, 'text-center font-medium text-[10px] text-[#1C1C1E]')}>{driver.dist}</td>
              <td className={cn(TD, 'text-center tabular-nums font-medium text-[10px] text-[#1C1C1E]')}>{driver.rides}</td>
              <td className={cn(TD, 'text-center')}>
                <input
                  type="checkbox"
                  checked={selected.has(driver.id)}
                  onChange={() => onToggle(driver.id)}
                  className="size-[15px] accent-[#000000]"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* Ride Preference Badge Component */
function RidePreferenceBadge({ type }: { type: string }) {
  const config = {
    Shared: { icon: <Users className="size-[12px] mr-1" />, text: 'Shared Ride', classes: 'bg-[#D0FF13] text-[#1C1C1C]' },
    Private: { icon: <User className="size-[12px] mr-1" />, text: 'Private Ride', classes: 'bg-[#D0FF13] text-[#1C1C1C]' },
    Premium: { icon: <img src={Crown} alt="Premium" className="size-[12px] mr-1" />, text: 'Premium Ride', classes: 'bg-[#D0FF13] text-[#1C1C1C]' },
  }[type] || { icon: null, text: type, classes: 'bg-[#F7F7F7] text-[#1C1C1C]' };

  return (
    <span className={cn('inline-flex items-center  justify-center w-[110px] h-[24px] rounded-[5px] px-2.5 py-[5px] text-[12px] font-medium leading-none', config.classes)}>
      {config.icon}
      {config.text}
    </span>
  );
}