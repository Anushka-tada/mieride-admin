// src/components/out-of-area/out-of-area-panel.tsx
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { cn } from '@/utils/cn';
import { Pagination } from '@/components/common/ui/pagination';
import { outOfAreaQuery } from './hooks/use-out-of-area';

const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] ";

export function OutOfAreaPanel() {
  const [page, setPage] = useState(1);
  const [selectedRoute, setSelectedRoute] = useState<string | undefined>(undefined);

  const { data, isLoading } = useQuery(outOfAreaQuery({ page, route: selectedRoute }));

  return (
    <div className="flex flex-col gap-4 w-full h-full">
      
      {/* Top Summary Cards */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 no-scrollbar">
        {data?.summary.map((item, idx) => (
          <button
            key={idx}
            onClick={() => {
              setSelectedRoute(item.route === selectedRoute ? undefined : item.route);
              setPage(1);
            }}
            className={cn(
              "flex flex-col items-start min-w-[200px] w-full px-4 py-[9px] rounded-[10px] border transition-colors",
              selectedRoute === item.route 
                ? "bg-[#D0FF13] border-[#D0FF13]" 
                : "bg-[#F0F9C5] border-[#D0FF13] hover:bg-[#e8f5b8]"
            )}
          >
            <span className="text-[14px] font-bold text-[#1C1C1C]">{item.route}</span>
            <span className="text-[12px] text-[#1C1C1C] mt-0.5">{item.count} Requests</span>
          </button>
        ))}
      </div>

      {/* Table Area */}
      <div className="flex-1 bg-white rounded-[10px]  overflow-hidden flex flex-col">
        <div className="flex-1 overflow-x-auto">
          {isLoading ? (
            <div className="p-10 text-center text-[#6B6B6B]">Loading...</div>
          ) : data?.items.length === 0 ? (
            <div className="p-10 text-center text-[#6B6B6B]">No out of area requests found.</div>
          ) : (
            <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs min-w-[1000px]">
              <colgroup>
                <col className="w-[5%]" />
                <col className="w-[12%]" />
                <col className="w-[12%]" />
                <col className="w-[12%]" />
                <col className="w-[12%]" />
                <col className="w-[14%]" />
                <col className="w-[12%]" />
                <col className="w-[10%]" />
                <col className="w-[11%]" />
              </colgroup>
              <thead>
                <tr>
                  <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr.No</th>
                  <th className={HEAD}>User ID & Name</th>
                  <th className={HEAD}>Source</th>
                  <th className={HEAD}>Destination</th>
                  <th className={HEAD}>Phone Number</th>
                  <th className={HEAD}>Requested Route</th>
                  <th className={HEAD}>Travel Preferences</th>
                  <th className={HEAD}>Ride option</th>
                  <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
                </tr>
              </thead>
              <tbody>
                {data?.items.map((row, i) => (
                  <tr key={row.id}>
                    <td className={cn(CELL, 'text-center tabular-nums')}>{(page - 1) * 10 + i + 1}.</td>
                    
                    <td className={cn(CELL, 'text-center')}>
                      <p className="text-[12px] font-medium text-[#1C1C1C]">{row.userName}</p>
                      <p className="text-[10px] font-medium text-[#1C1C1C]">ID: {row.userId}</p>
                    </td>
                    
                 <td className={cn(CELL, ' text-[12px] font-medium text-[#1C1C1C]')}>
  {row.source}
</td>

<td className={cn(CELL, ' text-[12px] font-medium text-[#1C1C1C]')}>
  {row.destination}
</td>
                    
                    <td className={cn(CELL, 'text-center')}>
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-[16px]">🇨🇦</span>
                        <span className="font-medium text-[12px]">{row.phone}</span>
                      </div>
                    </td>
                    
                    <td className={cn(CELL, 'text-center text-[12px] font-medium')}>{row.requestedRoute || '--'}</td>
                    <td className={cn(CELL, 'text-center text-[12px] font-medium')}>{row.travelPreferences || '--'}</td>
                    <td className={cn(CELL, 'text-center text-[12px] font-medium')}>{row.rideOption || '--'}</td>
                    
                    <td className={cn(CELL, 'text-center')}>
                      <button className="w-[110px] h-[30px] flex justify-center  items-center shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)] bg-[#1C1C1C] text-white rounded-[7px] text-[12px] font-medium hover:bg-gray-800 transition-colors">
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        
        {/* Pagination (Bottom) */}
        {data && data.total > 0 && (
          <div className="flex items-center justify-end p-4 border-t border-[#E5E5E5] bg-white">
            <Pagination page={page} totalPages={data.lastPage} disabled={false} onPageChange={setPage} />
          </div>
        )}
      </div>
    </div>
  );
}