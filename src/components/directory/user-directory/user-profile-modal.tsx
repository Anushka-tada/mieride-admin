/* eslint-disable react-hooks/set-state-in-effect */
// // src/components/directory/user-directory/user-profile-modal.tsx
// import { 
//   X, Mail, Phone, 
//  Plus, Minus, Search,
//   Clock, CreditCard, RotateCcw, Gift, ShoppingBag, 
//   ChevronDown, Star , Copy
// } from 'lucide-react';
// import { cn } from '@/utils/cn';
// import type { User } from '@/types/directory.types';
// import refferalIcon from '@/assets/icons/refferalIcon.svg';
// import AppleLogo from '@/assets/icons/Apple.svg';
// import AndroidLogo from  '@/assets/icons/Android.svg';
// import genderIcon from '@/assets/icons/gender-male.svg';
// import userFunds from '@/assets/icons/userFunds.svg';
// import wallet from '@/assets/icons/wallet.svg';
// import date from '@/assets/icons/date2.svg';
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';
// import { useState, useRef, useEffect } from 'react';
// import { UserRideHistoryTab } from './user-ride-history-tab';
// import { 
//   ActivateDialog, 
//   HoldDialog, 
//   TemporaryBlockDialog, 
//   SuspendDialog 
// } from './user-status-dialogs';

// const ADD_REASONS = [
//   'Promotional Bonus',
//   'Goodwill Credit',
//   'Refund Adjustment',
//   'Referral Reward',
//   'Compensation',
//   'Manual Wallet Credit',
//   'Other',
// ];

// const DEDUCT_REASONS = [
//   'Policy Violation',
//   'Refund Reversal',
//   'Duplicate Credit',
//   'Incorrect Transaction',
//   'Fraudulent Activity',
//   'Manual Wallet Deduction',
//   'Other',
// ];

// interface UserProfileModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   user: User | null; 
// }

// const TABS = [
//   { id: 'personal', label: 'Personal Details' },
//   { id: 'funds', label: 'Funds & Transaction' },
//   { id: 'rides', label: 'Ride History' },
//   // { id: 'ratings', label: 'User Rating' },
// ];

// export function UserProfileModal({ isOpen, onClose, user }: UserProfileModalProps) {
//   const [activeTab, setActiveTab] = useState('personal');

//   if (!isOpen || !user) return null;

  
//   return (
//     <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
//       <DialogContent
//         overlayClassName={cn(
//           'fixed left-[240px] right-0 top-[62px] bottom-0 z-40',
//           'bg-black/20 backdrop-blur-sm',
//         )}
//         className={cn(
//           'fixed bottom-0 left-[240px] right-0 top-[136px] z-50',
//           'w-auto max-w-none translate-x-0 translate-y-0',
//           'flex flex-col p-0 bg-white',
//           'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
//         )}
//       >
//         <DialogTitle className="sr-only">User Profile - {user.name}</DialogTitle>
//         <DialogDescription className="sr-only">
//           View and manage user details, funds, and ride history.
//         </DialogDescription>

//         {/* Custom Close Button */}
//         <DialogClose asChild>
//           <button
//             type="button"
//             aria-label="Close"
//             className={cn(
//               'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
//               'flex items-center justify-center gap-1.5 rounded-t-[10px]',
//               'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
//               'transition-colors',
//             )}
//           >
//             <X className="size-5" />
//             Close
//           </button>
//         </DialogClose>

//         <div className="flex  p-[1px] border-b border-b-[#E5E5E5] bg-white shrink-0 m-[20px] mb-0 mx-[20px]">
//           {TABS.map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveTab(tab.id)}
//               className={cn(
//                 'flex-1 text-center py-[6px] rounded-[7px] text-[12px] font-medium transition-colors',
//                 activeTab === tab.id ? 'bg-[#353535] text-white' : 'text-[#1C1C1C] hover:bg-[#F7F7F7]'
//               )}
//             >
//               {tab.label}
//             </button>
//           ))}
//         </div>

//         {/* Content Area */}
//         <div className="flex-1 overflow-y-auto p-5 ">
//           {activeTab === 'personal' && <PersonalDetailsTab user={user} />}
//           {activeTab === 'funds' && <FundsTab user={user} />}
       
// {activeTab === 'rides' && <UserRideHistoryTab userId={user.id} />}
//           {activeTab === 'ratings' && <UserRatingTab />}
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// // ==========================================
// // TAB 1: PERSONAL DETAILS
// // ==========================================
// function PersonalDetailsTab({ user }: { user: User }) {

//   const [status, setStatus] = useState<string>(user.status || 'Active');
//   const [isStatusOpen, setIsStatusOpen] = useState(false);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//     const [isActivateOpen, setIsActivateOpen] = useState(false);
//   const [isHoldOpen, setIsHoldOpen] = useState(false);
//   const [isTempBlockOpen, setIsTempBlockOpen] = useState(false);
//   const [isSuspendOpen, setIsSuspendOpen] = useState(false);


