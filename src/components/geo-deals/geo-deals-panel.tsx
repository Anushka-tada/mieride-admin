// // src/components/growth/geo-deals/geo-deals-panel.tsx
// import { useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { useNavigate } from 'react-router'; 
// import { paths } from '@/config/paths';     
// import { 
//   Plus, 
//   Play, 
//   Clock 
// } from 'lucide-react';
// import { cn } from '@/utils/cn';
// import { geoDealsQuery } from './hooks/use-geo-deals';
// import type { GeoDeal } from '@/types/geo-deals.types';
// import { GEO_DEAL_STATUS_COLORS } from './config/geo-deals.config';
// import dealsBlue from '@/assets/icons/dealsBlue.svg';
// import pauseYellow from '@/assets/icons/pauseYellow.svg';

// import { Pagination } from '@/components/common/ui/pagination';
// import { SearchInput } from '@/components/common/ui/search-input';

// const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
// const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] ";

// interface FilterPillProps {
//   label: string;
//   count: number;
//   active: boolean;
//   onClick: () => void;
//   icon: React.ElementType | string;
//   color: 'blue' | 'green' | 'yellow' | 'red';
// }

// export function GeoDealsPanel() {
//   const navigate = useNavigate(); 
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filter, setFilter] = useState<'All' | 'Active' | 'Paused' | 'Expired'>('All');
//   const [page, setPage] = useState(1);

//   const { data, isLoading, isError } = useQuery(
//     geoDealsQuery({ search: searchTerm, status: filter, page })
//   );

//   const deals = data?.items || [];
//   const summary = data?.summary;

//   return (
//     <div className="flex flex-col h-full w-full ">
//       {/* Page Header */}
//       <div className="flex items-start justify-between mb-[15px]">
//         <div>
//           <h1 className="text-[20px] font-bold text-[#1C1C1C]">Geo Deals</h1>
//           <p className="text-[14px] font-medium text-[#000000]">
//             Manage address based discounts for Mie Sharing Assured rides.
//           </p>
//         </div>
        
//         <button 
//           onClick={() => navigate(paths.growthGeoDealsCreate)}
//           className="h-[35px] w-[160px] flex items-center justify-center gap-2 rounded-[7px] bg-[#1C1C1C] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#333333] transition-colors shadow-sm"
//         >
//           <Plus className="size-4" />
//           Create Deal
//         </button>
//       </div>

//       {/* Filters & Search Toolbar */}
//       <div className="flex items-center gap-3 mb-[15px]">
//         <SearchInput
//           value={searchTerm}
//           onChange={(q) => { setSearchTerm(q); setPage(1); }} 
//           placeholder="Search..."
//         />  

//         <div className="flex items-center gap-2 justify-center w-full">
//           <FilterPill label="Total Deals" count={summary?.total || 0} active={filter === 'All'} onClick={() => setFilter('All')} icon={dealsBlue} color="blue" />
//           <FilterPill label="Active" count={summary?.active || 0} active={filter === 'Active'} onClick={() => setFilter('Active')} icon={Play} color="green" />
//           <FilterPill label="Paused" count={summary?.paused || 0} active={filter === 'Paused'} onClick={() => setFilter('Paused')} icon={pauseYellow} color="yellow" />
//           <FilterPill label="Expired" count={summary?.expired || 0} active={filter === 'Expired'} onClick={() => setFilter('Expired')} icon={Clock} color="red" />
//         </div>

//         {data && (
//           <div className="ml-auto">
//             <Pagination
//               page={page}
//               totalPages={data.lastPage}
//               disabled={false}
//               onPageChange={setPage}
//             />
//           </div>
//         )}
//       </div>

