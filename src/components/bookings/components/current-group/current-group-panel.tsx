/* eslint-disable @typescript-eslint/no-explicit-any */
// src/components/bookings/components/current-group/current-group-panel.tsx
import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { SearchX, Users } from 'lucide-react';
import type { Paginated } from '@/apis/client';
import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Button } from '@/components/common/ui/button';
import { Pagination } from '@/components/common/ui/pagination';
import type { BookingGroup, CurrentGroupFilters } from '@/types/current-group.types';

import { currentGroupsQuery } from './api/booking-groups.api';
import { CurrentGroupTable, CurrentGroupTableSkeleton, type NumberedGroup } from './current-group-table';
import { BookingsSearch } from '../../bookings-search';
import { useCurrentGroupFilters } from './hooks/use-current-group-filters';
import { RegionSelect } from '../../region-select'; 
import { CategorySelect } from '../../category-select';
import { RideTypeSelect } from '../../ridetype-select';


export function CurrentGroupPanel() {

   
    
  const { filters, setFilters, resetFilters, hasActiveFilters } = useCurrentGroupFilters();
 
  const groupsQuery = useQuery(currentGroupsQuery(filters));

  return (
    <div className="space-y-4 pt-4">
      <div className="flex flex-wrap items-center gap-2.5">
         <BookingsSearch value={filters.q} onChange={(q) => setFilters({ q })} />
         
              <RegionSelect 
          value={filters.region || ''} 
          onChange={(region) => setFilters({ region })} 
        />
        
        <CategorySelect
          value={filters.category || ''}
          onChange={(category) => setFilters({ category })}
        />
        
        <RideTypeSelect
          value={filters.ride_type || ''}
          onChange={(rideType) => setFilters({ ride_type: rideType })}
        />
        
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
        hasActiveFilters={hasActiveFilters}
        onClear={() => {
          resetFilters();
        }}
      />
    </div>
  );
}

interface GroupsProps {
  query: UseQueryResult<Paginated<BookingGroup>>;
  filters: CurrentGroupFilters;
  hasActiveFilters: boolean;
  onClear: () => void;
}

function Groups({ query,  hasActiveFilters, onClear }: GroupsProps) {
  if (query.isPending) return <CurrentGroupTableSkeleton />;
  if (query.isError)
    return (
      <ErrorState
        title="Couldn't load the current groups"
        error={query.error}
        onRetry={() => void query.refetch()}
      />
    );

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

 

  const groups: NumberedGroup[] = items.map((bookings, index) => ({
    srNo: (page - 1) * perPage + index + 1,
    bookings,
  }));


  if (groups.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title="Nothing on this page matches"
        description="Search and User Region look at the groups on this page."
        action={clear}
      />
    );
  }

  return <CurrentGroupTable groups={groups} isStale={query.isPlaceholderData} />;
}
