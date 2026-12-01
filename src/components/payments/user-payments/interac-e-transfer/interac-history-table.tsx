// import { useQuery } from '@tanstack/react-query';
// import { Download } from 'lucide-react';
// import { useState } from 'react'; // 👈 Import kiya
// import { cn } from '@/utils/cn';
// import { formatInstant } from '@/utils/date-time';
// import { interacHistoryQuery } from './hooks/use-interac-e-transfer';
// import { InteracProofDialog } from './interac-proof-dialog'; // 👈 Import kiya

// // 👇 Aapke project ke common components import karein
// // import { } from '@/components/common/ui/button'; // (Isme kuch import nahi tha, toh hata diya)
// import { Pagination } from '@/components/common/ui/pagination';
// import { SearchInput } from '@/components/common/ui/search-input';

// // Aapke table ka exact same design
// const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
// const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] ";

// export function InteracHistoryTable() {
//   const { data, isLoading } = useQuery(interacHistoryQuery());
//   const history = data || [];

//   // 👈 State for Dialog
//   const [proofUrl, setProofUrl] = useState<string | null>(null);

//   // Local state (mock for now, as backend doesn't support filtering yet)
//   const filters = { q: '', page: 1 };

//   if (isLoading) return <div className="p-10 text-center">Loading...</div>;

//   return (
//     <div className="flex flex-col gap-4">
//       {/* Filters Area — Exactly like Enroute Panel */}
//       <div className="flex flex-wrap items-center gap-3">
//         <SearchInput
//           value={filters.q}
//           onChange={(q) => console.log('Search:', q)} 
//           placeholder="Search..."
//         />  

//         {/* Dropdowns (Status, Date, etc.) */}
//         <select className="h-[35px] min-w-[130px] rounded-[7px] border border-[#E5E5E5] border-[0.5px] bg-white px-3 text-[12px] text-[#6B6B6B] outline-none">
//           <option>Status</option>
//         </select>
//         <select className="h-[35px] min-w-[200px] rounded-[7px] border border-[#E5E5E5] border-[0.5px] bg-white px-3 text-[12px] text-[#6B6B6B] outline-none">
//           <option>Date Range</option>
//         </select>
//         <select className="h-[35px] min-w-[130px] rounded-[7px] border border-[#E5E5E5] border-[0.5px] bg-white px-3 text-[12px] text-[#6B6B6B] outline-none">
//           <option>Amount</option>
//         </select>
//         <select className="h-[35px] min-w-[150px] rounded-[7px] border border-[#E5E5E5] border-[0.5px] bg-white px-3 text-[12px] text-[#6B6B6B] outline-none">
//           <option>Reviewed by</option>
//         </select>

//         {/* Pagination Component */}
//         <div className="ml-auto">
//           <Pagination
//             page={filters.page || 1}
//             totalPages={12} // Mocked total pages
//             disabled={false}
//             onPageChange={(page) => console.log('Page:', page)}
//           />
//         </div>
//       </div>