//       {/* Table Container */}
//       <div className="flex-1 border-b border-[#E5E5E5] bg-white overflow-hidden flex flex-col h-full ">
//         {isLoading ? (
//           <div className="p-10 text-center text-[#6B6B6B] text-[14px]">Loading deals...</div>
//         ) : isError ? (
//           <div className="p-10 text-center text-red-500 text-[14px]">Error loading deals.</div>
//         ) : deals.length === 0 ? (
//           <EmptyState onNavigate={() => navigate(paths.growthGeoDealsCreate)} />
//         ) : (
//           <DataTable deals={deals} page={page} />
//         )}
//       </div>
//     </div>
//   );
// }

// // ---------- Sub Components ----------

// function FilterPill({ label, count, onClick, icon: Icon, color }: FilterPillProps) {
//   const colors = {
//     blue: 'bg-[#EBF1FF] text-[#3B82F6] w-[150px]',
//     green: 'bg-[#E2FFEB] text-[#00A431] w-[130px]',
//     yellow: 'bg-[#FFF1CF] text-[#AA7B0A] w-[130px] ',
//     red: 'bg-[#FFECEB] text-[#DD4132] w-[130px]',
//   };

//   return (
//     <button
//       onClick={onClick}
//       className={cn(
//         'flex justify-center items-center gap-1.5 rounded-[7px] py-1.5 text-[14px]  transition-all h-[35px]',
//           colors[color] 
//       )}
//     >
//       {typeof Icon === 'string' ? (
//         <img src={Icon} alt={label} className="size-4" />
//       ) : (
//         <Icon className={cn("size-4")} />
//       )}
//       {label}: <span className="font-bold">{count}</span>
//     </button>
//   );
// }

// function EmptyState({ onNavigate }: { onNavigate: () => void }) {
//   return (
//     <div className="flex flex-1 flex-col items-center justify-center py-20 h-full min-h-[67vh] bg-[#FFFFFF] rounded-[15px] border border-[#E5E5E5]">
//       <h2 className="text-[20px] font-bold text-[#1C1C1C] mb-5">No Geo Deals Yet</h2>
//       <p className="text-[16px] text-[#6B6B6B] font-medium mb-5">Create a location-based discount for eligible Mie Sharing Assured rides.</p>
      
//       <button 
//         onClick={onNavigate}
//         className="flex items-center justify-center gap-2 rounded-[10px] bg-[#1C1C1C] px-6 h-[50px] w-[200px] text-[16px] font-semibold text-white hover:bg-[#333333] transition-colors"
//       >
//         <Plus className="size-5" />
//         Create Deal
//       </button>
//     </div>
//   );
// }

// function DataTable({ deals, page }: { deals: GeoDeal[], page: number }) {
//   // 👇 Yahan hook initialize kiya taaki navigate kaam kare
//   const navigate = useNavigate(); 

//   return (
//     <div className="relative overflow-x-auto">
//       <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs">
//         <colgroup>
//           <col className="w-[7%]" />
//           <col className="w-[23%]" />
//           <col className="w-[18%]" />
//           <col className="w-[12%]" />
//           <col className="w-[15%]" />
//           <col className="w-[10%]" />
//           <col className="w-[15%]" />
//         </colgroup>
//         <thead>
//           <tr>
//             <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr no.</th>
//             <th className={HEAD}>Deal</th>
//             <th className={HEAD}>Locked Address</th>
//             <th className={HEAD}>Discount</th>
//             <th className={HEAD}>Active Schedule</th>
//             <th className={HEAD}>Status</th>
//             <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {deals.map((deal, index) => (
//             <tr key={deal.id}>
//               <td className={cn(CELL, 'text-center tabular-nums text-[#6B6B6B]')}>
//                 {(page - 1) * 10 + index + 1}.
//               </td>
              
//               <td className={cn(CELL, 'text-center')}>
//                 <div className="flex items-center gap-2.5">
//                   <img 
//                     src={deal.image} 
//                     alt={deal.name} 
//                     className="h-[35px] w-[50px] shrink-0 rounded-[7px] object-cover border border-[#E5E5E5]" 
//                   />
//                   <span className="font-semibold text-[14px] truncate">{deal.name}</span>
//                 </div>
//               </td>
              
