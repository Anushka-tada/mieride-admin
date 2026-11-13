// // src/components/bookings/components/enroute/enroute-panel.tsx
// import { useQuery } from '@tanstack/react-query';
// import { Navigation, SearchX } from 'lucide-react';
// import { useState } from 'react';
// import { generatePath, useNavigate } from 'react-router';

// import { EmptyState } from '@/components/common/feedback/empty-state';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import { Badge } from '@/components/common/ui/badge';
// import { Button } from '@/components/common/ui/button';
// import { Pagination } from '@/components/common/ui/pagination';
// import { SearchInput } from '@/components/common/ui/search-input';
// import { paths } from '@/config/paths';
// import { cn } from '@/utils/cn';
// import { formatInstantTime } from '@/utils/date-time';

// import { routesQuery } from '../../apis/ride-routes.api';
// import { useRouteFilters } from '../../hooks/use-route-filters';
// import { ReceiptDialog } from '../../receipt-dialog';
// import { RegionSelect } from '../../region-select';
// import { CityPair, TableSkeleton } from '../../route-cells';
// import { CELL, HEAD, tripEstimate } from '../../utils/route-labels';

// /** Enroute: routes a driver is actually running. A flat list — the stops live on the detail page. */
// export function EnroutePanel() {
//   const { filters, setFilters, resetFilters, hasActiveFilters } = useRouteFilters();
//   const [receiptId, setReceiptId] = useState<number | null>(null);
//   const navigate = useNavigate();

//   const routes = useQuery(routesQuery('enroute', filters));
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
//           title="Couldn't load these routes"
//           error={routes.error}
//           onRetry={() => void routes.refetch()}
//         />
//       ) : rows.length === 0 ? (
//         <EmptyState
//           icon={hasActiveFilters ? SearchX : Navigation}
//           title={hasActiveFilters ? 'Nothing matches those filters' : 'No ride is running'}
//           description={
//             hasActiveFilters
//               ? 'Try a different city or clear the filters.'
//               : 'A route appears here once its driver starts the trip.'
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
//               'w-full min-w-[1100px] table-fixed border-separate border-spacing-0 text-left text-xs transition-opacity',
//               routes.isPlaceholderData && 'opacity-60',
//             )}
//           >
//             <colgroup>
//               <col className="w-14" />
//               <col className="w-28" />
//               <col className="w-48" />
//               <col className="w-28" />
//               <col className="w-32" />
//               <col className="w-40" />
//               <col className="w-48" />
//               <col className="w-52" />
//             </colgroup>
//             <thead>
//               <tr className="h-10">
//                 <th className={cn(HEAD, 'rounded-l-lg')}>Sr.No</th>
//                 <th className={HEAD}>Group ID</th>
//                 <th className={HEAD}>Route</th>
//                 <th className={HEAD}>First Pickup Time</th>
//                 <th className={HEAD}>Trip Estimate</th>
//                 <th className={HEAD}>Driver</th>
//                 <th className={HEAD}>Trip Progress</th>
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
//                   <td className={CELL}>
//                     <CityPair from={route.from_city} to={route.to_city} />
//                   </td>
//                   <td className={CELL}>{formatInstantTime(route.first_pickup_at) ?? '--'}</td>
//                   <td className={CELL}>{tripEstimate(route.route_minutes, route.distance_km)}</td>
//                   <td className={CELL}>
//                     {route.driver === null ? (
//                       <span className="text-muted-foreground">--</span>
//                     ) : (
//                       <>
//                         <div>{route.driver.name}</div>
//                         {route.driver.vehicle_no && (
//                           <div className="mt-1 inline-block rounded-md bg-foreground px-2 py-0.5 text-[10px] font-semibold text-background">
//                             {route.driver.vehicle_no}
//                           </div>
//                         )}
//                       </>
//                     )}
//                   </td>
//                   <td className={CELL}>
//                     <span className="text-muted-foreground">
//                       Pickups {route.progress.pickups_done}/{route.progress.pickups}
//                       {' • '}
//                       Drop-offs {route.progress.dropoffs_done}/{route.progress.dropoffs}
//                     </span>
//                   </td>
//                   <td className={CELL}>
//                     <div className="flex items-center justify-end gap-1.5">
//                       <Button variant="outline" size="sm" onClick={() => setReceiptId(route.id)}>
//                         Payment
//                       </Button>
//                       <Button
//                         size="sm"
//                         onClick={() =>
//                           void navigate(generatePath(paths.routeEnroute, { routeId: String(route.id) }))
//                         }
//                       >
//                         Enroute Details →
//                       </Button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       <ReceiptDialog
//         scope="route"
//         id={receiptId}
//         open={receiptId !== null}
//         onOpenChange={(open) => !open && setReceiptId(null)}
//       />
//     </div>
//   );
// }


