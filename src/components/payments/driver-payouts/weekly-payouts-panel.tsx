// // src/components/payments/driver-payouts/weekly-payouts-panel.tsx
// import { useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { Search, Copy,  ArrowRight } from 'lucide-react';
// import { cn } from '@/utils/cn';
// import { weeklyPayoutsQuery } from './hooks/use-driver-payouts';
// import { CustomPagination } from '@/components/common/ui/custom-pagination'; 


// const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
// const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] ";

// const money = (v: number | string | undefined) => `$${Number(v ?? 0).toFixed(2)}`;

// export function WeeklyPayoutsPanel() {
//   const [search, setSearch] = useState('');
//   const [page, setPage] = useState(1);

//   const { data, isLoading } = useQuery(weeklyPayoutsQuery({ search, page }));

//   const payouts = data?.data || [];
//   const totalAmount = data?.total_payout_amount || '0';
//   const lastPage = data?.meta?.last_page || 1;

 

//   return (
//     <div className="flex flex-col w-full h-full gap-5">
      
//       {/* Toolbar */}
//       <div className="flex flex-wrap items-center justify-between gap-4 mt-2">
//         <div className="flex items-center gap-4 flex-1">
//           {/* Search Input */}
//           <div className="relative w-[300px]">
//             <Search className="absolute left-2 top-1/2 size-6 -translate-y-1/2 text-[#1C1C1C]" strokeWidth={1} />
//             <input
//               type="text"
//               placeholder="Search driver, payout id, bank ac.."
//               value={search}
//               onChange={(e) => {
//                 setSearch(e.target.value);
//                 setPage(1);
//               }}
//               className="w-full h-[35px] pl-10 pr-4 rounded-full border border-[#6B6B6B] text-[12px] text-[#1C1C1C] placeholder:text-[#1C1C1C] focus:outline-none bg-white"
//             />
//           </div>

//           {/* Payout Amount Badge */}
//           {data && (
//             <div className="h-[35px] px-4 bg-[#F0F9C5] rounded-[7px] flex items-center justify-center text-[14px] font-normal text-[#1C1C1C] whitespace-nowrap">
//               Payout Amount :&nbsp;
//               <span className="font-bold">{money(totalAmount)}</span>
//             </div>
//           )}
//         </div>

//         <div className="flex items-center gap-3">
//           {/* Custom Pagination */}
//       {data && (
//             <CustomPagination
//               page={page}
//               totalPages={lastPage}
//               onPageChange={setPage}
//               disabled={isLoading}
//             />
//           )}
//           {/* View History */}
//           <button disabled className="h-[35px] px-2 w-[150px] rounded-[8px] bg-[#1C1C1C] text-white text-[14px] font-medium flex items-center justify-center gap-2 shadow-md hover:bg-black transition-colors disabled:cursor-not-allowed">
//             View history <ArrowRight className="size-4" />
//           </button>
//         </div>
//       </div>

//       {/* Table */}
//       <div className="relative overflow-x-auto">
//         {isLoading ? (
//           <div className="p-10 text-center text-[#6B6B6B]">Loading payouts...</div>
//         ) : payouts.length === 0 ? (
//           <div className="p-10 text-center text-[#6B6B6B]">No payouts found.</div>
//         ) : (
//           <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs min-w-[1100px]">
//             <colgroup>
//               <col className="w-[5%]" />
//               <col className="w-[10%]" />
//               <col className="w-[12%]" />
//               <col className="w-[12%]" />
//               <col className="w-[18%]" />
//               <col className="w-[12%]" />
//               <col className="w-[12%]" />
//               <col className="w-[19%]" />
//             </colgroup>
//             <thead>
//               <tr>
//                 <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr no.</th>
//                 <th className={HEAD}>Driver ID</th>
//                 <th className={HEAD}>Driver Name</th>
//                 <th className={HEAD}>Date & Time</th>
//                 <th className={HEAD}>Contact Number</th>
//                 <th className={HEAD}>Wallet Balance</th>
//                 <th className={HEAD}>Payable Amount</th>
//                 <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {payouts.map((row, i) => (
//                 <tr key={row.id}>
//                   <td className={cn(CELL, 'text-center tabular-nums')}>{(page - 1) * 10 + i + 1}.</td>
//                   <td className={cn(CELL, 'text-center')}>{row.driverId}</td>
//                   <td className={cn(CELL, 'text-center')}>{row.driverName}</td>
                  
