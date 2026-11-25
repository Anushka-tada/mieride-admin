// // src/components/bookings/components/cancelled/cancelled-panel.tsx
// import { useQuery } from '@tanstack/react-query';
// import { CircleSlash } from 'lucide-react';
// import { useState } from 'react';

// import { EmptyState } from '@/components/common/feedback/empty-state';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import { Badge } from '@/components/common/ui/badge';
// import { Button } from '@/components/common/ui/button';
// import { Pagination } from '@/components/common/ui/pagination';
// import type { Cancellation, RefundOutcome } from '@/types/ride-routes.types';
// import { cn } from '@/utils/cn';
// import { formatInstant } from '@/utils/date-time';

// import { CancellationDetailDialog } from './cancellation-detail-dialog';
// import { cancellationsQuery } from '../../apis/ride-routes.api';
// import { useRouteFilters } from '../../hooks/use-route-filters';
// import { CityPair, RideTypeChip, TableSkeleton } from '../../route-cells';
// import { CELL, HEAD, bookingLabel, twoDigits } from '../../utils/route-labels';

// const STATUS: Record<RefundOutcome, { label: string; tone: string }> = {
//   full: { label: 'Fully Refunded', tone: 'bg-foreground text-accent' },
//   partial: { label: 'Partially Refunded', tone: 'bg-amber-100 text-amber-800' },
//   none: { label: 'No Refund', tone: 'bg-rose-500 text-white' },
//   double: { label: '2× Refunded', tone: 'bg-purple-100 text-purple-700' },
// };

// /**
//  * Cancelled: one row per cancelled BOOKING, not per route.
//  *
//  * It reads `/admin/ride-bookings/cancellations`, which takes only a page — the search and region
//  * controls the other tabs have would do nothing here, so they are not drawn.
//  */
// export function CancelledPanel() {
//   const { filters, setFilters } = useRouteFilters();
//   const [open, setOpen] = useState<Cancellation | null>(null);

//   const cancellations = useQuery(cancellationsQuery(filters));
//   const rows = cancellations.data?.items ?? [];
//   const offset = ((cancellations.data?.page ?? 1) - 1) * 20;

//   return (
//     <div className="space-y-4 pt-4">
//       {cancellations.data && (
//         <div className="flex justify-end">
//           <Pagination
//             page={cancellations.data.page}
//             totalPages={cancellations.data.lastPage}
//             disabled={cancellations.isPlaceholderData}
//             onPageChange={(page) => setFilters({ page })}
//           />
//         </div>
//       )}

//       {cancellations.isPending ? (
//         <TableSkeleton />
//       ) : cancellations.isError ? (
//         <ErrorState
//           title="Couldn't load cancellations"
//           error={cancellations.error}
//           onRetry={() => void cancellations.refetch()}
//         />
//       ) : rows.length === 0 ? (
//         <EmptyState
//           icon={CircleSlash}
//           title="Nothing has been cancelled"
//           description="Cancelled bookings and what was refunded on them appear here."
//         />
//       ) : (
//         <div className="overflow-x-auto">
//           <table
//             className={cn(
//               'w-full min-w-[1200px] table-fixed border-separate border-spacing-0 text-left text-xs transition-opacity',
//               cancellations.isPlaceholderData && 'opacity-60',
//             )}
//           >
//             <colgroup>
//               <col className="w-14" />
//               <col className="w-28" />
//               <col className="w-48" />
//               <col className="w-28" />
//               <col className="w-32" />
//               <col className="w-36" />
//               <col className="w-20" />
//               <col className="w-28" />
//               <col className="w-36" />
//               <col className="w-28" />
//             </colgroup>
//             <thead>
//               <tr className="h-10">
//                 <th className={cn(HEAD, 'rounded-l-lg')}>Sr no.</th>
//                 <th className={HEAD}>Booking ID</th>
//                 <th className={HEAD}>Source → Destination</th>
//                 <th className={HEAD}>Fare</th>
//                 <th className={HEAD}>Ride Type</th>
//                 <th className={HEAD}>Cancelled On</th>
//                 <th className={HEAD}>Passengers</th>
//                 <th className={HEAD}>Cancelled by</th>
//                 <th className={HEAD}>Status</th>
//                 <th className={cn(HEAD, 'rounded-r-lg')}>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {rows.map((row, i) => {
//                 const status = STATUS[row.refund_outcome];
//                 return (
//                   <tr key={row.id} className="border-b border-border/60">
//                     <td className={CELL}>{offset + i + 1}.</td>
//                     <td className={CELL}>
//                       <Badge>{bookingLabel(row.booking_id)}</Badge>
//                     </td>
//                     <td className={CELL}>
//                       <CityPair from={row.from_city} to={row.to_city} />
//                     </td>
//                     <td className={CELL}>${row.fare_total}</td>
//                     <td className={CELL}>
//                       <RideTypeChip name={row.ride_type} />
//                     </td>
//                     <td className={CELL}>{formatInstant(row.cancelled_at)}</td>
//                     <td className={CELL}>{twoDigits(row.passengers)}</td>
//                     <td className={CELL}>
//                       <Badge tone="assured" className="capitalize">
//                         {row.cancelled_by}
//                       </Badge>
//                     </td>
//                     <td className={CELL}>
//                       <span className={cn('rounded-md px-2 py-1 font-semibold', status.tone)}>
//                         {status.label}
//                       </span>
//                     </td>
//                     <td className={CELL}>
//                       <Button size="sm" onClick={() => setOpen(row)}>
//                         View Details →
//                       </Button>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//           {/*
//             The design's columns also include the rider's name and avatar, the ride CATEGORY and the
//             scheduled pickup. The cancellations list carries none of them — see BACKEND-NOTES.md —
//             so the row shows the fare and the cancellation time instead of four empty cells.
//           */}
//         </div>
//       )}

