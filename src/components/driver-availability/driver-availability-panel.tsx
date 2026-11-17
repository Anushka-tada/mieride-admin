// //C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\components\driver-availability\driver-availability-panel.tsx

// import { useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { cn } from '@/utils/cn';
// import { driverAvailabilitiesQuery, useDeleteDriverAvailability } from './hooks/use-driver-availability';
// import { TIME_SLOTS } from './config/driver-availability.config';
// import type { DriverAvailability } from '@/types/driver-availability.types';

// import { AvailabilityDetailsSheet } from './availability-details-sheet';
// import { DeleteAvailabilityDialog } from './delete-availability-dialog';
// import carFill from '@/assets/icons/carFill.svg';
// import { Pagination } from '@/components/common/ui/pagination';

// const HEAD =
//   'bg-[#E5E5E5] px-3 py-3 text-[12px] font-medium whitespace-nowrap text-center text-[#1C1C1C]';
// const CELL =
//   'relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5]';
// const BTN_SHADOW = 'shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)]';

// export function DriverAvailabilityPanel() {
//   const [timeSlot, setTimeSlot] = useState('all');
//   const [page, setPage] = useState(1);

//   const [viewingDriver, setViewingDriver] = useState<DriverAvailability | null>(null);
//   const [deletingDriverId, setDeletingDriverId] = useState<string | null>(null);

//   const { data, isLoading } = useQuery(driverAvailabilitiesQuery({ timeSlot, page }));
//   const deleteMutation = useDeleteDriverAvailability();

//   const handleDelete = () => {
//     if (!deletingDriverId) return;
//     deleteMutation.mutate(deletingDriverId, {
//       onSuccess: () => setDeletingDriverId(null),
//     });
//   };

//   return (
//     <div className="flex flex-col gap-4 w-full h-full">
//       {/* Top Toolbar & Tabs */}
//       <div className="flex items-center justify-between gap-3">
//         <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
//           {TIME_SLOTS.map((slot) => {
//             const hasTime = 'time' in slot;
//             // "All Times" -> "All" (small) / "Times" (big)
//             const [firstWord, ...restWords] = slot.label.split(' ');
//             const top = hasTime ? slot.label : firstWord;
//             const bottom = hasTime ? (slot as { time: string }).time : restWords.join(' ');
//             const active = timeSlot === slot.key;

//             return (
//               <button
//                 key={slot.key}
//                 onClick={() => {
//                   setTimeSlot(slot.key);
//                   setPage(1);
//                 }}
//                 className={cn(
//                   'flex flex-col items-start justify-center h-[50px] min-w-[105px] px-3 rounded-[10px] border transition-colors text-left',
//                   active
//                     ? 'bg-[#1C1C1C] border-[#1C1C1C] text-white'
//                     : 'bg-white border-[#E5E5E5] text-[#1C1C1C] hover:bg-gray-50',
//                 )}
//               >
//                 <span className={cn('text-[12px] leading-tight', active ? 'text-[#FFFFFF]' : 'text-[#4B4B4B]')}>
//                   {top}
//                 </span>
//                 <span className="text-[14px] font-bold leading-tight whitespace-nowrap">{bottom}</span>
//               </button>
//             );
//           })}
//         </div>

//         {/* Shared Pagination Component */}
//         {data && (
//           <Pagination
//             page={page}
//             totalPages={data.lastPage}
//             onPageChange={setPage}
//             disabled={isLoading}
//           />
//         )}
//       </div>

