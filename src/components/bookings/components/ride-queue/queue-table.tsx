// // src/components/bookings/components/ride-queue/queue-table.tsx
// import { MoveRight } from 'lucide-react';

// import { Badge } from '@/components/common/ui/badge';
// import { Button } from '@/components/common/ui/button';
// import { Skeleton } from '@/components/common/ui/skeleton';
// import type { WaitingBooking } from '@/types/ride-routes.types';
// import { cn } from '@/utils/cn';
// import { formatInstant } from '@/utils/date-time';

// const HEAD = 'bg-muted px-2 font-semibold whitespace-nowrap text-center text-[12px]';
// const CELL = 'px-2 py-2 align-middle text-[12px] font-medium text-center';

// interface QueueTableProps {
//   rows: WaitingBooking[];
//   selected: Set<number>;
//   onToggle: (bookingId: number) => void;
//   onToggleAll: (checked: boolean) => void;
//   onViewDetails: (bookingId: number) => void;
//   isStale?: boolean;
// }

// /** `GR-00008`, as the detail page prints a rider-side group. Null for a private ride. */
// function groupLabel(groupId: number | null): string {
//   return groupId === null ? '--' : `GR-${String(groupId).padStart(5, '0')}`;
// }

// /** `BID00001`. The API sends a plain integer and takes no position on the prefix. */
// const bookingLabel = (id: number) => `BID${String(id).padStart(5, '0')}`;

// export function QueueTable({
//   rows,
//   selected,
//   onToggle,
//   onToggleAll,
//   onViewDetails,
//   isStale = false,
// }: QueueTableProps) {
//   const allChecked = rows.length > 0 && rows.every((r) => selected.has(r.booking_id));

//   return (
//     <div className="relative overflow-x-auto">
//       <table
//         className={cn(
//           'w-full min-w-[1100px] table-fixed border-separate border-spacing-0 text-left text-xs transition-opacity',
//           isStale && 'opacity-60',
//         )}
//       >
//         <colgroup>
//           <col className="w-12" />
//           <col className="w-24" />
//           <col className="w-24" />
//           <col className="w-44" />
//           <col className="w-28" />
//           <col className="w-32" />
//           <col className="w-36" />
//           <col className="w-20" />
//           <col className="w-28" />
//           <col className="w-24" />
//         </colgroup>
//         <thead>
//           <tr className="h-10">
//             <th className={cn(HEAD, 'rounded-l-lg')}>
//               <input
//                 type="checkbox"
//                 aria-label="Select every booking on this page"
//                 checked={allChecked}
//                 onChange={(e) => onToggleAll(e.target.checked)}
//                 className="size-3.5 accent-primary"
//               />
//             </th>
//             <th className={HEAD}>Group ID</th>
//             <th className={HEAD}>Booking ID</th>
//             <th className={HEAD}>Source → Destination</th>
//             <th className={HEAD}>Category</th>
//             <th className={HEAD}>Ride Type</th>
//             <th className={HEAD}>Ride Schedule</th>
//             <th className={HEAD}>Passengers</th>
//             <th className={HEAD}>AI Confidence</th>
//             <th className={cn(HEAD, 'rounded-r-lg')}>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {rows.map((row) => (
//             <tr key={row.booking_id} className="border-b border-border/60">
//               <td className={CELL}>
//                 <input
//                   type="checkbox"
//                   aria-label={`Select ${bookingLabel(row.booking_id)}`}
//                   checked={selected.has(row.booking_id)}
//                   onChange={() => onToggle(row.booking_id)}
//                   className="size-3.5 accent-primary"
//                 />
//               </td>
//               <td className={CELL}>
//                 <Badge>{groupLabel(row.group_id)}</Badge>
//               </td>
//               <td className={CELL}>{bookingLabel(row.booking_id)}</td>
//               <td className={cn(CELL, 'text-left')}>
//                 <div className="flex items-center gap-1.5">
//                   <span className="truncate" title={row.pickup_address}>
//                     {row.from_city}
//                   </span>
//                   <MoveRight className="size-3 shrink-0 text-muted-foreground" />
//                   <span className="truncate" title={row.dropoff_address}>
//                     {row.to_city}
//                   </span>
//                 </div>
//               </td>
//               <td className={CELL}>{row.category}</td>
//               <td className={CELL}>
//                 {/* `accent` is six hex digits the desk chose; null leaves the chip on the default. */}
//                 <span
//                   className="inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold"
//                   style={row.accent ? { backgroundColor: `${row.accent}22`, color: row.accent } : undefined}
//                 >
//                   {row.ride_type}
//                 </span>
//                 {row.seats !== null && (
//                   <div className="text-[10px] text-muted-foreground">{row.seats}-Seater</div>
//                 )}
//               </td>
//               <td className={CELL}>
//                 {/* `depart_at` is null on an ASAP booking — that is a real state, not missing data. */}
//                 {row.depart_at === null ? (
//                   <span className="text-muted-foreground">ASAP</span>
//                 ) : (
//                   <>
//                     <div>{formatInstant(row.depart_at)}</div>
//                     <div className="text-[10px] text-muted-foreground">
//                       {row.time_choice === 'dropoff_by' ? 'Arrive by' : 'Pickup at'}
//                     </div>
//                   </>
//                 )}
//               </td>
//               <td className={CELL}>{String(row.passengers).padStart(2, '0')}</td>
//               <td className={CELL}>
//                 {/* Null until there is offer history. A fabricated "High" would be believed. */}
//                 {row.ai_confidence === null ? (
//                   <span className="text-muted-foreground">--</span>
//                 ) : (
//                   <Badge tone={row.ai_confidence === 'high' ? 'assured' : 'saver'}>{row.ai_confidence}</Badge>
//                 )}
//               </td>
//               <td className={CELL}>
//                 <Button variant="ghost" size="sm" onClick={() => onViewDetails(row.booking_id)}>
//                   View
//                 </Button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export function QueueTableSkeleton() {
//   return (
//     <div className="space-y-2">
//       {Array.from({ length: 8 }, (_, i) => (
//         <Skeleton key={i} className="h-10 w-full" />
//       ))}
//     </div>
//   );
// }