//       <CancellationDetailDialog
//         cancellation={open}
//         open={open !== null}
//         onOpenChange={(next) => !next && setOpen(null)}
//       />
//     </div>
//   );
// }


// figma match design

// src/components/bookings/components/cancelled/cancelled-panel.tsx
import { useQuery } from '@tanstack/react-query';
import {  CircleSlash, MoveRight } from 'lucide-react';
import { useState } from 'react';

import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Pagination } from '@/components/common/ui/pagination';

import { BookingsSearch } from '../../bookings-search';
import type { Cancellation, RefundOutcome } from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';

import location from '@/assets/icons/green_location.svg';
import redLocation from '@/assets/icons/red_location.svg';

import { CancellationDetailDialog } from './cancellation-detail-dialog';
import { cancellationsQuery } from '../../apis/ride-routes.api';
import { useRouteFilters } from '../../hooks/use-route-filters';
import { RegionSelect } from '../../region-select';
import { TableSkeleton } from '../../route-cells';
import {  twoDigits } from '../../utils/route-labels';
import { CategorySelect } from '../../category-select';
import { RideTypeSelect } from '../../ridetype-select';
import { storageUrl } from '@/utils/storage-url';
import { CopyTooltip } from '@/components/common/ui/copy-tooltip';


/** Assigned/Manual chrome — muted header band, white card rows with a 10px background gap. */
const HEAD =
  'bg-muted px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
const CELL =
  'px-3 h-[60px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-surface border-t-[5px] border-t-background';

/** Refund outcome chip — Figma palette. */
const STATUS: Record<RefundOutcome, { label: string; tone: string }> = {
  full: { label: 'Fully Refunded', tone: 'bg-[#1C1C1C] text-[#D0FF13]' },
  partial: { label: 'Partially Refunded', tone: 'bg-[#FFBF00] text-[#1C1C1C]' },
  none: { label: 'No Refund', tone: 'bg-[#DD4132] text-[#FFFFFF]' },
  double: { label: '2× Refunded', tone: 'bg-[#8B57ED] text-[#FFFFFF]' },
  null: { label: 'null', tone: 'bg-[#8B57ED] text-[#FFFFFF]' },
};

/** Ride-type chip palette, mirroring the other tables. */
const RIDE_TYPE_STYLES: Record<string, string> = {
  'Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
  'Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',
  'Personal Express': 'bg-[#E8F1FF] text-[#3B82F6]',
  'Personal Saver': 'bg-[#E2FFEB] text-[#00A431]',
  
  'Mie Personal Saver': 'bg-[#E2FFEB] text-[#00A431]',
  'Mie Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
  'Mie Sharing Saver': 'bg-[#FFF1CF] text-[#B45309]',
  'Mie Personal Express': 'bg-[#E8F1FF] text-[#3B82F6]',
  Premium: 'bg-[#F4EAFF] text-[#8B57ED]',
};
const rideTypeClass = (name: string) =>
  RIDE_TYPE_STYLES[name] ?? 'bg-[#F7F7F7] text-[#1C1C1C]';

/**
 * Extra fields the Figma design prints that the cancellations endpoint may not carry yet.
 */
type ExtraFields = {
  rider_name?: string | null;
  rider_unique_id?: string | null;
  rider_image?: string | null;
  category?: string | null;
  scheduled_at?: string | null;
  ride_sub_type?: string | null;
  seats?: number | null; 
  depart_date?: string | null;   
  depart_time?: string | null; 
};

