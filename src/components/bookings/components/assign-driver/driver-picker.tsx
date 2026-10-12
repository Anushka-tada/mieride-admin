// src/components/bookings/components/assign-driver/driver-picker.tsx
import { useQuery } from '@tanstack/react-query';
import { Car } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Pagination } from '@/components/common/ui/pagination';
import { SearchInput } from '@/components/common/ui/search-input';
import { Tabs, TabsList, TabsTrigger } from '@/components/common/ui/tabs';
import { queryKeys } from '@/config/query-keys';
import { cn } from '@/utils/cn';
import { storageUrl } from '@/utils/storage-url';

import { searchDrivers } from '../../apis/drivers.api';
import { TableSkeleton } from '../../route-cells';
import { CELL, HEAD } from '../../utils/route-labels';

/**
 * The design's three tabs. Only All Drivers has data behind it: ELAYA Matches needs a ranking
 * model and Available Drivers needs the route-relative availability join — see BACKEND-NOTES.md.
 */
/** `4` prints as `4-Seater`; anything the desk typed in full prints as it was stored. */
function seats(size: string | null): string {
  if (size === null) return '--';
  return /^\d+$/.test(size.trim()) ? `${size.trim()}-Seater` : size;
}

const TABS = [
  { key: 'all', label: 'All Drivers', ready: true },
  { key: 'elaya', label: 'ELAYA Matches', ready: false },
  { key: 'available', label: 'Available Drivers', ready: false },
] as const;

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

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Tabs value={tab} onValueChange={onTabChange}>
          <TabsList aria-label="Which drivers">
            {TABS.map((item) => (
              <TabsTrigger key={item.key} value={item.key}>
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <SearchInput value={q} onChange={onQChange} placeholder="Search a driver" />
        {drivers.data && (
          <div className="ml-auto">
            <Pagination
              page={drivers.data.page}
              totalPages={drivers.data.lastPage}
              onPageChange={onPageChange}
            />
          </div>
        )}
      </div>

      {!ready ? (
        <p className="rounded-lg border border-dashed border-border px-4 py-10 text-center text-xs text-muted-foreground">
          This tab ranks drivers against the route. The backend does not return that ranking yet, so pick from{' '}
          <strong>All Drivers</strong> for now.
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
        <p className="py-10 text-center text-xs text-muted-foreground">No approved driver matches.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] table-fixed border-separate border-spacing-0 text-left text-xs">
            <colgroup>
              <col className="w-56" />
              <col className="w-36" />
              <col className="w-32" />
              <col className="w-36" />
              <col className="w-16" />
            </colgroup>
            <thead>
              <tr className="h-10">
                <th className={cn(HEAD, 'rounded-l-lg text-left')}>Driver</th>
                <th className={HEAD}>Vehicle No.</th>
                <th className={HEAD}>Vehicle Capacity</th>
                {/* The design's fourth column is Total Rides, which this list does not carry —
                    see BACKEND-NOTES.md. Start City is real and useful, so it takes the place. */}
                <th className={HEAD}>Start City</th>
                <th className={cn(HEAD, 'rounded-r-lg')}>
                  <span className="sr-only">Select</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {drivers.data.drivers.map((driver) => (
                <tr
                  key={driver.id}
                  className={cn('border-b border-border/60', selected.has(driver.id) && 'bg-accent/10')}
                >
                  <td className={cn(CELL, 'text-left')}>
                    <span className="flex items-center gap-2">
                      <Avatar className="size-7">
                        <AvatarImage src={storageUrl(driver.image)} alt="" />
                        <AvatarFallback>{driver.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <span className="min-w-0">
                        <span className="block truncate">{driver.name}</span>
                        {driver.unique_id && (
                          <span className="block text-[10px] text-muted-foreground">{driver.unique_id}</span>
                        )}
                      </span>
                    </span>
                  </td>
                  <td className={CELL}>
                    {driver.vehicle_no ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Car className="size-3.5 text-muted-foreground" />
                        {driver.vehicle_no}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">--</span>
                    )}
                  </td>
                  <td className={CELL}>{seats(driver.vehicle_size)}</td>
                  <td className={CELL}>{driver.city ?? '--'}</td>
                  <td className={CELL}>
                    <input
                      type="checkbox"
                      aria-label={`Offer this route to ${driver.name}`}
                      checked={selected.has(driver.id)}
                      onChange={() => onToggle(driver.id)}
                      className="size-3.5 accent-primary"
                    />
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
