
// import { useMutation, useQuery, useQueryClient, type UseQueryResult } from '@tanstack/react-query';
// import { SearchX, Users, MoveRight } from 'lucide-react';
// import { useCallback, useState } from 'react';

// import type { Paginated } from '@/apis/client';
// import { EmptyState } from '@/components/common/feedback/empty-state';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import { Button } from '@/components/common/ui/button';
// import { Pagination } from '@/components/common/ui/pagination';
// import { Skeleton } from '@/components/common/ui/skeleton';
// import { queryKeys } from '@/config/query-keys';
// import { cn } from '@/utils/cn';
// import type { AssignedGroup } from '@/types/assigned.types';

// import { withdrawRoute } from '../../apis/ride-routes.api';
// import { PaymentDialog } from './payment-dialog';
// import { assignedGroupsQuery } from './api/assigned.api';
// import { useAssignedFilters } from './hooks/use-assigned-filters';
// import { AssignedGroupRow } from './assigned-group-card';
// import { BookingsSearch } from '../../bookings-search';
// import { UserRegionSelect } from '../../user-region-select';

// import Expand from '@/assets/icons/expand.svg';
// import Collapse from '@/assets/icons/collapse.svg';
// import { WithdrawConfirmDialog } from './withdraw-confirm-dialog';

// const HEAD = 'bg-muted px-2 py-3 font-semibold whitespace-nowrap text-center text-[12px]';

// export function AssignedPanel() {
//   const { filters, setFilters, resetFilters, hasActiveFilters } = useAssignedFilters();
//   const [search, setSearch] = useState('');
//   const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());
//   const [paymentId, setPaymentId] = useState<number | null>(null);
//   const queryClient = useQueryClient();
//   const [withdrawId, setWithdrawId] = useState<number | null>(null);

//   const groupsQuery = useQuery(assignedGroupsQuery(filters));

//   const allExpanded =
//     !!groupsQuery.data &&
//     groupsQuery.data.items.length > 0 &&
//     groupsQuery.data.items.every((g) => expandedIds.has(g.id));

//   const toggleExpandAll = () => {
//     if (!groupsQuery.data) return;
//     if (allExpanded) {
//       setExpandedIds(new Set());
//     } else {
//       setExpandedIds(new Set(groupsQuery.data.items.map((g) => g.id)));
//     }
//   };

//   const toggleRow = useCallback((id: number) => {
//     setExpandedIds((prev) => {
//       const next = new Set(prev);
//       if (next.has(id)) next.delete(id);
//       else next.add(id);
//       return next;
//     });
//   }, []);

//   const withdraw = useMutation({
//     mutationFn: (id: number) => withdrawRoute(id),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
//       setWithdrawId(null);           // ← close the dialog on success
//     },
//   });



//   // Row click opens the confirm dialog; the mutation only fires from the dialog's Withdraw.
//   function onWithdraw(id: number) {
//     setWithdrawId(id);
//   }

//    function onPayment(id: number) {
//     setPaymentId(id);
//   }

//   function confirmWithdraw() {
//     if (withdrawId !== null) withdraw.mutate(withdrawId);
//   }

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
//               onClick={toggleExpandAll}
//               className="flex h-[35px] w-[120px] items-center gap-2 rounded-[8px] bg-[#1C1C1C] px-4 text-[12px] font-semibold text-white hover:bg-[#333]"
//             >
//               {allExpanded ? <img src={Expand} className="w-[12px]" alt="" /> : <img src={Collapse} className="w-[12px]" alt="" />}
//               {allExpanded ? 'Collapse All' : 'Expand All'}
//             </Button>
//           </div>
//         )}
//       </div>

//       {withdraw.isError && (
//         <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
//           Couldn't withdraw this route. Try again.
//         </p>
//       )}

