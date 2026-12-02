/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
// // src/components/directory/user-directory/user-directory-panel.tsx
// import { useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { ListFilter,  Download } from 'lucide-react';
// import { cn } from '@/utils/cn';
// import { Pagination } from '@/components/common/ui/pagination';
// import { SearchInput } from '@/components/common/ui/search-input';
// import { Button } from '@/components/common/ui/button';
// import { usersQuery } from '../hooks/use-directory';
// import { USER_STATUS_COLORS } from '../config/directory.config';
// import { UserProfileModal } from './user-profile-modal';
// import type { User } from '@/types/directory.types';
// import AppleLogo from '@/assets/icons/Apple.svg';
// import AndroidLogo from '@/assets/icons/Android.svg';
// import mail from '@/assets/icons/mail.svg';
// import call from '@/assets/icons/call.svg';
// import {  Copy } from 'lucide-react'; 
// const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C] border-b-[5px] border-b-[#F9FAF4]';
// const CELL = "relative px-3 h-[60px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] ";
// import { UpdateUserFunds } from './user-funds-dialog'; 

// import { UserExportDialog } from './user-export-dialog';

// export function UserDirectoryPanel() {
//   const [search, setSearch] = useState('');
//   const [page, setPage] = useState(1);
//   const [selectedUser, setSelectedUser] = useState<User | null>(null);
//    const [fundsModalOpen, setFundsModalOpen] = useState(false);
//   const [fundsUserId, setFundsUserId] = useState<number | null>(null); 

//   const { data, isLoading } = useQuery(usersQuery({ search, page }));
//   const [exportModalOpen, setExportModalOpen] = useState(false);
  
//   const users = data?.data || [];
//   const lastPage = data?.meta?.lastPage || 1;

//   if (isLoading) return <div className="p-10 text-center">Loading...</div>;

  

//   return (
//     <div className="flex flex-col gap-5 w-full">
      
     

    
//       <div className="flex flex-wrap items-center justify-between gap-4">
        
//         {/* Left Side: Search, Filter, Badges */}
//         <div className="flex flex-wrap items-center gap-3">
//           <SearchInput
//             value={search}
//             onChange={(q) => {
//               setSearch(q);
//               setPage(1);
//             }}
//             placeholder="Search..."
//           />
          
//           <Button
//             size="icon"
//             className="relative size-[35px] bg-[#1C1C1C] text-white hover:bg-black"
//           >
//             <ListFilter className="size-4" />
//           </Button>

//           {/* Android/iOS Badges */}
//         <div className="flex items-center gap-2.5">
//               <div className="flex items-center gap-2 rounded-[7px] p-[5px] bg-[#F0F9C5] shadow-sm h-[35px]">
//              <img src={AppleLogo} className="size-[25px]" />
//              <span className="text-[#1C1C1C] text-[14px] font-semibold">55</span>
//           </div>
//           <div className="flex items-center gap-2 rounded-[7px] p-[5px] bg-[#F0F9C5] shadow-sm h-[35px]">
//              <img src={AndroidLogo} className="size-[25px]" alt="android" />
//              <span className=" text-[#1C1C1C] text-[14px] font-semibold  ">79</span>
//           </div>
//         </div>
//         </div>

//         {/* Right Side: Pagination, Export */}
//         <div className="flex items-center gap-2.5">
//           {data && (
//             <div className="">
//               <Pagination
//                 page={page}
//                 totalPages={lastPage}
//                 disabled={false}
//                 onPageChange={setPage}
//               />
//             </div>
//           )}
          
//                   <button 
//             onClick={() => setExportModalOpen(true)}
//             className="h-[35px] px-4 rounded-[7px] bg-[#1C1C1C] text-white text-[14px] font-semibold flex items-center gap-2.5 hover:bg-black transition-colors shadow-[1.75px_1.75px_8.75px_0px_rgba(0,0,0,0.2)]"
//           >
//             <Download className="size-4" /> Export
//           </button>
//         </div>
//       </div>
      
//       <div className="relative overflow-x-auto ">
//         <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs min-w-[1000px]">
//           <colgroup>
//             <col className="w-[5%]" />
//             <col className="w-[17%]" />
//             <col className="w-[21%]" />
//             <col className="w-[10%]" />
//             <col className="w-[10%]" />
//             <col className="w-[8%]" />
//             <col className="w-[10%]" />
//             <col className="w-[9%]" />
//             <col className="w-[10%]" />
//           </colgroup>
//           <thead>
//             <tr>
//               <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr no.</th>
//               <th className={HEAD}>Profile</th>
//               <th className={HEAD}>Contact Details</th>
//               <th className={HEAD}>Device Type</th>
//               <th className={HEAD}>Wallet</th>
//               <th className={HEAD}>Funds</th>
//               <th className={HEAD}>Last app open</th>
//               <th className={HEAD}>Status</th>
//               <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.length === 0 ? (
//               <tr>
//                 <td colSpan={9} className="p-10 text-center text-[#6B6B6B] bg-white border-t-[5px] border-t-[#F9FAF4]">
//                   No users found.
//                 </td>
//               </tr>
//             ) : (
//               users.map((user, i) => (
//                 <tr key={user.id + i}>
//                   <td className={cn(CELL, 'text-center tabular-nums')}>{(page - 1) * 10 + i + 1}.</td>
                  
