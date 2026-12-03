// src/components/directory/driver-directory/driver-directory-panel.tsx

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, ListFilter, Download, Copy } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Pagination } from '@/components/common/ui/pagination';
import { driversQuery } from './hooks/use-driver-directory';
import { DRIVER_STATUS_COLORS } from './config/driver-directory.config';
import AppleLogo from '@/assets/icons/Apple.svg';
import AndroidLogo from '@/assets/icons/Android.svg';
import mail from '@/assets/icons/mail.svg';
import call from '@/assets/icons/call.svg';
import type { Driver } from '@/types/driver-directory.types';
import { DriverProfileView } from './driver-profile-view';
import { DriverExportDialog } from './driver-export-dialog';
import { UpdateDriverFunds } from './driver-funds-dialog';


const TABS = ['All', 'New Request', 'Incomplete', 'Re-issued', 'Resubmitted', 'Approved', 'Updated'];

const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C] border-b-[5px] border-b-[#F9FAF4]';
const CELL = "relative px-3 h-[60px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5]";

function SkeletonCell({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <td className={cn(CELL, className)}>{children}</td>;
}

function DriverTableSkeleton({ rows = 10 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={`skeleton-${i}`} className="animate-pulse">
          <SkeletonCell className="text-center"><div className="mx-auto h-3 w-5 rounded bg-[#E5E5E5]" /></SkeletonCell>
          <SkeletonCell className="text-left">
            <div className="flex items-center gap-3">
              <div className="size-[36px] rounded-full bg-[#E5E5E5] shrink-0" />
              <div className="flex flex-col gap-1.5">
                <div className="h-2.5 w-16 rounded bg-[#E5E5E5]" />
                <div className="h-3 w-24 rounded bg-[#E5E5E5]" />
              </div>
            </div>
          </SkeletonCell>
          <SkeletonCell className="text-left">
             <div className="flex flex-col gap-2">
              <div className="flex items-center gap-[7px]">
                <div className="size-3.5 rounded bg-[#E5E5E5]" />
                <div className="h-3 w-[140px] rounded bg-[#E5E5E5]" />
                <div className="size-5 rounded bg-[#E5E5E5]" />
              </div>
              <div className="flex items-center gap-[7px]">
                <div className="size-3.5 rounded bg-[#E5E5E5]" />
                <div className="h-3 w-[120px] rounded bg-[#E5E5E5]" />
                <div className="size-5 rounded bg-[#E5E5E5]" />
              </div>
            </div>
          </SkeletonCell>
          <SkeletonCell className="text-center"><div className="mx-auto h-3 w-14 rounded bg-[#E5E5E5]" /></SkeletonCell>
          <SkeletonCell className="text-center"><div className="mx-auto h-3 w-14 rounded bg-[#E5E5E5]" /></SkeletonCell>
          <SkeletonCell className="text-center"><div className="mx-auto h-[30px] w-[50px] rounded-[7px] bg-[#E5E5E5]" /></SkeletonCell>
          <SkeletonCell className="text-center"><div className="mx-auto h-3 w-24 rounded bg-[#E5E5E5]" /></SkeletonCell>
          <SkeletonCell className="text-center"><div className="mx-auto h-[22px] w-[90px] rounded-[5px] bg-[#E5E5E5]" /></SkeletonCell>
          <SkeletonCell className="text-center"><div className="mx-auto h-[30px] w-[90px] rounded-[7px] bg-[#E5E5E5]" /></SkeletonCell>
        </tr>
      ))}
    </>
  );
}

export function DriverDirectoryPanel() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [page, setPage] = useState(1);
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);

  const { data, isLoading } = useQuery(driversQuery({ search, page }));

  const drivers = data?.data || [];
  const lastPage = data?.meta?.lastPage || 1;

   const [exportModalOpen, setExportModalOpen] = useState(false);

   const [selectedDriverForFunds, setSelectedDriverForFunds] = useState<Driver | null>(null);