//        <AssignedList
//         query={groupsQuery}
//         search={search}
//         expandedIds={expandedIds}
//         onToggleRow={toggleRow}
//         onPayment={onPayment}
//         onWithdraw={onWithdraw}
//         // Row-level "Withdrawing…" label only shows AFTER the user confirms in the dialog.
//         pendingId={withdraw.isPending ? (withdraw.variables ?? null) : null}
//         hasActiveFilters={hasActiveFilters}
//         onClear={() => {
//           setSearch('');
//           resetFilters();
//           setExpandedIds(new Set());
//         }}
//       />


//      <PaymentDialog
//         routeId={paymentId}
//         open={paymentId !== null}
//         onOpenChange={(open) => !open && setPaymentId(null)}
//       />

//        <WithdrawConfirmDialog
//         open={withdrawId !== null}
//         onOpenChange={(open) => !open && !withdraw.isPending && setWithdrawId(null)}
//         onConfirm={confirmWithdraw}
//         pending={withdraw.isPending}
//       />
//     </div>
//   );
// }

// interface ListProps {
//   query: UseQueryResult<Paginated<AssignedGroup>>;
//   search: string;
//   expandedIds: Set<number>;
//   onToggleRow: (id: number) => void;
//   onPayment: (id: number) => void;
//   onWithdraw: (id: number) => void;
//   pendingId: number | null;
//   hasActiveFilters: boolean;
//   onClear: () => void;
// }

// function AssignedList({
//   query,
//   search,
//   expandedIds,
//   onToggleRow,
//   onPayment,
//   onWithdraw,
//   pendingId,
//   hasActiveFilters,
// }: ListProps) {
//   if (query.isPending) return <AssignedTableSkeleton />;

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
//       <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs">
//         <colgroup>
//           <col className="w-[7%]" />
//           <col className="w-[9%]" />
//           <col className="w-[9%]" />
//           <col className="w-[8%]" />
//           <col className="w-[10%]" />
//           <col className="w-[8%]" />
//           <col className="w-[7%]" />
//           <col className="w-[9%]" />
//           <col className="w-[9%]" />
//           <col className="w-[25%]" />
//         </colgroup>
//         <thead>
//           <tr className="h-[40px]">
//             <th scope="col" className={cn(HEAD, 'rounded-l-xl')}>Group ID</th>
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
//         <tbody>
//           {items.map((group) => (
//             <AssignedGroupRow
//               key={group.id}
//               group={group}
//               expanded={expandedIds.has(group.id)}
//               onToggle={() => onToggleRow(group.id)}
//               onPayment={onPayment}
//               onWithdraw={onWithdraw}
//               pendingId={pendingId}
//             />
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

import { useMutation, useQuery, useQueryClient, type UseQueryResult } from '@tanstack/react-query';
import { SearchX, Users, MoveRight } from 'lucide-react';
import { useCallback, useState } from 'react';

import type { Paginated } from '@/apis/client';
import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Button } from '@/components/common/ui/button';
import { Pagination } from '@/components/common/ui/pagination';
import { Skeleton } from '@/components/common/ui/skeleton';
import { queryKeys } from '@/config/query-keys';
import { cn } from '@/utils/cn';
import type { AssignedGroup } from '@/types/assigned.types';

import { withdrawRoute } from '../../apis/ride-routes.api';
import { PaymentDialog } from './payment-dialog';
import { assignedGroupsQuery } from './api/assigned.api';
import { useAssignedFilters } from './hooks/use-assigned-filters';
import { AssignedGroupRow } from './assigned-group-card';
import { BookingsSearch } from '../../bookings-search';
import { RegionSelect } from '../../region-select'; // ✅ Changed from UserRegionSelect

import Expand from '@/assets/icons/expand.svg';
import Collapse from '@/assets/icons/collapse.svg';
import { WithdrawConfirmDialog } from './withdraw-confirm-dialog';
import { ListFilter } from 'lucide-react';



const HEAD = 'bg-muted px-2 py-3 font-semibold whitespace-nowrap text-center text-[12px]';