//       {/* Table Area (no white wrapper — rows are the white cards) */}
//       <div className="flex-1 overflow-hidden">
//         {isLoading ? (
//           <div className="p-10 text-center text-[#6B6B6B]">Loading...</div>
//         ) : data?.items.length === 0 ? (
//           <div className="p-10 text-center text-[#6B6B6B]">No driver availability found.</div>
//         ) : (
//           <div className="relative overflow-x-auto">
//             <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs min-w-[1000px]">
//               <colgroup>
//                 <col className="w-[5%]" />
//                 <col className="w-[14%]" />
//                 <col className="w-[15%]" />
//                 <col className="w-[14%]" />
//                 <col className="w-[17%]" />
//                 <col className="w-[14%]" />
//                 <col className="w-[21%]" />
//               </colgroup>
//               <thead>
//                 <tr>
//                   <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr.No</th>
//                   <th className={HEAD}>Driver Name</th>
//                   <th className={HEAD}>Driver Vehicle</th>
//                   <th className={HEAD}>Start City</th>
//                   <th className={HEAD}>Availability & Preferences</th>
//                   <th className={HEAD}>Date</th>
//                   <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {data?.items.map((row, i) => (
//                   <tr key={row.id}>
//                     <td className={cn(CELL, 'text-center tabular-nums')}>{(page - 1) * 10 + i + 1}.</td>
//                     <td className={cn(CELL, 'text-center')}>{row.driverName}</td>
//                     <td className={cn(CELL, 'text-center')}>
//                       <div className="flex items-center justify-center gap-2.5">
//                         <img src={carFill} /> {row.vehicleNumber}
//                       </div>
//                     </td>
//                     <td className={cn(CELL, 'text-center')}>{row.startCity}</td>
//                     <td className={cn(CELL, 'text-center')}>
//                       <button
//                         onClick={() => setViewingDriver(row)}
//                         className={cn(
//                           'w-[160px] h-[30px] border border-[#3B82F6] bg-white text-[#3B82F6] rounded-[7px] text-[12px] font-medium hover:bg-[#F0F6FF] transition-colors',
//                           BTN_SHADOW
//                         )}
//                       >
//                         View
//                       </button>
//                     </td>
//                     <td className={cn(CELL, 'text-center')}>{row.date}</td>
//                     <td className={cn(CELL, 'text-center')}>
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           onClick={() => setDeletingDriverId(row.id)}
//                           className={cn(
//                             'w-[100px] h-[30px] border border-[#DD4132] bg-white text-[#DD4132] rounded-[7px] text-[12px] font-medium hover:bg-[#FFECEB] transition-colors',
//                             BTN_SHADOW
//                           )}
//                         >
//                           Delete
//                         </button>
//                         <button
//                           className={cn(
//                             'w-[120px] h-[30px] bg-[#1C1C1C] text-white rounded-[7px] text-[12px] font-medium hover:bg-[#333] transition-colors',
//                             BTN_SHADOW
//                           )}
//                         >
//                           Driver details
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       <AvailabilityDetailsSheet
//         open={!!viewingDriver}
//         onOpenChange={(open) => !open && setViewingDriver(null)}
//         data={viewingDriver}
//       />

//       <DeleteAvailabilityDialog
//         open={!!deletingDriverId}
//         onOpenChange={(open) => !open && setDeletingDriverId(null)}
//         onConfirm={handleDelete}
//         isDeleting={deleteMutation.isPending}
//       />
//     </div>
//   );
// }
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { cn } from '@/utils/cn';
import { driverAvailabilitiesQuery, useDeleteDriverAvailability, shiftsQuery } from './hooks/use-driver-availability';
import type { DriverAvailability } from '@/types/driver-availability.types';

import { AvailabilityDetailsSheet } from './availability-details-sheet';
import { DeleteAvailabilityDialog } from './delete-availability-dialog';
import carFill from '@/assets/icons/carFill.svg';
import { CustomPagination } from '@/components/common/ui/custom-pagination';
import { Skeleton } from '@/components/common/ui/skeleton';