//       {/* Table */}
//       <div className="relative overflow-x-auto">
//         <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs">
//           <colgroup>
//             <col className="w-[5%]" />
//             <col className="w-[10%]" />
//             <col className="w-[15%]" />
//             <col className="w-[12%]" />
//             <col className="w-[10%]" />
//             <col className="w-[12%]" />
//             <col className="w-[12%]" />
//             <col className="w-[12%]" />
//             <col className="w-[12%]" />
//           </colgroup>
//           <thead>
//             <tr>
//               <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr.No</th>
//               <th className={HEAD}>Request ID</th>
//               <th className={HEAD}>User</th>
//               <th className={HEAD}>Submitted</th>
//               <th className={HEAD}>Amount</th>
//               <th className={HEAD}>Reviewed On</th>
//               <th className={HEAD}>Reviewed By</th>
//               <th className={HEAD}>Status</th>
//               <th className={cn(HEAD, 'rounded-r-[10px]')}>Transaction Proof</th>
//             </tr>
//           </thead>
//           <tbody>
//             {history.map((row, i) => (
//               <tr key={row.id}>
//                 <td className={cn(CELL, 'text-center tabular-nums')}>{i + 1}.</td>
//                 <td className={cn(CELL, 'text-center font-semibold')}>{row.request_id}</td>
//                 <td className={CELL}>
//                   <div className="flex items-center justify-center">
//                     <div className="min-w-0 text-center">
//                       <p className="truncate text-[12px] font-bold text-[#1C1C1C]">
//                         {row.user_name}
//                       </p>
//                       <p className="truncate text-[12px] font-medium text-[#6B6B6B]">
//                         {row.user_unique_id}
//                       </p>
//                     </div>
//                   </div>
//                 </td>
//                 <td className={cn(CELL, 'text-center')}>{formatInstant(row.submitted_at)}</td>
//                 <td className={cn(CELL, 'text-center')}>
//                   <span className="inline-flex h-[24px] w-[80px] items-center justify-center rounded-[5px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
//                     ${row.amount}
//                   </span>
//                 </td>
//                 <td className={cn(CELL, 'text-center')}>{formatInstant(row.reviewed_on)}</td>
//                 <td className={cn(CELL, 'text-center')}>{row.reviewed_by}</td>
//                 <td className={cn(CELL, 'text-center')}>
//                   {row.status === 'accepted' ? (
//                     <span className="inline-block bg-[#E2FFEB] text-[#00A431] rounded-[5px] py-1 px-[17px] text-[12px] font-medium">
//                       Accepted
//                     </span>
//                   ) : (
//                     <div className="flex flex-col items-center">
//                       <span className="inline-block bg-[#FFECEB] text-[#DD4132] rounded-[5px] px-[17px] py-1 text-[12px] font-medium">
//                         Rejected
//                       </span>
//                       <span className="text-[12px] text-[#6B6B6B] mt-0.5 font-light ">{row.reject_reason}</span>
//                     </div>
//                   )}
//                 </td>
//                 <td className={cn(CELL, 'text-center')}>
//                   {/* 👇 onClick add kiya */}
//                   <button 
//                     onClick={() => setProofUrl(row.proof_url)}
//                     className="inline-flex h-[30px] items-center justify-center gap-2.5 rounded-[7px] border border-[#3B82F6] bg-white px-[17px] text-[12px] font-medium text-[#3B82F6] hover:bg-[#F0F6FF] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)]"
//                   >
//                     <Download className="size-3.5" /> View proof
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* 👇 Dialog component render kiya */}
//       <InteracProofDialog 
//         open={proofUrl !== null} 
//         onOpenChange={(open) => !open && setProofUrl(null)} 
//         proofUrl={proofUrl} 
//       />
//     </div>
//   );
// }

// api integrated
import { useQuery } from '@tanstack/react-query';
import { Download } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/utils/cn';
import { formatInstant } from '@/utils/date-time';
import { interacRequestsQuery } from './hooks/use-interac-e-transfer';
import { InteracProofDialog } from './interac-proof-dialog';

import { Pagination } from '@/components/common/ui/pagination';
import { SearchInput } from '@/components/common/ui/search-input';

const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] ";