//                   {/* Profile */}
//                   <td className={cn(CELL, 'text-left')}>
//                     <div className="flex items-center gap-5">
//                       <div className="size-[41.6px] rounded-full bg-gray-200 overflow-hidden shrink-0 border border-[#E5E5E5]">
//                         <img src={`https://i.pravatar.cc/150?u=${user.id}`} alt="avatar" className="w-full h-full object-cover" />
//                       </div>
//                       <div>
//                         <p className="text-[12px] font-medium  text-[#6B6B6B] text-[#1C1C1C]">{user.id}</p>
//                         <p className="text-[12px]  font-semibold mt-[2px]">{user.name}</p>
//                       </div>
//                     </div>
//                   </td>
                  
//                   {/* Contact Details */}
// <td className={cn(CELL, 'text-left')}>
//   <div className="flex flex-col gap-1">
//     {/* Email Row */}
//     <div className="flex items-center gap-[7px]">
//       <img src={mail} className="size-3.5" />
//       <span className="text-[12px] font-medium text-[#1C1C1C]  w-[160px]">{user.email}</span>
//       <button 
//         onClick={() => navigator.clipboard.writeText(user.email)}
//         className="bg-[#E5E5E5] hover:bg-[#E5E7EB] p-[3px] rounded-[4px] transition-colors"
//         title="Copy Email"
//       >
//         <Copy className="size-3.5 text-[#1C1C1C]" />
//       </button>
//     </div>
    
//     {/* Phone Row */}
//     <div className="flex items-center gap-[7px]">
//       <img src={call} className="size-3.5" />
//       <span className="text-[12px] font-medium text-[#1C1C1C] w-[160px]">{user.phone}</span>
//       <button 
//         onClick={() => navigator.clipboard.writeText(user.phone)}
//         className="bg-[#E5E5E5] hover:bg-[#E5E7EB] p-[3px] rounded-[4px] transition-colors"
//         title="Copy Phone Number"
//       >
//         <Copy className="size-3.5 text-[#1C1C1C]" />
//       </button>
//     </div>
//   </div>
// </td>
                  
//                   {/* Device Type */}
//                   <td className={cn(CELL, 'text-center')}>
//                     <div className="flex items-center justify-start gap-2.5">
//                       {user.device === 'Android' ? (
//                         <img src={AndroidLogo} className="size-[30px]" alt="android" />
//                       ) : (
//                         <img src={AppleLogo} className="size-[30px]" alt="apple" />
//                       )}
//                       <span className="text-[12px] text-[#1C1C1C] font-medium">{user.device}</span>
//                     </div>
//                   </td>
                  
//                   {/* Wallet */}
//                   <td className={cn(CELL, 'text-center font-medium')}>
//                     {user.wallet}
//                   </td>
                  
//                   {/* Funds */}
//                   <td className={cn(CELL, 'text-center')}>
//                     <button 
//                       onClick={() => {
//       setFundsUserId(Number(user.id)); 
//       setFundsModalOpen(true);
//     }}
//                     className="bg-[#1C1C1C] text-white px-[21.2px] py-[7.1px] rounded-[7px] text-[12px] font-medium hover:bg-gray-800 transition-colors">
//                       View
//                     </button>
//                   </td>
                  
//                   {/* Last App Open */}
//                   <td className={cn(CELL, 'text-center ')}>
//                     {user.lastAppOpen}
//                   </td>
                  
//                   {/* Status */}
//                   <td className={cn(CELL, 'text-center')}>
//                      <span className={cn("inline-block px-3 flex justify-center items-center rounded-[5px] text-[12px] font-semibold min-w-[90px] h-[22px]", USER_STATUS_COLORS[user.status])}>
//                        {user.status}
//                      </span>
//                   </td>
                  
//                   {/* Action */}
//                   <td className={cn(CELL, 'text-center')}>
//                     <button 
//                       onClick={() => setSelectedUser(user)}
//                       className="bg-[#3B82F6] flex items-center justify-center w-[90px] h-[30px] text-white  rounded-[7px] text-[12px] font-medium hover:bg-blue-600 transition-colors shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
//                     >
//                       View Profile
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       <UserProfileModal 
//         isOpen={!!selectedUser} 
//         onClose={() => setSelectedUser(null)} 
//         user={selectedUser} 
//       />

//               {fundsUserId !== null && (
//         <UpdateUserFunds
//           userId={fundsUserId}
//           open={fundsModalOpen}
//           onOpenChange={(open) => {
//             setFundsModalOpen(open);
//             if (!open) setFundsUserId(null);
//           }}
//           currentWalletBalance={
//             users.find((u) => Number(u.id) === fundsUserId)?.wallet.replace('$', '') || '0.00'
//           } 
//         />
//       )}

//             <UserExportDialog 
//         open={exportModalOpen} 
//         onOpenChange={setExportModalOpen} 
//       />
      
//     </div>
//   );
// }


// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { useEffect, useRef, useState } from 'react';
// import { keepPreviousData, useQuery } from '@tanstack/react-query';
// import { ChevronDown, Download } from 'lucide-react';
// import { cn } from '@/utils/cn';
// import { Pagination } from '@/components/common/ui/pagination';
// import { SearchInput } from '@/components/common/ui/search-input';
// import { usersQuery } from '../hooks/use-directory';
// import { USER_STATUS_COLORS } from '../config/directory.config';
// import { UserProfileModal } from './user-profile-modal';
// import type { User } from '@/types/directory.types';
// import AppleLogo from '@/assets/icons/Apple.svg';
// import AndroidLogo from '@/assets/icons/Android.svg';
// import mail from '@/assets/icons/mail.svg';
// import call from '@/assets/icons/call.svg';
// import { Copy } from 'lucide-react';
// import { UpdateUserFunds } from './user-funds-dialog';
// import { UserExportDialog } from './user-export-dialog';
// import { storageUrl } from '@/utils/storage-url';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
// import { useCallStore } from '@/call';

