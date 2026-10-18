// import { useQuery, type UseQueryResult } from '@tanstack/react-query';
// import { SearchX, Users } from 'lucide-react';
// import { useState } from 'react';

// import type { Paginated } from '@/apis/client';
// import { EmptyState } from '@/components/common/feedback/empty-state';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import { Button } from '@/components/common/ui/button';
// import { Pagination } from '@/components/common/ui/pagination';
// import type { BookingGroup } from '@/types/booking-group.types';

// // API query ka naam update karo (upcomingGroupsQuery)
// import { upcomingGroupsQuery } from '../../apis/upcoming-groups.api';
// // Table ko local folder se import karo
// import { UpcomingGroupTable, UpcomingGroupTableSkeleton, type NumberedGroup } from './upcoming-group-table';
// // Filters type update karo
// import type { UpcomingGroupFilters } from '../../bookings.types';
// import { BookingsSearch } from '../../bookings-search';
// // Hook update karo
// import { useUpcomingGroupFilters } from '../../hooks/use-upcoming-group-filters';
// import { PickupDateFilter } from '../../pickup-date-filter';
// import { UserRegionSelect } from '../../user-region-select';
// import { matchesRegion, matchesSearch } from '../../utils/booking-groups';

// /**
//  * The Upcoming Group tab: today's and tomorrow's pooled groups (POST /admin/groups/search, group_type
//  * "upcoming"). Page, date and region live in the URL; the search text is local, since it only filters
//  * the page on screen.
//  */
// export function UpcomingGroupPanel() {
//   // Hook ka naam update karo
//   const { filters, setFilters, resetFilters, hasActiveFilters } = useUpcomingGroupFilters();
//   const [search, setSearch] = useState('');

//   // API Query update karo
//   const groupsQuery = useQuery(upcomingGroupsQuery(filters));

//   return (
//     <div className="space-y-4 pt-4">
//       <div className="flex flex-wrap items-center gap-3">
//         <BookingsSearch value={search} onChange={setSearch} />
//         <PickupDateFilter value={filters.date} onChange={(date) => setFilters({ date })} />
//         <UserRegionSelect value={filters.region} onChange={(region) => setFilters({ region })} />
//         {groupsQuery.data && (
//           <div className="ml-auto">
//             <Pagination
//               page={groupsQuery.data.page}
//               totalPages={groupsQuery.data.lastPage}
//               disabled={groupsQuery.isPlaceholderData}
//               onPageChange={(page) => setFilters({ page })}
//             />
//           </div>
//         )}
//       </div>
//       <Groups
//         query={groupsQuery}
//         filters={filters}
//         search={search}
//         hasActiveFilters={hasActiveFilters}
//         onClear={() => {
//           setSearch('');
//           resetFilters();
//         }}
//       />
//     </div>
//   );
// }

// interface GroupsProps {
//   query: UseQueryResult<Paginated<BookingGroup>>;
//   filters: UpcomingGroupFilters; // <-- Type update karo
//   search: string;
//   hasActiveFilters: boolean;
//   onClear: () => void;
// }

// /** One early return per state of the request keeps each state easy to find. */
// function Groups({ query, filters, search, hasActiveFilters, onClear }: GroupsProps) {
//   // Skeleton ka naam update karo
//   if (query.isPending) return <UpcomingGroupTableSkeleton />;

//   if (query.isError) {
//     return (
//       <ErrorState
//         title="Couldn't load the upcoming groups" // <-- Text update karo
//         error={query.error}
//         onRetry={() => void query.refetch()}
//       />
//     );
//   }

//   const { items, page, perPage } = query.data;
//   const clear = (
//     <Button variant="outline" size="sm" onClick={onClear}>
//       Clear filters
//     </Button>
//   );

//   if (items.length === 0) {
//     return hasActiveFilters ? (
//       <EmptyState icon={SearchX} title="No groups match these filters" action={clear} />
//     ) : (
//       <EmptyState
//         icon={Users}
//         title="No upcoming groups" // <-- Text update karo
//         description="Groups for today and tomorrow show up here."
//       />
//     );
//   }

//   // Number the groups as the API ordered them, then apply the filters the API doesn't do yet.
//   const groups: NumberedGroup[] = items
//     .map((bookings, index) => ({ srNo: (page - 1) * perPage + index + 1, bookings }))
//     .filter(({ bookings }) => matchesRegion(bookings, filters.region) && matchesSearch(bookings, search));

//   if (groups.length === 0) {
//     return (
//       <EmptyState
//         icon={SearchX}
//         title="Nothing on this page matches"
//         description="Search and User Region look at the groups on this page. Try another page, or clear them."
//         action={clear}
//       />
//     );
//   }

//   // Table ka naam update karo
//   return <UpcomingGroupTable groups={groups} isStale={query.isPlaceholderData} />;
// }