//                   <td className={cn(CELL, 'text-center')}>
//                     <div className="flex flex-col items-center">
//                       <span>{row.date}</span>
//                       <span>{row.time}</span>
//                     </div>
//                   </td>
                  
//                   {/* 👇 Yahan Quick Deposit wala flag logic lagaya hai */}
//                   <td className={cn(CELL, 'text-center')}>
//                     <div className="flex items-center justify-center gap-2">
//                       {row.countryCode === '91' ? (
//                         <img
//                           src="https://cdn-icons-png.flaticon.com/128/206/206606.png"
//                           className="h-[15px]"
//                           alt="India"
//                         />
//                       ) : (
//                         <img
//                           src="https://cdn-icons-png.flaticon.com/128/5975/5975506.png"
//                           className="h-[15px]"
//                           alt="Canada"
//                         />
//                       )}
//                       <span className="font-semibold">
//                         +{row.countryCode} {row.contact}
//                       </span>
//                       <button 
//                         className="text-[#6B6B6B] hover:text-[#1C1C1C] ml-2"
//                         onClick={() => navigator.clipboard.writeText(`+${row.countryCode}${row.contact}`)}
//                       >
//                        <div className='w-[20px] h-[20px] bg-[#E5E5E5] flex justify-center items-center rounded-[4px]'> <Copy className="size-3.5" /></div>
//                       </button>
//                     </div>
//                   </td>
                  
//                   <td className={cn(CELL, 'text-center')}>
//                     <span className="inline-flex h-[24px] w-[80px] items-center justify-center  text-[12px] font-medium text-[#1C1C1C]">
//                       {money(row.walletBalance)}
//                     </span>
//                   </td>
                  
//                   <td className={cn(CELL, 'text-center')}>
//                     <span className="inline-flex h-[22px] w-[80px] items-center justify-center rounded-[5px] bg-[#F7F7F7] px-3 text-[12px] font-medium text-[#1C1C1C]">
//                       ${row.payableAmount}
//                     </span>
//                   </td>
                  
//                   <td className={cn(CELL, 'text-center')}>
//                     <div className="flex items-center justify-center gap-2.5">
//                       <button className="h-[30px] w-[110px] rounded-[7px] border border-[#1C1C1C] bg-white text-[12px] font-medium text-[#1C1C1C] hover:bg-gray-50 transition-colors shadow-[2px_2px_10px_rgba(0,0,0,0.15)]">
//                         Account Info.
//                       </button>
//                       <button className="h-[30px] w-[90px] rounded-[7px] bg-[#00A431] text-[12px] font-medium text-white hover:bg-green-700 transition-colors shadow-[2px_2px_10px_rgba(0,0,0,0.15)]">
//                         Pay
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// }
// src/components/payments/driver-payouts/weekly-payouts-panel.tsx
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, Copy, ArrowRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { weeklyPayoutsQuery } from './hooks/use-driver-payouts';
import { CustomPagination } from '@/components/common/ui/custom-pagination';
import { Skeleton } from '@/components/common/ui/skeleton'; // 👈 Import Skeleton

const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5]";

const money = (v: number | string | undefined) => `$${Number(v ?? 0).toFixed(2)}`;

const formatDateTime = (isoString: string) => {
  if (!isoString) return { date: '--', time: '--' };
  const d = new Date(isoString);
  if (isNaN(d.getTime())) return { date: '--', time: '--' };
  return {
    date: d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    time: d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  };
};

