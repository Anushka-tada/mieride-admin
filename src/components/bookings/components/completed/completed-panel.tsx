// // src/components/bookings/components/completed/completed-panel.tsx
// import { useQuery } from '@tanstack/react-query';
// import { CheckCheck, SearchX } from 'lucide-react';
// import { generatePath, useNavigate } from 'react-router';

// import { EmptyState } from '@/components/common/feedback/empty-state';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import { Badge } from '@/components/common/ui/badge';
// import { Button } from '@/components/common/ui/button';
// import { Pagination } from '@/components/common/ui/pagination';
// import { SearchInput } from '@/components/common/ui/search-input';
// import { paths } from '@/config/paths';
// import { cn } from '@/utils/cn';
// import { formatInstant } from '@/utils/date-time';

// import { routesQuery } from '../../apis/ride-routes.api';
// import { useRouteFilters } from '../../hooks/use-route-filters';
// import { RegionSelect } from '../../region-select';
// import { CityPair, TableSkeleton } from '../../route-cells';
// import { CELL, HEAD } from '../../utils/route-labels';

// /** Completed: settled routes, newest work first. The money lives on the detail screen. */
// export function CompletedPanel() {
//   const { filters, setFilters, resetFilters, hasActiveFilters } = useRouteFilters();
//   const navigate = useNavigate();

//   const routes = useQuery(routesQuery('completed', filters));
//   const rows = routes.data?.items ?? [];
//   const offset = ((routes.data?.page ?? 1) - 1) * 20;

//   return (
//     <div className="space-y-4 pt-4">
//       <div className="flex flex-wrap items-center gap-3">
//         <SearchInput
//           value={filters.q}
//           onChange={(q) => setFilters({ q })}
//           placeholder="Search a city, a driver or a group id"
//         />
//         <RegionSelect value={filters.region} onChange={(region) => setFilters({ region })} />
//         {routes.data && (
//           <div className="ml-auto">
//             <Pagination
//               page={routes.data.page}
//               totalPages={routes.data.lastPage}
//               disabled={routes.isPlaceholderData}
//               onPageChange={(page) => setFilters({ page })}
//             />
//           </div>
//         )}
//       </div>

//       {routes.isPending ? (
//         <TableSkeleton />
//       ) : routes.isError ? (
//         <ErrorState
//           title="Couldn't load completed rides"
//           error={routes.error}
//           onRetry={() => void routes.refetch()}
//         />
//       ) : rows.length === 0 ? (
//         <EmptyState
//           icon={hasActiveFilters ? SearchX : CheckCheck}
//           title={hasActiveFilters ? 'Nothing matches those filters' : 'Nothing has been settled yet'}
//           description={
//             hasActiveFilters
//               ? 'Try a different city or clear the filters.'
//               : 'A route arrives here once the desk settles it from Enroute.'
//           }
//           action={
//             hasActiveFilters ? (
//               <Button variant="outline" size="sm" onClick={resetFilters}>
//                 Clear filters
//               </Button>
//             ) : undefined
//           }
//         />
//       ) : (
//         <div className="overflow-x-auto">
//           <table
//             className={cn(
//               'w-full min-w-[1150px] table-fixed border-separate border-spacing-0 text-left text-xs transition-opacity',
//               routes.isPlaceholderData && 'opacity-60',
//             )}
//           >
//             <colgroup>
//               <col className="w-14" />
//               <col className="w-28" />
//               <col className="w-36" />
//               <col className="w-52" />
//               <col className="w-28" />
//               <col className="w-32" />
//               <col className="w-36" />
//               <col className="w-32" />
//               <col className="w-32" />
//             </colgroup>
//             <thead>
//               <tr className="h-10">
//                 <th className={cn(HEAD, 'rounded-l-lg')}>Sr no.</th>
//                 <th className={HEAD}>Group ID</th>
//                 <th className={HEAD}>Driver Name</th>
//                 <th className={HEAD}>Source → Destination</th>
//                 <th className={HEAD}>Category</th>
//                 <th className={HEAD}>Ride Type</th>
//                 <th className={HEAD}>Ride Schedule</th>
//                 <th className={HEAD}>Driver Payout</th>
//                 <th className={cn(HEAD, 'rounded-r-lg')}>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {rows.map((route, i) => (
//                 <tr key={route.id} className="border-b border-border/60">
//                   <td className={CELL}>{offset + i + 1}.</td>
//                   <td className={CELL}>
//                     <Badge>{route.group_id}</Badge>
//                   </td>
//                   <td className={CELL}>{route.driver?.name ?? '--'}</td>
//                   <td className={CELL}>
//                     <CityPair from={route.from_city} to={route.to_city} />
//                   </td>
//                   <td className={CELL}>{route.category}</td>
//                   <td className={CELL}>{route.ride_type}</td>
//                   <td className={CELL}>
//                     <div className="text-[10px] text-muted-foreground">Pickup at</div>
//                     <div>{formatInstant(route.first_pickup_at)}</div>
//                   </td>
//                   {/*
//                     The design's column here is Earning Status — Profit / Loss / Break-even with the
//                     margin. That verdict needs the rider total, which the ROUTE list does not carry;
//                     it is on the settlement. Rather than leave the column blank the row shows the
//                     figure the list does know, and the verdict is on the detail screen.
//                     See BACKEND-NOTES.md.
//                   */}
//                   <td className={CELL}>{route.driver_pay === null ? '--' : `$${route.driver_pay}`}</td>
//                   <td className={CELL}>
//                     <Button
//                       size="sm"
//                       onClick={() =>
//                         void navigate(generatePath(paths.routeSettlement, { routeId: String(route.id) }))
//                       }
//                     >
//                       View Details →
//                     </Button>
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
// src/components/bookings/components/completed/completed-panel.tsx
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, CheckCheck, MoveRight, SearchX } from 'lucide-react';
import { generatePath, useNavigate } from 'react-router';