// design fixed

// src/components/bookings/components/enroute/enroute-panel.tsx
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Navigation, SearchX } from 'lucide-react';
import { useState } from 'react';
import { generatePath, useNavigate } from 'react-router';

import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Button } from '@/components/common/ui/button';
import { Pagination } from '@/components/common/ui/pagination';
import { SearchInput } from '@/components/common/ui/search-input';
import { paths } from '@/config/paths';
import { cn } from '@/utils/cn';
import location from '@/assets/icons/green_location.svg';
import redLocation from '@/assets/icons/red_location.svg';

import { routesQuery } from '../../apis/ride-routes.api';
import { useRouteFilters } from '../../hooks/use-route-filters';
import { ReceiptDialog } from '../../receipt-dialog';
import { RegionSelect } from '../../region-select';
import { TableSkeleton } from '../../route-cells';
import { tripEstimate } from '../../utils/route-labels';
import { ListFilter } from 'lucide-react';
import { CopyTooltip } from '@/components/common/ui/copy-tooltip';


/** Assigned/Manual chrome — muted header band, white card rows with a 10px background gap. */
const HEAD =
  'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
const CELL =
  'px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-surface border-t-[5px] border-t-background';

  /** 
 * First Pickup cell formatter: time on top, date below.
 * Pure function (no Date.now) to satisfy React 19 compiler.
 */