//    useEffect(() => {
//     function handleClickOutside(event: MouseEvent) {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
//         setIsStatusOpen(false);
//       }
//     }
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   return (
//     <div className="flex gap-6 w-full mx-auto">
      
//       {/* Left Column (Main Content) */}
//       <div className="flex-1 flex flex-col gap-5">
        
//         {/* Profile Card */}
//         <div className="bg-white rounded-[20px] p-5 shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)] flex items-center justify-between">
          
//           <div className="flex items-center gap-[30px]">
//             <div className="size-[140px] rounded-[15px] overflow-hidden bg-gray-200 shrink-0 border border-[#E5E5E5]">
//               <img src={`https://ui-avatars.com/api/?name=User&background=e5e7eb&color=6b7280&size=300`} alt={user.name} className="w-full h-full object-cover" />
//             </div>
            
//             <div className="flex flex-col justify-center gap-1.5">
//               <div className="flex items-center gap-3">
//                 <span className="bg-[#F7F7F7]  px-[25.2px] py-2 rounded-[10px] text-[16px] font-semibold">ID:- {user.id}</span>
              
             
//               </div>
//               <h3 className="text-[50px] font-bold text-[#1C1C1C] leading-tight">{user.name}</h3>
//               <div className="flex items-center gap-4 mt-0.5 text-[16px] text-[#6B6B6B]">
//                 <span className="flex items-center gap-1.5 font-medium text-[16px]"><img src={genderIcon} alt="Gender Icon"  className='size-5.5'/> Male</span>
//                 <span className="flex items-center gap-1.5 font-medium text-[16px]"><img src={date} alt='Date Icon' className='size-5.5' /> Joined | 21 Mar 2023</span>
//               </div>
//             </div>
//           </div>

//             <div className = "flex flex-col justify-end h-full items-end">
//               {/* <span className={cn("px-3 py-1.5 w-[80px] rounded-[6px] text-center text-[12px] font-semibold", user.status === 'Active' ? 'bg-[#E2FFEB] text-[#00A431]' : 'bg-[#FFECEB] text-[#DD4132]')}>{user.status}</span>
//               */}

//           <div className="bg-[#F0F9C5] rounded-[10px] p-4  py-[13.5px] min-w-[160px]">
//             <p className="text-[16px] text-[#1C1C1C] mb-1">Wallet Balance</p>
//             <p className="text-[20px] font-bold text-[#1C1C1C]">{user.wallet}</p>
//           </div>
//           </div>
//         </div>

//         {/* Lower Details Layout */}
//         <div className="grid grid-cols-[1fr_1fr] gap-5">
          
//           {/* Left Sub-column */}
//           <div className="flex flex-col gap-3  p-5 bg-white justify-between  shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)] rounded-[20px]">
//             {/* Referral & Device Card */}
//             <div className="bg-white rounded-[12px] p-2 px-5  flex items-center justify-between ">
//               <div className="flex flex-col gap-1 flex-1 items-center justify-center">
//                <div className="flex gap-2.5 items-center">
//                 <img src={refferalIcon} alt="Referral Icon" />
//                 <div>
//                  <span className="text-[12px]  flex items-center gap-2">
//                   Referral Code
//                 </span>
//                 <span className="text-[16px] font-bold text-[#1C1C1C]">XVIHT04</span>
//                 </div>
//                </div>
//               </div>
              
//               <div className="w-[1px] h-10 bg-[#E5E5E5] mx-4" />
              
//               <div className="flex flex-col gap-1 flex-1 items-center justify-center">
//               <div className="flex gap-2.5 items-center">
//                 {user.device === 'Android' ? (
//                   <img src={AndroidLogo} alt="Android Logo" />
//                 ) : (
//                   <img src={AppleLogo} alt="Apple Logo" />
//                 )}
//                 <div>
//                  <span className="text-[12px] text-[#6B6B6B] flex items-center gap-2">
//                  Device Type
//                 </span>
//                 <span className="text-[16px] font-bold text-[#00A431] flex items-center gap-1.5">
//                    {user.device === 'Android' ? 'Android' : 'Apple'}
//                 </span>
//                 </div>
//                </div>
//               </div>
//             </div>

           
//             {/* Dynamic User Status Card */}
// {/* {user.status === 'Active' && (
//   <div className="border border-[#00A431] rounded-[10px] p-2 px-4 flex flex-col h-[55px] justify-center">
//     <div className="flex items-center justify-between ">
//       <span className="text-[16px] font-semibold text-[#00A431]">Active</span>
//       <ChevronDown className="size-4 text-[#00A431]" />
//     </div>
//   </div>
// )}

// {user.status === 'Suspended' && (
//   <div className="border border-[#DD4132] rounded-[10px] p-2 px-4 flex flex-col h-[75px] justify-center">
//     <div className="flex items-center justify-between mb-1">
//       <span className="text-[16px] font-semibold text-[#DD4132]">Suspended</span>
//       <ChevronDown className="size-4 text-[#DD4132]" />
//     </div>
//     <span className="text-[14px] font-medium text-[#1C1C1C] leading-tight">
//       Repeated MIE Ride policy violations.
//     </span>
//   </div>
// )}

// {user.status === 'In-active' && (
//   <div className="border border-[#3B82F6] rounded-[10px] p-2 px-4 flex flex-col h-[55px] justify-center">
//     <div className="flex items-center justify-between">
//       <span className="text-[16px] font-semibold text-[#3B82F6]">Hold</span>
//       <ChevronDown className="size-4 text-[#3B82F6]" />
//     </div>
    
//   </div>
// )}

// {user.status === 'Blocked' && (
//   <div className="border border-[#FFB500] rounded-[10px] p-2 px-4 flex flex-col h-[75px] justify-center">
//     <div className="flex items-center justify-between mb-1">
//       <span className="text-[16px] font-semibold text-[#FFB500]">Blocked</span>
//       <ChevronDown className="size-4 text-[#FFB500]" />
//     </div>
//     <span className="text-[14px] font-medium text-[#1C1C1C] leading-tight">
//       Account permanently blocked due to violations.
//     </span>
//   </div>
// )} */}

//             {/* Dynamic Status Selector Dropdown */}
//             <div className="relative" ref={dropdownRef}>
//               <div 
//                 onClick={() => setIsStatusOpen(!isStatusOpen)}
//                 className={cn(
//                   "border rounded-[10px] p-2 px-4 flex flex-col justify-center cursor-pointer select-none transition-colors",
//                   // Dynamic Height & Border based on status
//                   (status === 'Active' || status === 'In-active') ? 'h-[55px]' : 'h-[75px]',
//                   status === 'Active' ? 'border-[#00A431]' :
//                   status === 'In-active' ? 'border-[#3B82F6]' :
//                   status === 'Blocked' ? 'border-[#FFB500]' :
//                   'border-[#DD4132]' // Suspended
//                 )}
//               >
//                 <div className="flex items-center justify-between">
//                   <span className={cn(
//                     "text-[16px] font-semibold",
//                     status === 'Active' ? 'text-[#00A431]' :
//                     status === 'In-active' ? 'text-[#3B82F6]' :
//                     status === 'Blocked' ? 'text-[#FFB500]' :
//                     'text-[#DD4132]'
//                   )}>
//                     {status}
//                   </span>
//                   <ChevronDown className={cn(
//                     "size-4 transition-transform duration-200",
//                     isStatusOpen && "rotate-180",
//                     status === 'Active' ? 'text-[#00A431]' :
//                     status === 'In-active' ? 'text-[#3B82F6]' :
//                     status === 'Blocked' ? 'text-[#FFB500]' :
//                     'text-[#DD4132]'
//                   )} />
//                 </div>
                
//                 {/* Reason text for Suspended & Temporary Block (matches your Figma sizes) */}
//                 {(status === 'Suspended' || status === 'Blocked') && (
//                   <span className="text-[14px] font-medium text-[#1C1C1C] leading-tight mt-1">
//                     {status === 'Suspended' 
//                       ? 'Repeated MIE Ride policy violations.' 
//                       : 'Account permanently blocked due to violations.'}
//                   </span>
//                 )}
//               </div>

//               {/* Dropdown Menu */}
//               {isStatusOpen && (
//                 <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white border border-[#E5E5E5] rounded-[10px] shadow-lg z-50 py-1 flex flex-col">
//                                   {['Active', 'Hold', 'Temporary Block', 'Suspended'].map((option) => (
//                     <button
//                       key={option}
//                       type="button"
//                       onClick={() => {
//                         // Purane status se alag option select karne par hi popup open ho
//                         if (option !== status) {
//                           if (option === 'Active') setIsActivateOpen(true);
//                           if (option === 'Hold') setIsHoldOpen(true);
//                           if (option === 'Temporary Block') setIsTempBlockOpen(true);
//                           if (option === 'Suspended') setIsSuspendOpen(true);
//                         }
//                         setIsStatusOpen(false);
//                       }}
//                       className={cn(
//                         "text-left px-4 py-[7px] text-[16px] font-medium transition-colors",
//                         status === option 
//                           ? "bg-[#E5E5E5] text-[#1C1C1C] font-semibold" 
//                           : "text-[#1C1C1C] hover:bg-[#F5F5F5]"
//                       )}
//                     >
//                       {option}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Right Sub-column */}
//           <div className=" flex flex-col justify-center ">
//              <div className="flex items-center gap-4  p-3 pt-[12px] border-b border-b-[#E5E5E5]">
//               <img src={date} className='size-6'></img>
//                <div className="flex flex-col w-full">
//                   <span className="text-[16px] font-medium ">Joining date | 15 Aug 2026</span>

//                </div>
//             </div>
           
//               <div className="flex items-center gap-[15px] p-3 pb-[12px] border-b border-b-[#E5E5E5] w-full">
//   <Mail className="size-6 text-[#1C1C1C] shrink-0" />

//   <div className="flex flex-col w-full">
//     <span className="text-[16px] font-medium">Email</span>

//     <div className="h-[40px] flex items-center justify-between bg-[#F7F7F7] w-full px-3 rounded-[10px]">
//       <span className="text-[16px] font-medium text-[#1C1C1C]">
//         {user.email}
//       </span>

//       <button
//         type="button"
//         onClick={() => navigator.clipboard.writeText(user.email)}
//         className="shrink-0"
//         title="Copy email"
//       >
//         <Copy className="size-5 text-[#1C1C1C]" />
//       </button>
//     </div>
//   </div>

//             </div>
//             <div className="flex items-center gap-4  p-3 pt-[12px] rounded-[8px]">
//                <Phone className="size-6 text-[#1C1c1c] shrink-0" />
//                <div className="flex flex-col w-full">
//                   <span className="text-[16px] font-medium">Phone no.</span>
//                    <div className="h-[40px] flex items-center justify-between bg-[#F7F7F7] w-full px-3 rounded-[10px]">
//       <span className="flex items-center gap-2 text-[16px] font-medium text-[#1C1C1C]">
//         <span>🇨🇦</span>
//         {user.phone}
//       </span>

//       <button
//         type="button"
//         onClick={() => navigator.clipboard.writeText(user.phone)}
//         className="shrink-0"
//         title="Copy phone number"
//       >
//         <Copy className="size-5 text-[#1C1C1C]" />
//       </button>
//     </div>
//                </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Right Column (Stats Card) */}
//       <div className="w-[360px] shrink-0 bg-white rounded-[20px] p-5 border border-[#E5E5E5] flex flex-col gap-4 " style={{height:"fit-content"}}>
//         {[
//           { label: 'Last App Open', value: '2d ago' },
//           { label: 'Last Ride Booked', value: '1h ago' },
//           { label: 'Last Ride Completed', value: '5h ago' },
//           { label: 'Last Wallet Top-up', value: '1w ago' },
//           { label: 'Last Notification Opened', value: '10min ago' },
//           { label: 'Total Rides(Lifetime)', value: '75' },
//           { label: 'Monthly Ride Count', value: '06' },
//         ].map((stat, i) => (
//           <div key={i} className="flex items-center justify-between border-b border-[#E5E5E5] pb-4  ">
//             <span className="text-[14px] ">{stat.label}</span>
//             <span className="text-[14px] font-semibold text-[#1C1C1C]">{stat.value}</span>
//           </div>
//         ))}
//       </div>

//         <ActivateDialog 
//         open={isActivateOpen} 
//         onOpenChange={setIsActivateOpen} 
//         onConfirm={() => setStatus('Active')} 
//       />
//       <HoldDialog 
//         open={isHoldOpen} 
//         onOpenChange={setIsHoldOpen} 
//         onConfirm={() => setStatus('In-active')} // Hold = In-active
//       />
//       <TemporaryBlockDialog 
//         open={isTempBlockOpen} 
//         onOpenChange={setIsTempBlockOpen} 
//         onConfirm={() => setStatus('Blocked')} // Temporary Block = Blocked
//       />
//       <SuspendDialog 
//         open={isSuspendOpen} 
//         onOpenChange={setIsSuspendOpen} 
//         onConfirm={() => setStatus('Suspended')} 
//       />
//     </div>
//   );
// }

// // ==========================================
// // TAB 2: FUNDS & TRANSACTIONS
// // ==========================================
// function FundsTab({ user }: { user: User }) {
//   const [actionType, setActionType] = useState<'add' | 'deduct'>('add');

//     const [reason, setReason] = useState('');
//   const [isReasonOpen, setIsReasonOpen] = useState(false);

//     const handleActionTypeChange = (newType: 'add' | 'deduct') => {
//     setActionType(newType);
//     setReason('');
//     setIsReasonOpen(false);
//   };

//    const currentReasons = actionType === 'add' ? ADD_REASONS : DEDUCT_REASONS;


//   const transactions = [
//     { type: 'topup', title: 'Wallet top-up', desc: 'Interac E-Transfer • 09:40 AM', id: 'TXN-00008', amount: '+$100.00', status: 'Awaiting approval', date: '02 Nov 2026', color: 'text-[#FFB500]', bg: 'bg-yellow-50' },
//     { type: 'ride', title: 'Ride payment', desc: 'MIE-00001 • 09:40 AM', id: 'TXN-00008', amount: '-$35.00', status: 'Completed', date: '02 Nov 2026', color: 'text-[#00A431]', bg: 'bg-green-50' },
//     { type: 'refund', title: 'Ride refund', desc: 'MIE-00001 • 09:40 AM', id: 'TXN-00008', amount: '+$20.00', status: 'Completed', date: '01 Nov 2026', color: 'text-blue-600', bg: 'bg-blue-50' },
//     { type: 'bonus', title: 'Bonus credit', desc: 'Top-up offer • 09:40 AM', id: 'TXN-00008', amount: '+$24.00', status: 'Completed', date: '01 Nov 2026', color: 'text-purple-600', bg: 'bg-purple-50' },
//     { type: 'added', title: 'Money added', desc: 'Interac E-Transfer • 09:40 AM', id: 'TXN-00008', amount: '+$150.00', status: 'Completed', date: '01 Nov 2026', color: 'text-[#00A431]', bg: 'bg-green-50' },
//   ];

//   const groupedTransactions = transactions.reduce<{ date: string; items: typeof transactions }[]>((acc, txn) => {
//     const lastGroup = acc[acc.length - 1];
//     if (lastGroup && lastGroup.date === txn.date) {
//       lastGroup.items.push(txn);
//     } else {
//       acc.push({ date: txn.date, items: [txn] });
//     }
//     return acc;
//   }, []);

//   return (
//     <div className="flex gap-6">
//       {/* Left Column (User Funds) */}
//       <div className="w-[320px] shrink-0 flex flex-col gap-2">
//         <h3 className="text-[16px] font-bold text-[#1C1C1C] flex items-center gap-2.5 pt-4 pb-3">
//           <img src={userFunds} /> User Funds
//         </h3>
//         <div className="flex flex-col justify-between h-full">
//           <div className="flex flex-col gap-[15px]">
//             <div className="bg-[#F7F7F7] rounded-[10px] p-4 py-3 relative overflow-hidden">
//               <span className="text-[14px] text-[#1C1C1C]">MIE Wallet</span>
//               <p className="text-[25px] font-bold text-[#1C1C1C]">{user.wallet || '$0.00'}</p>
//               <img src={wallet} className="absolute right-[0px] bottom-[2px] text-[#E5E5E5] opacity-50" />
//             </div>

//             <div className="flex flex-col gap-2">
//               <span className="text-[12px] font-semibold text-[#1C1C1C]">Adjustment Type</span>
//               <div className="flex bg-[#F7F7F7] p-1 rounded-[25px]">
//                 <button 
//                   type="button"
//                   onClick={() => handleActionTypeChange('add')}
//                   className={cn(
//                     'flex-1 py-1.5 rounded-[25px] text-[14px] font-medium flex items-center justify-center gap-2.5',
//                     actionType === 'add' ? 'bg-[#353535] text-[#FFFFFF]' : 'text-[#1C1C1C]',
//                   )}
//                 >
//                   <Plus className="size-4 rounded-full p-0.5 border" /> Add Funds
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleActionTypeChange('deduct')}
//                   className={cn(
//                     'flex-1 py-1.5 rounded-[25px] text-[14px] font-medium flex items-center justify-center gap-2.5',
//                     actionType === 'deduct' ? 'bg-[#353535] text-[#FFFFFF]' : 'text-[#1C1C1C]',
//                   )}
//                 >
//                   <Minus className="size-4 rounded-full p-0.5 border" /> Deduct Funds
//                 </button>
//               </div>
//             </div>