import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Button } from '@/components/common/ui/button';
import { Pagination } from '@/components/common/ui/pagination';
import { BookingsSearch } from '../../bookings-search';
import { paths } from '@/config/paths';
import { cn } from '@/utils/cn';
import { formatInstant } from '@/utils/date-time';

import location from '@/assets/icons/green_location.svg';
import redLocation from '@/assets/icons/red_location.svg';

import { routesQuery } from '../../apis/ride-routes.api';
import { useRouteFilters } from '../../hooks/use-route-filters';
import { RegionSelect } from '../../region-select';
import { TableSkeleton } from '../../route-cells';
import { CopyTooltip } from '@/components/common/ui/copy-tooltip';
import { CategorySelect } from '../../category-select';
import { RideTypeSelect } from '../../ridetype-select';


/** Assigned/Manual chrome — muted header band, white card rows with a 10px background gap. */
const HEAD =
  'bg-muted px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
const CELL =
  'px-3 h-[60px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-surface border-t-[10px] border-t-background border-b border-b-[#E5E5E5]';


  const BOOKING_BADGE_STYLES: Record<string, string> = {
  'Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
  'Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',
  Premium: 'bg-[#F4EAFF] text-[#8B57ED]',
  'Personal Express': 'bg-[#E8F1FF] text-[#3B82F6]',
  'Personal Saver': 'bg-[#E2FFEB] text-[#00A431]',
  'Mie Personal Saver': 'bg-[#E2FFEB] text-[#00A431]', 
  'Mie Sharing Assured': 'bg-[#EFFF9F] text-[#1C1C1C]',
  'Mie Sharing Saver': 'bg-[#FFF1CF] text-[#FFB500]',
  'Mie Personal Express': 'bg-[#E8F1FF] text-[#3B82F6]',
};

const bookingBadgeClass = (ride_type: string) =>
  BOOKING_BADGE_STYLES[ride_type] ?? 'bg-[#F7F7F7] text-[#1C1C1C]';

const EARNING = {
  profit: { label: 'Profit Ride', sign: '+', pill: 'bg-[#E2FFEB] text-[#00A431]', text: 'text-[#00A431]' },
  loss: { label: 'Loss Ride', sign: '-', pill: 'bg-[#FFEAE8] text-[#DD4132]', text: 'text-[#DD4132]' },
  even: { label: 'Break-even Ride', sign: '', pill: 'bg-[#FFF6E6] text-[#FFB500]', text: '' },
} as const;

