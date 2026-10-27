// import { useQuery } from '@tanstack/react-query';
// import { ListFilter, Copy } from 'lucide-react';
// import { cn } from '@/utils/cn';
// import { quickDepositsQuery } from './hooks/use-quick-deposit';

// // 👇 Common UI Components import karein
// import { Button } from '@/components/common/ui/button';
// import { Pagination } from '@/components/common/ui/pagination';
// import { SearchInput } from '@/components/common/ui/search-input';

// // Standard Table Styling (matching Interac/Enroute)
// const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
// const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] ";

// export function QuickDepositPanel() {
//   const { data, isLoading } = useQuery(quickDepositsQuery());
//   const deposits = data || [];

//   // Dummy filters for UI consistency
//   const filters = { q: '', page: 1 };

//   if (isLoading) return <div className="p-10 text-center">Loading...</div>;

//   return (
//     <div className="flex flex-col gap-5">
//       {/* Header & Summary Cards */}
//       <div className="flex items-start justify-between">
//         <div>
//           <h2 className="text-[20px] font-bold text-[#1C1C1C]">Quick Deposit</h2>
//           <p className="text-[14px] font-medium text-[#000000] ">
//             Easily add funds to your MIE Wallet with fast and secure deposit options.
//           </p>
//         </div>
        
//         <div className="flex items-center gap-3">
//           <div className="flex h-[35px] items-center justify-center rounded-[7px] bg-[#F0F9C5] px-8 text-[14px]  text-[#1C1C1C]">
//             Total : <span className='font-bold'>$560.00</span>
//           </div>
//           <div className="flex h-[35px] items-center justify-center rounded-[7px] bg-[#F0F9C5] px-8 text-[14px] font-semibold text-[#1C1C1C]">
//             Today : <span className='font-bold' >$15.00</span>
//           </div>
//           <div className="flex h-[35px] items-center justify-center rounded-[7px] bg-[#F0F9C5] px-8 text-[14px] font-semibold text-[#1C1C1C]">
//             Last month : <span className='font-bold'>$80.00</span>
//           </div>
//         </div>
//       </div>

//       {/* 👇 Filters Area (Exactly like Enroute Panel) */}
//       <div className="flex flex-wrap items-center gap-3">
//         <SearchInput
//           value={filters.q}
//           onChange={(q) => console.log('Search:', q)} // Add actual search logic later
//           placeholder="Search..."
//         />
        
//         <Button
//           size="icon"
//           className="relative size-[35px] bg-chrome hover:bg-chrome/85"
//         >
//           <ListFilter aria-hidden />
//         </Button>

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
//         <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs min-w-[1000px]">
//           <colgroup>
//             <col className="w-[5%]" />
//             <col className="w-[10%]" />
//             <col className="w-[10%]" />
//             <col className="w-[12%]" />
//             <col className="w-[15%]" />
//             <col className="w-[10%]" />
//             <col className="w-[12%]" />
//             <col className="w-[16%]" />
//             <col className="w-[10%]" />
//           </colgroup>
//           <thead>
//             <tr>
//               <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr.No</th>
//               <th className={HEAD}>User ID</th>
//               <th className={HEAD}>Username</th>
//               <th className={HEAD}>Date & Time</th>
//               <th className={HEAD}>Contact number</th>
//               <th className={HEAD}>Total Amount</th>
//               <th className={HEAD}>Payment method</th>
//               <th className={HEAD}>Transaction ID</th>
//               <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {deposits.map((row, i) => (
//               <tr key={row.id}>
//                 <td className={cn(CELL, 'text-center tabular-nums')}>{i + 1}.</td>
//                 <td className={cn(CELL, 'text-center')}>{row.user_id}</td>
//                 <td className={cn(CELL, 'text-center')}>{row.user_name}</td>
//                 <td className={cn(CELL, 'text-center')}>
//                   <div className="flex flex-col items-center">
//                     <span>{new Date(row.date_time).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
//                     <span>{new Date(row.date_time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
//                   </div>
//                 </td>
//                 <td className={cn(CELL, 'text-center')}>
//                   <div className="flex items-center justify-center gap-2">
//                     <span className="text-[16px]">🇨🇦</span> 
//                     <span className="font-semibold">{row.contact_number}</span>
//                     <button className="text-[#6B6B6B] hover:text-[#1C1C1C] ml-3">
//                       <Copy className="size-3.5" />
//                     </button>
//                   </div>
//                 </td>
//                 <td className={cn(CELL, 'text-center')}>
//                   <span className="inline-flex h-[24px] w-[80px] items-center justify-center rounded-[5px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
//                     ${row.amount}
//                   </span>
//                 </td>
//                 <td className={cn(CELL, 'text-center')}>
//                   <span className="inline-flex h-[24px] min-w-[100px] items-center justify-center rounded-[5px] bg-[#333333] px-3 text-[12px] font-medium text-white">
//                     {row.payment_method}
//                   </span>
//                 </td>
//                 <td className={cn(CELL, 'text-center')}>{row.transaction_id}</td>
//                 <td className={cn(CELL, 'text-center')}>
//                   {row.status === 'accepted' ? (
//                     <span className="inline-block bg-[#E2FFEB] text-[#00A431] rounded-[5px] py-1 px-5 text-[12px] font-medium">
//                       Accepted
//                     </span>
//                   ) : (
//                     <span className="inline-block bg-[#FFECEB] text-[#DD4132] rounded-[5px] py-1 px-5 text-[12px] font-medium">
//                       Rejected
//                     </span>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// api integrated
import { useQuery } from '@tanstack/react-query';
import { ListFilter, Copy } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/utils/cn';
import { quickDepositsQuery } from './hooks/use-quick-deposit';