//               <td className={cn(CELL, 'text-left')}>
//                 <span className="line-clamp-2">{deal.lockedAddress}</span>
//               </td>
              
//               <td className={cn(CELL, 'text-center font-semibold')}>
//                 {deal.discount}
//               </td>
              
//               <td className={cn(CELL, 'text-center')}>
//                 {deal.activeSchedule}
//               </td>
              
//               <td className={cn(CELL, 'text-center')}>
//                 <span className={cn('inline-block rounded-[5px] px-3 py-[2px] text-[12px] font-semibold w-[90px] h-[20px]', GEO_DEAL_STATUS_COLORS[deal.status])}>
//                   {deal.status}
//                 </span>
//               </td>
              
//               <td className={cn(CELL, 'text-center')}>
//                 <button
//                   onClick={() => navigate(`/growth/geo-deals/${deal.id}`)} 
//                   className="inline-flex h-[30px] items-center justify-center rounded-[7px] border border-[#1C1C1C] bg-white px-6.5 text-[12px] font-medium text-[#1C1C1C] hover:bg-[#F3F4F6] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)] transition-colors"
//                 >
//                   View details
//                 </button>
//               </td>
//             </tr>
//           ))}
          
//           {deals.length === 0 && (
//             <tr>
//               <td colSpan={7} className="p-10 text-center text-[#6B6B6B] bg-white border-t-[5px] border-t-[#F9FAF4]">
//                 No Geo Deals found for this filter.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }



// api integrated
// src/components/growth/geo-deals/geo-deals-panel.tsx
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router'; 
import { paths } from '@/config/paths';     
import { Plus, Play, Clock } from 'lucide-react';
import { cn } from '@/utils/cn';
import { geoDealsQuery } from './hooks/use-geo-deals';
import type { GeoDeal } from '@/types/geo-deals.types';
import { GEO_DEAL_STATUS_COLORS } from './config/geo-deals.config';
import dealsBlue from '@/assets/icons/dealsBlue.svg';
import pauseYellow from '@/assets/icons/pauseYellow.svg';
import { Pagination } from '@/components/common/ui/pagination';
import { SearchInput } from '@/components/common/ui/search-input';

const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] ";

interface FilterPillProps {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
  icon: React.ElementType | string;
  color: 'blue' | 'green' | 'yellow' | 'red';
}

export function GeoDealsPanel() {
  const navigate = useNavigate(); 
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'All' | 'Active' | 'Paused' | 'Expired'>('All');
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useQuery(
    geoDealsQuery({ search: searchTerm, status: filter, page })
  );

  const deals = data?.items || [];
  const summary = data?.summary;
  const lastPage = data?.meta?.last_page || 1;

  return (
    <div className="flex flex-col h-full w-full ">
      <div className="flex items-start justify-between mb-[15px]">
        <div>
          <h1 className="text-[20px] font-bold text-[#1C1C1C]">Geo Deals</h1>
          <p className="text-[14px] font-medium text-[#000000]">Manage address based discounts for Mie Sharing Assured rides.</p>
        </div>
        <button onClick={() => navigate(paths.growthGeoDealsCreate)} className="h-[35px] w-[160px] flex items-center justify-center gap-2 rounded-[7px] bg-[#1C1C1C] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#333333] transition-colors shadow-sm">
          <Plus className="size-4" /> Create Deal
        </button>
      </div>

      <div className="flex items-center gap-3 mb-[15px]">
        <SearchInput value={searchTerm} onChange={(q) => { setSearchTerm(q); setPage(1); }} placeholder="Search..." />  
        <div className="flex items-center gap-2 justify-center w-full">
          <FilterPill label="Total Deals" count={summary?.total || 0} active={filter === 'All'} onClick={() => setFilter('All')} icon={dealsBlue} color="blue" />
          <FilterPill label="Active" count={summary?.active || 0} active={filter === 'Active'} onClick={() => setFilter('Active')} icon={Play} color="green" />
          <FilterPill label="Paused" count={summary?.paused || 0} active={filter === 'Paused'} onClick={() => setFilter('Paused')} icon={pauseYellow} color="yellow" />
          <FilterPill label="Expired" count={summary?.expired || 0} active={filter === 'Expired'} onClick={() => setFilter('Expired')} icon={Clock} color="red" />
        </div>
        {data && (
          <div className="ml-auto">
            <Pagination page={page} totalPages={lastPage} disabled={false} onPageChange={setPage} />
          </div>
        )}
      </div>

      <div className="flex-1 border-b border-[#E5E5E5] bg-white overflow-hidden flex flex-col h-full ">
        {isLoading ? (
          // 👇 Yahan TableSkeleton render kiya hai
          <TableSkeleton />
        ) : isError ? (
          <div className="p-10 text-center text-red-500 text-[14px]">Error loading deals.</div>
        ) : deals.length === 0 ? (
        <EmptyState 
            onNavigate={() => navigate(paths.growthGeoDealsCreate)} 
            hasFilters={searchTerm !== '' || filter !== 'All'} 
          />
        ) : (
          <DataTable deals={deals} page={page} />
        )}
      </div>
    </div>
  );
}