//             <div className="flex flex-col gap-2">
//               <span className="text-[12px] font-semibold text-[#1C1C1C]">Adjustment Amount</span>
//               <input
//                 type="text"
//                 defaultValue="$10.00"
//                 className="h-[50px] px-3 rounded-[10px] border border-[#6B6B6B] text-[20px] font-bold focus:outline-none"
//               />
//             </div>

//                        <div className="flex flex-col gap-2">
//               <span className="text-[12px] font-semibold text-[#1C1C1C]">Reason</span>
//               <div className="relative">
//                 <button
//                   type="button"
//                   onClick={() => setIsReasonOpen(!isReasonOpen)}
//                   className={cn(
//                     "flex h-[50px] w-full appearance-none items-center justify-between rounded-[10px] border border-[#6B6B6B] bg-white px-3 text-[14px] outline-none",
//                     reason ? 'text-[#1C1C1C]' : 'text-[#6B6B6B]'
//                   )}
//                 >
//                   {reason || 'Select reason'}
//                   <ChevronDown className={cn("size-5 text-[#1C1C1C] transition-transform", isReasonOpen && "rotate-180")} />
//                 </button>

//                 {/* Dropdown Menu */}
//                 {isReasonOpen && (
//                   <>
//                     {/* Click outside to close */}
//                     <div className="fixed inset-0 z-40" onClick={() => setIsReasonOpen(false)} />
                    