import { Button } from '@/components/common/ui/button';
import { Pagination } from '@/components/common/ui/pagination';
import { SearchInput } from '@/components/common/ui/search-input';

const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] ";

export function QuickDepositPanel() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery(quickDepositsQuery({ page, q: search, status: '' }));
  
  const deposits = data?.items || [];
  const totals = data?.totals || { total: '0.00', today: '0.00', monthly: '0.00' };

  if (isLoading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="flex flex-col gap-5">
      {/* Header & Summary Cards */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex-1">
          <h2 className="text-[20px] font-bold text-[#1C1C1C] whitespace-nowrap">Quick Deposit</h2>
          <p className="text-[14px] font-medium text-[#000000] mt-1">
            Easily add funds to your MIE Wallet with fast and secure deposit options.
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="whitespace-nowrap flex h-[35px] items-center justify-center rounded-[7px] bg-[#F0F9C5] px-6 text-[14px] text-[#1C1C1C]">
            Total : <span className='font-bold ml-1'>${totals.total}</span>
          </div>
          <div className="whitespace-nowrap flex h-[35px] items-center justify-center rounded-[7px] bg-[#F0F9C5] px-6 text-[14px] font-semibold text-[#1C1C1C]">
            Today : <span className='font-bold ml-1'>${totals.today}</span>
          </div>
          <div className="whitespace-nowrap flex h-[35px] items-center justify-center rounded-[7px] bg-[#F0F9C5] px-6 text-[14px] font-semibold text-[#1C1C1C]">
            Last month : <span className='font-bold ml-1'>${totals.monthly}</span>
          </div>
        </div>
      </div>

      {/* Filters Area */}
      <div className="flex flex-wrap items-center gap-3 mt-2">
        <SearchInput
          value={search}
          onChange={(q) => {
            setSearch(q);
            setPage(1);
          }}
          placeholder="Search..."
        />
        
        <Button
          size="icon"
          className="relative size-[35px] bg-chrome hover:bg-chrome/85"
        >
          <ListFilter aria-hidden />
        </Button>

        {data && (
          <div className="ml-auto">
            {/* 👇 FIX: page={data.page} ki jagah page={page} kiya */}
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
        <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs min-w-[1000px]">
          <colgroup>
            <col className="w-[5%]" />
            <col className="w-[10%]" />
            <col className="w-[10%]" />
            <col className="w-[12%]" />
            <col className="w-[15%]" />
            <col className="w-[10%]" />
            <col className="w-[12%]" />
            <col className="w-[16%]" />
            <col className="w-[10%]" />
          </colgroup>
          <thead>
            <tr>
              <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr.No</th>
              <th className={HEAD}>User ID</th>
              <th className={HEAD}>Username</th>
              <th className={HEAD}>Date & Time</th>
              <th className={HEAD}>Contact number</th>
              <th className={HEAD}>Total Amount</th>
              <th className={HEAD}>Payment method</th>
              <th className={HEAD}>Transaction ID</th>
              <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
            </tr>
          </thead>
          <tbody>
            {deposits.map((row, i) => (
              <tr key={row.id}>
                <td className={cn(CELL, 'text-center tabular-nums')}>{(page - 1) * 10 + i + 1}.</td>
                <td className={cn(CELL, 'text-center')}>{row.user_id}</td>
                <td className={cn(CELL, 'text-center')}>{row.user_name}</td>
                <td className={cn(CELL, 'text-center')}>
                  <div className="flex flex-col items-center">
                    <span>{new Date(row.date_time).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                    <span>{new Date(row.date_time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </td>
                
                <td className={cn(CELL, 'text-center')}>
                  {row.country_code && row.contact ? (
                    <div className="flex items-center justify-center gap-2">
                      {row.country_code === '91' ? (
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
                        +{row.country_code} {row.contact.substring(0, 5)} {row.contact.substring(5, 10)}
                      </span>
                      <button 
                        className="text-[#6B6B6B] hover:text-[#1C1C1C] ml-3"
                        onClick={() => navigator.clipboard.writeText(`+${row.country_code}${row.contact}`)}
                      >
                        <Copy className="size-3.5" />
                      </button>
                    </div>
                  ) : (
                    <span className="text-[#6B6B6B]">--</span>
                  )}
                </td>

                <td className={cn(CELL, 'text-center')}>
                  <span className="inline-flex h-[24px] w-[80px] items-center justify-center rounded-[5px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
                    ${row.amount}
                  </span>
                </td>
                <td className={cn(CELL, 'text-center')}>
                  <span className="inline-flex h-[24px] min-w-[100px] items-center justify-center rounded-[5px] bg-[#333333] px-3 text-[12px] font-medium text-white">
                    {row.payment_method}
                  </span>
                </td>
                <td className={cn(CELL, 'text-center')}>{row.transaction_id}</td>
                <td className={cn(CELL, 'text-center')}>
                  {row.status === 'accepted' ? (
                    <span className="inline-block bg-[#E2FFEB] text-[#00A431] rounded-[5px] py-1 px-5 text-[12px] font-medium">
                      Accepted
                    </span>
                  ) : row.status === 'rejected' ? (
                    <span className="inline-block bg-[#FFECEB] text-[#DD4132] rounded-[5px] py-1 px-5 text-[12px] font-medium">
                      Rejected
                    </span>
                  ) : (
                    <span className="inline-block bg-[#FFF1CF] text-[#B45309] rounded-[5px] py-1 px-5 text-[12px] font-medium">
                      Pending
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}