// const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C] border-b-[5px] border-b-[#F9FAF4]';
// const CELL = "relative px-3 h-[60px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] ";

// // API exactly ye keys maang rahi hai
// const STATUS_FILTER_OPTIONS = [
//   { label: 'All', value: 'all' },
//   { label: 'Active', value: 'active' },
//   { label: 'Hold', value: 'hold' },
//   { label: 'In-Active', value: 'inactive' },
//   { label: 'Suspended', value: 'suspended' },
//   { label: 'Block', value: 'blocked' },
// ];

// function useDebounce<T>(value: T, delay = 400) {
//   const [debounced, setDebounced] = useState(value);
//   useEffect(() => {
//     const t = setTimeout(() => setDebounced(value), delay);
//     return () => clearTimeout(t);
//   }, [value, delay]);
//   return debounced;
// }

// export function UserDirectoryPanel() {
//   const [search, setSearch] = useState('');
//   const [page, setPage] = useState(1);
//   const [selectedUser, setSelectedUser] = useState<User | null>(null);
//   const [fundsModalOpen, setFundsModalOpen] = useState(false);
//   const [fundsUserId, setFundsUserId] = useState<number | null>(null);
//   const [exportModalOpen, setExportModalOpen] = useState(false);
  
//   const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
//   const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);

//   const [selectedDevice, setSelectedDevice] = useState<'ios' | 'android' | ''>('');


//    const debouncedSearch = useDebounce(search);


// const [prevSearch, setPrevSearch] = useState(debouncedSearch);
// if (prevSearch !== debouncedSearch) {
//   setPrevSearch(debouncedSearch);
//   setPage(1);
// }



//   const { data: rawData, isLoading, isPlaceholderData } = useQuery({
//   ...usersQuery({ search: debouncedSearch, page, status: selectedStatuses, device: selectedDevice }),
//   placeholderData: keepPreviousData, 
// });


//   const data = rawData as any; 

//   const users: any[] = isPlaceholderData ? [] : data?.data || [];
//   const lastPage = data?.last_page || 1;
//   const totalIos = data?.total_ios_users ?? 0;
//   const totalAndroid = data?.total_android_users ?? 0;

  

//   const statusDropdownRef = useRef<HTMLDivElement>(null);

//   const getStatusLabel = (statusKey?: string) => {
//    const statusMap: Record<string, string> = {
//     active: 'Active',
//     hold: 'Hold',
//     inactive: 'In-Active',
//     suspended: 'Suspended',
//     blocked: 'Block',
//   };

//   if (!statusKey) return '—';

//   return statusMap[statusKey.toLowerCase()] || statusKey;
// };

//   useEffect(() => {
//     const handleClickOutside = (event: PointerEvent) => {
//       if (statusDropdownRef.current && !statusDropdownRef.current.contains(event.target as Node)) {
//         setStatusDropdownOpen(false);
//       }
//     };
//     document.addEventListener('pointerdown', handleClickOutside);
//     return () => document.removeEventListener('pointerdown', handleClickOutside);
//   }, []);


 

// if (isLoading && !rawData) return <div className="p-10 text-center">Loading...</div>;


//   return (
//     <div className="flex flex-col gap-5 w-full">
//       <div className="flex flex-wrap items-center justify-between gap-4">
        
//         {/* Left Side */}
//         <div className="flex flex-wrap items-center gap-3">
//           <SearchInput
//             value={search}
//           onChange={setSearch}
//             placeholder="Search..."
//           />
         
//           {/* Android/iOS Badges */}
//         {/* Android/iOS Badges */}
// <div className="flex items-center gap-2.5">
//   <button
//     type="button"
//     onClick={() => {
//       setSelectedDevice((prev) => (prev === 'ios' ? '' : 'ios'));
//       setPage(1);
//     }}
//     className={cn(
//       'flex items-center gap-2 rounded-[7px] p-[5px] shadow-sm h-[35px] cursor-pointer border transition-colors',
//       selectedDevice === 'ios'
//         ? 'bg-[#E1F28F] border-[#D0FF13]'
//         : 'bg-[#F0F9C5] border-transparent hover:bg-[#E8F5A8]'
//     )}
//   >
//     <img src={AppleLogo} className="size-[25px]" alt="ios" />
//     <span className="text-[#1C1C1C] text-[14px] font-semibold">{totalIos}</span>
//   </button>

//   <button
//     type="button"
//     onClick={() => {
//       setSelectedDevice((prev) => (prev === 'android' ? '' : 'android'));
//       setPage(1);
//     }}
//     className={cn(
//       'flex items-center gap-2 rounded-[7px] p-[5px] shadow-sm h-[35px] cursor-pointer border transition-colors',
//       selectedDevice === 'android'
//         ? 'bg-[#E1F28F] border-[#D0FF13]'
//         : 'bg-[#F0F9C5] border-transparent hover:bg-[#E8F5A8]'
//     )}
//   >
//     <img src={AndroidLogo} className="size-[25px]" alt="android" />
//     <span className="text-[#1C1C1C] text-[14px] font-semibold">{totalAndroid}</span>
//   </button>
// </div>
       
