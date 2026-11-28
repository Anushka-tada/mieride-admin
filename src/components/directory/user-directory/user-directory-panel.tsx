// src/components/directory/user-directory/user-directory-panel.tsx
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ListFilter,  Download } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Pagination } from '@/components/common/ui/pagination';
import { SearchInput } from '@/components/common/ui/search-input';
import { Button } from '@/components/common/ui/button';
import { usersQuery } from '../hooks/use-directory';
import { USER_STATUS_COLORS } from '../config/directory.config';
import { UserProfileModal } from './user-profile-modal';
import type { User } from '@/types/directory.types';
import AppleLogo from '@/assets/icons/Apple.svg';
import AndroidLogo from '@/assets/icons/Android.svg';
import mail from '@/assets/icons/mail.svg';
import call from '@/assets/icons/call.svg';
import {  Copy } from 'lucide-react'; 
const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C] border-b-[5px] border-b-[#F9FAF4]';
const CELL = "relative px-3 h-[60px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] ";
import { UpdateUserFunds } from './user-funds-dialog'; 

import { UserExportDialog } from './user-export-dialog';

export function UserDirectoryPanel() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
   const [fundsModalOpen, setFundsModalOpen] = useState(false);
  const [fundsUserId, setFundsUserId] = useState<number | null>(null); 

  const { data, isLoading } = useQuery(usersQuery({ search, page }));
  const [exportModalOpen, setExportModalOpen] = useState(false);
  
  const users = data?.data || [];
  const lastPage = data?.meta?.lastPage || 1;

  if (isLoading) return <div className="p-10 text-center">Loading...</div>;

  

  return (
    <div className="flex flex-col gap-5 w-full">
      
     

    
      <div className="flex flex-wrap items-center justify-between gap-4">
        
        {/* Left Side: Search, Filter, Badges */}
        <div className="flex flex-wrap items-center gap-3">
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
            className="relative size-[35px] bg-[#1C1C1C] text-white hover:bg-black"
          >
            <ListFilter className="size-4" />
          </Button>

          {/* Android/iOS Badges */}
        <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-2 rounded-[7px] p-[5px] bg-[#F0F9C5] shadow-sm h-[35px]">
             <img src={AppleLogo} className="size-[25px]" />
             <span className="text-[#1C1C1C] text-[14px] font-semibold">55</span>
          </div>
          <div className="flex items-center gap-2 rounded-[7px] p-[5px] bg-[#F0F9C5] shadow-sm h-[35px]">
             <img src={AndroidLogo} className="size-[25px]" alt="android" />
             <span className=" text-[#1C1C1C] text-[14px] font-semibold  ">79</span>
          </div>
        </div>
        </div>

        {/* Right Side: Pagination, Export */}
        <div className="flex items-center gap-2.5">
          {data && (
            <div className="">
              <Pagination
                page={page}
                totalPages={lastPage}
                disabled={false}
                onPageChange={setPage}
              />
            </div>
          )}
          
                  <button 
            onClick={() => setExportModalOpen(true)}
            className="h-[35px] px-4 rounded-[7px] bg-[#1C1C1C] text-white text-[14px] font-semibold flex items-center gap-2.5 hover:bg-black transition-colors shadow-[1.75px_1.75px_8.75px_0px_rgba(0,0,0,0.2)]"
          >
            <Download className="size-4" /> Export
          </button>
        </div>
      </div>
      {/* 👇 3. Table Container (Aapka exact table design) */}
      <div className="relative overflow-x-auto ">
        <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs min-w-[1000px]">
          <colgroup>
            <col className="w-[5%]" />
            <col className="w-[17%]" />
            <col className="w-[21%]" />
            <col className="w-[10%]" />
            <col className="w-[10%]" />
            <col className="w-[8%]" />
            <col className="w-[10%]" />
            <col className="w-[9%]" />
            <col className="w-[10%]" />
          </colgroup>
          <thead>
            <tr>
              <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr no.</th>
              <th className={HEAD}>Profile</th>
              <th className={HEAD}>Contact Details</th>
              <th className={HEAD}>Device Type</th>
              <th className={HEAD}>Wallet</th>
              <th className={HEAD}>Funds</th>
              <th className={HEAD}>Last app open</th>
              <th className={HEAD}>Status</th>
              <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={9} className="p-10 text-center text-[#6B6B6B] bg-white border-t-[5px] border-t-[#F9FAF4]">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user, i) => (
                <tr key={user.id + i}>
                  <td className={cn(CELL, 'text-center tabular-nums')}>{(page - 1) * 10 + i + 1}.</td>
                  
                  {/* Profile */}
                  <td className={cn(CELL, 'text-left')}>
                    <div className="flex items-center gap-5">
                      <div className="size-[41.6px] rounded-full bg-gray-200 overflow-hidden shrink-0 border border-[#E5E5E5]">
                        <img src={`https://i.pravatar.cc/150?u=${user.id}`} alt="avatar" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-[12px] font-medium  text-[#6B6B6B] text-[#1C1C1C]">{user.id}</p>
                        <p className="text-[12px]  font-semibold mt-[2px]">{user.name}</p>
                      </div>
                    </div>
                  </td>
                  
                  {/* Contact Details */}
<td className={cn(CELL, 'text-left')}>
  <div className="flex flex-col gap-1">
    {/* Email Row */}
    <div className="flex items-center gap-[7px]">
      <img src={mail} className="size-3.5" />
      <span className="text-[12px] font-medium text-[#1C1C1C]  w-[160px]">{user.email}</span>
      <button 
        onClick={() => navigator.clipboard.writeText(user.email)}
        className="bg-[#E5E5E5] hover:bg-[#E5E7EB] p-[3px] rounded-[4px] transition-colors"
        title="Copy Email"
      >
        <Copy className="size-3.5 text-[#1C1C1C]" />
      </button>
    </div>
    
    {/* Phone Row */}
    <div className="flex items-center gap-[7px]">
      <img src={call} className="size-3.5" />
      <span className="text-[12px] font-medium text-[#1C1C1C] w-[160px]">{user.phone}</span>
      <button 
        onClick={() => navigator.clipboard.writeText(user.phone)}
        className="bg-[#E5E5E5] hover:bg-[#E5E7EB] p-[3px] rounded-[4px] transition-colors"
        title="Copy Phone Number"
      >
        <Copy className="size-3.5 text-[#1C1C1C]" />
      </button>
    </div>
  </div>
</td>
                  
                  {/* Device Type */}
                  <td className={cn(CELL, 'text-center')}>
                    <div className="flex items-center justify-start gap-2.5">
                      {user.device === 'Android' ? (
                        <img src={AndroidLogo} className="size-[30px]" alt="android" />
                      ) : (
                        <img src={AppleLogo} className="size-[30px]" alt="apple" />
                      )}
                      <span className="text-[12px] text-[#1C1C1C] font-medium">{user.device}</span>
                    </div>
                  </td>
                  
                  {/* Wallet */}
                  <td className={cn(CELL, 'text-center font-medium')}>
                    {user.wallet}
                  </td>
                  
                  {/* Funds */}
                  <td className={cn(CELL, 'text-center')}>
                    <button 
                      onClick={() => {
      setFundsUserId(Number(user.id)); 
      setFundsModalOpen(true);
    }}
                    className="bg-[#1C1C1C] text-white px-[21.2px] py-[7.1px] rounded-[7px] text-[12px] font-medium hover:bg-gray-800 transition-colors">
                      View
                    </button>
                  </td>
                  
                  {/* Last App Open */}
                  <td className={cn(CELL, 'text-center ')}>
                    {user.lastAppOpen}
                  </td>
                  
                  {/* Status */}
                  <td className={cn(CELL, 'text-center')}>
                     <span className={cn("inline-block px-3 flex justify-center items-center rounded-[5px] text-[12px] font-semibold min-w-[90px] h-[22px]", USER_STATUS_COLORS[user.status])}>
                       {user.status}
                     </span>
                  </td>
                  
                  {/* Action */}
                  <td className={cn(CELL, 'text-center')}>
                    <button 
                      onClick={() => setSelectedUser(user)}
                      className="bg-[#3B82F6] flex items-center justify-center w-[90px] h-[30px] text-white  rounded-[7px] text-[12px] font-medium hover:bg-blue-600 transition-colors shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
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

      <UserProfileModal 
        isOpen={!!selectedUser} 
        onClose={() => setSelectedUser(null)} 
        user={selectedUser} 
      />

              {fundsUserId !== null && (
        <UpdateUserFunds
          userId={fundsUserId}
          open={fundsModalOpen}
          onOpenChange={(open) => {
            setFundsModalOpen(open);
            if (!open) setFundsUserId(null);
          }}
          currentWalletBalance={
            users.find((u) => Number(u.id) === fundsUserId)?.wallet.replace('$', '') || '0.00'
          } 
        />
      )}

            <UserExportDialog 
        open={exportModalOpen} 
        onOpenChange={setExportModalOpen} 
      />
      
    </div>
  );
}