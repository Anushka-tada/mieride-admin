import { useQuery } from '@tanstack/react-query';
import { Download, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { formatInstant } from '@/utils/date-time';
import { interacHistoryQuery } from './hooks/use-interac-e-transfer';

// 👇 Exact design matching InteracNewRequestsTable
const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] ";

export function InteracHistoryTable() {
  const { data, isLoading } = useQuery(interacHistoryQuery());
  const history = data || [];

  if (isLoading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="flex flex-col gap-4">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-[250px]">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#6B6B6B]" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="h-[40px] w-full rounded-[8px] border border-[#E5E5E5] pl-9 pr-3 text-[12px] outline-none focus:border-[#1C1C1C]" 
          />
        </div>
        
        <select className="h-[40px] min-w-[120px] rounded-[8px] border border-[#E5E5E5] px-3 text-[12px] text-[#6B6B6B] outline-none">
          <option>Status</option>
        </select>
        <select className="h-[40px] min-w-[140px] rounded-[8px] border border-[#E5E5E5] px-3 text-[12px] text-[#6B6B6B] outline-none">
          <option>Date Range</option>
        </select>
        <select className="h-[40px] min-w-[120px] rounded-[8px] border border-[#E5E5E5] px-3 text-[12px] text-[#6B6B6B] outline-none">
          <option>Amount</option>
        </select>
        <select className="h-[40px] min-w-[140px] rounded-[8px] border border-[#E5E5E5] px-3 text-[12px] text-[#6B6B6B] outline-none">
          <option>Reviewed by</option>
        </select>

        {/* Pagination (Dummy UI) */}
        <div className="ml-auto flex items-center gap-2">
          <button className="flex size-[32px] items-center justify-center rounded-[6px] border border-[#E5E5E5] text-[#6B6B6B] hover:bg-[#F7F7F7]">
            <ChevronLeft className="size-4" />
          </button>
          <div className="flex items-center gap-2 rounded-[6px] border border-[#E5E5E5] px-3 h-[32px] text-[12px] font-medium">
            1 <span className="text-[#6B6B6B]">of 12</span>
          </div>
          <button className="flex size-[32px] items-center justify-center rounded-[6px] border border-[#E5E5E5] text-[#6B6B6B] hover:bg-[#F7F7F7]">
            <ChevronRight className="size-4" />
          </button>
        </div>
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
            {history.map((row, i) => (
              <tr key={row.id}>
                {/* Sr No */}
                <td className={cn(CELL, 'text-center tabular-nums')}>{i + 1}.</td>

                {/* Request ID */}
                <td className={cn(CELL, 'text-center font-semibold')}>{row.request_id}</td>

                {/* User */}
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

                {/* Submitted */}
                <td className={cn(CELL, 'text-center')}>{formatInstant(row.submitted_at)}</td>

                {/* Amount */}
                <td className={cn(CELL, 'text-center')}>
                  <span className="inline-flex h-[24px] w-[80px] items-center justify-center rounded-[5px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
                    ${row.amount}
                  </span>
                </td>

                {/* Reviewed On */}
                <td className={cn(CELL, 'text-center')}>{formatInstant(row.reviewed_on)}</td>

                {/* Reviewed By */}
                <td className={cn(CELL, 'text-center')}>{row.reviewed_by}</td>

                {/* Status */}
                <td className={cn(CELL, 'text-center')}>
                  {row.status === 'accepted' ? (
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
                </td>

                {/* Transaction Proof */}
                <td className={cn(CELL, 'text-center')}>
                  <button className="inline-flex h-[30px] items-center justify-center gap-2.5 rounded-[7px] border border-[#3B82F6] bg-white px-[17px] text-[12px] font-medium text-[#3B82F6] hover:bg-[#F0F6FF] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)]">
                    <Download className="size-3.5" /> View proof
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}