// src/components/bookings/components/ride-queue/queue-table.tsx
import { MoveRight } from 'lucide-react';

import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import { Skeleton } from '@/components/common/ui/skeleton';
import type { WaitingBooking } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';

import location from '@/assets/icons/green_location.svg';
import redLocation from '@/assets/icons/red_location.svg';
import propertyView from '@/assets/icons/property-view.svg';
import { Fragment } from 'react';
import { CopyTooltip } from '@/components/common/ui/copy-tooltip'; 
// import neonLocation from '@/assets/icons/neon_location.svg'; 

const HEAD = 'bg-muted px-2 font-semibold whitespace-nowrap text-center text-[12px]';
const CELL = 'px-2 py-2 align-middle text-[12px] font-medium';

interface QueueTableProps {
  rows: WaitingBooking[];
  selected: Set<number>;
  onToggle: (bookingId: number) => void;
  onToggleAll: (checked: boolean) => void;
  onViewDetails: (bookingId: number) => void;
  isStale?: boolean;
}


function formatApiTime(isoString: string | null) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return isoString;
  
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
  let hours = date.getUTCHours();
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  const strHours = String(hours).padStart(2, '0');
  
  return `${day} ${month}, ${strHours}:${minutes} ${ampm}`;
}


/** `BID00001`. The API sends a plain integer and takes no position on the prefix. */
const bookingLabel = (id: number) => `BID${String(id).padStart(5, '0')}`;

/** Text color per ride type (copied from Current Group design). */
const RIDE_TYPE_TEXT_COLOR: Record<string, string> = {
  'Sharing Assured': '#1C1C1C',
  'Sharing Saver': '#FFB500',
  'Mie Sharing Assured': '#1C1C1C',
  'Mie Sharing Saver': '#FFB500',
  Premium: '#8B57ED',
  'Personal Express': '#3B82F6',
  'Personal Saver': '#00A431', 
  'Mie Personal Express': '#3B82F6',
  'Mie Personal Saver': '#00A431',
};