const [isFundsModalOpen, setIsFundsModalOpen] = useState(false);

  // Details View
  if (selectedDriver) {
    return <DriverProfileView driver={selectedDriver} onBack={() => setSelectedDriver(null)} />;
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      
      {/* Top Tabs (Figma Match) */}
      <div className="flex items-center bg-[#F7F7F7] rounded-[10px]  overflow-x-auto border-b border-b-[#E5E5E5]">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 text-center px-6 py-[6.5px] rounded-[7px] text-[12px] font-medium transition-colors whitespace-nowrap",
              activeTab === tab ? "bg-[#353535] text-white" : "text-[#1C1C1C] hover:bg-[#E5E5E5]"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-[250px]">
            <Search className="absolute left-2 top-1/2 size-6.5 -translate-y-1/2 text-[#1C1C1C]" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search..."
              className="w-full h-[35px] pl-9 pr-3 rounded-full border border-[#6B6B6B] text-[12px] outline-none"
            />
          </div>
          
          <button className="size-[35px] rounded-full bg-[#1C1C1C] flex items-center justify-center text-white">
            <ListFilter className="size-4" />
          </button>

          <div className="flex items-center gap-2 rounded-[7px] p-[5px] bg-[#F0F9C5] h-[35px]">
             <img src={AppleLogo} className="size-[20px]" />
             <span className="text-[#1C1C1C] text-[12px] font-semibold">55</span>
          </div>
          <div className="flex items-center gap-2 rounded-[7px] p-[5px] bg-[#F0F9C5] h-[35px]">
             <img src={AndroidLogo} className="size-[20px]" alt="android" />
             <span className="text-[#1C1C1C] text-[12px] font-semibold">79</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Pagination page={page} totalPages={lastPage} disabled={false} onPageChange={setPage} />
          <button className="h-[35px] px-4 rounded-[7px] bg-[#1C1C1C] text-white text-[12px] font-semibold flex items-center gap-2 hover:bg-black shadow-md"
           onClick={() => setExportModalOpen(true)} >
            <Download className="size-4" /> Export
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="relative overflow-x-auto min-h-[400px]">
        <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs min-w-[1000px]">
          <colgroup>
            <col className="w-[5%]" />
            <col className="w-[17%]" />
            <col className="w-[20%]" />
            <col className="w-[10%]" />
            <col className="w-[8%]" />
            <col className="w-[10%]" />
            <col className="w-[10%]" />
            <col className="w-[10%]" />
            <col className="w-[10%]" />
          </colgroup>
          <thead>
            <tr>
              <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr no.</th>
              <th className={HEAD}>Profile</th>
              <th className={HEAD}>Contact Details</th>
              <th className={HEAD}>Device Type</th>
              <th className={HEAD}>Wallet</th>
              <th className={HEAD}>Vehicle & funds</th>
              <th className={HEAD}>Last app open</th>
              <th className={HEAD}>Status</th>
              <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <DriverTableSkeleton rows={10} />
            ) : drivers.length === 0 ? (
              <tr>
                <td colSpan={9} className="p-10 text-center text-[#6B6B6B] bg-white border-t-[5px] border-t-[#F9FAF4]">No drivers found.</td>
              </tr>
            ) : (
              drivers.map((driver, i) => (
                <tr key={driver.id + i}>
                  <td className={cn(CELL, 'text-center tabular-nums')}>{(page - 1) * 10 + i + 1}.</td>
                  
                  {/* Profile */}
                  <td className={cn(CELL, 'text-left')}>
                    <div className="flex items-center gap-3">
                      <div className="size-[36px] rounded-full bg-gray-200 overflow-hidden shrink-0">
                        <img src={`https://i.pravatar.cc/150?u=${driver.id}`} alt="avatar" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-[11px] text-[#6B6B6B]">{driver.id}</p>
                        <p className="text-[12px] font-semibold">{driver.name}</p>
                      </div>
                    </div>
                  </td>
                  
                  {/* Contact */}
                  <td className={cn(CELL, 'text-left')}>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5">
                        <img src={mail} className="size-3" />
                        <span className="text-[11px] truncate w-[140px]">{driver.email}</span>
                        <button onClick={() => navigator.clipboard.writeText(driver.email)} className="bg-[#F0F0F0] p-1 rounded"><Copy className="size-[12px]" /></button>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <img src={call} className="size-3" />
                        <span className="text-[11px] truncate w-[140px]">{driver.phone}</span>
                        <button onClick={() => navigator.clipboard.writeText(driver.phone)} className="bg-[#F0F0F0] p-1 rounded"><Copy className="size-[12px]" /></button>
                      </div>
                    </div>
                  </td>
                  
                  {/* Device */}
                  <td className={cn(CELL, 'text-center')}>
                    <div className="flex items-center justify-center gap-2">
                      {driver.device === 'Android' ? <img src={AndroidLogo} className="size-5" /> : <img src={AppleLogo} className="size-5" />}
                      <span className="text-[11px]">{driver.device}</span>
                    </div>
                  </td>
                  
                  {/* Wallet */}
                  <td className={cn(CELL, 'text-center font-medium')}>{driver.wallet}</td>
                  
                  {/* Vehicle & Funds */}
                  <td className={cn(CELL, 'text-center')}>
                    <button className="bg-[#1C1C1C] text-white px-4 py-1.5 rounded-[5px] text-[11px]"
                     onClick={() => {
      setSelectedDriverForFunds(driver);
      setIsFundsModalOpen(true);
    }}
                    >View</button>
                  </td>
                  
                  {/* Last App Open */}
                  <td className={cn(CELL, 'text-center')}>{driver.lastAppOpen}</td>
                  
                  {/* Status */}
                  <td className={cn(CELL, 'text-center')}>
                     <span className={cn("inline-block px-3 py-1 rounded-[5px] text-[11px] font-semibold min-w-[90px]", DRIVER_STATUS_COLORS[driver.status] || 'bg-gray-100')}>
                       {driver.status}
                     </span>
                  </td>
                  
                  {/* Action */}
                  <td className={cn(CELL, 'text-center')}>
                    <button 
                      onClick={() => setSelectedDriver(driver)}
                      className="bg-[#3B82F6] text-white w-[90px] h-[28px] rounded-[5px] text-[11px] font-medium hover:bg-blue-600 transition-colors"
                    >
                      View Profile
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

        <DriverExportDialog 
        open={exportModalOpen} 
        onOpenChange={setExportModalOpen} 
      />

      {selectedDriverForFunds && (
  <UpdateDriverFunds
    driver={selectedDriverForFunds}
    open={isFundsModalOpen}
    onOpenChange={(open) => {
      setIsFundsModalOpen(open);
      if (!open) setSelectedDriverForFunds(null);
    }}
  />
)}

    </div>
  );
}