// // src/components/bookings/assigned/components/assigned-panel.tsx
// import { useQuery, type UseQueryResult } from '@tanstack/react-query';
// import { ChevronsDown, ChevronsUp, SearchX, Users, MoveRight } from 'lucide-react';
// import { useState } from 'react';

// import type { Paginated } from '@/apis/client';
// import { EmptyState } from '@/components/common/feedback/empty-state';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import { Button } from '@/components/common/ui/button';
// import { Pagination } from '@/components/common/ui/pagination';
// import { Skeleton } from '@/components/common/ui/skeleton';
// import { cn } from '@/utils/cn';
// import type { AssignedGroup } from '@/types/assigned.types';

// import { assignedGroupsQuery } from './api/assigned.api';
// import { useAssignedFilters } from './hooks/use-assigned-filters';
// import { AssignedGroupRow } from './assigned-group-card';
// import { BookingsSearch } from '../../bookings-search';
// import { UserRegionSelect } from '../../user-region-select';

// const HEAD = 'bg-muted px-2 py-3 font-semibold whitespace-nowrap text-center text-[12px]';

// export function AssignedPanel() {
//   const { filters, setFilters, resetFilters, hasActiveFilters } = useAssignedFilters();
//   const [search, setSearch] = useState('');
//   const [expandedAll, setExpandedAll] = useState(false);

//   const groupsQuery = useQuery(assignedGroupsQuery(filters));

//   return (
//     <div className="space-y-4 pt-4">
//       <div className="flex flex-wrap items-center gap-3">
//         <BookingsSearch value={search} onChange={setSearch} />
//         <UserRegionSelect value={filters.region} onChange={(region) => setFilters({ region })} />

//         {groupsQuery.data && (
//           <div className="ml-auto flex items-center gap-3">
//             <Pagination
//               page={groupsQuery.data.page}
//               totalPages={groupsQuery.data.lastPage}
//               disabled={groupsQuery.isPlaceholderData}
//               onPageChange={(page) => setFilters({ page })}
//             />
//             <Button
//               type="button"
//               onClick={() => setExpandedAll((v) => !v)}
//               className="flex h-[35px] items-center gap-2 rounded-[8px] bg-[#1C1C1C] px-4 text-[13px] font-semibold text-white hover:bg-[#333]"
//             >
//               {expandedAll ? <ChevronsUp className="size-4" /> : <ChevronsDown className="size-4" />}
//               {expandedAll ? 'Collapse All' : 'Expand All'}
//             </Button>
//           </div>
//         )}
//       </div>

//       <AssignedList
//         query={groupsQuery}
//         search={search}
//         expandedAll={expandedAll}
//         hasActiveFilters={hasActiveFilters}
//         onClear={() => {
//           setSearch('');
//           resetFilters();
//         }}
//       />
//     </div>
//   );
// }

// interface ListProps {
//   query: UseQueryResult<Paginated<AssignedGroup>>;
//   search: string;
//   expandedAll: boolean;
//   hasActiveFilters: boolean;
//   onClear: () => void;
// }

// function AssignedList({ query, search, expandedAll, hasActiveFilters, onClear }: ListProps) {
//   if (query.isPending) {
//     return <AssignedTableSkeleton />;
//   }

//   if (query.isError) {
//     return (
//       <ErrorState
//         title="Couldn't load assigned groups"
//         error={query.error}
//         onRetry={() => void query.refetch()}
//       />
//     );
//   }

//   const items = query.data.items.filter((g) => {
//     if (!search.trim()) return true;
//     const q = search.toLowerCase();
//     return (
//       g.source_city.toLowerCase().includes(q) ||
//       g.destination_city.toLowerCase().includes(q) ||
//       String(g.group_id ?? '').includes(q)
//     );
//   });

//   if (items.length === 0) {
//     return hasActiveFilters ? (
//       <EmptyState icon={SearchX} title="No groups match these filters" />
//     ) : (
//       <EmptyState
//         icon={Users}
//         title="No assigned groups"
//         description="Groups assigned to drivers show up here."
//       />
//     );
//   }

