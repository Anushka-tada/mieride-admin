// src/components/bookings/accepted/components/accepted-panel.tsx
import { MoveRight, SearchX, Users } from 'lucide-react';
import { useState } from 'react';

import type { Paginated } from '@/apis/client';
import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Button } from '@/components/common/ui/button';
import { Pagination } from '@/components/common/ui/pagination';
import { Skeleton } from '@/components/common/ui/skeleton';
import { cn } from '@/utils/cn';
import type { AcceptedGroup } from '@/types/accepted.types';

import { acceptedGroupsQuery } from './api/accepted.api';
import { useAcceptedFilters } from './hooks/use-accepted-filters';
import { AcceptedGroupRow } from './accepted-group-row';
import { BookingsSearch } from '../../bookings-search';
import Expand from '@/assets/icons/expand.svg';
import Collapse from '@/assets/icons/collapse.svg';
import { useMutation, useQuery, useQueryClient, type UseQueryResult } from '@tanstack/react-query';
import { queryKeys } from '@/config/query-keys';
import { withdrawRoute } from '../../apis/ride-routes.api';
import { EditRouteDialog } from './edit-route-dialog';
// import { ReceiptDialog } from '../../components/receipt-dialog';
import { RegionSelect } from '../../region-select';
import { PaymentDialog } from '../../payment-details-common';


import { CategorySelect } from '../../category-select';
import { RideTypeSelect } from '../../ridetype-select';
import { WithdrawConfirmDialog } from '../assigned/withdraw-confirm-dialog';



const HEAD = 'bg-muted px-2 py-3 font-semibold whitespace-nowrap text-center text-[12px]';

export function AcceptedPanel() {
    const { filters, setFilters, resetFilters, hasActiveFilters } = useAcceptedFilters();
 
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());
   const [receiptId, setReceiptId] = useState<number | null>(null);
const [editRouteId, setEditRouteId] = useState<number | null>(null);
const [withdrawId, setWithdrawId] = useState<number | null>(null);  

  const queryClient = useQueryClient();

  const groupsQuery = useQuery(acceptedGroupsQuery(filters));

const withdraw = useMutation({
  mutationFn: ({
    id,
    notifyDriver,
  }: {
    id: number;
    notifyDriver: boolean;
  }) =>
    withdrawRoute(id, {
      notify_driver: notifyDriver,
    }),

  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
    setWithdrawId(null);
  },
});

   function onPayment(id: number) { 
    setReceiptId(id); 
  }
function onEdit(id: number) { setEditRouteId(id); }

function onWithdraw(id: number) { setWithdrawId(id); }


function confirmWithdraw(notifyDriver = true) {
  if (withdrawId !== null) {
    withdraw.mutate({
      id: withdrawId,
      notifyDriver,
    });
  }
}
  const allExpanded =
    groupsQuery.data !== undefined &&
    groupsQuery.data.items.length > 0 &&
    groupsQuery.data.items.every((g) => expandedIds.has(g.id));

  const handleToggleAll = () => {
    if (!groupsQuery.data) return;
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(groupsQuery.data.items.map((g) => g.id)));
    }
  };

  const handleToggle = (id: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-4 pt-4">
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
              onClick={handleToggleAll}
              className="flex h-[35px] w-[120px] items-center gap-2 rounded-[8px] bg-[#1C1C1C] px-4 text-[12px] font-semibold text-white hover:bg-[#333]"
            >
              {allExpanded ? <img src={Expand} className='w-[12px]'></img> : <img  src={Collapse} className='w-[12px]' ></img>}
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </Button>
          </div>
        )}
      </div>

           <AcceptedList
        query={groupsQuery}
        expandedIds={expandedIds}
        onToggle={handleToggle}
        onPayment={onPayment}
        onEdit={onEdit}
        onWithdraw={onWithdraw}
      //  pendingId={withdraw.isPending ? (withdraw.variables ?? null) : null}
      pendingId={withdraw.isPending ? (withdraw.variables?.id ?? null) : null}
        hasActiveFilters={hasActiveFilters}
        onClear={() => {
         
          setExpandedIds(new Set());
          resetFilters();
        }}
      />
           <PaymentDialog
        routeId={receiptId}
        open={receiptId !== null}
        onOpenChange={(open) => !open && setReceiptId(null)}
      />

    <EditRouteDialog
  routeId={editRouteId}
  open={editRouteId !== null}
  onOpenChange={(open) => !open && setEditRouteId(null)}