// ---------- Sub Components ----------

function FilterPill({ label, count, onClick, icon: Icon, color }: FilterPillProps) {
  const colors = { blue: 'bg-[#EBF1FF] text-[#3B82F6] w-[150px]', green: 'bg-[#E2FFEB] text-[#00A431] w-[130px]', yellow: 'bg-[#FFF1CF] text-[#AA7B0A] w-[130px] ', red: 'bg-[#FFECEB] text-[#DD4132] w-[130px]' };
  return (
    <button onClick={onClick} className={cn('flex justify-center items-center gap-1.5 rounded-[7px] py-1.5 text-[14px] transition-all h-[35px]', colors[color])}>
      {typeof Icon === 'string' ? <img src={Icon} alt={label} className="size-4" /> : <Icon className={cn("size-4")} />}
      {label}: <span className="font-bold">{count}</span>
    </button>
  );
}

function EmptyState({ onNavigate, hasFilters }: { onNavigate: () => void; hasFilters: boolean }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-20 h-full min-h-[67vh] bg-[#FFFFFF] rounded-[15px] border border-[#E5E5E5]">
      
      {hasFilters ? (
        <>
          <h2 className="text-[20px] font-bold text-[#1C1C1C] mb-5">No deals found</h2>
          <p className="text-[16px] text-[#6B6B6B] font-medium mb-5">No deals match your current search or filter.</p>
        </>
      ) : (
        <>
          <h2 className="text-[20px] font-bold text-[#1C1C1C] mb-5">No Geo Deals Yet</h2>
          <p className="text-[16px] text-[#6B6B6B] font-medium mb-5">Create a location-based discount for eligible Mie Sharing Assured rides.</p>
          <button 
            onClick={onNavigate}
            className="flex items-center justify-center gap-2 rounded-[10px] bg-[#1C1C1C] px-6 h-[50px] w-[200px] text-[16px] font-semibold text-white hover:bg-[#333333] transition-colors"
          >
            <Plus className="size-5" />
            Create Deal
          </button>
        </>
      )}
    </div>
  );
}