//                     <div className="absolute z-50 mt-1 max-h-[250px] w-full overflow-y-auto rounded-[10px] border border-[#E5E5E5] bg-white py-1 shadow-lg">
//                       {currentReasons.map((r) => (
//                         <button
//                           key={r}
//                           type="button"
//                           onClick={() => {
//                             setReason(r);
//                             setIsReasonOpen(false);
//                           }}
//                           className={cn(
//                             "w-full px-3 py-2 text-left text-[14px] text-[#1C1C1C] transition-colors",
//                             reason === r ? "bg-[#F0F0F0] font-semibold" : "hover:bg-[#F7F7F7]"
//                           )}
//                         >
//                           {r}
//                         </button>
//                       ))}
//                     </div>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>

//           <button
//             type="button"
//             className="mt-2 w-full py-[13px] bg-[#1C1C1C] text-white rounded-[10px] text-[16px] font-medium hover:bg-black transition-colors"
//           >
//             Submit
//           </button>
//         </div>
//       </div>

//       {/* Right Column (Transactions) */}
//       <div className="flex-1 flex flex-col gap-5">
//         <div className="flex items-center justify-between">
//           <div className="flex gap-2 bg-[#F7F7F7] rounded-[20px]">
//             {['All', 'Money Added', 'Money Spent', 'Refunds & Adjustments'].map((f, i) => (
//               <button
//                 type="button"
//                 key={f}
//                 className={cn(
//                   'px-[27px] py-[8.5px] rounded-[22px] text-[12px] font-medium',
//                   i === 0 ? 'bg-[#353535] text-white border-transparent' : 'text-[#1C1C1E]',
//                 )}
//               >
//                 {f}
//               </button>
//             ))}
//           </div>
//           <div className="relative w-[250px]">
//             <Search
//               className="absolute left-2 top-1/2 size-6 -translate-y-1/2 text-[#1C1C1C]"
//               strokeWidth={1.5}
//             />
//             <input
//               type="text"
//               placeholder="Search..."
//               className="w-full h-[34px] pl-9 pr-3 rounded-full border border-[#6B6B6B] border-[0.5px] text-[12px]"
//             />
//           </div>
//         </div>

//         <div className="flex flex-col gap-4">
//           {groupedTransactions.map((group) => (
//             <div key={group.date} className="flex flex-col gap-2">
//               <p className="text-[12px] font-medium text-[#6B6B6B]">{group.date}</p>
//               <div className="rounded-[15px] border border-[#E5E5E5] bg-white">
//                 {group.items.map((txn, idx) => (
//                   <div key={idx}>
//                     <div className="flex items-center gap-4 p-4">
//                       <div className={cn('size-10 rounded-full flex items-center justify-center shrink-0', txn.bg, txn.color)}>
//                         {txn.type === 'topup' && <Clock className="size-5" />}
//                         {txn.type === 'ride' && <CreditCard className="size-5" />}
//                         {txn.type === 'refund' && <RotateCcw className="size-5" />}
//                         {txn.type === 'bonus' && <Gift className="size-5" />}
//                         {txn.type === 'added' && <ShoppingBag className="size-5" />}
//                       </div>
//                       <div className="flex-1 min-w-0">
//                         <p className="text-[14px] font-semibold text-[#1C1C1C]">{txn.title}</p>
//                         <p className="text-[12px] text-[#6B6B6B]">{txn.desc}</p>
//                         <p className="text-[12px] text-[#6B6B6B]">ID: {txn.id}</p>
//                       </div>
//                       <div className="text-right shrink-0">
//                         <p className="text-[16px] font-bold text-[#1C1C1C]">{txn.amount}</p>
//                         <p className={cn('text-[12px] font-semibold', txn.color)}>{txn.status}</p>
//                       </div>
//                     </div>
//                     {idx < group.items.length - 1 && (
//                       <div className="mx-4 border-b border-[#E5E5E5]" />
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }



// // ==========================================
// // TAB 4: USER RATING
// // ==========================================
// function UserRatingTab() {
//   const ratings = [
//     { score: 5, percent: '30%' },
//     { score: 4, percent: '50%' },
//     { score: 3, percent: '70%' },
//     { score: 2, percent: '40%' },
//     { score: 1, percent: '60%' },
//   ];

//   const reviews = [
//     { name: 'John Doe', stars: 5, tags: ['Driving style', 'Route taken', 'Vehicle comfort'], time: '2sec ago' },
//     { name: 'John Doe', stars: 4, tags: ['Driving behavior', 'Pickup experience'], time: '2sec ago' },
//     { name: 'John Doe', stars: 5, tags: ['Driving behavior', 'Vehicle cleanness', 'Pickup experience'], time: '2sec ago' },
//     { name: 'John Doe', stars: 5, tags: ['Driving style', 'Vehicle comfort', 'Driving behavior', 'Vehicle cleanness'], time: '2sec ago' },
//     { name: 'John Doe', stars: 3, tags: ['Driving behavior', 'Pickup experience'], time: '2sec ago' },
//   ];

//   return (
//     <div className="flex gap-6">
//       {/* Left Column (Overall Rating) */}
//       <div className="w-[500px] shrink-0 flex flex-col gap-5 ">
//         <div className="bg-white  p-8  flex flex-col items-center shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)] rounded-[20px]">
          
//           <div className="flex items-center bg-[#F7F7F7]  gap-7.5 w-full p-2.5 mb-[50px] rounded-[15px]">
//             <div className="size-[90px] rounded-full bg-[#353535] text-white flex items-center justify-center text-[30px] font-bold">
//               3.0
//             </div>
//             <div className="flex gap-3">
//               {[1, 2, 3].map(s => <Star key={s} className="size-[30px] fill-[#FFB500] text-[#FFB500]" />)}
//               {[4, 5].map(s => <Star key={s} className="size-[30px] text-[#FFB500]" />)}
//             </div>
//           </div>

