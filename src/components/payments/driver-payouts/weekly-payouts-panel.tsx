// src/components/payments/driver-payouts/weekly-payouts-panel.tsx
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, Copy, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { weeklyPayoutsQuery } from './hooks/use-driver-payouts';

const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] ";

const money = (v: number | string | undefined) => `$${Number(v ?? 0).toFixed(2)}`;

export function WeeklyPayoutsPanel() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [goTo, setGoTo] = useState('');

  const { data, isLoading } = useQuery(weeklyPayoutsQuery({ search, page }));

  const payouts = data?.data || [];
  const totalAmount = data?.total_payout_amount || '0';
  const lastPage = data?.meta?.last_page || 1;

  const handleGoTo = () => {
    const n = parseInt(goTo, 10);
    if (!Number.isNaN(n)) {
      setPage(Math.min(Math.max(n, 1), lastPage));
      setGoTo('');
    }
  };

  return (
    <div className="flex flex-col w-full h-full gap-5">
      
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-2">
        <div className="flex items-center gap-4 flex-1">
          {/* Search Input */}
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

          {/* Payout Amount Badge */}
          {data && (
            <div className="h-[35px] px-4 bg-[#F0F9C5] rounded-[7px] flex items-center justify-center text-[14px] font-normal text-[#1C1C1C] whitespace-nowrap">
              Payout Amount :&nbsp;
              <span className="font-bold">{money(totalAmount)}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Custom Pagination */}
     {data && (
  <div className="flex items-center justify-between gap-[15px] w-[233px] h-[35px] rounded-[7px] border-[0.5px] border-[#E5E5E5] bg-white px-2 overflow-visible">
    {/* Prev */}
    <button
      type="button"
      disabled={page <= 1}
      onClick={() => setPage((p) => Math.max(p - 1, 1))}
      className="flex items-center justify-center text-[#1C1C1C] disabled:opacity-30"
    >
      <ChevronLeft className="size-4" strokeWidth={2.5} />
    </button>

    <span className="h-full w-px bg-[#E5E5E5]" />

    {/* Page count */}
    <span className="text-[13px] font-semibold text-[#1C1C1C] whitespace-nowrap">
      {page} of {lastPage}
    </span>

    <span className="h-full w-px bg-[#E5E5E5]" />

    {/* Next */}
    <button
      type="button"
      disabled={page >= lastPage}
      onClick={() => setPage((p) => Math.min(p + 1, lastPage))}
      className="flex items-center justify-center text-[#1C1C1C] disabled:opacity-30"
    >
      <ChevronRight className="size-4" strokeWidth={2.5} />
    </button>

    {/* Go to page */}
    <div className="relative h-[26px] w-[70px] shrink-0 rounded-full border border-[#1C1C1C]/70 flex items-center">
      <span className="absolute -top-[5px] left-3 bg-white px-1 text-[7px] leading-none text-[#6B6B6B]">
        Go to page
      </span>
      <input
        type="number"
        min={1}
        max={lastPage}
        value={goTo}
        onChange={(e) => setGoTo(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleGoTo()}
        className="w-full h-full bg-transparent pl-3 pr-5 text-[11px] text-[#1C1C1C] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <button
        type="button"
        onClick={handleGoTo}
        className="absolute right-1 top-1/2 -translate-y-1/2 text-[#1C1C1C]"
      >
        <ChevronRight className="size-4" strokeWidth={2.5} />
      </button>
    </div>
  </div>
)}

          {/* View History */}
          <button className="h-[35px] px-2 w-[150px] rounded-[8px] bg-[#1C1C1C] text-white text-[14px] font-medium flex items-center justify-center gap-2 shadow-md hover:bg-black transition-colors">
            View history <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="relative overflow-x-auto">
        {isLoading ? (
          <div className="p-10 text-center text-[#6B6B6B]">Loading payouts...</div>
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
              {payouts.map((row, i) => (
                <tr key={row.id}>
                  <td className={cn(CELL, 'text-center tabular-nums')}>{(page - 1) * 10 + i + 1}.</td>
                  <td className={cn(CELL, 'text-center')}>{row.driverId}</td>
                  <td className={cn(CELL, 'text-center')}>{row.driverName}</td>
                  
                  <td className={cn(CELL, 'text-center')}>
                    <div className="flex flex-col items-center">
                      <span>{row.date}</span>
                      <span>{row.time}</span>
                    </div>
                  </td>
                  
                  {/* 👇 Yahan Quick Deposit wala flag logic lagaya hai */}
                  <td className={cn(CELL, 'text-center')}>
                    <div className="flex items-center justify-center gap-2">
                      {row.countryCode === '91' ? (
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
                        +{row.countryCode} {row.contact}
                      </span>
                      <button 
                        className="text-[#6B6B6B] hover:text-[#1C1C1C] ml-2"
                        onClick={() => navigator.clipboard.writeText(`+${row.countryCode}${row.contact}`)}
                      >
                       <div className='w-[20px] h-[20px] bg-[#E5E5E5] flex justify-center items-center rounded-[4px]'> <Copy className="size-3.5" /></div>
                      </button>
                    </div>
                  </td>
                  
                  <td className={cn(CELL, 'text-center')}>
                    <span className="inline-flex h-[24px] w-[80px] items-center justify-center  text-[12px] font-medium text-[#1C1C1C]">
                      {money(row.walletBalance)}
                    </span>
                  </td>
                  
                  <td className={cn(CELL, 'text-center')}>
                    <span className="inline-flex h-[22px] w-[80px] items-center justify-center rounded-[5px] bg-[#F7F7F7] px-3 text-[12px] font-medium text-[#1C1C1C]">
                      ${row.payableAmount}
                    </span>
                  </td>
                  
                  <td className={cn(CELL, 'text-center')}>
                    <div className="flex items-center justify-center gap-2.5">
                      <button className="h-[30px] w-[110px] rounded-[7px] border border-[#1C1C1C] bg-white text-[12px] font-medium text-[#1C1C1C] hover:bg-gray-50 transition-colors shadow-[2px_2px_10px_rgba(0,0,0,0.15)]">
                        Account Info.
                      </button>
                      <button className="h-[30px] w-[90px] rounded-[7px] bg-[#00A431] text-[12px] font-medium text-white hover:bg-green-700 transition-colors shadow-[2px_2px_10px_rgba(0,0,0,0.15)]">
                        Pay
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}