//           {/* Status Filter Dropdown */}
//           <div className="relative" ref={statusDropdownRef}>
//             <button
//               type="button"
//               onClick={() => setStatusDropdownOpen((prev) => !prev)}
//               className="w-[200px] h-[35px] px-3 rounded-[8px] border border-[#BDBDBD] bg-white flex items-center justify-between text-[12px] text-[#6B6B6B]"
//             >
//               <span>
//                 {selectedStatuses.length === 0
//                   ? 'Status'
//                   : selectedStatuses.length === 1
//                     ? STATUS_FILTER_OPTIONS.find((s) => s.value === selectedStatuses[0])?.label
//                     : `${selectedStatuses.length} Selected`}
//               </span>
//               <ChevronDown className={cn('size-4 transition-transform', statusDropdownOpen && 'rotate-180')} />
//             </button>

//             {statusDropdownOpen && (
//               <div className="absolute top-[42px] left-0 z-50 w-[203px] rounded-[12px] border border-[#E5E5E5] bg-white p-3 shadow-[0px_4px_15px_rgba(0,0,0,0.10)]">
//                 {STATUS_FILTER_OPTIONS.map((option) => {
//                   const checked = option.value === 'all' 
//                     ? selectedStatuses.length === 0 
//                     : selectedStatuses.includes(option.value);

//                   return (
//                     <label key={option.value} className="flex items-center gap-3 px-1 py-[9px] cursor-pointer text-[16px] text-[#1C1C1C]">
//                       <input
//                         type="checkbox"
//                         checked={checked}
//                         onChange={() => {
//                           if (option.value === 'all') {
//                             setSelectedStatuses([]);
//                           } else {
//                             setSelectedStatuses((prev) =>
//                               prev.includes(option.value)
//                                 ? prev.filter((item) => item !== option.value)
//                                 : [...prev, option.value]
//                             );
//                           }
//                           setPage(1);
//                         }}
//                         className="size-[20px] accent-[#1C1C1C] cursor-pointer"
//                       />
//                       {option.label}
//                     </label>
//                   );
//                 })}
//               </div>
//             )}
//           </div>
//         </div>
        

//         {/* Right Side */}
//         <div className="flex items-center gap-2.5">
//           {data && (
//             <div>
//               <Pagination page={page} totalPages={lastPage} disabled={false} onPageChange={setPage} />
//             </div>
//           )}
//           <button
//             onClick={() => setExportModalOpen(true)}
//             className="h-[35px] px-4 rounded-[7px] bg-[#1C1C1C] text-white text-[14px] font-semibold flex items-center gap-2.5 hover:bg-black transition-colors shadow-[1.75px_1.75px_8.75px_0px_rgba(0,0,0,0.2)]"
//           >
//             <Download className="size-4" /> Export
//           </button>
//         </div>
//       </div>

//       <div className="relative overflow-x-auto">
//         <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs min-w-[1000px]">
//           <colgroup>
//             <col className="w-[5%]" />
//             <col className="w-[17%]" />
//             <col className="w-[21%]" />
//             <col className="w-[10%]" />
//             <col className="w-[10%]" />
//             <col className="w-[8%]" />
//             <col className="w-[10%]" />
//             <col className="w-[9%]" />
//             <col className="w-[10%]" />
//           </colgroup>
//           <thead>
//             <tr>
//               <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr no.</th>
//               <th className={HEAD}>Profile</th>
//               <th className={HEAD}>Contact Details</th>
//               <th className={HEAD}>Device Type</th>
//               <th className={HEAD}>Wallet</th>
//               <th className={HEAD}>Funds</th>
//               <th className={HEAD}>Last app open</th>
//               <th className={HEAD}>Status</th>
//               <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {isPlaceholderData ? (
//               <tr>
//                 <td colSpan={9} className="p-10 text-center text-[#6B6B6B] bg-white border-t-[5px] border-t-[#F9FAF4]">
//                   No users found.
//                 </td>
//               </tr>
//             ) : (
//               users.map((user, i) => {
//                 const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ') || '—';
//                 const deviceKey = (user.device_type || '').toLowerCase();
//                 const displayPhone = user.contact ? `+${user.country_code ?? ''} ${user.contact}`.trim() : '—';

//                 return (
//                   <tr key={user.id + i}>
//                     <td className={cn(CELL, 'text-center tabular-nums')}>
//                       {user.sr_no ?? (page - 1) * 10 + i + 1}.
//                     </td>

//                     {/* Profile */}
//                     <td className={cn(CELL, 'text-left')}>
//                       <div className="flex items-center gap-5">
//                         <div className="size-[41.6px] rounded-full bg-gray-200 overflow-hidden shrink-0 border border-[#E5E5E5]">
//                           <Avatar className="w-full h-full">
//                             <AvatarImage src={storageUrl(user.image)} alt={fullName} className="w-full h-full object-cover" />
//                             <AvatarFallback className="text-[14px] font-bold text-[#1C1C1C] bg-[#E5E5E5]">
//                               {fullName.charAt(0).toUpperCase()}
//                             </AvatarFallback>
//                           </Avatar>
//                         </div>
//                         <div>
//                           <p className="text-[12px] font-medium text-[#6B6B6B]">{user.unique_id ?? user.id}</p>
//                           <p className="text-[12px] font-semibold mt-[2px]">{fullName}</p>
//                         </div>
//                       </div>
//                     </td>