export function WeeklyPayoutsPanel() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery(weeklyPayoutsQuery({ search, page }));

  const payouts = data?.data || [];
  const totalAmount = data?.meta?.summary?.total_payout_amount || '0';
  const lastPage = data ? Math.max(1, Math.ceil(data.meta.total / data.meta.perPage)) : 1;

  return (
    <div className="flex flex-col w-full h-full gap-5">
      
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-2">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative w-[300px]">
            <Search className="absolute left-2 top-1/2 size-6 -translate-y-1/2 text-[#1C1C1C]" strokeWidth={1} />
            <input
              type="text"
              placeholder="Search driver, payout id, bank ac.."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full h-[35px] pl-10 pr-4 rounded-full border border-[#6B6B6B] text-[12px] text-[#1C1C1C] placeholder:text-[#1C1C1C] focus:outline-none bg-white"
            />
          </div>

          {data && (
            <div className="h-[35px] px-4 bg-[#F0F9C5] rounded-[7px] flex items-center justify-center text-[14px] font-normal text-[#1C1C1C] whitespace-nowrap">
              Payout Amount :&nbsp;
              <span className="font-bold">{money(totalAmount)}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          {data && (
            <CustomPagination
              page={page}
              totalPages={lastPage}
              onPageChange={setPage}
              disabled={isLoading}
            />
          )}
          <button disabled className="h-[35px] px-2 w-[150px] rounded-[8px] bg-[#1C1C1C] text-white text-[14px] font-medium flex items-center justify-center gap-2 shadow-md disabled:cursor-not-allowed">
            View history <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      {/* Table Area */}
      <div className="relative overflow-x-auto">
        {isLoading ? (
          // 👇 Yahan Skeleton Component use kiya hai
          <PayoutsTableSkeleton />
        ) : payouts.length === 0 ? (
          <div className="p-10 text-center text-[#6B6B6B]">No payouts found.</div>
        ) : (
          <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs min-w-[1100px]">
            <colgroup>
              <col className="w-[5%]" />
              <col className="w-[10%]" />
              <col className="w-[12%]" />
              <col className="w-[12%]" />
              <col className="w-[18%]" />
              <col className="w-[12%]" />
              <col className="w-[12%]" />
              <col className="w-[19%]" />
            </colgroup>
            <thead>
              <tr>
                <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr no.</th>
                <th className={HEAD}>Driver ID</th>
                <th className={HEAD}>Driver Name</th>
                <th className={HEAD}>Date & Time</th>
                <th className={HEAD}>Contact Number</th>
                <th className={HEAD}>Wallet Balance</th>
                <th className={HEAD}>Payable Amount</th>
                <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((row, i) => {
                const { date, time } = formatDateTime(row.captured_at);
                
                return (
                  <tr key={row.id}>
                    <td className={cn(CELL, 'text-center tabular-nums')}>{(page - 1) * 10 + i + 1}.</td>
                    <td className={cn(CELL, 'text-center')}>
                      {row.driver_unique_id ?? row.driver_id}
                    </td>
                    <td className={cn(CELL, 'text-center')}>{row.driver_name}</td>
                    
                    <td className={cn(CELL, 'text-center')}>
                      <div className="flex flex-col items-center">
                        <span>{date}</span>
                        <span>{time}</span>
                      </div>
                    </td>
                    
                    <td className={cn(CELL, 'text-center')}>
                      <div className="flex items-center justify-center gap-2">
                        {String(row.country_code).includes('91') ? (
                          <img
                            src="https://cdn-icons-png.flaticon.com/128/206/206606.png"
                            className="h-[15px]"
                            alt="India"
                          />
                        ) : (
                          <img
                            src="https://cdn-icons-png.flaticon.com/128/5975/5975506.png"
                            className="h-[15px]"
                            alt="Canada"
                          />
                        )}
                        <span className="font-semibold">
                          {row.country_code} {row.contact}
                        </span>
                        <button 
                          className="text-[#6B6B6B] hover:text-[#1C1C1C] ml-2"
                          onClick={() => navigator.clipboard.writeText(`${row.country_code}${row.contact}`)}
                        >
                         <div className='w-[20px] h-[20px] bg-[#E5E5E5] flex justify-center items-center rounded-[4px]'> <Copy className="size-3.5" /></div>
                        </button>
                      </div>
                    </td>
                    
                    <td className={cn(CELL, 'text-center')}>
                      <span className="inline-flex h-[24px] w-[80px] items-center justify-center text-[12px] font-medium text-[#1C1C1C]">
                        {money(row.wallet_balance)}
                      </span>
                    </td>
                    
                    <td className={cn(CELL, 'text-center')}>
                      <span className="inline-flex h-[22px] w-[80px] items-center justify-center rounded-[5px] bg-[#F7F7F7] px-3 text-[12px] font-medium text-[#1C1C1C]">
                        {money(row.payable_amount)}
                      </span>
                    </td>
                    
                    <td className={cn(CELL, 'text-center')}>
                      <div className="flex items-center justify-center gap-2.5">
                        <button 
                          disabled={!row.has_bank_account}
                          className="h-[30px] w-[110px] rounded-[7px] border border-[#1C1C1C] bg-white text-[12px] font-medium text-[#1C1C1C] hover:bg-gray-50 transition-colors shadow-[2px_2px_10px_rgba(0,0,0,0.15)] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Account Info.
                        </button>
                        <button className="h-[30px] w-[90px] rounded-[7px] bg-[#00A431] text-[12px] font-medium text-white hover:bg-green-700 transition-colors shadow-[2px_2px_10px_rgba(0,0,0,0.15)]">
                          Pay
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* ─────────────── Skeleton Component ─────────────── */
function PayoutsTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="animate-pulse relative overflow-x-auto">
      <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs min-w-[1100px]">
        <colgroup>
          <col className="w-[5%]" />
          <col className="w-[10%]" />
          <col className="w-[12%]" />
          <col className="w-[12%]" />
          <col className="w-[18%]" />
          <col className="w-[12%]" />
          <col className="w-[12%]" />
          <col className="w-[19%]" />
        </colgroup>
        <thead>
          <tr>
            <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr no.</th>
            <th className={HEAD}>Driver ID</th>
            <th className={HEAD}>Driver Name</th>
            <th className={HEAD}>Date & Time</th>
            <th className={HEAD}>Contact Number</th>
            <th className={HEAD}>Wallet Balance</th>
            <th className={HEAD}>Payable Amount</th>
            <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, i) => (
            <tr key={i}>
              <td className={cn(CELL, 'text-center')}>
                <Skeleton className="h-4 w-4 mx-auto" />
              </td>
              <td className={cn(CELL, 'text-center')}>
                <Skeleton className="h-4 w-16 mx-auto" />
              </td>
              <td className={cn(CELL, 'text-center')}>
                <Skeleton className="h-4 w-24 mx-auto" />
              </td>
              <td className={cn(CELL, 'text-center')}>
                <div className="flex flex-col items-center gap-1">
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </td>
              <td className={cn(CELL, 'text-center')}>
                <Skeleton className="h-4 w-28 mx-auto" />
              </td>
              <td className={cn(CELL, 'text-center')}>
                <Skeleton className="h-4 w-16 mx-auto" />
              </td>
              <td className={cn(CELL, 'text-center')}>
                <Skeleton className="h-[22px] w-[80px] mx-auto rounded-[5px]" />
              </td>
              <td className={cn(CELL, 'text-center')}>
                <div className="flex items-center justify-center gap-2.5">
                  <Skeleton className="h-[30px] w-[110px] rounded-[7px]" />
                  <Skeleton className="h-[30px] w-[90px] rounded-[7px]" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}