function formatPickupDateTime(value: string | null | undefined) {
  if (!value) return <span className="text-[#6B6B6B]">--</span>;

  const [datePart = '', timePart = ''] = value.split('T');

  const [year, month, day] = datePart.split('-');
  const [hour = '00', minute = '00'] = timePart.split(':');

  const hours = Number(hour);

  if (!year || !month || !day || !Number.isFinite(hours)) {
    return <span className="text-[#6B6B6B]">--</span>;
  }

  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];

  const displayHour = hours % 12 || 12;
  const period = hours >= 12 ? 'pm' : 'am';

  const time = `${String(displayHour).padStart(2, '0')}:${minute} ${period}`;
  const date = `${day} ${months[Number(month) - 1]} ${year}`;

  return (
    <div className="flex flex-col items-center leading-tight">
      <span className="text-[12px] font-medium tabular-nums text-[#1C1C1C]">
        {time}
      </span>
      <span className="text-[10px] font-medium text-[#6B6B6B]">
        {date}
      </span>
    </div>
  );
}
/** Enroute: routes a driver is actually running. A flat list — the stops live on the detail page. */
export function EnroutePanel() {
  const { filters, setFilters, resetFilters, hasActiveFilters } = useRouteFilters();
  const [receiptId, setReceiptId] = useState<number | null>(null);
  const navigate = useNavigate();

  const routes = useQuery(routesQuery('enroute', filters));
  const rows = routes.data?.items ?? [];
  const offset = ((routes.data?.page ?? 1) - 1) * 20;

  return (
    <div className="space-y-4 pt-4">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={filters.q}
          onChange={(q) => setFilters({ q })}
          placeholder="Search a city, a driver or a group id"
        />
         <Button
                 size="icon"
                 className="relative size-[35px] bg-chrome hover:bg-chrome/85"
               >
                 <ListFilter aria-hidden />
                 
               </Button>
        <RegionSelect value={filters.region} onChange={(region) => setFilters({ region })} />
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
          title="Couldn't load these routes"
          error={routes.error}
          onRetry={() => void routes.refetch()}
        />
      ) : rows.length === 0 ? (
        <EmptyState
          icon={hasActiveFilters ? SearchX : Navigation}
          title={hasActiveFilters ? 'Nothing matches those filters' : 'No ride is running'}
          description={
            hasActiveFilters
              ? 'Try a different city or clear the filters.'
              : 'A route appears here once its driver starts the trip.'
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
          <table className="w-full min-w-[1000px] table-fixed border-separate border-spacing-0 text-left text-xs">
            <colgroup>
              <col className="w-[60px]" />
              <col className="w-[110px]" />
              <col className="w-[200px]" />
              <col className="w-[120px]" />
              <col className="w-[130px]" />
              <col className="w-[110px]" />
              <col className="w-[170px]" />
              <col className="w-[250px]" />
            </colgroup>

            <thead>
              <tr>
                <th className={cn(HEAD, 'rounded-l-xl')}>Sr.No</th>
                <th className={HEAD}>Group ID</th>
                <th className={HEAD}>Route</th>
                <th className={HEAD}>First Pickup Time</th>
                <th className={HEAD}>Trip Estimate</th>
                <th className={HEAD}>Driver</th>
                <th className={HEAD}>Trip Progress</th>
                <th className={cn(HEAD, 'rounded-r-xl')}>Action</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((route, i) => (
                <tr key={route.id}>
                  {/* Sr.No */}
                  <td className={cn(CELL, 'text-center tabular-nums')}>{offset + i + 1}.</td>

                  {/* Group ID chip */}
                  <td className={cn(CELL, 'text-center')}>
                    <CopyTooltip value={String(route.group_id ?? '')}>
                      <span className="inline-flex h-[24px] min-w-[80px] items-center justify-center rounded-[5px] bg-[#E5E5E5] hover:bg-[#d4d4d4] transition-colors px-3 text-[12px] font-medium text-[#1C1C1C] cursor-pointer">
                        {route.group_id ?? '--'}
                      </span>
                    </CopyTooltip>
                  </td>

                  {/* Route — pin, city, arrow, pin, city on one line */}
                  <td className={cn(CELL, 'text-center')}>
                    <div className="flex items-center justify-center gap-2">
                      <div className="flex items-center gap-1.5">
                        <img src={location} alt="" className="size-3.5 shrink-0" />
                        <span className="truncate text-[12px] font-medium text-[#1C1C1C]">
                          {route.from_city}
                        </span>
                      </div>
                      <ArrowRight
                        className="size-3.5 shrink-0 text-[#1C1C1C]"
                        strokeWidth={1.8}
                        aria-hidden
                      />
                      <div className="flex items-center gap-1.5">
                        <img src={redLocation} alt="" className="size-3.5 shrink-0" />
                        <span className="truncate text-[12px] font-medium text-[#1C1C1C]">
                          {route.to_city}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* First Pickup Time */}
                 {/* First Pickup Time */}
<td className={cn(CELL, 'text-center tabular-nums')}>
  {formatPickupDateTime(route.first_pickup_at)}
</td>

                  {/* Trip Estimate */}
                  <td className={cn(CELL, 'text-center')}>
                    {tripEstimate(route.route_minutes, route.distance_km)}
                  </td>

                  {/* Driver — name above, black vehicle pill below */}
                  <td className={cn(CELL, 'text-center')}>
                    {route.driver === null ? (
                      <span className="text-[#6B6B6B]">--</span>
                    ) : (
                      <div className="flex flex-col items-center gap-1">
                        <span className="truncate text-[12px] font-medium text-[#1C1C1C]">
                          {route.driver.name}
                        </span>
                        {route.driver.vehicle_no && (
                          <span className="inline-flex h-[22px] items-center rounded-[5px] bg-[#1C1C1C] px-[13px] text-[12px] font-semibold text-white">
                            {route.driver.vehicle_no}
                          </span>
                        )}
                      </div>
                    )}
                  </td>

                  {/* Trip Progress */}
                  <td className={cn(CELL, 'text-center')}>
                    <span className="text-[12px] font-medium text-[#1C1C1C]">
                      Pickups{' '}
                      <strong className="font-medium">
                        {route.progress.pickups_done}/{route.progress.pickups}
                      </strong>
                      <span className="mx-2 text-[#1C1C1C]">•</span>
                      Drop-offs{' '}
                      <strong className="font-medium">
                        {route.progress.dropoffs_done}/{route.progress.dropoffs}
                      </strong>
                    </span>
                  </td>

                  {/* Action — Payment outline + Enroute Details blue */}
                  <td className={cn(CELL, 'text-center')}>
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setReceiptId(route.id)}
                        className="inline-flex h-[30px] w-[80px] items-center justify-center rounded-[7px] border border-[#1C1C1C] bg-white text-[12px] font-medium text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] transition-colors hover:bg-[#FFFFFF]"
                      >
                        Payment
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          void navigate(
                            generatePath(paths.routeEnroute, { routeId: String(route.id) }),
                          )
                        }
                        className="inline-flex h-[30px] items-center gap-1.5 rounded-[7px] bg-[#3B82F6] px-2.5 text-[12px] font-medium text-white shadow-[1px_1px_4px_0px_rgba(0,0,0,0.12)] transition-colors hover:bg-[#3B82F6] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
                      >
                        Enroute Details
                        <ArrowRight className="size-3.5" strokeWidth={2} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ReceiptDialog
        scope="route"
        id={receiptId}
        open={receiptId !== null}
        onOpenChange={(open) => !open && setReceiptId(null)}
      />
    </div>
  );
}