export function InteracHistoryTable() {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<'all' | 'approved' | 'rejected'>('all');
  const [search, setSearch] = useState('');
  const [dateRange, setDateRange] = useState<string>('all');

  // 👇 Date filter logic
  const getDateParams = (range: string) => {
    if (range === 'all') return { dateFrom: undefined, dateTo: undefined };
    const today = new Date();
    const formatDate = (date: Date) => date.toISOString().split('T')[0];

    if (range === 'today') {
      const d = formatDate(today);
      return { dateFrom: d, dateTo: d };
    }
    if (range === 'last_7_days') {
      const past = new Date();
      past.setDate(today.getDate() - 7);
      return { dateFrom: formatDate(past), dateTo: formatDate(today) };
    }
    if (range === 'last_30_days') {
      const past = new Date();
      past.setDate(today.getDate() - 30);
      return { dateFrom: formatDate(past), dateTo: formatDate(today) };
    }
    if (range === 'this_month') {
      const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
      return { dateFrom: formatDate(firstDay), dateTo: formatDate(today) };
    }
    return { dateFrom: undefined, dateTo: undefined };
  };

  const { dateFrom, dateTo } = getDateParams(dateRange);

  // 👇 FIX: Object pass kiya hook me
  const { data, isLoading } = useQuery(
    interacRequestsQuery({
     state: statusFilter === 'approved' ? 'succeeded' : statusFilter,
      page,
      search,
      dateFrom,
      dateTo
    })
  );
  
  const history = data?.items || [];
  const [proofUrl, setProofUrl] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 animate-pulse">
        <div className="flex flex-wrap items-center gap-3">
          <div className="h-[40px] w-[280px] rounded-[8px] bg-gray-200"></div>
          <div className="h-[40px] w-[40px] rounded-[8px] bg-gray-200"></div>
          <div className="ml-auto h-[40px] w-[120px] rounded-[8px] bg-gray-200"></div>
        </div>
        <div className="w-full">
          <div className="mb-2.5 h-[40px] w-full rounded-[10px] bg-[#E5E5E5]"></div>
          <div className="flex flex-col gap-[5px]">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="grid grid-cols-[5%_10%_15%_12%_10%_12%_12%_12%_12%] items-center gap-4 border-b border-[#F2F2F2] px-3 py-[10px] bg-white">
                <div className="h-4 w-full rounded bg-gray-200"></div>
                <div className="h-4 w-3/4 rounded bg-gray-200 mx-auto"></div>
                <div className="h-4 w-3/4 rounded bg-gray-200 mx-auto"></div>
                <div className="h-4 w-full rounded bg-gray-200 mx-auto"></div>
                <div className="h-6 w-[80px] rounded-[5px] bg-gray-200 mx-auto"></div>
                <div className="h-4 w-full rounded bg-gray-200 mx-auto"></div>
                <div className="h-4 w-3/4 rounded bg-gray-200 mx-auto"></div>
                <div className="h-6 w-[80px] rounded-[5px] bg-gray-200 mx-auto"></div>
                <div className="h-8 w-[120px] rounded-[7px] bg-gray-200 mx-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Filters Area */}
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={search}
          onChange={(q) => { setSearch(q); setPage(1); }} 
          placeholder="Search..."
        />  

        <select 
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as 'all' | 'approved' | 'rejected');
            setPage(1);
          }}
          className="h-[35px] min-w-[130px] rounded-[7px] border border-[#E5E5E5] border-[0.5px] bg-white px-3 text-[12px] text-[#6B6B6B] outline-none"
        >
          <option value="all">All Status</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>

        <select 
          value={dateRange}
          onChange={(e) => {
            setDateRange(e.target.value);
            setPage(1);
          }}
          className="h-[35px] min-w-[200px] rounded-[7px] border border-[#E5E5E5] border-[0.5px] bg-white px-3 text-[12px] text-[#6B6B6B] outline-none"
        >
          <option value="all">Date Range (All)</option>
          <option value="today">Today</option>
          <option value="last_7_days">Last 7 Days</option>
          <option value="last_30_days">Last 30 Days</option>
          <option value="this_month">This Month</option>
        </select>

        <select className="h-[35px] min-w-[130px] rounded-[7px] border border-[#E5E5E5] border-[0.5px] bg-white px-3 text-[12px] text-[#6B6B6B] outline-none">
          <option>Amount</option>
        </select>
        <select className="h-[35px] min-w-[150px] rounded-[7px] border border-[#E5E5E5] border-[0.5px] bg-white px-3 text-[12px] text-[#6B6B6B] outline-none">
          <option>Reviewed by</option>
        </select>

        {data && (
          <div className="ml-auto">
            <Pagination
              page={page}
              totalPages={data.lastPage}
              disabled={false}
              onPageChange={setPage}
            />
          </div>
        )}
      </div>

      {/* Table */}
      <div className="relative overflow-x-auto">
        <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs">
          <colgroup>
            <col className="w-[5%]" />
            <col className="w-[10%]" />
            <col className="w-[15%]" />
            <col className="w-[12%]" />
            <col className="w-[10%]" />
            <col className="w-[12%]" />
            <col className="w-[12%]" />
            <col className="w-[12%]" />
            <col className="w-[12%]" />
          </colgroup>
          <thead>
            <tr>
              <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr.No</th>
              <th className={HEAD}>Request ID</th>
              <th className={HEAD}>User</th>
              <th className={HEAD}>Submitted</th>
              <th className={HEAD}>Amount</th>
              <th className={HEAD}>Reviewed On</th>
              <th className={HEAD}>Reviewed By</th>
              <th className={HEAD}>Status</th>
              <th className={cn(HEAD, 'rounded-r-[10px]')}>Transaction Proof</th>
            </tr>
          </thead>
          <tbody>
            {history.map((row, i) => {
                  const currentStatus = row.status;

             return(
               <tr key={row.id}>
                <td className={cn(CELL, 'text-center tabular-nums')}>{(page - 1) * 10 + i + 1}.</td>
                <td className={cn(CELL, 'text-center font-semibold')}>{row.request_id}</td>
                <td className={CELL}>
                  <div className="flex items-center justify-center">
                    <div className="min-w-0 text-center">
                      <p className="truncate text-[12px] font-bold text-[#1C1C1C]">
                        {row.user_name}
                      </p>
                      <p className="truncate text-[12px] font-medium text-[#6B6B6B]">
                        {row.user_unique_id}
                      </p>
                    </div>
                  </div>
                </td>
                <td className={cn(CELL, 'text-center')}>{formatInstant(row.submitted_at)}</td>
                <td className={cn(CELL, 'text-center')}>
                  <span className="inline-flex h-[24px] w-[80px] items-center justify-center rounded-[5px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
                    ${row.amount}
                  </span>
                </td>
                <td className={cn(CELL, 'text-center')}>{formatInstant(row.reviewed_at)}</td>
                <td className={cn(CELL, 'text-center')}>{row.reviewed_by}</td>
                {/* <td className={cn(CELL, 'text-center')}>
                  {row.status === 'approved' ? (
                    <span className="inline-block bg-[#E2FFEB] text-[#00A431] rounded-[5px] py-1 px-[17px] text-[12px] font-medium">
                      Accepted
                    </span>
                  ) : (
                    <div className="flex flex-col items-center">
                      <span className="inline-block bg-[#FFECEB] text-[#DD4132] rounded-[5px] px-[17px] py-1 text-[12px] font-medium">
                        Rejected
                      </span>
                      <span className="text-[12px] text-[#6B6B6B] mt-0.5 font-light ">{row.reject_reason}</span>
                    </div>
                  )}
                </td> */}
                 <td className={cn(CELL, 'text-center')}>
                    {(currentStatus === 'approved' || currentStatus === 'succeeded') ? (
                      <span className="inline-block bg-[#E2FFEB] text-[#00A431] rounded-[5px] py-1 px-[17px] text-[12px] font-medium">
                        {/* {currentStatus === 'succeeded' ? 'Succeeded' : 'Accepted'} */}
                        Approved
                      </span>
                    ) : (currentStatus === 'rejected' || currentStatus === 'failed') ? (
                      <div className="flex flex-col items-center">
                        <span className="inline-block bg-[#FFECEB] text-[#DD4132] rounded-[5px] px-[17px] py-1 text-[12px] font-medium">
                          Rejected
                        </span>
                       {row.reject_reason && (
  <span
    title={row.reject_reason}
    className="block max-w-[180px] truncate text-[12px] text-[#6B6B6B] mt-0.5 font-light"
  >
    {row.reject_reason}
  </span>
)}
                      </div>
                    ) : (
                      <span className="inline-block bg-gray-100 text-gray-600 rounded-[5px] py-1 px-[17px] text-[12px] font-medium capitalize">
                        {currentStatus || 'Unknown'}
                      </span>
                    )}
                  </td>
                <td className={cn(CELL, 'text-center')}>
                  <button 
                    onClick={() => setProofUrl(row.proof_url)}
                    className="inline-flex h-[30px] items-center justify-center gap-2.5 rounded-[7px] border border-[#3B82F6] bg-white px-[17px] text-[12px] font-medium text-[#3B82F6] hover:bg-[#F0F6FF] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)]"
                  >
                    <Download className="size-3.5" /> View proof
                  </button>
                </td>
              </tr>
             )
})}
             {history.length === 0 && (
              <tr>
                <td colSpan={9} className="p-10 text-center text-[#6B6B6B]">No history found for this status.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <InteracProofDialog 
        open={proofUrl !== null} 
        onOpenChange={(open) => !open && setProofUrl(null)} 
        proofUrl={proofUrl} 
      />
    </div>
  );
}