const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-medium whitespace-nowrap text-center text-[#1C1C1C]';
const CELL = 'relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5]';
const BTN_SHADOW = 'shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)]';

const formatTime = (timeStr: string) => {
 const [h = '00', m = '00'] = timeStr.split(':'); 
  let hour = parseInt(h, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12;
  const paddedHour = String(hour).padStart(2, '0');
  const minPart = m === '00' ? '' : `:${m}`;
  return `${paddedHour}${minPart} ${ampm}`;
};

const formatDate = (dateStr: string) => {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

export function DriverAvailabilityPanel() {
  const [shiftId, setShiftId] = useState<number | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [viewingDriver, setViewingDriver] = useState<DriverAvailability | null>(null);
  const [deletingRow, setDeletingRow] = useState<DriverAvailability | null>(null);

  const { data: shifts } = useQuery(shiftsQuery());
  const { data, isLoading } = useQuery(driverAvailabilitiesQuery({ shift_id: shiftId, page }));
  const deleteMutation = useDeleteDriverAvailability();

  const handleDelete = () => {
    if (!deletingRow) return;
    deleteMutation.mutate(
      { driverId: deletingRow.driver_id, onDate: deletingRow.on_date },
      { onSuccess: () => setDeletingRow(null) }
    );
  };

  return (
    <div className="flex flex-col gap-4 w-full h-full">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => { setShiftId(undefined); setPage(1); }}
            className={cn(
              'flex flex-col items-start justify-center h-[50px] min-w-[77px] px-3 rounded-[10px] border text-left',
              shiftId === undefined ? 'bg-[#1C1C1C] border-[#1C1C1C] text-white' : 'bg-white border-[#E5E5E5] text-[#1C1C1C] hover:bg-gray-50'
            )}
          >
            <span className={cn('text-[12px] leading-tight', shiftId === undefined ? 'text-[#FFFFFF]' : 'text-[#4B4B4B]')}>All</span>
            <span className="text-[14px] font-bold leading-tight whitespace-nowrap">Times</span>
          </button>

          {shifts?.map((shift) => {
            const active = shiftId === shift.id;
            
              let cleanLabel = shift.name.split(' - ')[0] || '';
            cleanLabel = cleanLabel.replace(/ Shift$/i, ''); 
            cleanLabel = cleanLabel.replace(/ Birds$/i, ''); 
            if (cleanLabel.includes('Mid Night')) cleanLabel = 'Mid-Night';

            return (
              <button
                key={shift.id}
                onClick={() => { setShiftId(shift.id); setPage(1); }}
                className={cn(
                  'flex flex-col items-start justify-center h-[50px] min-w-[130px] px-3 rounded-[10px] border  text-left whitespace-nowrap',
                  active ? 'bg-[#1C1C1C] border-[#1C1C1C] text-white' : 'bg-white border-[#E5E5E5] text-[#1C1C1C] hover:bg-gray-50'
                )}
              >
                <span className={cn('text-[12px] leading-tight', active ? 'text-[#FFFFFF]' : 'text-[#4B4B4B]')}>
                  {cleanLabel}
                </span>
                <span className="text-[14px] font-bold leading-tight">
                  {formatTime(shift.start_time)} - {formatTime(shift.end_time)}
                </span>
              </button>
            );
          })}
        </div>

         {data && (
          <CustomPagination
            page={page}
            totalPages={data.lastPage}
            onPageChange={setPage}
            disabled={isLoading}
          />
        )}
      </div>

      <div className="flex-1 overflow-hidden">
        {isLoading ? (
          // 👇 Yahan Skeleton component use kiya hai
          <DriverAvailabilitySkeleton />
        ) : data?.items.length === 0 ? (
          <div className="p-10 text-center text-[#6B6B6B]">No driver availability found.</div>
        ) : (
          <div className="relative overflow-x-auto">
            <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs min-w-[1000px]">
              <colgroup>
                <col className="w-[5%]" />
                <col className="w-[14%]" />
                <col className="w-[15%]" />
                <col className="w-[14%]" />
                <col className="w-[17%]" />
                <col className="w-[14%]" />
                <col className="w-[21%]" />
              </colgroup>
              <thead>
                <tr>
                  <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr.No</th>
                  <th className={HEAD}>Driver Name</th>
                  <th className={HEAD}>Driver Vehicle</th>
                  <th className={HEAD}>Start City</th>
                  <th className={HEAD}>Availability & Preferences</th>
                  <th className={HEAD}>Date</th>
                  <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
                </tr>
              </thead>
              <tbody>
                {data?.items.map((row, i) => (
                  <tr key={`${row.driver_id}-${row.on_date}`}>
                    <td className={cn(CELL, 'text-center tabular-nums')}>{(page - 1) * 10 + i + 1}.</td>
                    <td className={cn(CELL, 'text-center')}>{row.driver_name}</td>
                    <td className={cn(CELL, 'text-center')}>
                      <div className="flex items-center justify-center gap-2.5">
                        <img src={carFill} /> {row.vehicle_no ?? '--'}
                      </div>
                    </td>
                    <td className={cn(CELL, 'text-center')}>{row.start_city ?? '--'}</td>
                    <td className={cn(CELL, 'text-center')}>
                      <button
                        onClick={() => setViewingDriver(row)}
                        className={cn('w-[160px] h-[30px] border border-[#3B82F6] bg-white text-[#3B82F6] rounded-[7px] text-[12px] font-medium hover:bg-[#F0F6FF] transition-colors', BTN_SHADOW)}
                      >
                        View
                      </button>
                    </td>
                    <td className={cn(CELL, 'text-center')}>{formatDate(row.on_date)}</td>
                    <td className={cn(CELL, 'text-center')}>
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => setDeletingRow(row)}
                          className={cn('w-[100px] h-[30px] border border-[#DD4132] bg-white text-[#DD4132] rounded-[7px] text-[12px] font-medium hover:bg-[#FFECEB] transition-colors', BTN_SHADOW)}
                        >
                          Delete
                        </button>
                        <button disabled className={cn('w-[120px] h-[30px] bg-[#1C1C1C] text-white rounded-[7px] text-[12px] font-medium hover:bg-[#333] transition-colors disabled:cursor-not-allowed', BTN_SHADOW)}>
                          Driver details
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AvailabilityDetailsSheet
        open={!!viewingDriver}
        onOpenChange={(open) => !open && setViewingDriver(null)}
        data={viewingDriver}
      />

      <DeleteAvailabilityDialog
        open={!!deletingRow}
        onOpenChange={(open) => !open && setDeletingRow(null)}
        onConfirm={handleDelete}
        isDeleting={deleteMutation.isPending}
      />
    </div>
  );
}

/* ─────────────── Skeleton Component ─────────────── */
function DriverAvailabilitySkeleton() {
  return (
    <div className="relative overflow-x-auto animate-pulse">
      <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs min-w-[1000px]">
        <colgroup>
          <col className="w-[5%]" />
          <col className="w-[14%]" />
          <col className="w-[15%]" />
          <col className="w-[14%]" />
          <col className="w-[17%]" />
          <col className="w-[14%]" />
          <col className="w-[21%]" />
        </colgroup>
        <thead>
          <tr>
            <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr.No</th>
            <th className={HEAD}>Driver Name</th>
            <th className={HEAD}>Driver Vehicle</th>
            <th className={HEAD}>Start City</th>
            <th className={HEAD}>Availability & Preferences</th>
            <th className={HEAD}>Date</th>
            <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 6 }).map((_, i) => (
            <tr key={i}>
              <td className={cn(CELL, 'text-center')}>
                <Skeleton className="h-4 w-4 mx-auto" />
              </td>
              <td className={cn(CELL, 'text-center')}>
                <Skeleton className="h-4 w-24 mx-auto" />
              </td>
              <td className={cn(CELL, 'text-center')}>
                <Skeleton className="h-4 w-20 mx-auto" />
              </td>
              <td className={cn(CELL, 'text-center')}>
                <Skeleton className="h-4 w-20 mx-auto" />
              </td>
              <td className={cn(CELL, 'text-center')}>
                <Skeleton className="h-[30px] w-[160px] mx-auto rounded-[7px]" />
              </td>
              <td className={cn(CELL, 'text-center')}>
                <Skeleton className="h-4 w-24 mx-auto" />
              </td>
              <td className={cn(CELL, 'text-center')}>
                <div className="flex items-center justify-center gap-2">
                  <Skeleton className="h-[30px] w-[100px] rounded-[7px]" />
                  <Skeleton className="h-[30px] w-[120px] rounded-[7px]" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}