//           <div className="flex flex-col gap-[30px] w-full">
//             {ratings.map((r) => (
//               <div key={r.score} className="flex items-center gap-4">
//                 <span className="text-[14px] font-medium text-[#6B6B6B] w-12">{r.score} Star</span>
//                 <div className="flex-1 h-[25px] bg-[#F5F5F5] rounded-[5px] overflow-hidden">
//                   <div className="h-full bg-[#00A431] rounded-[5px]" style={{ width: r.percent }} />
//                 </div>
//                 <span className="text-[16px] font-bold text-[#1C1C1C] w-10 text-right">{r.percent}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Right Column (Reviews List) */}
//       <div className="flex-1 flex flex-col gap-2.5">
//         {reviews.map((rev, i) => (
//           <div key={i} className="bg-white border border-[#E5E5E5] border-[0.5px] rounded-[15px] p-[12px] flex items-center gap-4">
//              <div className="size-[50px] rounded-full bg-gray-200 overflow-hidden shrink-0">
//                 <img src={`https://i.pravatar.cc/150?img=${i + 20}`} alt="avatar" />
//              </div>
//              <div className="flex-1">
//                 <div className="flex items-center justify-between mb-1">
//                   <p className="text-[16px] font-bold text-[#1C1C1C]">{rev.name}</p>
//                   <span className="text-[12px] font-medium text-[#6B6B6B]">{rev.time}</span>
//                 </div>
//                 <div className="flex gap-[6.4px] mb-[7px]">
//                    {[1, 2, 3, 4, 5].map(s => (
//                      <Star key={s} className={cn("size-[18px]", s <= rev.stars ? "fill-[#FFB500] text-[#FFB500]" : "text-[#FFB500]")} />
//                    ))}
//                 </div>
//                 <div className="flex flex-wrap gap-[5px]">
//                    {rev.tags.map(tag => (
//                      <span key={tag} className="bg-[#F7F7F7] text-[#1C1C1C] px-[15px] py-[9px] rounded-[7px] text-[14px] font-medium">
//                        {tag}
//                      </span>
//                    ))}
//                 </div>
//              </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// src/components/directory/user-directory/user-profile-modal.tsx
import { 
  X, Mail, Phone, 
  Plus, Minus, Search,
  Clock, CreditCard, RotateCcw, Gift, ShoppingBag, 
  ChevronDown, Copy
} from 'lucide-react';
import { cn } from '@/utils/cn';
import type { User } from '@/types/directory.types';
import { storageUrl } from '@/utils/storage-url';
import refferalIcon from '@/assets/icons/refferalIcon.svg';
import AppleLogo from '@/assets/icons/Apple.svg';
import AndroidLogo from  '@/assets/icons/Android.svg';
import genderIcon from '@/assets/icons/gender-male.svg';
import userFunds from '@/assets/icons/userFunds.svg';
import wallet from '@/assets/icons/wallet.svg';
import date from '@/assets/icons/date2.svg';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { useState, useRef, useEffect } from 'react';
import { UserRideHistoryTab } from './user-ride-history-tab';
import { 
  ActivateDialog, 
  HoldDialog, 
  TemporaryBlockDialog, 
  SuspendDialog 
} from './user-status-dialogs';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getErrorMessage } from '@/apis/client';
import { userDetailsQuery, walletSummaryQuery, walletTransactionsQuery } from '../hooks/use-directory';
import type { WalletTransaction } from '@/types/directory.types';
import { Pagination } from '@/components/common/ui/pagination';
import { adjustUserFunds, updateRiderAccountStatus } from '../apis/directory.api';
import type { AccountStatusPayload } from '@/types/directory.types';
const ADD_REASONS = [
  'Promotional Bonus',
  'Goodwill Credit',
  'Refund Adjustment',
  'Referral Reward',
  'Compensation',
  'Manual Wallet Credit',
  'Other',
];

const DEDUCT_REASONS = [
  'Policy Violation',
  'Refund Reversal',
  'Duplicate Credit',
  'Incorrect Transaction',
  'Fraudulent Activity',
  'Manual Wallet Deduction',
  'Other',
];

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null; 
}

const TABS = [
  { id: 'personal', label: 'Personal Details' },
  { id: 'funds', label: 'Funds & Transaction' },
  { id: 'rides', label: 'Ride History' },
];

const getStatusLabel = (statusKey: string) => {
  const statusMap: Record<string, string> = {
    active: 'Active',
    hold: 'Hold',
    inactive: 'In-active',
    suspended: 'Suspended',
    blocked: 'Blocked',
    temporary_block: 'Temporary Block',
  };

  return statusMap[statusKey.toLowerCase()] || statusKey;
};

const formatBlockedTill = (value?: string | null) => {
  if (!value) return '';
  const d = apiDate(value);
  return d === '--' ? '' : `${d} • ${apiTime(value)}`;
};
 

const API_DT_RE = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];


const apiDate = (iso?: string | null) => {
  const m = iso?.match(API_DT_RE);
  return m ? `${m[3]} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : '--';
};


const apiTime = (iso?: string | null) => {
  const m = iso?.match(API_DT_RE);
  if (!m) return '';
  const h = Number(m[4]);
  return `${String(h % 12 || 12).padStart(2, '0')}:${m[5]} ${h >= 12 ? 'PM' : 'AM'}`;
};

// Figma style: "10min ago", "1h ago", "2d ago", "1w ago"
const timeAgo = (value?: string | null) => {
  if (!value) return '--';
  const t = new Date(value).getTime();
  if (Number.isNaN(t)) return '--';

  const mins = Math.floor(Math.max(0, Date.now() - t) / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}min ago`;

  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
};