// 👇 Naya TableSkeleton Component Add kiya
function TableSkeleton() {
  return (
    <div className="relative overflow-x-auto animate-pulse">
      <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs">
        <colgroup>
          <col className="w-[7%]" /><col className="w-[23%]" /><col className="w-[18%]" /><col className="w-[12%]" /><col className="w-[15%]" /><col className="w-[10%]" /><col className="w-[15%]" />
        </colgroup>
        <thead>
          <tr>
            <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr no.</th>
            <th className={HEAD}>Deal</th>
            <th className={HEAD}>Locked Address</th>
            <th className={HEAD}>Discount</th>
            <th className={HEAD}>Active Schedule</th>
            <th className={HEAD}>Status</th>
            <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
          </tr>
        </thead>
        <tbody>
          {[...Array(6)].map((_, i) => (
            <tr key={i}>
              <td className={cn(CELL, 'text-center')}>
                <div className="h-4 w-4 bg-gray-200 rounded mx-auto"></div>
              </td>
              <td className={cn(CELL, 'text-center')}>
                <div className="flex items-center gap-2.5">
                  <div className="h-[35px] w-[50px] shrink-0 rounded-[7px] bg-gray-200"></div>
                  <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                </div>
              </td>
              <td className={cn(CELL, 'text-left')}>
                <div className="h-4 w-full bg-gray-200 rounded"></div>
                <div className="h-4 w-2/3 bg-gray-200 rounded mt-1"></div>
              </td>
              <td className={cn(CELL, 'text-center')}>
                <div className="h-4 w-12 bg-gray-200 rounded mx-auto"></div>
              </td>
              <td className={cn(CELL, 'text-center')}>
                <div className="h-4 w-24 bg-gray-200 rounded mx-auto"></div>
              </td>
              <td className={cn(CELL, 'text-center')}>
                <div className="h-[20px] w-[90px] bg-gray-200 rounded-[5px] mx-auto"></div>
              </td>
              <td className={cn(CELL, 'text-center')}>
                <div className="h-[30px] w-[100px] bg-gray-200 rounded-[7px] mx-auto"></div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DataTable({ deals, page }: { deals: GeoDeal[], page: number }) {
  const navigate = useNavigate(); 
  return (
    <div className="relative overflow-x-auto">
      <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs">
        <colgroup>
          <col className="w-[7%]" /><col className="w-[23%]" /><col className="w-[18%]" /><col className="w-[12%]" /><col className="w-[15%]" /><col className="w-[10%]" /><col className="w-[15%]" />
        </colgroup>
        <thead>
          <tr>
            <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr no.</th>
            <th className={HEAD}>Deal</th>
            <th className={HEAD}>Locked Address</th>
            <th className={HEAD}>Discount</th>
            <th className={HEAD}>Active Schedule</th>
            <th className={HEAD}>Status</th>
            <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
          </tr>
        </thead>
        <tbody>
          {deals.map((deal, index) => (
            <tr key={deal.id}>
              <td className={cn(CELL, 'text-center tabular-nums text-[#6B6B6B]')}>{(page - 1) * 10 + index + 1}.</td>
              <td className={cn(CELL, 'text-center')}>
                <div className="flex items-center gap-2.5">
                  {deal.image && <img src={deal.image} alt={deal.title} className="h-[35px] w-[50px] shrink-0 rounded-[7px] object-cover border border-[#E5E5E5]" />}
                  <span className="font-semibold text-[14px] truncate">{deal.title}</span>
                </div>
              </td>
              <td className={cn(CELL, 'text-left')}><span className="line-clamp-2">{deal.location}</span></td>
              <td className={cn(CELL, 'text-center font-semibold')}>
                {Number(deal.discount_percent)}%
              </td>
              <td className={cn(CELL, 'text-center')}>
                {deal.schedule_label || deal.days_of_week.join(' & ')}
              </td>
              <td className={cn(CELL, 'text-center')}>
                <span className={cn('inline-block rounded-[5px] px-3 py-[2px] text-[12px] font-semibold w-[90px] h-[20px] capitalize', GEO_DEAL_STATUS_COLORS[deal.status])}>{deal.status}</span>
              </td>
              <td className={cn(CELL, 'text-center')}>
                <button onClick={() => navigate(`/growth/geo-deals/${deal.id}`)} className="inline-flex h-[30px] items-center justify-center rounded-[7px] border border-[#1C1C1C] bg-white px-6.5 text-[12px] font-medium text-[#1C1C1C] hover:bg-[#F3F4F6] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)] transition-colors">
                  View details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}