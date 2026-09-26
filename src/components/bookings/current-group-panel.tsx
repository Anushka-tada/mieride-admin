import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { SearchX, Users } from 'lucide-react';
import { useState } from 'react';

import type { Paginated } from '@/apis/client';
import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Button } from '@/components/common/ui/button';
import { Pagination } from '@/components/common/ui/pagination';
import type { BookingGroup } from '@/types/booking-group.types';

import { currentGroupsQuery } from './apis/booking-groups.api';
import { BookingGroupsTable, BookingGroupsTableSkeleton, type NumberedGroup } from './booking-groups-table';
import type { CurrentGroupFilters } from './bookings.types';
import { BookingsSearch } from './bookings-search';
import { useCurrentGroupFilters } from './hooks/use-current-group-filters';
import { PickupDateFilter } from './pickup-date-filter';
import { UserRegionSelect } from './user-region-select';
import { matchesRegion, matchesSearch } from './utils/booking-groups';

/**
 * The Current Group tab: today's and tomorrow's pooled groups (POST /admin/groups/search, group_type
 * "current"). Page, date and region live in the URL; the search text is local, since it only filters
 * the page on screen.
 */
export function CurrentGroupPanel() {
  const { filters, setFilters, resetFilters, hasActiveFilters } = useCurrentGroupFilters();
  const [search, setSearch] = useState('');
  const groupsQuery = useQuery(currentGroupsQuery(filters));

  return (
    <div className="space-y-4 pt-4">
      <div className="flex flex-wrap items-center gap-3">
        <BookingsSearch value={search} onChange={setSearch} />
        <PickupDateFilter value={filters.date} onChange={(date) => setFilters({ date })} />
        <UserRegionSelect value={filters.region} onChange={(region) => setFilters({ region })} />
        {groupsQuery.data && (
          <div className="ml-auto">
            <Pagination
              page={groupsQuery.data.page}
              totalPages={groupsQuery.data.lastPage}
              disabled={groupsQuery.isPlaceholderData}
              onPageChange={(page) => setFilters({ page })}
            />
          </div>
        )}
      </div>
      <Groups
        query={groupsQuery}
        filters={filters}
        search={search}
        hasActiveFilters={hasActiveFilters}
        onClear={() => {
          setSearch('');
          resetFilters();
        }}
      />
    </div>
  );
}

interface GroupsProps {
  query: UseQueryResult<Paginated<BookingGroup>>;
  filters: CurrentGroupFilters;
  search: string;
  hasActiveFilters: boolean;
  onClear: () => void;
}

/** One early return per state of the request keeps each state easy to find. */
function Groups({ query, filters, search, hasActiveFilters, onClear }: GroupsProps) {
  if (query.isPending) return <BookingGroupsTableSkeleton />;

  if (query.isError) {
    return (
      <ErrorState
        title="Couldn't load the current groups"
        error={query.error}
        onRetry={() => void query.refetch()}
      />
    );
  }

  const { items, page, perPage } = query.data;
  const clear = (
    <Button variant="outline" size="sm" onClick={onClear}>
      Clear filters
    </Button>
  );

  if (items.length === 0) {
    return hasActiveFilters ? (
      <EmptyState icon={SearchX} title="No groups match these filters" action={clear} />
    ) : (
      <EmptyState
        icon={Users}
        title="No current groups"
        description="Groups for today and tomorrow show up here."
      />
    );
  }

  // Number the groups as the API ordered them, then apply the filters the API doesn't do yet.
  const groups: NumberedGroup[] = items
    .map((bookings, index) => ({ srNo: (page - 1) * perPage + index + 1, bookings }))
    .filter(({ bookings }) => matchesRegion(bookings, filters.region) && matchesSearch(bookings, search));

  if (groups.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title="Nothing on this page matches"
        description="Search and User Region look at the groups on this page. Try another page, or clear them."
        action={clear}
      />
    );
  }

  return <BookingGroupsTable groups={groups} isStale={query.isPlaceholderData} />;
}