//   return (
//     <div className="relative overflow-x-auto">
//       <table className="w-full min-w-[1200px] table-fixed border-separate border-spacing-0 text-left text-xs">
//         <colgroup>
//           <col className="w-[88px]" />
//           <col className="w-[130px]" />
//           <col className="w-[130px]" />
//           <col className="w-[110px]" />
//           <col className="w-[140px]" />
//           <col className="w-[110px]" />
//           <col className="w-[85px]" />
//           <col className="w-[120px]" />
//           <col className="w-[130px]" />
//           <col className="w-[175px]" />
//         </colgroup>
//         <thead>
//           <tr className='h-[40px]'>
//             <th scope="col w-[100px]" className={cn(HEAD, 'rounded-l-xl')}>
//               Group ID
//             </th>
//             <th scope="col" colSpan={2} className={HEAD}>
//               <span className="inline-flex items-center justify-center gap-2">
//                 Source <MoveRight aria-label="to" className="size-5" /> Destination
//               </span>
//             </th>
//             <th scope="col" className={HEAD}>Category</th>
//             <th scope="col" className={HEAD}>Ride Type</th>
//             <th scope="col" className={HEAD}>First Pickup Time</th>
//             <th scope="col" className={HEAD}>Passengers</th>
//             <th scope="col" className={HEAD}>Total Route Time</th>
//             <th scope="col" className={HEAD}>Schedule</th>
//             <th scope="col" className={cn(HEAD, 'rounded-r-xl')}>Action</th>
//           </tr>
//         </thead>
//         <tbody className=''>
//           {items.map((group) => (
//             <AssignedGroupRow key={group.id} group={group} />
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// function AssignedTableSkeleton({ rows = 6 }: { rows?: number }) {
//   return (
//     <div className="space-y-2">
//       <Skeleton className="h-12 rounded-xl" />
//       {Array.from({ length: rows }, (_, i) => (
//         <Skeleton key={i} className="h-[56px] rounded-lg" />
//       ))}
//     </div>
//   );
// }

// src/components/bookings/assigned/components/assigned-panel.tsx
import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import {  SearchX, Users, MoveRight } from 'lucide-react';
import { useCallback, useState } from 'react';

import type { Paginated } from '@/apis/client';
import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Button } from '@/components/common/ui/button';
import { Pagination } from '@/components/common/ui/pagination';
import { Skeleton } from '@/components/common/ui/skeleton';
import { cn } from '@/utils/cn';
import type { AssignedGroup } from '@/types/assigned.types';

import { assignedGroupsQuery } from './api/assigned.api';
import { useAssignedFilters } from './hooks/use-assigned-filters';
import { AssignedGroupRow } from './assigned-group-card';
import { BookingsSearch } from '../../bookings-search';
import { UserRegionSelect } from '../../user-region-select';

import Expand from '@/assets/icons/expand.svg';
import Collapse from '@/assets/icons/collapse.svg';

const HEAD = 'bg-muted px-2 py-3 font-semibold whitespace-nowrap text-center text-[12px]';