//                     {/* Contact Details */}
//                     <td className={cn(CELL, 'text-left')}>
//                       <div className="flex flex-col gap-1">
//                         <div className="flex items-center gap-[7px]">
//                           <img src={mail} className="size-3.5" />
//                           <span className="text-[12px] font-medium text-[#1C1C1C] w-[160px] truncate">{user.email || '—'}</span>
//                           {user.email && (
//                             <button onClick={() => navigator.clipboard.writeText(user.email)} className="bg-[#E5E5E5] hover:bg-[#E5E7EB] p-[3px] rounded-[4px] transition-colors" title="Copy Email">
//                               <Copy className="size-3.5 text-[#1C1C1C]" />
//                             </button>
//                           )}
//                         </div>
//                         <div className="flex items-center gap-[7px]">
//                          <button
//     type="button"
//     onClick={() => {
//       // const phoneNumber = toE164(`+${user.country_code ?? ''}${user.contact}`);
//        const TEST_PHONE = '+916267023142'; 
//     const phoneNumber = TEST_PHONE;
//       if (!phoneNumber) {
//         // toast.error('User has no phone number');
//         return;
//       }
//       useCallStore.getState().startCall({
//         phoneNumber,
//         riderName: fullName,
//         riderImage: user.image ? storageUrl(user.image) : undefined,
//         userId: String(user.id),
//         email: user.email,
//         view: 'expanded',
//       });
//     }}
//     disabled={!user.contact}
//     title="Call user"
//     className="shrink-0 rounded-[4px] p-[2px] transition-colors hover:bg-[#E5E7EB] disabled:cursor-not-allowed disabled:opacity-50"
//   >
//     <img src={call} className="size-3.5" />
//   </button>
//                           <span className="text-[12px] font-medium text-[#1C1C1C] w-[160px] truncate">{displayPhone}</span>
//                           {user.contact && (
//                             <button onClick={() => navigator.clipboard.writeText(`+${user.country_code ?? ''}${user.contact}`)} className="bg-[#E5E5E5] hover:bg-[#E5E7EB] p-[3px] rounded-[4px] transition-colors" title="Copy Phone Number">
//                               <Copy className="size-3.5 text-[#1C1C1C]" />
//                             </button>
//                           )}
//                         </div>
//                       </div>
//                     </td>

//                     {/* Device Type */}
//                     <td className={cn(CELL, 'text-center')}>
//                       <div className="flex items-center justify-start gap-2.5">
//                         {deviceKey === 'android' ? (
//                           <img src={AndroidLogo} className="size-[30px]" alt="android" />
//                         ) : deviceKey === 'ios' ? (
//                           <img src={AppleLogo} className="size-[30px]" alt="apple" />
//                         ) : (
//                           <span className="text-[#9CA3AF] text-[12px]">—</span>
//                         )}
//                         <span className="text-[12px] text-[#1C1C1C] font-medium capitalize">{user.device_type ?? ''}</span>
//                       </div>
//                     </td>

//                     {/* Wallet */}
//                     <td className={cn(CELL, 'text-center font-medium')}>
//                       {user.wallet_balance != null ? `$${user.wallet_balance}` : '—'}
//                     </td>

//                     {/* Funds */}
//                     <td className={cn(CELL, 'text-center')}>
//                       <button
//                         onClick={() => {
//                           setFundsUserId(Number(user.id));
//                           setFundsModalOpen(true);
//                         }}
//                         className="bg-[#1C1C1C] text-white px-[21.2px] py-[7.1px] rounded-[7px] text-[12px] font-medium hover:bg-gray-800 transition-colors"
//                       >
//                         View
//                       </button>
//                     </td>

//                     {/* Last App Open */}
//                     <td className={cn(CELL, 'text-center ')}>
//                       {user.last_app_open_at ? new Date(user.last_app_open_at).toLocaleString() : '—'}
//                     </td>

//                   {/* Status */}
// <td className={cn(CELL, 'text-center')}>
//   <span
//     className={cn(
//       'inline-flex px-3 justify-center items-center rounded-[5px] text-[12px] font-semibold min-w-[90px] h-[22px]',
//       USER_STATUS_COLORS[user.status_key] ?? USER_STATUS_COLORS[user.status] ?? ''
//     )}
//   >
//     {getStatusLabel(user.status_key)}
//   </span>
// </td>

//                     {/* Action */}
//                     <td className={cn(CELL, 'text-center')}>
//                       <button
//                         onClick={() => setSelectedUser(user as User)}
//                         className="bg-[#3B82F6] flex items-center justify-center w-[90px] h-[30px] text-white rounded-[7px] text-[12px] font-medium hover:bg-blue-600 transition-colors shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
//                       >
//                         View Profile
//                       </button>
//                     </td>
//                   </tr>
//                 );
//               })
//             )}
//           </tbody>
//         </table>
//       </div>

//       <UserProfileModal isOpen={!!selectedUser} onClose={() => setSelectedUser(null)} user={selectedUser} />

//       {fundsUserId !== null && (
//         <UpdateUserFunds
//           userId={fundsUserId}
//           open={fundsModalOpen}
//           onOpenChange={(open) => {
//             setFundsModalOpen(open);
//             if (!open) setFundsUserId(null);
//           }}
//           currentWalletBalance={
//             users.find((u) => Number(u.id) === fundsUserId)?.wallet_balance?.toString() || '0.00'
//           }
//         />
//       )}

//       <UserExportDialog open={exportModalOpen} onOpenChange={setExportModalOpen} />
//     </div>
//   );
// }