export function AssignedPanel() {
  const { filters, setFilters, resetFilters, hasActiveFilters } = useAssignedFilters();
  // ❌ Removed const [search, setSearch] = useState('');
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());
  const [paymentId, setPaymentId] = useState<number | null>(null);
  const queryClient = useQueryClient();
  const [withdrawId, setWithdrawId] = useState<number | null>(null);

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

  const withdraw = useMutation({
    mutationFn: (id: number) => withdrawRoute(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      setWithdrawId(null);
    },
  });

  function onWithdraw(id: number) {
    setWithdrawId(id);
  }

  function onPayment(id: number) {
    setPaymentId(id);
  }

  function confirmWithdraw() {
    if (withdrawId !== null) withdraw.mutate(withdrawId);
  }

  return (
    <div className="space-y-4 pt-4">
      <div className="flex flex-wrap items-center gap-3">
      
        <BookingsSearch value={filters.q} onChange={(q) => setFilters({ q })} />
        
        <Button
          size="icon"
          className="relative size-[35px] bg-chrome hover:bg-chrome/85"
        >
          <ListFilter aria-hidden />
          
        </Button>
        <RegionSelect value={filters.region} onChange={(region) => setFilters({ region })} />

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
              {allExpanded ? <img src={Expand} className="w-[12px]" alt="" /> : <img src={Collapse} className="w-[12px]" alt="" />}
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </Button>
          </div>
        )}
      </div>

      {withdraw.isError && (
        <p className="bg-destructive/10 text-destructive rounded-md px-3 py-2 text-xs">
          Couldn't withdraw this route. Try again.
        </p>
      )}

      <AssignedList
        query={groupsQuery}
        expandedIds={expandedIds}
        onToggleRow={toggleRow}
        onPayment={onPayment}
        onWithdraw={onWithdraw}
        pendingId={withdraw.isPending ? (withdraw.variables ?? null) : null}
        hasActiveFilters={hasActiveFilters}
        onClear={() => {
          resetFilters();
          setExpandedIds(new Set());
        }}
      />

      <PaymentDialog
        routeId={paymentId}
        open={paymentId !== null}
        onOpenChange={(open) => !open && setPaymentId(null)}
      />

      <WithdrawConfirmDialog
        open={withdrawId !== null}
        onOpenChange={(open) => !open && !withdraw.isPending && setWithdrawId(null)}
        onConfirm={confirmWithdraw}
        pending={withdraw.isPending}
      />
    </div>
  );
}

// ✅ Removed 'search' from ListProps
interface ListProps {
  query: UseQueryResult<Paginated<AssignedGroup>>;
  expandedIds: Set<number>;
  onToggleRow: (id: number) => void;
  onPayment: (id: number) => void;
  onWithdraw: (id: number) => void;
  pendingId: number | null;
  hasActiveFilters: boolean;
  onClear: () => void;
}

function AssignedList({
  query,
  expandedIds,
  onToggleRow,
  onPayment,
  onWithdraw,
  pendingId,
  hasActiveFilters,
}: ListProps) {
  if (query.isPending) return <AssignedTableSkeleton />;

  if (query.isError) {
    return (
      <ErrorState
        title="Couldn't load assigned groups"
        error={query.error}
        onRetry={() => void query.refetch()}
      />
    );
  }

  // ✅ Client-side .filter() hata diya, ab direct backend data use hoga
  const items = query.data.items;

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
      <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs">
        <colgroup>
          <col className="w-[7%]" />
          <col className="w-[9%]" />
          <col className="w-[9%]" />
          <col className="w-[8%]" />
          <col className="w-[10%]" />
          <col className="w-[8%]" />
          <col className="w-[7%]" />
          <col className="w-[9%]" />
          <col className="w-[9%]" />
          <col className="w-[25%]" />
        </colgroup>
        <thead>
          <tr className="h-[40px]">
            <th scope="col" className={cn(HEAD, 'rounded-l-xl')}>Group ID</th>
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
              onPayment={onPayment}
              onWithdraw={onWithdraw}
              pendingId={pendingId}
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