export function AssignedPanel() {
  const { filters, setFilters, resetFilters, hasActiveFilters } = useAssignedFilters();
  const [search, setSearch] = useState('');
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());

  const groupsQuery = useQuery(assignedGroupsQuery(filters));

  const allExpanded =
    !!groupsQuery.data &&
    groupsQuery.data.items.length > 0 &&
    groupsQuery.data.items.every((g) => expandedIds.has(g.id));

  const toggleExpandAll = () => {
    if (!groupsQuery.data) return;
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(groupsQuery.data.items.map((g) => g.id)));
    }
  };

  const toggleRow = useCallback((id: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return (
    <div className="space-y-4 pt-4">
      <div className="flex flex-wrap items-center gap-3">
        <BookingsSearch value={search} onChange={setSearch} />
        <UserRegionSelect value={filters.region} onChange={(region) => setFilters({ region })} />

        {groupsQuery.data && (
          <div className="ml-auto flex items-center gap-3">
            <Pagination
              page={groupsQuery.data.page}
              totalPages={groupsQuery.data.lastPage}
              disabled={groupsQuery.isPlaceholderData}
              onPageChange={(page) => setFilters({ page })}
            />
            <Button
              type="button"
              onClick={toggleExpandAll}
              className="flex h-[35px] w-[120px] items-center gap-2 rounded-[8px] bg-[#1C1C1C] px-4 text-[12px] font-semibold text-white hover:bg-[#333]"
            >
              {allExpanded ? <img src={Expand} className='w-[12px]'></img> : <img  src={Collapse} className='w-[12px]' ></img>}
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </Button>
          </div>
        )}
      </div>

      <AssignedList
        query={groupsQuery}
        search={search}
        expandedIds={expandedIds}
        onToggleRow={toggleRow}
        hasActiveFilters={hasActiveFilters}
        onClear={() => {
          setSearch('');
          resetFilters();
          setExpandedIds(new Set());
        }}
      />
    </div>
  );
}

interface ListProps {
  query: UseQueryResult<Paginated<AssignedGroup>>;
  search: string;
  expandedIds: Set<number>;
  onToggleRow: (id: number) => void;
  hasActiveFilters: boolean;
  onClear: () => void;
}

function AssignedList({ query, search, expandedIds, onToggleRow, hasActiveFilters }: ListProps) {
  if (query.isPending) {
    return <AssignedTableSkeleton />;
  }

  if (query.isError) {
    return (
      <ErrorState
        title="Couldn't load assigned groups"
        error={query.error}
        onRetry={() => void query.refetch()}
      />
    );
  }

  const items = query.data.items.filter((g) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      g.source_city.toLowerCase().includes(q) ||
      g.destination_city.toLowerCase().includes(q) ||
      String(g.group_id ?? '').includes(q)
    );
  });

  if (items.length === 0) {
    return hasActiveFilters ? (
      <EmptyState icon={SearchX} title="No groups match these filters" />
    ) : (
      <EmptyState
        icon={Users}
        title="No assigned groups"
        description="Groups assigned to drivers show up here."
      />
    );
  }

  return (
    <div className="relative overflow-x-auto">
      <table className="w-full min-w-[1100px] table-fixed border-separate border-spacing-0 text-left text-xs">
        <colgroup>
          <col className="w-[88px]" />
          <col className="w-[120px]" />
          <col className="w-[120px]" />
          <col className="w-[100px]" />
          <col className="w-[120px]" />
          <col className="w-[110px]" />
          <col className="w-[85px]" />
          <col className="w-[120px]" />
          <col className="w-[120px]" />
          <col className="w-[175px]" />
        </colgroup>
        <thead>
          <tr className="h-[40px]">
            <th scope="col" className={cn(HEAD, 'rounded-l-xl')}>
              Group ID
            </th>
            <th scope="col" colSpan={2} className={HEAD}>
              <span className="inline-flex items-center justify-center gap-2">
                Source <MoveRight aria-label="to" className="size-5" /> Destination
              </span>
            </th>
            <th scope="col" className={HEAD}>Category</th>
            <th scope="col" className={HEAD}>Ride Type</th>
            <th scope="col" className={HEAD}>First Pickup Time</th>
            <th scope="col" className={HEAD}>Passengers</th>
            <th scope="col" className={HEAD}>Total Route Time</th>
            <th scope="col" className={HEAD}>Schedule</th>
            <th scope="col" className={cn(HEAD, 'rounded-r-xl')}>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((group) => (
            <AssignedGroupRow
              key={group.id}
              group={group}
              expanded={expandedIds.has(group.id)}
              onToggle={() => onToggleRow(group.id)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AssignedTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      <Skeleton className="h-12 rounded-xl" />
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className="h-[56px] rounded-lg" />
      ))}
    </div>
  );
}