// src/components/directory/user-directory/user-directory-panel.tsx
import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ChevronDown, Download } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Pagination } from '@/components/common/ui/pagination';
import { SearchInput } from '@/components/common/ui/search-input';
import { usersQuery } from '../hooks/use-directory';
import { USER_STATUS_COLORS } from '../config/directory.config';
import { UserProfileModal } from './user-profile-modal';
import type { User } from '@/types/directory.types';
import AppleLogo from '@/assets/icons/Apple.svg';
import AndroidLogo from '@/assets/icons/Android.svg';
import mail from '@/assets/icons/mail.svg';
import call from '@/assets/icons/call.svg';
import { Copy } from 'lucide-react';
import { UpdateUserFunds } from './user-funds-dialog';
import { UserExportDialog } from './user-export-dialog';
import { storageUrl } from '@/utils/storage-url';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { useCallStore } from '@/call';

const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C] border-b-[5px] border-b-[#F9FAF4]';
const CELL = "relative px-3 h-[60px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] ";

const STATUS_FILTER_OPTIONS = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Hold', value: 'hold' },
  { label: 'In-Active', value: 'inactive' },
  { label: 'Suspended', value: 'suspended' },
  { label: 'Block', value: 'blocked' },
];



function useDebounce<T>(value: T, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

function SkeletonCell({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <td className={cn(CELL, className)}>{children}</td>;
}

function UserTableSkeleton({ rows = 10 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={`skeleton-${i}`} className="animate-pulse">
          {/* Sr no. */}
          <SkeletonCell className="text-center">
            <div className="mx-auto h-3 w-5 rounded bg-[#E5E5E5]" />
          </SkeletonCell>

          {/* Profile */}
          <SkeletonCell className="text-left">
            <div className="flex items-center gap-5">
              <div className="size-[41.6px] rounded-full bg-[#E5E5E5] shrink-0" />
              <div className="flex flex-col gap-1.5">
                <div className="h-2.5 w-16 rounded bg-[#E5E5E5]" />
                <div className="h-3 w-24 rounded bg-[#E5E5E5]" />
              </div>
            </div>
          </SkeletonCell>

          {/* Contact Details */}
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

          {/* Device Type */}
          <SkeletonCell className="text-center">
            <div className="flex items-center justify-start gap-2.5">
              <div className="size-[30px] rounded-full bg-[#E5E5E5]" />
              <div className="h-3 w-14 rounded bg-[#E5E5E5]" />
            </div>
          </SkeletonCell>

          {/* Wallet */}
          <SkeletonCell className="text-center">
            <div className="mx-auto h-3 w-14 rounded bg-[#E5E5E5]" />
          </SkeletonCell>

          {/* Funds */}
          <SkeletonCell className="text-center">
            <div className="mx-auto h-[30px] w-[50px] rounded-[7px] bg-[#E5E5E5]" />
          </SkeletonCell>

          {/* Last App Open */}
          <SkeletonCell className="text-center">
            <div className="mx-auto h-3 w-24 rounded bg-[#E5E5E5]" />
          </SkeletonCell>

          {/* Status */}
          <SkeletonCell className="text-center">
            <div className="mx-auto h-[22px] w-[90px] rounded-[5px] bg-[#E5E5E5]" />
          </SkeletonCell>

          {/* Action */}
          <SkeletonCell className="text-center">
            <div className="mx-auto h-[30px] w-[90px] rounded-[7px] bg-[#E5E5E5]" />
          </SkeletonCell>
        </tr>
      ))}
    </>
  );
}

