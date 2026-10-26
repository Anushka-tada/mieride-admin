import { useQuery } from '@tanstack/react-query';
import { Download } from 'lucide-react';
import { cn } from '@/utils/cn';
import { formatInstant } from '@/utils/date-time';
import { interacRequestsQuery } from './hooks/use-interac-e-transfer';

// 👇 Exact design matching CancelledPanel
const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-px before:bg-[#E5E5E5]";
export function InteracNewRequestsTable() {
  const { data, isLoading } = useQuery(interacRequestsQuery());
  const requests = data || [];

  if (isLoading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="relative overflow-x-auto">
      <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs">
        <colgroup>
          <col className="w-[7%]" />
          <col className="w-[16%]" />
          <col className="w-[14%]" />
          <col className="w-[15%]" />
          <col className="w-[12%]" />
          <col className="w-[16%]" />
          <col className="w-[20%]" />
        </colgroup>

        <thead>
          <tr>
            <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr.No</th>
            <th className={HEAD}>Request ID</th>
            <th className={HEAD}>User</th>
            <th className={HEAD}>Submitted</th>
            <th className={HEAD}>Amount</th>
            <th className={HEAD}>Transaction Proof</th>
            <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
          </tr>
        </thead>

        <tbody>
          {requests.map((row, i) => (
            <tr key={row.id}>
              {/* Sr No */}
              <td className={cn(CELL, 'text-center tabular-nums')}>{i + 1}.</td>

              {/* Request ID */}
              <td className={cn(CELL, 'text-center font-semibold')}>{row.request_id}</td>

              {/* User */}
              <td className={CELL}>
                <div className="flex items-center gap-2.5 justify-center">
                 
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

              {/* Transaction Proof */}
              <td className={cn(CELL, 'text-center')}>
                <button className="inline-flex h-[30px] items-center justify-center gap-2.5 rounded-[7px] border border-[#3B82F6] bg-white px-[32px] text-[12px] font-medium text-[#3B82F6] hover:bg-[#F0F6FF] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)]">
                  <Download className="size-3.5" /> View proof
                </button>
              </td>

              {/* Action */}
              <td className={cn(CELL, 'text-center')}>
                <div className="flex items-center justify-center gap-2.5">
                  <button className="h-[30px] w-[90px] rounded-[7px] border border-[#DD4132] bg-white text-[12px] font-medium text-[#DD4132] hover:bg-[#FFECEB]">
                    Reject
                  </button>
                  <button className="h-[30px] w-[90px] rounded-[7px] bg-[#00A431] text-[12px] font-medium text-white hover:bg-[#008f2a]">
                    Accept
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}