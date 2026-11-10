import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { cn } from '@/utils/cn';
import { driverAvailabilitiesQuery, useDeleteDriverAvailability } from './hooks/use-driver-availability';
import { TIME_SLOTS } from './config/driver-availability.config';
import type { DriverAvailability } from '@/types/driver-availability.types';

import { AvailabilityDetailsSheet } from './availability-details-sheet';
import { DeleteAvailabilityDialog } from './delete-availability-dialog';
import carFill from '@/assets/icons/carFill.svg';
import { Pagination } from '@/components/common/ui/pagination';

const HEAD =
  'bg-[#E5E5E5] px-3 py-3 text-[12px] font-medium whitespace-nowrap text-center text-[#1C1C1C]';
const CELL =
  'relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5]';
const BTN_SHADOW = 'shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)]';

export function DriverAvailabilityPanel() {
  const [timeSlot, setTimeSlot] = useState('all');
  const [page, setPage] = useState(1);

  const [viewingDriver, setViewingDriver] = useState<DriverAvailability | null>(null);
  const [deletingDriverId, setDeletingDriverId] = useState<string | null>(null);

  const { data, isLoading } = useQuery(driverAvailabilitiesQuery({ timeSlot, page }));
  const deleteMutation = useDeleteDriverAvailability();

  const handleDelete = () => {
    if (!deletingDriverId) return;
    deleteMutation.mutate(deletingDriverId, {
      onSuccess: () => setDeletingDriverId(null),
    });
  };

  return (
    <div className="flex flex-col gap-4 w-full h-full">
      {/* Top Toolbar & Tabs */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {TIME_SLOTS.map((slot) => {
            const hasTime = 'time' in slot;
            // "All Times" -> "All" (small) / "Times" (big)
            const [firstWord, ...restWords] = slot.label.split(' ');
            const top = hasTime ? slot.label : firstWord;
            const bottom = hasTime ? (slot as { time: string }).time : restWords.join(' ');
            const active = timeSlot === slot.key;

            return (
              <button
                key={slot.key}
                onClick={() => {
                  setTimeSlot(slot.key);
                  setPage(1);
                }}
                className={cn(
                  'flex flex-col items-start justify-center h-[50px] min-w-[105px] px-3 rounded-[10px] border transition-colors text-left',
                  active
                    ? 'bg-[#1C1C1C] border-[#1C1C1C] text-white'
                    : 'bg-white border-[#E5E5E5] text-[#1C1C1C] hover:bg-gray-50',
                )}
              >
                <span className={cn('text-[12px] leading-tight', active ? 'text-[#FFFFFF]' : 'text-[#4B4B4B]')}>
                  {top}
                </span>
                <span className="text-[14px] font-bold leading-tight whitespace-nowrap">{bottom}</span>
              </button>
            );
          })}
        </div>

        {/* Shared Pagination Component */}
        {data && (
          <Pagination
            page={page}
            totalPages={data.lastPage}
            onPageChange={setPage}
            disabled={isLoading}
          />
        )}
      </div>

      {/* Table Area (no white wrapper — rows are the white cards) */}
      <div className="flex-1 overflow-hidden">
        {isLoading ? (
          <div className="p-10 text-center text-[#6B6B6B]">Loading...</div>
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
                  <tr key={row.id}>
                    <td className={cn(CELL, 'text-center tabular-nums')}>{(page - 1) * 10 + i + 1}.</td>
                    <td className={cn(CELL, 'text-center')}>{row.driverName}</td>
                    <td className={cn(CELL, 'text-center')}>
                      <div className="flex items-center justify-center gap-2.5">
                        <img src={carFill} /> {row.vehicleNumber}
                      </div>
                    </td>
                    <td className={cn(CELL, 'text-center')}>{row.startCity}</td>
                    <td className={cn(CELL, 'text-center')}>
                      <button
                        onClick={() => setViewingDriver(row)}
                        className={cn(
                          'w-[160px] h-[30px] border border-[#3B82F6] bg-white text-[#3B82F6] rounded-[7px] text-[12px] font-medium hover:bg-[#F0F6FF] transition-colors',
                          BTN_SHADOW
                        )}
                      >
                        View
                      </button>
                    </td>
                    <td className={cn(CELL, 'text-center')}>{row.date}</td>
                    <td className={cn(CELL, 'text-center')}>
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => setDeletingDriverId(row.id)}
                          className={cn(
                            'w-[100px] h-[30px] border border-[#DD4132] bg-white text-[#DD4132] rounded-[7px] text-[12px] font-medium hover:bg-[#FFECEB] transition-colors',
                            BTN_SHADOW
                          )}
                        >
                          Delete
                        </button>
                        <button
                          className={cn(
                            'w-[120px] h-[30px] bg-[#1C1C1C] text-white rounded-[7px] text-[12px] font-medium hover:bg-[#333] transition-colors',
                            BTN_SHADOW
                          )}
                        >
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
        open={!!deletingDriverId}
        onOpenChange={(open) => !open && setDeletingDriverId(null)}
        onConfirm={handleDelete}
        isDeleting={deleteMutation.isPending}
      />
    </div>
  );
}