export function UserDirectoryPanel() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [fundsModalOpen, setFundsModalOpen] = useState(false);
  const [fundsUserId, setFundsUserId] = useState<number | null>(null);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<'ios' | 'android' | ''>('');

  const debouncedSearch = useDebounce(search);

  
  const [prevSearch, setPrevSearch] = useState(debouncedSearch);
  if (prevSearch !== debouncedSearch) {
    setPrevSearch(debouncedSearch);
    setPage(1);
  }

 
  const { data: rawData, isLoading, isFetching } = useQuery({
    ...usersQuery({ search: debouncedSearch, page, status: selectedStatuses, device: selectedDevice }),
  });

  
  const [users, setUsers] = useState<any[]>([]);
  const [lastPage, setLastPage] = useState(1);

  const prevFiltersRef = useRef({
    search: debouncedSearch,
    page,
    status: selectedStatuses.join(','),
    device: selectedDevice,
  });

 
  useEffect(() => {
    const currentFilters = {
      search: debouncedSearch,
      page,
      status: selectedStatuses.join(','),
      device: selectedDevice,
    };

    const hasChanged =
      prevFiltersRef.current.search !== currentFilters.search ||
      prevFiltersRef.current.page !== currentFilters.page ||
      prevFiltersRef.current.status !== currentFilters.status ||
      prevFiltersRef.current.device !== currentFilters.device;

    if (hasChanged) {
     
      setUsers([]); 
      setLastPage(1);
      prevFiltersRef.current = currentFilters;
    }

   
    if (rawData && !isFetching) {
      setUsers(rawData?.data || []);
      setLastPage(rawData?.last_page || 1);
    }
  }, [debouncedSearch, page, selectedStatuses, selectedDevice, rawData, isFetching]);


  const totalIos = rawData?.total_ios_users ?? 0;
  const totalAndroid = rawData?.total_android_users ?? 0;

  const statusDropdownRef = useRef<HTMLDivElement>(null);

  const getStatusLabel = (statusKey?: string) => {
    const statusMap: Record<string, string> = {
      active: 'Active',
      hold: 'Hold',
      inactive: 'In-Active',
      suspended: 'Suspended',
      blocked: 'Block',
    };
    if (!statusKey) return '—';
    return statusMap[statusKey.toLowerCase()] || statusKey;
  };

  useEffect(() => {
    const handleClickOutside = (event: PointerEvent) => {
      if (statusDropdownRef.current && !statusDropdownRef.current.contains(event.target as Node)) {
        setStatusDropdownOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleClickOutside);
    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, []);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

const handleCopy = async (text: string, key: string) => {
  await navigator.clipboard.writeText(text);
  setCopiedKey(key);

  setTimeout(() => {
    setCopiedKey(null);
  }, 1500);
};
  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="flex flex-wrap items-center justify-between gap-4">
        
        {/* Left Side */}
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search..."
          />
         
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setSelectedDevice((prev) => (prev === 'ios' ? '' : 'ios'));
                setPage(1);
              }}
              className={cn(
                'flex items-center gap-2 rounded-[7px] p-[5px] shadow-sm h-[35px] cursor-pointer border transition-colors',
                selectedDevice === 'ios'
                  ? 'bg-[#E1F28F] border-[#D0FF13]'
                  : 'bg-[#F0F9C5] border-transparent hover:bg-[#E8F5A8]'
              )}
            >
              <img src={AppleLogo} className="size-[25px]" alt="ios" />
              <span className="text-[#1C1C1C] text-[14px] font-semibold">{totalIos}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedDevice((prev) => (prev === 'android' ? '' : 'android'));
                setPage(1);
              }}
              className={cn(
                'flex items-center gap-2 rounded-[7px] p-[5px] shadow-sm h-[35px] cursor-pointer border transition-colors',
                selectedDevice === 'android'
                  ? 'bg-[#E1F28F] border-[#D0FF13]'
                  : 'bg-[#F0F9C5] border-transparent hover:bg-[#E8F5A8]'
              )}
            >
              <img src={AndroidLogo} className="size-[25px]" alt="android" />
              <span className="text-[#1C1C1C] text-[14px] font-semibold">{totalAndroid}</span>
            </button>
          </div>
       
          {/* Status Filter Dropdown */}
          <div className="relative" ref={statusDropdownRef}>
            <button
              type="button"
              onClick={() => setStatusDropdownOpen((prev) => !prev)}
              className="w-[200px] h-[35px] px-3 rounded-[8px] border border-[#BDBDBD] bg-white flex items-center justify-between text-[12px] text-[#6B6B6B]"
            >
              <span>
                {selectedStatuses.length === 0
                  ? 'Status'
                  : selectedStatuses.length === 1
                    ? STATUS_FILTER_OPTIONS.find((s) => s.value === selectedStatuses[0])?.label
                    : `${selectedStatuses.length} Selected`}
              </span>
              <ChevronDown className={cn('size-4 transition-transform', statusDropdownOpen && 'rotate-180')} />
            </button>

            {statusDropdownOpen && (
              <div className="absolute top-[42px] left-0 z-50 w-[203px] rounded-[12px] border border-[#E5E5E5] bg-white p-3 shadow-[0px_4px_15px_rgba(0,0,0,0.10)]">
                {STATUS_FILTER_OPTIONS.map((option) => {
                  const checked = option.value === 'all' 
                    ? selectedStatuses.length === 0 
                    : selectedStatuses.includes(option.value);

                  return (
                    <label key={option.value} className="flex items-center gap-3 px-1 py-[9px] cursor-pointer text-[16px] text-[#1C1C1C]">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                          if (option.value === 'all') {
                            setSelectedStatuses([]);
                          } else {
                            setSelectedStatuses((prev) =>
                              prev.includes(option.value)
                                ? prev.filter((item) => item !== option.value)
                                : [...prev, option.value]
                            );
                          }
                          setPage(1);
                        }}
                        className="size-[20px] accent-[#1C1C1C] cursor-pointer"
                      />
                      {option.label}
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        </div>
        

        {/* Right Side */}
        <div className="flex items-center gap-2.5">
          {rawData && (
            <div>
              <Pagination page={page} totalPages={lastPage} disabled={false} onPageChange={setPage} />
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

      <div className="relative overflow-x-auto min-h-[400px]">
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
           
         {(isLoading || isFetching) ? (
  <UserTableSkeleton rows={10} />
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={9} className="p-10 text-center text-[#6B6B6B] bg-white border-t-[5px] border-t-[#F9FAF4]">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user, i) => {
                const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ') || '—';
                const deviceKey = (user.device_type || '').toLowerCase();
                const displayPhone = user.contact ? `+${user.country_code ?? ''} ${user.contact}`.trim() : '—';

                return (
                
                  <tr key={user.id + '-' + user.unique_id + '-' + i}>
                    <td className={cn(CELL, 'text-center tabular-nums')}>
                      {user.sr_no ?? (page - 1) * 10 + i + 1}.
                    </td>

                    {/* Profile */}
                    <td className={cn(CELL, 'text-left')}>
                      <div className="flex items-center gap-5">
                        <div className="size-[41.6px] rounded-full bg-gray-200 overflow-hidden shrink-0 border border-[#E5E5E5]">
                          <Avatar className="w-full h-full">
                            <AvatarImage src={storageUrl(user.image)} alt={fullName} className="w-full h-full object-cover" />
                            <AvatarFallback className="text-[14px] font-bold text-[#1C1C1C] bg-[#E5E5E5]">
                              {fullName.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                        <div>
                          <p className="text-[12px] font-medium text-[#6B6B6B]">{user.unique_id ?? user.id}</p>
                          <p className="text-[12px] font-semibold mt-[2px]">{fullName}</p>
                        </div>
                      </div>
                    </td>

                    {/* Contact Details */}
                    <td className={cn(CELL, 'text-left')}>
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-[7px]">
                          <img src={mail} className="size-3.5" />
                          <span className="text-[12px] font-medium text-[#1C1C1C] w-[180px] truncate ">{user.email || '—'}</span>
                        {user.email && (
  <button
    onClick={() => handleCopy(user.email, `${user.id}-email`)}
    className="bg-[#E5E5E5] hover:bg-[#E5E7EB] p-[3px] rounded-[4px] transition-colors"
    title="Copy Email"
  >
    {copiedKey === `${user.id}-email` ? (
      <span className="text-[10px] font-medium text-[#1C1C1C] px-1">
        Copied!
      </span>
    ) : (
      <Copy className="size-3.5 text-[#1C1C1C]" />
    )}
  </button>
)}
                        </div>
                        <div className="flex items-center gap-[7px]">
                         <button
                            type="button"
                            onClick={() => {
                              //  const TEST_PHONE = '+916267023142'; 
                              //  const phoneNumber = TEST_PHONE;
                              const phoneNumber = user.contact 
                                ? `+${user.country_code ?? ''}${user.contact}`.replace(/\s+/g, '') 
                                : '';

                              if (!phoneNumber) return;
                              useCallStore.getState().startCall({
                                phoneNumber,
                                riderName: fullName,
                                riderImage: user.image ? storageUrl(user.image) : undefined,
                                userId: String(user.id),
                                email: user.email,
                                view: 'expanded',
                              });
                            }}
                            disabled={!user.contact}
                            title="Call user"
                            className="shrink-0 rounded-[4px] p-[2px] transition-colors hover:bg-[#E5E7EB] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <img src={call} className="size-3.5" />
                          </button>
                          <span className="text-[12px] font-medium text-[#1C1C1C] w-[176px] truncate">{displayPhone}</span>
                        {user.contact && (
  <button
    onClick={() =>
      handleCopy(
        `+${user.country_code ?? ''}${user.contact}`,
        `${user.id}-phone`
      )
    }
    className="bg-[#E5E5E5] hover:bg-[#E5E7EB] p-[3px] rounded-[4px] transition-colors"
    title="Copy Phone Number"
  >
    {copiedKey === `${user.id}-phone` ? (
      <span className="text-[10px] font-medium text-[#1C1C1C] px-1">
        Copied!
      </span>
    ) : (
      <Copy className="size-3.5 text-[#1C1C1C]" />
    )}
  </button>
)}
                        </div>
                      </div>
                    </td>

                    {/* Device Type */}
                    <td className={cn(CELL, 'text-center')}>
                      <div className="flex items-center justify-start gap-2.5">
                        {deviceKey === 'android' ? (
                          <img src={AndroidLogo} className="size-[30px]" alt="android" />
                        ) : deviceKey === 'ios' ? (
                          <img src={AppleLogo} className="size-[30px]" alt="apple" />
                        ) : (
                          <span className="text-[#9CA3AF] text-[12px]">—</span>
                        )}
                        <span className="text-[12px] text-[#1C1C1C] font-medium capitalize">{user.device_type ?? ''}</span>
                      </div>
                    </td>

                    {/* Wallet */}
                    <td className={cn(CELL, 'text-center font-medium')}>
                      {user.wallet_balance != null ? `$${user.wallet_balance}` : '—'}
                    </td>

                    {/* Funds */}
                    <td className={cn(CELL, 'text-center')}>
                      <button
                        onClick={() => {
                          setFundsUserId(Number(user.id));
                          setFundsModalOpen(true);
                        }}
                        className="bg-[#1C1C1C] text-white px-[21.2px] py-[7.1px] rounded-[7px] text-[12px] font-medium hover:bg-gray-800 transition-colors"
                      >
                        View
                      </button>
                    </td>

                    {/* Last App Open */}
                    <td className={cn(CELL, 'text-center ')}>
                      {user.last_app_open_at ? new Date(user.last_app_open_at).toLocaleString() : '—'}
                    </td>

                  {/* Status */}
                  <td className={cn(CELL, 'text-center')}>
                    <span
                      className={cn(
                        'inline-flex px-3 justify-center items-center rounded-[5px] text-[12px] font-semibold min-w-[90px] h-[22px]',
                        USER_STATUS_COLORS[user.status_key] ?? USER_STATUS_COLORS[user.status] ?? ''
                      )}
                    >
                      {getStatusLabel(user.status_key)}
                    </span>
                  </td>

                    {/* Action */}
                    <td className={cn(CELL, 'text-center')}>
                      <button
                        onClick={() => setSelectedUser(user as User)}
                        className="bg-[#3B82F6] flex items-center justify-center w-[90px] h-[30px] text-white rounded-[7px] text-[12px] font-medium hover:bg-blue-600 transition-colors shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
                      >
                        View Profile
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <UserProfileModal isOpen={!!selectedUser} onClose={() => setSelectedUser(null)} user={selectedUser} />

      {fundsUserId !== null && (
        <UpdateUserFunds
          userId={fundsUserId}
          open={fundsModalOpen}
          onOpenChange={(open) => {
            setFundsModalOpen(open);
            if (!open) setFundsUserId(null);
          }}
          currentWalletBalance={
            users.find((u) => Number(u.id) === fundsUserId)?.wallet_balance?.toString() || '0.00'
          }
        />
      )}

      <UserExportDialog open={exportModalOpen} onOpenChange={setExportModalOpen} />
    </div>
  );
}