function rideTypeTextColor(rideType: string | null | undefined): string {
  return RIDE_TYPE_TEXT_COLOR[rideType ?? ''] ?? '#1C1C1C';
}

export function QueueTable({
  rows,
  selected,
  onToggle,
  onToggleAll,
  onViewDetails,
  isStale = false,
}: QueueTableProps) {
  const allChecked = rows.length > 0 && rows.every((r) => selected.has(r.booking_id));

   
  const groupedRows: WaitingBooking[][] = [];
  const groupMap = new Map<number, WaitingBooking[]>();

  rows.forEach((row) => {
    if (row.group_id == null) {
      groupedRows.push([row]); 
    } else {
      if (!groupMap.has(row.group_id)) {
        const newGroup: WaitingBooking[] = [];
        groupMap.set(row.group_id, newGroup);
        groupedRows.push(newGroup);
      }
      groupMap.get(row.group_id)!.push(row);
    }
  });

  return (
    <div className="relative overflow-x-auto">
      <table
        className={cn(
          'w-full min-w-[1100px] table-fixed border-separate border-spacing-0 text-left text-xs transition-opacity',
          isStale && 'opacity-60',
        )}
      >
        <colgroup>
          <col className="w-12" />
          <col className="w-20" />
          <col className="w-24" />
          <col className="w-40" />
          <col className="w-40" />
          <col className="w-24" />
          <col className="w-32" />
          <col className="w-36" />
          <col className="w-20" />
          <col className="w-28" />
          <col className="w-24" />
        </colgroup>
        <thead className="h-10 text-sm">
          <tr>
            <th className={cn(HEAD, 'rounded-l-xl')}>
              <input
                type="checkbox"
                aria-label="Select every booking on this page"
                checked={allChecked}
                onChange={(e) => onToggleAll(e.target.checked)}
                className="size-3.5 accent-primary"
              />
            </th>
            <th className={HEAD}>Group ID</th>
            <th className={HEAD}>Booking ID</th>
            <th scope="col" colSpan={2} className={HEAD}>
              <span className="inline-flex items-center justify-center gap-2">
                Source <MoveRight aria-label="to" className="size-4" /> Destination
              </span>
            </th>
            <th className={HEAD}>Category</th>
            <th className={HEAD}>Ride Type</th>
            <th className={HEAD}>Ride Schedule</th>
            <th className={HEAD}>Passengers</th>
            <th className={HEAD}>AI Confidence</th>
            <th className={cn(HEAD, 'rounded-r-xl')}>Action</th>
          </tr>
        </thead>
              <tbody>
          {groupedRows.map((group, gIdx) => (
            <Fragment key={`group-${gIdx}`}>
              {group.map((row, rIdx) => {
                 const cell = cn(CELL, 'bg-surface', rIdx === 0 && 'border-t-[5px] border-background');
                return(
                <tr key={row.booking_id} className="border-b border-border/60">
                  
                  {/* Checkbox (Har row par rahega taaki individual select kar sakein) */}
                  <td className={cn(cell, 'bg-surface text-center')}>
                    <input
                      type="checkbox"
                      aria-label={`Select ${bookingLabel(row.booking_id)}`}
                      checked={selected.has(row.booking_id)}
                      onChange={() => onToggle(row.booking_id)}
                      className="size-3.5 accent-primary"
                    />
                  </td>

                  {/* Group ID (Sirf pehli row par dikhega aur rowSpan lega) */}
                  {rIdx === 0 && (
                    <td rowSpan={group.length} className={cn(cell, 'bg-surface text-center align-middle')}>
                     <CopyTooltip value={String(row.group_id ?? '')}>
      <Badge className="h-[22px] w-[50px] font-medium cursor-pointer hover:bg-[#d4d4d4] transition-colors">
        {row.group_id ? row.group_id : '--'}
      </Badge>
    </CopyTooltip>
                    </td>
                  )}

              
<td className={cn(cell, 'bg-surface text-center font-medium whitespace-nowrap')}>
  <CopyTooltip value={bookingLabel(row.booking_id)}>
    <span className="cursor-pointer ">
      {bookingLabel(row.booking_id)}
    </span>
  </CopyTooltip>
</td>
                  
                  {/* Source */}
                  <td className={cn(cell, 'bg-surface')}>
                    <div className="flex items-center gap-[5px]">
                      <img src={location} className="size-3" alt="" />
                      <span className="">  {row.pickup_address || row.from_city}</span>
                    </div>
                  </td>
                  
                  {/* Destination */}
                  <td className={cn(cell, 'bg-surface')}>
                    <div className="flex items-center gap-[5px]">
                      <img src={redLocation} className="size-3" alt="" />
                      <span className=""> {row.dropoff_address || row.to_city}</span>
                    </div>
                  </td>

                  {/* Category */}
                  <td className={cn(cell, 'bg-surface text-center')}>{row.category ?? '--'}</td>
                  
                  {/* Ride Type */}
                  <td className={cn(cell, 'bg-surface text-center')}>
                    <span
                      className="inline-block w-[104px] rounded-[5px] py-0.5 text-center text-[10px] font-medium"
                      style={{
                        backgroundColor: row.accent ?? '#F7F7F7',
                        color: rideTypeTextColor(row.ride_type),
                      }}
                    >
                      {row.ride_type ?? '--'}
                    </span>
                    {row.seats !== null && (
                      <div className="mt-0.5 text-[9px] text-[#6B6B6B]">{row.seats}-Seater</div>
                    )}
                  </td>

                  {/* Ride Schedule */}
                  <td className={cn(cell, 'bg-surface text-left whitespace-nowrap')}>
                    {row.depart_at === null ? (
                      <span className="text-[12px] font-medium text-muted-foreground">ASAP</span>
                    ) : (
                      <>
                        <p className="text-[12px] font-medium text-[#1C1C1C]">
                          {row.time_choice === 'dropoff_by' ? 'Drop-off' : 'Pickup at'}
                        </p>
                      <p className="text-[12px] font-medium text-[#1C1C1C]">
  {formatApiTime(row.depart_at)}
</p>
                      </>
                    )}
                  </td>

                  {/* Passengers */}
                  <td className={cn(cell, 'bg-surface text-center tabular-nums')}>
                    {String(row.passengers).padStart(2, '0')}
                  </td>

                  {/* AI Confidence */}
                  <td className={cn(cell, 'bg-surface text-center')}>
                    {row.ai_confidence === null ? (
                      <span className="text-muted-foreground">--</span>
                    ) : (
                      <span
                        className={cn(
                          'inline-block w-[80px] rounded-[5px] px-2 py-0.5 text-[10px] font-semibold capitalize',
                          row.ai_confidence === 'high' ? 'bg-[#00A431] text-white' :
                          row.ai_confidence === 'medium' ? 'bg-[#FFD900] text-[#1C1C1C]' :
                          'bg-[#DD4132] text-white'
                        )}
                      >
                        {row.ai_confidence}
                      </span>
                    )}
                  </td>

                  {/* Action */}
                  <td className={cn(cell, 'bg-surface text-center')}>
                    <div className="flex items-center justify-center gap-1.5">
                      <Button
                        type="button"
                        size="icon"
                        className="h-7.5 w-7.5 rounded-md bg-[#3B82F6] text-blue-600 hover:bg-blue-200"
                        onClick={() => onViewDetails(row.booking_id)}
                      >
                        <img src={propertyView} className="h-4 w-4" alt="View Details" />
                      </Button>
                    </div>
                  </td>
                </tr>)
})}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function QueueTableSkeleton() {
  return (
    <div className="space-y-2">
      <Skeleton className="h-10 rounded-xl" />
      {Array.from({ length: 8 }, (_, i) => (
        <Skeleton key={i} className="h-[50px] rounded-lg" />
      ))}
    </div>
  );
}