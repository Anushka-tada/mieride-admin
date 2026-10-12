// src/components/bookings/components/enroute/enroute-panel.tsx
import { useQuery } from '@tanstack/react-query';
import { Navigation, SearchX } from 'lucide-react';
import { useState } from 'react';
import { generatePath, useNavigate } from 'react-router';

import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import { Pagination } from '@/components/common/ui/pagination';
import { SearchInput } from '@/components/common/ui/search-input';
import { paths } from '@/config/paths';
import { cn } from '@/utils/cn';
import { formatInstantTime } from '@/utils/date-time';

import { routesQuery } from '../../apis/ride-routes.api';
import { useRouteFilters } from '../../hooks/use-route-filters';
import { ReceiptDialog } from '../../receipt-dialog';
import { RegionSelect } from '../../region-select';
import { CityPair, TableSkeleton } from '../../route-cells';
import { CELL, HEAD, tripEstimate } from '../../utils/route-labels';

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
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={filters.q}
          onChange={(q) => setFilters({ q })}
          placeholder="Search a city, a driver or a group id"
        />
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
        <div className="overflow-x-auto">
          <table
            className={cn(
              'w-full min-w-[1100px] table-fixed border-separate border-spacing-0 text-left text-xs transition-opacity',
              routes.isPlaceholderData && 'opacity-60',
            )}
          >
            <colgroup>
              <col className="w-14" />
              <col className="w-28" />
              <col className="w-48" />
              <col className="w-28" />
              <col className="w-32" />
              <col className="w-40" />
              <col className="w-48" />
              <col className="w-52" />
            </colgroup>
            <thead>
              <tr className="h-10">
                <th className={cn(HEAD, 'rounded-l-lg')}>Sr.No</th>
                <th className={HEAD}>Group ID</th>
                <th className={HEAD}>Route</th>
                <th className={HEAD}>First Pickup Time</th>
                <th className={HEAD}>Trip Estimate</th>
                <th className={HEAD}>Driver</th>
                <th className={HEAD}>Trip Progress</th>
                <th className={cn(HEAD, 'rounded-r-lg')}>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((route, i) => (
                <tr key={route.id} className="border-b border-border/60">
                  <td className={CELL}>{offset + i + 1}.</td>
                  <td className={CELL}>
                    <Badge>{route.group_id}</Badge>
                  </td>
                  <td className={CELL}>
                    <CityPair from={route.from_city} to={route.to_city} />
                  </td>
                  <td className={CELL}>{formatInstantTime(route.first_pickup_at) ?? '--'}</td>
                  <td className={CELL}>{tripEstimate(route.route_minutes, route.distance_km)}</td>
                  <td className={CELL}>
                    {route.driver === null ? (
                      <span className="text-muted-foreground">--</span>
                    ) : (
                      <>
                        <div>{route.driver.name}</div>
                        {route.driver.vehicle_no && (
                          <div className="mt-1 inline-block rounded-md bg-foreground px-2 py-0.5 text-[10px] font-semibold text-background">
                            {route.driver.vehicle_no}
                          </div>
                        )}
                      </>
                    )}
                  </td>
                  <td className={CELL}>
                    <span className="text-muted-foreground">
                      Pickups {route.progress.pickups_done}/{route.progress.pickups}
                      {' • '}
                      Drop-offs {route.progress.dropoffs_done}/{route.progress.dropoffs}
                    </span>
                  </td>
                  <td className={CELL}>
                    <div className="flex items-center justify-end gap-1.5">
                      <Button variant="outline" size="sm" onClick={() => setReceiptId(route.id)}>
                        Payment
                      </Button>
                      <Button
                        size="sm"
                        onClick={() =>
                          void navigate(generatePath(paths.routeEnroute, { routeId: String(route.id) }))
                        }
                      >
                        Enroute Details →
                      </Button>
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