function EarningStatus({ margin }: { margin?: string | null }) {
  const m = Number(margin);
  if (margin == null || margin === '' || Number.isNaN(m)) return <span>--</span>;

  const t = m > 0 ? EARNING.profit : m < 0 ? EARNING.loss : EARNING.even;

  return (
    <div className="flex items-center justify-center gap-2">
      <span className={cn('inline-flex h-[22px] items-center whitespace-nowrap rounded-[5px] px-3.5 text-[12px] font-medium', t.pill)}>
        {t.label}
      </span>
      {m !== 0 && (
        <span className={cn('whitespace-nowrap text-[12px] font-semibold tabular-nums', t.text)}>
          {t.sign} ${Math.abs(m).toFixed(2)}
        </span>
      )}
    </div>
  );
}

/** Completed: settled routes, newest work first. The money lives on the detail screen. */
export function CompletedPanel() {
  const { filters, setFilters, resetFilters, hasActiveFilters } = useRouteFilters();
  const navigate = useNavigate();

  const routes = useQuery(routesQuery('completed', filters));
  const rows = routes.data?.items ?? [];
   const perPage = routes.data?.perPage ?? 20; 
  const offset = ((routes.data?.page ?? 1) - 1) * perPage;

  return (
    <div className="space-y-4 pt-4">
      {/* Filters */}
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

        {routes.data && (
          <div className="ml-auto">
            <Pagination
              page={routes.data.page}
              totalPages={routes.data.lastPage}
              disabled={routes.isPlaceholderData}
              onPageChange={(page) => setFilters({ page })}
            />
          </div>
        )}
      </div>

      {routes.isPending ? (
        <TableSkeleton />
      ) : routes.isError ? (
        <ErrorState
          title="Couldn't load completed rides"
          error={routes.error}
          onRetry={() => void routes.refetch()}
        />
      ) : rows.length === 0 ? (
        <EmptyState
          icon={hasActiveFilters ? SearchX : CheckCheck}
          title={
            hasActiveFilters ? 'Nothing matches those filters' : 'Nothing has been settled yet'
          }
          description={
            hasActiveFilters
              ? 'Try a different city or clear the filters.'
              : 'A route arrives here once the desk settles it from Enroute.'
          }
          action={
            hasActiveFilters ? (
              <Button variant="outline" size="sm" onClick={resetFilters}>
                Clear filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[1060px] table-fixed border-separate border-spacing-0 text-left text-xs">
            <colgroup>
              <col className="w-[60px]" />
              <col className="w-[90px]" />
              <col className="w-[90px]" />
              {/* Source + Destination — one paired block; header spans both cols */}
              <col className="w-[100px]" />
              <col className="w-[100px]" />
              <col className="w-[90px]" />
              <col className="w-[100px]" />
              <col className="w-[100px]" />
              <col className="w-[140px]" />
              <col className="w-[120px]" />
            </colgroup>

            <thead>
              <tr>
                <th className={cn(HEAD, 'rounded-l-xl')}>Sr no.</th>
                <th className={HEAD}> Ride Reference</th>
                <th className={HEAD}>Driver Name</th>
                {/* Single header spanning both Source and Destination columns */}
                <th scope="col" colSpan={2} className={HEAD}>
                  <span className="inline-flex items-center justify-center gap-2">
                    Source <MoveRight aria-label="to" className="size-4" /> Destination
                  </span>
                </th>
                <th className={HEAD}>Category</th>
                <th className={HEAD}>Ride Type</th>
                <th className={HEAD}>Ride Schedule</th>
                <th className={HEAD}>Earning Status</th>
                <th className={cn(HEAD, 'rounded-r-xl')}>Action</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((route, i) => {
                // const tone = earningTone(route.driver_pay);
                // const style = EARNING_STYLE[tone];
                // const amount =
                //   route.driver_pay === null
                //     ? null
                //     : Math.abs(Number(route.driver_pay)).toFixed(2);
                // const sign = tone === 'profit' ? '+' : tone === 'loss' ? '-' : '';

                return (
                  <tr key={route.id}>
                    {/* Sr no. */}
                    <td className={cn(CELL, 'text-center tabular-nums')}>{offset + i + 1}.</td>

                    {/* Group ID chip */}

<td className={cn(CELL, 'text-start')}>
  <div className="flex flex-col items-start justify-center leading-tight">
    <span className="text-[12px] font-medium text-[#1C1C1C]">
      {String(route.group_id).startsWith('BID') ? 'Booking ID' : 'Group ID'}
    </span>

    <CopyTooltip value={String(route.group_id ?? '')}>
      <span className="mt-0.5 text-[12px] font-medium text-[#1C1C1C] cursor-pointer ">
        {route.group_id ?? '--'}
      </span>
    </CopyTooltip>
    
  </div>
</td>

                    {/* Driver Name */}
                    <td className={cn(CELL, 'text-center')}>
                      {route.driver?.name ?? '--'}
                    </td>

                    {/* Source — pin top-aligned, address wraps to 2 lines */}
                    <td className={cn(CELL, 'text-left')}>
                      <div className="flex items-start gap-1.5">
                        <img src={location} alt="" className="mt-[2px] size-3.5 shrink-0" />
                        <span className="text-[12px] font-medium leading-snug text-[#1C1C1C]">
                          {route.from_city}
                        </span>
                      </div>
                    </td>

                    {/* Destination — same treatment */}
                    <td className={cn(CELL, 'text-left')}>
                      <div className="flex items-start gap-1.5">
                        <img
                          src={redLocation}
                          alt=""
                          className="mt-[2px] size-3.5 shrink-0"
                        />
                        <span className="text-[12px] font-medium leading-snug text-[#1C1C1C]">
                          {route.to_city}
                        </span>
                      </div>
                    </td>

                    {/* Category */}
                    <td className={cn(CELL, 'text-center')}>{route.category ?? '--'}</td>

                    {/* Ride Type */}
      
<td className={cn(CELL, 'text-center')}>
  {route.ride_type ? (
    <div className="flex flex-col items-center justify-center text-center">
      <span
        className={cn(
          'inline-flex flex-col items-center justify-center w-[100px] min-h-[40px] rounded-[5px] px-[5px] py-1 text-[12px] leading-[14px] font-medium',
          bookingBadgeClass(route.ride_type)
        )}
      >
        {(() => {
          const value = route.ride_type;
          if (!value) return '--';
          const words = value.trim().split(/\s+/);
          // Agar 3 words hain (e.g., "Mie Personal Saver"), toh 2 lines me break karo
          if (words.length >= 3 && !/^\d+$/.test(words[0] || '')) {
            return (
              <>
                <span className="block">{words[0]}</span>
                <span className="block">{words.slice(1).join(' ')}</span>
              </>
            );
          }
          return value;
        })()}
      </span>
    </div>
  ) : (
    '--'
  )}
</td>

                    {/* Ride Schedule — two lines, "Pickup at" muted above the time */}
                    <td className={CELL}>
                      <div className="leading-tight">
                        <div className="text-[12px] font-medium text-[#1C1C1C]">Pickup at</div>
                        <div className="mt-0.5 text-[12px] font-medium tabular-nums text-[#1C1C1C]">
                          {formatInstant(route.first_pickup_at) ?? '--'}
                        </div>
                      </div>
                    </td>

                    {/* Earning Status — pill always; amount only for profit / loss */}
                    {/* <td className={CELL}>
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            'inline-flex h-[20px] items-center whitespace-nowrap rounded-[5px] px-3 text-[10px] font-medium',
                            style.pill,
                          )}
                        >
                          {style.label}
                        </span>
                        {amount !== null && tone !== 'break_even' && (
                          <span
                            className={cn(
                              'text-[10px] font-semibold tabular-nums whitespace-nowrap',
                              style.text,
                            )}
                          >
                            {sign} ${amount}
                          </span>
                        )}
                      </div>
                    </td> */}

                    {/* Driver Payout */}
{/* Earning Status */}
<td className={cn(CELL, 'text-center')}>
  <EarningStatus margin={route.score?.margin} />
</td>

                    {/* Action — blue pill with arrow */}
                    <td className={cn(CELL, 'text-center')}>
                      <button
                        type="button"
                        onClick={() =>
                          void navigate(
                            generatePath(paths.routeSettlement, {
                              routeId: String(route.id),
                            }),
                          )
                        }
                        className="inline-flex h-[30px] items-center gap-1.5 rounded-[8px] bg-[#3B82F6] px-[10.5px] text-[12px] font-medium text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#2563EB]"
                      >
                        View Details
                        <ArrowRight className="size-3.5" strokeWidth={2} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}