export function UserProfileModal({ isOpen, onClose, user }: UserProfileModalProps) {
  const [activeTab, setActiveTab] = useState('personal');

  if (!isOpen || !user) return null;
  
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        overlayClassName={cn(
          'fixed left-[240px] right-0 top-[62px] bottom-0 z-40',
          'bg-black/20 backdrop-blur-sm',
        )}
        className={cn(
          'fixed bottom-0 left-[240px] right-0 top-[136px] z-50',
          'w-auto max-w-none translate-x-0 translate-y-0',
          'flex flex-col p-0 bg-white',
          'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">User Profile - {user.unique_id}</DialogTitle>
        <DialogDescription className="sr-only">
          View and manage user details, funds, and ride history.
        </DialogDescription>

        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
              'flex items-center justify-center gap-1.5 rounded-t-[10px]',
              'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
              'transition-colors',
            )}
          >
            <X className="size-5" />
            Close
          </button>
        </DialogClose>

        <div className="flex  p-[1px] border-b border-b-[#E5E5E5] bg-white shrink-0 m-[20px] mb-0 mx-[20px]">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex-1 text-center py-[6px] rounded-[7px] text-[12px] font-medium transition-colors',
                activeTab === tab.id ? 'bg-[#353535] text-white' : 'text-[#1C1C1C] hover:bg-[#F7F7F7]'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5 ">
          {activeTab === 'personal' && <PersonalDetailsTab user={user} />}
          {activeTab === 'funds' && <FundsTab user={user} />}
          {activeTab === 'rides' && <UserRideHistoryTab userId={user.id} />}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ==========================================
// TAB 1: PERSONAL DETAILS
// ==========================================
function PersonalDetailsTab({ user }: { user: User }) {
  const { data: details, isLoading } = useQuery(userDetailsQuery(user.id));

 const [blockedTill, setBlockedTill] = useState<string | null>(null);

  const queryClient = useQueryClient();

  const statusMutation = useMutation({
    mutationFn: (payload: AccountStatusPayload) =>
      updateRiderAccountStatus(user.id, payload),

    onSuccess: async () => {
      
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['user-details', user.id],
        }),
        queryClient.invalidateQueries({
          queryKey: ['directory-users'],
        }),
      ]);
    },
  });

    const [copiedKey, setCopiedKey] = useState<string | null>(null);

  
  const handleCopy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);

    setTimeout(() => {
      setCopiedKey(null);
    }, 1500);
  };

  const [status, setStatus] = useState<string>('Active');
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [isActivateOpen, setIsActivateOpen] = useState(false);
  const [isHoldOpen, setIsHoldOpen] = useState(false);
  const [isTempBlockOpen, setIsTempBlockOpen] = useState(false);
  const [isSuspendOpen, setIsSuspendOpen] = useState(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsStatusOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (details?.status_key) {
      setStatus(getStatusLabel(details.status_key));
    }
    setBlockedTill(
  details?.blocked_till != null ? String(details.blocked_till) : null
);
  }, [details?.status_key, details?.blocked_till]);

  if (isLoading || !details) {
    return <div className="p-10 text-center text-[#6B6B6B]">Loading profile...</div>;
  }

  const fullName = [details.first_name, details.last_name].filter(Boolean).join(' ') || '--';
 const joinedDate = apiDate(details.joined_at);

  return (
    <div className="flex gap-6 w-full mx-auto">
      
    
      <div className="flex-1 flex flex-col gap-5">
        
        {/* Profile Card */}
        <div className="bg-white rounded-[20px] p-5 shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)] flex items-center justify-between">
          
          <div className="flex items-center gap-[30px]">
            <div className="size-[140px] rounded-[15px] overflow-hidden bg-gray-200 shrink-0 border border-[#E5E5E5]">
              <img src={storageUrl(details.image) || `https://ui-avatars.com/api/?name=${fullName}&background=e5e7eb&color=6b7280&size=300`} alt={fullName} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex flex-col justify-center gap-1.5">
              <div className="flex items-center gap-3">
                <span className="bg-[#F7F7F7] px-[25.2px] py-2 rounded-[10px] text-[16px] font-semibold">ID:- {details.unique_id}</span>
              </div>
              <h3 className="text-[50px] font-bold text-[#1C1C1C] leading-tight">{fullName}</h3>
              <div className="flex items-center gap-4 mt-0.5 text-[16px] text-[#6B6B6B]">
                <span className="flex items-center gap-1.5 font-medium text-[16px] capitalize"><img src={genderIcon} alt="Gender Icon"  className='size-5.5'/> {details.gender || '--'}</span>
                <span className="flex items-center gap-1.5 font-medium text-[16px]"><img src={date} alt='Date Icon' className='size-5.5' /> Joined | {joinedDate}</span>
              </div>
            </div>
          </div>

          <div className = "flex flex-col justify-end h-full items-end">
            <div className="bg-[#F0F9C5] rounded-[10px] p-4  py-[13.5px] min-w-[160px]">
              <p className="text-[16px] text-[#1C1C1C] mb-1">Wallet Balance</p>
              <p className="text-[20px] font-bold text-[#1C1C1C]">${details.wallet_balance || '0.00'}</p>
            </div>
          </div>
        </div>

       
        <div className="grid grid-cols-[1fr_1fr] gap-5">
          
         
          <div className="flex flex-col gap-3  p-5 bg-white justify-between  shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)] rounded-[20px]">
            
            <div className="bg-white rounded-[12px] p-2 px-5  flex items-center justify-between ">
              <div className="flex flex-col gap-1 flex-1 items-center justify-center">
               <div className="flex gap-2.5 items-center">
                <img src={refferalIcon} alt="Referral Icon" />
                <div>
                 <span className="text-[12px]  flex items-center gap-2">
                  Referral Code
                </span>
                <span className="text-[16px] font-bold text-[#1C1C1C]">{details.referral_code || '--'}</span>
                </div>
               </div>
              </div>
              
              <div className="w-[1px] h-10 bg-[#E5E5E5] mx-4" />
              
              <div className="flex flex-col gap-1 flex-1 items-center justify-center">
              <div className="flex gap-2.5 items-center">
                {details.device_type === 'android' ? (
                  <img src={AndroidLogo} alt="Android Logo" />
                ) : (
                  <img src={AppleLogo} alt="Apple Logo" />
                )}
                <div>
                 <span className="text-[12px] text-[#6B6B6B] flex items-center gap-2">
                 Device Type
                </span>
                <span className="text-[16px] font-bold text-[#00A431] flex items-center gap-1.5 capitalize">
                   {details.device_type || '--'}
                </span>
                </div>
               </div>
              </div>
            </div>

            {/* Dynamic Status Selector Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <div 
                onClick={() => setIsStatusOpen(!isStatusOpen)}
                className={cn(
                  "border rounded-[10px] p-2 px-4 flex flex-col justify-center cursor-pointer select-none transition-colors",
                 
                  (status === 'Active' || status === 'Hold' || status === 'In-active') ? 'h-[55px]' : 'h-[75px]',
                  status === 'Active' ? 'border-[#00A431]' :
                  (status === 'Hold' || status === 'In-active') ? 'border-[#3B82F6]' : 
                 (status === 'Blocked' || status === 'Temporary Block')
  ? 'border-[#FFB500]' :
                  'border-[#DD4132]'
                )}
              >
                <div className="flex items-center justify-between">
                  <span className={cn(
                    "text-[16px] font-semibold",
                    status === 'Active' ? 'text-[#00A431]' :
                    (status === 'Hold' || status === 'In-active') ? 'text-[#3B82F6]' : 
                    (status === 'Blocked' || status === 'Temporary Block')
  ? 'text-[#FFB500]' :
                    'text-[#DD4132]'
                  )}>
                    {status}
                  </span>
                  <ChevronDown className={cn(
                    "size-4 transition-transform duration-200",
                    isStatusOpen && "rotate-180",
                    status === 'Active' ? 'text-[#00A431]' :
                    (status === 'Hold' || status === 'In-active') ? 'text-[#3B82F6]' : 
                    status === 'Blocked' ? 'text-[#FFB500]' :
                    'text-[#DD4132]'
                  )} />
                </div>
                
           {status === 'Temporary Block' ? (
  <span className="text-[14px] font-medium text-[#1C1C1C] leading-tight mt-1">
    {formatBlockedTill(blockedTill)}
  </span>
) : (status === 'Suspended' || status === 'Blocked') ? (
  <span className="text-[14px] font-medium text-[#1C1C1C] leading-tight mt-1 line-clamp-1" title={details.status_reason || ''}>
    {status === 'Suspended'
      ? (details.status_reason || 'No reason provided.') 
      : 'Account permanently blocked due to violations.'}
  </span>
) : null}
              </div>

              {/* Dropdown Menu */}
              {isStatusOpen && (
                <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white border border-[#E5E5E5] rounded-[10px] shadow-lg z-50 py-1 flex flex-col">
                  {['Active', 'Hold', 'Temporary Block', 'Suspended'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        if (option !== status) {
                          if (option === 'Active') setIsActivateOpen(true);
                          if (option === 'Hold') setIsHoldOpen(true);
                          if (option === 'Temporary Block') setIsTempBlockOpen(true);
                          if (option === 'Suspended') setIsSuspendOpen(true);
                        }
                        setIsStatusOpen(false);
                      }}
                      className={cn(
                        "text-left px-4 py-[7px] text-[16px] font-medium transition-colors",
                        status === option 
                          ? "bg-[#E5E5E5] text-[#1C1C1C] font-semibold" 
                          : "text-[#1C1C1C] hover:bg-[#F5F5F5]"
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Sub-column */}
          <div className=" flex flex-col justify-center ">
            <div className="flex items-center gap-4  p-3 pt-[12px] border-b border-b-[#E5E5E5]">
              <img src={date} className='size-6' />
               <div className="flex flex-col w-full">
                  <span className="text-[16px] font-medium ">Joining date | {joinedDate}</span>
               </div>
            </div>
           
            <div className="flex items-center gap-[15px] p-3 pb-[12px] border-b border-b-[#E5E5E5] w-full">
              <Mail className="size-6 text-[#1C1C1C] shrink-0" />
              <div className="flex flex-col w-full">
                <span className="text-[16px] font-medium">Email</span>
                <div className="h-[40px] flex items-center justify-between bg-[#F7F7F7] w-full px-3 rounded-[10px]">
                  <span className="text-[16px] font-medium text-[#1C1C1C]">
                    {details.email || '--'}
                  </span>
                {details.email && (
  <button
    type="button"
    onClick={() => handleCopy(details.email, 'profile-email')}
    className="shrink-0"
    title="Copy email"
  >
    {copiedKey === 'profile-email' ? (
      <span className="text-[10px] font-medium text-[#1C1C1C] px-1">
        Copied!
      </span>
    ) : (
      <Copy className="size-5 text-[#1C1C1C]" />
    )}
  </button>
)}
                </div>
              </div>
            </div>

         <div className="flex items-center gap-4 p-3 pt-[12px] rounded-[8px]">
  <Phone className="size-6 text-[#1C1c1c] shrink-0" />
  <div className="flex flex-col w-full">
    <span className="text-[16px] font-medium">Phone no.</span>
    <div className="h-[40px] flex items-center justify-between bg-[#F7F7F7] w-full px-3 rounded-[10px]">
      <span className="flex items-center gap-2 text-[16px] font-medium text-[#1C1C1C]">
        {String(details.country_code).includes('91') ? (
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
       {"+"} {details.country_code} {details.contact || '--'}
      </span>
     {details.contact && (
  <button
    type="button"
    onClick={() => handleCopy(`${details.country_code}${details.contact}`, 'profile-phone')}
    className="shrink-0"
    title="Copy phone number"
  >
    {copiedKey === 'profile-phone' ? (
      <span className="text-[10px] font-medium text-[#1C1C1C] px-1">
        Copied!
      </span>
    ) : (
      <Copy className="size-5 text-[#1C1C1C]" />
    )}
  </button>
)}
    </div>
  </div>
</div>
          </div>
        </div>
      </div>

      {/* Right Column (Stats Card) */}
      <div className="w-[360px] shrink-0 bg-white rounded-[20px] p-5 border border-[#E5E5E5] flex flex-col gap-4 " style={{height:"fit-content"}}>
        {[
   { label: 'Last App Open', value: timeAgo(details.activity.last_app_open_at) },
{ label: 'Last Ride Booked', value: timeAgo(details.activity.last_ride_booked_at) },
{ label: 'Last Ride Completed', value: timeAgo(details.activity.last_ride_completed_at) },
{ label: 'Last Wallet Top-up', value: timeAgo(details.activity.last_wallet_top_up_at) },
{ label: 'Last Notification Opened', value: timeAgo(details.activity.last_notification_opened_at) },      
{ label: 'Total Rides(Lifetime)', value: String(details.activity.total_rides ?? '--') },
          { label: 'Monthly Ride Count', value: String(details.activity.monthly_ride_count ?? '--').padStart(2, '0') },
        ].map((stat, i) => (
          <div key={i} className="flex items-center justify-between border-b border-[#E5E5E5] pb-4  ">
            <span className="text-[14px] ">{stat.label}</span>
            <span className="text-[14px] font-semibold text-[#1C1C1C]">{stat.value}</span>
          </div>
        ))}
      </div>

   <ActivateDialog
  open={isActivateOpen}
  onOpenChange={setIsActivateOpen}
  onConfirm={() => statusMutation.mutateAsync({ status: 'active' })}
  isPending={statusMutation.isPending}
  error={statusMutation.isError ? getErrorMessage(statusMutation.error) : null}
/>

<HoldDialog
  open={isHoldOpen}
  onOpenChange={setIsHoldOpen}
  onConfirm={() => statusMutation.mutateAsync({ status: 'hold' })}
  isPending={statusMutation.isPending}
  error={statusMutation.isError ? getErrorMessage(statusMutation.error) : null}
/>

<TemporaryBlockDialog
  open={isTempBlockOpen}
  onOpenChange={setIsTempBlockOpen}
  onConfirm={(blockedTill) =>
    statusMutation.mutateAsync({
      status: 'temporary_block',
      blocked_till: blockedTill,
    })
  }
  isPending={statusMutation.isPending}
  error={statusMutation.isError ? getErrorMessage(statusMutation.error) : null}
/>

<SuspendDialog
  open={isSuspendOpen}
  onOpenChange={setIsSuspendOpen}
  onConfirm={(reason) =>
    statusMutation.mutateAsync({
      status: 'suspended',
      reason,
    })
  }
  isPending={statusMutation.isPending}
  error={statusMutation.isError ? getErrorMessage(statusMutation.error) : null}
/>
    </div>
  );
}

// ==========================================
// TAB 2: FUNDS & TRANSACTIONS
// ==========================================


   const AMOUNT_RE = /^\d+(\.\d{1,2})?$/;

   const FILTER_TABS = [
  { label: 'All', value: 'all' },
  { label: 'Money Added', value: 'money_added' },
  { label: 'Money Spent', value: 'payments' },
  { label: 'Refunds & Adjustments', value: 'refunds' },
];

function useDebounce<T>(value: T, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

const fmtDate = (iso: string) => apiDate(iso);
const fmtTime = (iso: string) => apiTime(iso);

function getTxnStyle(txn: WalletTransaction) {
  const kind = txn.kind.toLowerCase();
  const status = txn.status.toLowerCase();
  if (status.includes('pending') || status.includes('await'))
    return { Icon: Clock, color: 'text-[#FFB500]', bg: 'bg-yellow-50' };
  if (status.includes('fail') || status.includes('reject'))
    return { Icon: Clock, color: 'text-[#DD4132]', bg: 'bg-red-50' };
  if (kind.includes('refund')) return { Icon: RotateCcw, color: 'text-blue-600', bg: 'bg-blue-50' };
  if (kind.includes('bonus') || kind.includes('adjust')) return { Icon: Gift, color: 'text-purple-600', bg: 'bg-purple-50' };
  if (kind.includes('ride') || kind.includes('payment')) return { Icon: CreditCard, color: 'text-[#00A431]', bg: 'bg-green-50' };
  return { Icon: ShoppingBag, color: 'text-[#00A431]', bg: 'bg-green-50' };
}

const statusLabel = (s: string) => {
  const t = s.replace(/_/g, ' ');
  return t.charAt(0).toUpperCase() + t.slice(1);
};

// ==========================================
// TAB 2: FUNDS & TRANSACTIONS
// ==========================================
function FundsTab({ user }: { user: User }) {
  const queryClient = useQueryClient();

  // Adjust funds form
  const [actionType, setActionType] = useState<'add' | 'deduct'>('add');
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [isReasonOpen, setIsReasonOpen] = useState(false);

  // Transactions list
  const [filter, setFilter] = useState('all');
  const [txnSearch, setTxnSearch] = useState('');
  const [txnPage, setTxnPage] = useState(1);
  const debouncedSearch = useDebounce(txnSearch);

  const { data: summary } = useQuery(walletSummaryQuery(user.id));
  const {
    data: txnData,
    isLoading: txnLoading,
    isFetching: txnFetching,
  } = useQuery(
    walletTransactionsQuery(user.id, {
      page: txnPage,
      limit: 20,
      filter,
      search: debouncedSearch,
    })
  );

  const items = txnData?.items ?? [];
  const walletBalance = summary?.balance ?? user.wallet_balance ?? '0.00';
  const pendingTopUp = summary?.pending_top_up;

  const adjust = useMutation({
    mutationFn: () => {
      const formatted = Number(amount.trim()).toFixed(2); // "5" -> "5.00"
      const signed = actionType === 'deduct' ? `-${formatted}` : formatted;
      return adjustUserFunds(user.id, { amount: signed, reason: reason.trim() });
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['directory-users'] }),
        queryClient.invalidateQueries({ queryKey: ['user-details', user.id] }),
        queryClient.invalidateQueries({ queryKey: ['wallet-summary', user.id] }),
        queryClient.invalidateQueries({ queryKey: ['wallet-transactions', user.id] }),
      ]);
      setAmount('');
      setReason('');
    },
  });

  const validAmount = AMOUNT_RE.test(amount.trim()) && Number(amount) > 0;
  const canSubmit = validAmount && reason !== '' && !adjust.isPending;

  const handleActionTypeChange = (newType: 'add' | 'deduct') => {
    setActionType(newType);
    setReason('');
    setIsReasonOpen(false);
    adjust.reset();
  };

  const currentReasons = actionType === 'add' ? ADD_REASONS : DEDUCT_REASONS;

  const groupedTransactions = items.reduce<{ date: string; items: WalletTransaction[] }[]>(
    (acc, txn) => {
      const date = fmtDate(txn.occurred_at);
      const last = acc[acc.length - 1];
      if (last && last.date === date) last.items.push(txn);
      else acc.push({ date, items: [txn] });
      return acc;
    },
    []
  );

  return (
    <div className="flex gap-6">
      {/* Left Column (User Funds) */}
      <div className="w-[320px] shrink-0 flex flex-col gap-2">
        <h3 className="text-[16px] font-bold text-[#1C1C1C] flex items-center gap-2.5 pt-4 pb-3">
          <img src={userFunds} /> User Funds
        </h3>
        <div className="flex flex-col justify-between h-full">
          <div className="flex flex-col gap-[15px]">
            <div>
              <div className="bg-[#F7F7F7] rounded-[10px] p-4 py-3 relative overflow-hidden">
                <span className="text-[14px] text-[#1C1C1C]">MIE Wallet</span>
                <p className="text-[25px] font-bold text-[#1C1C1C]">${walletBalance}</p>
                <img src={wallet} className="absolute right-[0px] bottom-[2px] text-[#E5E5E5] opacity-50" />
              </div>
              {pendingTopUp && (
                <p className="mt-2 rounded-md bg-yellow-50 px-3 py-2 text-[12px] font-medium text-[#B38200]">
                  Pending top-up: ${pendingTopUp.amount} ({pendingTopUp.id})
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-semibold text-[#1C1C1C]">Adjustment Type</span>
              <div className="flex bg-[#F7F7F7] p-1 rounded-[25px]">
                <button
                  type="button"
                  onClick={() => handleActionTypeChange('add')}
                  className={cn(
                    'flex-1 py-1.5 rounded-[25px] text-[14px] font-medium flex items-center justify-center gap-2.5',
                    actionType === 'add' ? 'bg-[#353535] text-[#FFFFFF]' : 'text-[#1C1C1C]',
                  )}
                >
                  <Plus className="size-4 rounded-full p-0.5 border" /> Add Funds
                </button>
                <button
                  type="button"
                  onClick={() => handleActionTypeChange('deduct')}
                  className={cn(
                    'flex-1 py-1.5 rounded-[25px] text-[14px] font-medium flex items-center justify-center gap-2.5',
                    actionType === 'deduct' ? 'bg-[#353535] text-[#FFFFFF]' : 'text-[#1C1C1C]',
                  )}
                >
                  <Minus className="size-4 rounded-full p-0.5 border" /> Deduct Funds
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-semibold text-[#1C1C1C]">Adjustment Amount</span>
              <input
                type="text"
                inputMode="decimal"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => {
                  const v = e.target.value;
                  if (v === '' || /^\d*\.?\d{0,2}$/.test(v)) setAmount(v);
                }}
                onBlur={() => {
                  if (amount !== '' && AMOUNT_RE.test(amount.trim())) {
                    setAmount(Number(amount).toFixed(2));
                  }
                }}
                className="h-[50px] px-3 rounded-[10px] border border-[#6B6B6B] text-[20px] font-bold focus:outline-none placeholder:text-[14px] placeholder:font-normal placeholder:text-[#6B6B6B]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-semibold text-[#1C1C1C]">Reason</span>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsReasonOpen(!isReasonOpen)}
                  className={cn(
                    'flex h-[50px] w-full appearance-none items-center justify-between rounded-[10px] border border-[#6B6B6B] bg-white px-3 text-[14px] outline-none',
                    reason ? 'text-[#1C1C1C]' : 'text-[#6B6B6B]'
                  )}
                >
                  {reason || 'Select reason'}
                  <ChevronDown className={cn('size-5 text-[#1C1C1C] transition-transform', isReasonOpen && 'rotate-180')} />
                </button>

                {isReasonOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsReasonOpen(false)} />
                    <div className="absolute z-50 mt-1 max-h-[250px] w-full overflow-y-auto rounded-[10px] border border-[#E5E5E5] bg-white py-1 shadow-lg">
                      {currentReasons.map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => {
                            setReason(r);
                            setIsReasonOpen(false);
                          }}
                          className={cn(
                            'w-full px-3 py-2 text-left text-[14px] text-[#1C1C1C] transition-colors',
                            reason === r ? 'bg-[#F0F0F0] font-semibold' : 'hover:bg-[#F7F7F7]'
                          )}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <div>
            {adjust.isError && (
              <p className="mt-2 rounded-md bg-[#FFEAE8] px-3 py-2 text-[11px] font-medium text-[#DD4132]">
                {getErrorMessage(adjust.error)}
              </p>
            )}
            <button
              type="button"
              disabled={!canSubmit}
              onClick={() => adjust.mutate()}
              className={cn(
                'mt-2 w-full py-[13px] rounded-[10px] text-[16px] font-medium transition-colors',
                canSubmit
                  ? 'bg-[#1C1C1C] text-white hover:bg-black'
                  : 'bg-[#E5E5E5] text-[#1C1C1C] cursor-not-allowed'
              )}
            >
              {adjust.isPending ? 'Submitting…' : 'Submit'}
            </button>
          </div>
        </div>
      </div>

      {/* Right Column (Transactions) */}
      <div className="flex-1 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="flex gap-2 bg-[#F7F7F7] rounded-[20px]">
            {FILTER_TABS.map((f) => (
              <button
                type="button"
                key={f.value}
                onClick={() => {
                  setFilter(f.value);
                  setTxnPage(1);
                }}
                className={cn(
                  'px-[27px] py-[8.5px] rounded-[22px] text-[12px] font-medium',
                  filter === f.value ? 'bg-[#353535] text-white border-transparent' : 'text-[#1C1C1E]',
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        
          <div className="relative w-[250px]">
            <Search
              className="absolute left-2 top-1/2 size-6 -translate-y-1/2 text-[#1C1C1C]"
              strokeWidth={1.5}
            />
            <input
              type="text"
              placeholder="Search..."
              value={txnSearch}
              onChange={(e) => {
                setTxnSearch(e.target.value);
                setTxnPage(1);
              }}
              className="w-full h-[34px] pl-9 pr-3 rounded-full border border-[#6B6B6B] border-[0.5px] text-[12px]"
            />
          </div>
        </div>
        <div className='flex w-full justify-end'>
            {txnData && (
              <Pagination
                page={txnPage}
                totalPages={Math.ceil((txnData.total || 0) / 20) || 1} 
                disabled={txnFetching}
                onPageChange={setTxnPage}
              />
            )}
            </div>

        <div className={cn('flex flex-col gap-4 transition-opacity', txnFetching && 'opacity-60')}>
          {txnLoading ? (
            <p className="p-10 text-center text-[#6B6B6B]">Loading transactions...</p>
          ) : items.length === 0 ? (
            <p className="p-10 text-center text-[#6B6B6B]">No transactions found.</p>
          ) : (
            groupedTransactions.map((group) => (
              <div key={group.date} className="flex flex-col gap-2">
                <p className="text-[12px] font-medium text-[#6B6B6B]">{group.date}</p>
                <div className="rounded-[15px] border border-[#E5E5E5] bg-white">
                  {group.items.map((txn, idx) => {
                    const { Icon, color, bg } = getTxnStyle(txn);
                    const isDebit = txn.amount.startsWith('-');
                    return (
                      <div key={txn.id}>
                        <div className="flex items-center gap-4 p-4">
                          <div className={cn('size-10 rounded-full flex items-center justify-center shrink-0', bg, color)}>
                            <Icon className="size-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[14px] font-semibold text-[#1C1C1C]">{txn.title}</p>
                            <p className="text-[12px] text-[#6B6B6B]">
                              {[txn.method, txn.booking_reference, fmtTime(txn.occurred_at)]
                                .filter(Boolean)
                                .join(' • ')}
                            </p>
                            <p className="text-[12px] text-[#6B6B6B]">ID: {txn.id}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-[16px] font-bold text-[#1C1C1C]">
                              {isDebit ? '-' : '+'}${txn.display_amount}
                            </p>
                            <p className={cn('text-[12px] font-semibold', color)}>
                              {statusLabel(txn.status)}
                            </p>
                          </div>
                        </div>
                        {idx < group.items.length - 1 && <div className="mx-4 border-b border-[#E5E5E5]" />}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

       
      </div>
    </div>
  );
}