/>

<WithdrawConfirmDialog
  open={withdrawId !== null}
  onOpenChange={(open) => !open && !withdraw.isPending && setWithdrawId(null)}
  onConfirm={confirmWithdraw}
  pending={withdraw.isPending}
   tab="accepted"
/>
    </div>
  );
}

interface ListProps {
  query: UseQueryResult<Paginated<AcceptedGroup>>;
  expandedIds: Set<number>;
  onToggle: (id: number) => void;
  onPayment: (id: number) => void;
  onEdit: (id: number) => void;  
  onWithdraw: (id: number) => void;
  pendingId: number | null;
  hasActiveFilters: boolean;
  onClear: () => void;
}

function AcceptedList({
  query,
  expandedIds,
  onToggle,
  onPayment,
  onEdit,
  onWithdraw,
  pendingId,
  hasActiveFilters,
}: ListProps) {
  if (query.isPending) return <AcceptedTableSkeleton />;

  if (query.isError) {
    return (
      <ErrorState
        title="Couldn't load accepted groups"
        error={query.error}
        onRetry={() => void query.refetch()}
      />
    );
  }

 const items = query.data.items;

  if (items.length === 0) {
    return hasActiveFilters ? (
      <EmptyState icon={SearchX} title="No groups match these filters" />
    ) : (
      <EmptyState
        icon={Users}
        title="No accepted groups"
        description="Groups accepted by drivers show up here."
      />
    );
  }

  return (
    <div className="relative overflow-x-auto">
      <table className="w-full min-w-[1200px] table-fixed border-separate border-spacing-0 text-left text-xs">
        <colgroup>
          <col className="w-[88px]" />
          <col className="w-[110px]" />
          <col className="w-[110px]" />
          <col className="w-[110px]" />
          <col className="w-[120px]" />
          <col className="w-[120px]" />
          <col className="w-[95px]" />
          <col className="w-[140px]" />
          <col className="w-[240px]" />
        </colgroup>
        <thead>
          <tr>
            <th scope="col" className={cn(HEAD, 'rounded-l-xl')}>
              Group ID
            </th>
            <th scope="col" colSpan={2} className={HEAD}>
              <span className="inline-flex items-center justify-center gap-2.5">
                Source <MoveRight aria-label="to" className="size-4" /> Destination
              </span>
            </th>
            <th scope="col" className={HEAD}>Category</th>
            <th scope="col" className={HEAD}>Ride Type</th>
            <th scope="col" className={HEAD}>First Pickup Time</th>
            <th scope="col" className={HEAD}>Capacity</th>
            <th scope="col" className={HEAD}>Total Route Time</th>
            <th scope="col" className={cn(HEAD, 'rounded-r-xl')}>Action</th>
          </tr>
        </thead>
        <tbody>
           {items.map((group) => (
      <AcceptedGroupRow
        key={group.id}
        group={group}
        expanded={expandedIds.has(group.id)}
        onToggle={() => onToggle(group.id)}
        onPayment={onPayment}
        onEdit={onEdit}
        onWithdraw={onWithdraw}
        pendingId={pendingId}
      />
    ))}
        </tbody>
      </table>
    </div>
  );
}

function AcceptedTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      <Skeleton className="h-12 rounded-xl" />
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className="h-[60px] rounded-lg" />
      ))}
    </div>
  );
}