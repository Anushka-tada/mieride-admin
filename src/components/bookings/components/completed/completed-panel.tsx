// src/components/bookings/components/completed/completed-panel.tsx
import { useQuery } from '@tanstack/react-query';
import { CheckCheck, SearchX } from 'lucide-react';
import { generatePath, useNavigate } from 'react-router';

import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import { Pagination } from '@/components/common/ui/pagination';
import { SearchInput } from '@/components/common/ui/search-input';
import { paths } from '@/config/paths';
import { cn } from '@/utils/cn';
import { formatInstant } from '@/utils/date-time';

import { routesQuery } from '../../apis/ride-routes.api';
import { useRouteFilters } from '../../hooks/use-route-filters';
import { RegionSelect } from '../../region-select';
import { CityPair, TableSkeleton } from '../../route-cells';
import { CELL, HEAD } from '../../utils/route-labels';

/** Completed: settled routes, newest work first. The money lives on the detail screen. */
export function CompletedPanel() {
  const { filters, setFilters, resetFilters, hasActiveFilters } = useRouteFilters();
  const navigate = useNavigate();

  const routes = useQuery(routesQuery('completed', filters));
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
          title="Couldn't load completed rides"
          error={routes.error}
          onRetry={() => void routes.refetch()}
        />
      ) : rows.length === 0 ? (
        <EmptyState
          icon={hasActiveFilters ? SearchX : CheckCheck}
          title={hasActiveFilters ? 'Nothing matches those filters' : 'Nothing has been settled yet'}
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
        <div className="overflow-x-auto">
          <table
            className={cn(
              'w-full min-w-[1150px] table-fixed border-separate border-spacing-0 text-left text-xs transition-opacity',
              routes.isPlaceholderData && 'opacity-60',
            )}
          >
            <colgroup>
              <col className="w-14" />
              <col className="w-28" />
              <col className="w-36" />
              <col className="w-52" />
              <col className="w-28" />
              <col className="w-32" />
              <col className="w-36" />
              <col className="w-32" />
              <col className="w-32" />
            </colgroup>
            <thead>
              <tr className="h-10">
                <th className={cn(HEAD, 'rounded-l-lg')}>Sr no.</th>
                <th className={HEAD}>Group ID</th>
                <th className={HEAD}>Driver Name</th>
                <th className={HEAD}>Source → Destination</th>
                <th className={HEAD}>Category</th>
                <th className={HEAD}>Ride Type</th>
                <th className={HEAD}>Ride Schedule</th>
                <th className={HEAD}>Driver Payout</th>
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
                  <td className={CELL}>{route.driver?.name ?? '--'}</td>
                  <td className={CELL}>
                    <CityPair from={route.from_city} to={route.to_city} />
                  </td>
                  <td className={CELL}>{route.category}</td>
                  <td className={CELL}>{route.ride_type}</td>
                  <td className={CELL}>
                    <div className="text-[10px] text-muted-foreground">Pickup at</div>
                    <div>{formatInstant(route.first_pickup_at)}</div>
                  </td>
                  {/*
                    The design's column here is Earning Status — Profit / Loss / Break-even with the
                    margin. That verdict needs the rider total, which the ROUTE list does not carry;
                    it is on the settlement. Rather than leave the column blank the row shows the
                    figure the list does know, and the verdict is on the detail screen.
                    See BACKEND-NOTES.md.
                  */}
                  <td className={CELL}>{route.driver_pay === null ? '--' : `$${route.driver_pay}`}</td>
                  <td className={CELL}>
                    <Button
                      size="sm"
                      onClick={() =>
                        void navigate(generatePath(paths.routeSettlement, { routeId: String(route.id) }))
                      }
                    >
                      View Details →
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