function formatDepartDateTime(dateStr: string | null | undefined, timeStr: string | null | undefined) {
  if (!dateStr) return '--';
  
  // "2026-11-13" ko parse karein
  const [, month, day] = dateStr.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthName = months[Number(month) - 1];
  
  // "06:00" ko parse karein
  let timeFormatted = '';
  if (timeStr) {
    const [hour, minute] = timeStr.split(':');
    const h24 = Number(hour);
    const ampm = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 || 12;
    timeFormatted = `${String(h12).padStart(2, '0')}:${minute} ${ampm}`;
  }

  return `${day} ${monthName}${timeFormatted ? `, ${timeFormatted}` : ''}`;
}

/**
 * Cancelled: one row per cancelled BOOKING, not per route.
 */
export function CancelledPanel() {
  const { filters, setFilters, resetFilters, hasActiveFilters } = useRouteFilters();
  const [open, setOpen] = useState<Cancellation | null>(null);

  const cancellations = useQuery(cancellationsQuery(filters));
  const rows = cancellations.data?.items ?? [];
  const offset = ((cancellations.data?.page ?? 1) - 1) * 20;

  return (
    <div className="space-y-4 pt-4">
      {/* Filters — Search + Region + Pagination */}
      <div className="flex flex-wrap items-center gap-3">
         <BookingsSearch value={filters.q} onChange={(q) => setFilters({ q })} />
       
        <RegionSelect value={filters.region} onChange={(region) => setFilters({ region })} />

            <CategorySelect
              value={filters.category || ''}
              onChange={(category) => setFilters({ category })}
            />
            <RideTypeSelect
              value={filters.ride_type || ''}
              onChange={(rideType) => setFilters({ ride_type: rideType })}
            />
          

        {cancellations.data && (
          <div className="ml-auto">
            <Pagination
              page={cancellations.data.page}
              totalPages={cancellations.data.lastPage}
              disabled={cancellations.isPlaceholderData}
              onPageChange={(page) => setFilters({ page })}
            />


          </div>
        )}
      </div>

      {cancellations.isPending ? (
        <TableSkeleton />
      ) : cancellations.isError ? (
        <ErrorState
          title="Couldn't load cancellations"
          error={cancellations.error}
          onRetry={() => void cancellations.refetch()}
        />
      ) : rows.length === 0 ? (
        <EmptyState
          icon={CircleSlash}
          title={
            hasActiveFilters
              ? 'Nothing matches those filters'
              : 'Nothing has been cancelled'
          }
          description={
            hasActiveFilters
              ? 'Try a different booking, rider or city.'
              : 'Cancelled bookings and what was refunded on them appear here.'
          }
          action={
            hasActiveFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-[34px] items-center rounded-[8px] border border-[#1C1C1C] bg-white px-4 text-[12px] font-medium text-[#1C1C1C] shadow-[1px_1px_4px_0px_rgba(0,0,0,0.12)] transition-colors hover:bg-[#F7F7F7]"
              >
                Clear filters
              </button>
            ) : undefined
          }
        />
      ) : (
        <div className="relative overflow-x-auto">
          <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs">
            <colgroup>
              <col className="w-[4%]" />
              <col className="w-[7%]" />
              <col className="w-[11%]" />
              <col className="w-[9%]" />
              <col className="w-[8%]" />
              <col className="w-[8%]" />
              <col className="w-[10.2%]" />
              <col className="w-[10%]" />
              <col className="w-[6%]" />
              <col className="w-[7%]" />
              <col className="w-[8%]" />
              <col className="w-[9%]" />
            </colgroup>

            <thead>
              <tr>
                <th className={cn(HEAD, 'rounded-l-xl')}>Sr no.</th>
               <th className={HEAD}>Ride Reference</th>
                <th className={HEAD}>Username</th>
                <th scope="col" colSpan={2} className={HEAD}>
                  <span className="inline-flex items-center justify-center gap-2">
                    Source
                    <MoveRight aria-label="to" className="size-4" strokeWidth={1.8} />
                    Destination
                  </span>
                </th>
                <th className={HEAD}>Category</th>
                <th className={HEAD}>Ride Type</th>
                <th className={HEAD}>Ride Schedule</th>
                <th className={HEAD}>Passengers</th>
                <th className={HEAD}>Cancelled by</th>
                <th className={HEAD}>Status</th>
                <th className={cn(HEAD, 'rounded-r-xl')}>Action</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((rawRow, i) => {
                const row = rawRow as Cancellation & ExtraFields;
           //     const status = STATUS[row.refund_outcome];
  //            const status = row.refund_outcome 
  // ? STATUS[row.refund_outcome] 
  // : { label: 'Unknown', tone: 'bg-gray-200 text-gray-800' };

  const FALLBACK_STATUS = { label: 'Unknown', tone: 'bg-gray-200 text-gray-800' };

// map ke andar
const status = STATUS[row.refund_outcome as RefundOutcome] ?? FALLBACK_STATUS;

  const displayId = row.booking_id  ;     

  const labelText = 'Booking ID';


                return (
                  <tr key={row.id}>
                    {/* Sr no. */}
                    <td className={cn(CELL, 'text-center tabular-nums')}>{offset + i + 1}.</td>

                    {/* Booking ID chip */}
                   <td className={cn(CELL, 'text-center')}>
  <div className="flex flex-col items-center justify-center leading-tight">
    <span className="text-[12px] font-medium text-[#1C1C1C]">
      {labelText}
    </span>
    <CopyTooltip value={String(displayId)}>
      <span className="mt-0.5 text-[12px] font-medium text-[#1C1C1C] cursor-pointer transition-colors">
        {displayId}
      </span>
    </CopyTooltip>
  </div>
</td>

                    {/* Username — avatar + unique id + name */}
                    <td className={CELL}>
                      <div className="flex items-center gap-2.5">
                        <div className="size-[35px] shrink-0 overflow-hidden rounded-full bg-[#E5E5E5]">
                          {row.rider_image ? (
                            <img
                             src={storageUrl(row.rider_image)}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="grid h-full place-items-center text-[10px] font-bold text-[#6B6B6B]">
                              {(row.rider_name ?? '--').slice(0, 2).toUpperCase()}
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className=" text-[12px] font-medium text-[#6B6B6B]">
                            {row.rider_unique_id ?? '--'}
                          </p>
                          <p className=" text-[12px] font-semibold text-[#1C1C1C]">
                            {row.rider_name ?? '--'}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Source */}
                    <td className={CELL}>
                      <div className="flex items-start gap-1.5">
                        <img src={location} alt="" className="mt-[2px] size-3.5 shrink-0" />
                        <span className="text-[12px] font-medium leading-snug text-[#1C1C1C]">
                          {row.from_city}
                        </span>
                      </div>
                    </td>

                    {/* Destination */}
                    <td className={CELL}>
                      <div className="flex items-start gap-1.5">
                        <img src={redLocation} alt="" className="mt-[2px] size-3.5 shrink-0" />
                        <span className="text-[12px] font-medium leading-snug text-[#1C1C1C]">
                          {row.to_city}
                        </span>
                      </div>
                    </td>

                    {/* Category */}
                    <td className={cn(CELL, 'text-center')}>{row.category ?? '--'}</td>

                    {/* Ride Type — chip + sub */}
                  <td className={cn(CELL, 'text-center')}>
  <div className="flex flex-col items-center justify-center text-center">
    <span
      className={cn(
        'inline-flex flex-col items-center justify-center w-[100px] min-h-[40px] rounded-[5px] px-[5px] py-1 text-[12px] leading-[14px] font-medium',
        rideTypeClass(row.ride_type),
      )}
    >
      {(() => {
        if (!row.ride_type) return '--';
        const words = row.ride_type.trim().split(/\s+/);
        if (words.length >= 3 && !/^\d+$/.test(words[0] || '')) {
          return (
            <>
              <span className="block">{words[0]}</span>
              <span className="block">{words.slice(1).join(' ')}</span>
            </>
          );
        }
        return row.ride_type;
      })()}
    </span>
   
  </div>
</td>

                    {/* Ride Schedule — two lines */}
                    <td className={CELL}>
                      <div className="leading-tight">
                        <div className="text-[12px] text-[#1C1C1E]">Pickup at</div>
                        <div className="mt-0.5 text-[12px] font-medium tabular-nums text-[#1C1C1C]">
                          {formatDepartDateTime(row.depart_date, row.depart_time)}
                        </div>
                      </div>
                    </td>

                    {/* Passengers */}
                    <td className={cn(CELL, 'text-center tabular-nums')}>
                      {twoDigits(row.passengers)}
                    </td>

                    {/* Cancelled by — lime chip */}
                    <td className={cn(CELL, 'text-center')}>
                      <span className="inline-flex h-[22px] w-[60px] items-center justify-center rounded-[5px] bg-[#D0FF13] text-[10px] font-medium capitalize text-[#1C1C1C]">
                        {row.cancelled_by}
                      </span>
                    </td>

                    {/* Status — refund outcome */}
                    <td className={cn(CELL, 'text-center')}>
                      <span
                        className={cn(
                          'inline-flex px-1 items-center justify-center text-center py-[4.1px] rounded-[5px] w-[80px]  text-[12px] font-medium',
                          status.tone,
                        )}
                      >
                        {status.label}
                      </span>
                    </td>

                    {/* Action — blue pill with arrow */}
                    <td className={cn(CELL, 'text-center')}>
                      <button
                        type="button"
                        onClick={() => setOpen(rawRow)}
                        className="inline-flex h-[30px] items-center gap-1 rounded-[5px] bg-[#3B82F6] px-2 text-[12px] font-medium text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#2563EB]"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <CancellationDetailDialog
        cancellation={open}
        open={open !== null}
        onOpenChange={(next) => !next && setOpen(null)}
      />
    </div>
  );
}