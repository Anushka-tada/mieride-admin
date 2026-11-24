// src/components/directory/user-directory/user-profile-modal.tsx
import { useState } from 'react';
import { 
  X, Mail, Phone, Calendar, 
 ArrowRight, Plus, Minus, Search,
  Clock, CreditCard, RotateCcw, Gift, ShoppingBag, 
  ChevronDown, Star
} from 'lucide-react';
import { cn } from '@/utils/cn';
import type { User } from '@/types/directory.types';
import refferalIcon from '@/assets/icons/refferalIcon.svg';
import AppleLogo from '@/assets/icons/Apple.svg';
import AndroidLogo from  '@/assets/icons/Android.svg';
import genderIcon from '@/assets/icons/gender-male.svg';
import userFunds from '@/assets/icons/userFunds.svg';
import wallet from '@/assets/icons/wallet.svg';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null; 
}

const TABS = [
  { id: 'personal', label: 'Personal Details' },
  { id: 'funds', label: 'Funds & Transaction' },
  { id: 'rides', label: 'Ride History' },
  { id: 'ratings', label: 'User Rating' },
];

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
        <DialogTitle className="sr-only">User Profile - {user.name}</DialogTitle>
        <DialogDescription className="sr-only">
          View and manage user details, funds, and ride history.
        </DialogDescription>

        {/* Custom Close Button */}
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

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-5 ">
          {activeTab === 'personal' && <PersonalDetailsTab user={user} />}
          {activeTab === 'funds' && <FundsTab user={user} />}
          {activeTab === 'rides' && <RideHistoryTab />}
          {activeTab === 'ratings' && <UserRatingTab />}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ==========================================
// TAB 1: PERSONAL DETAILS
// ==========================================
function PersonalDetailsTab({ user }: { user: User }) {
  return (
    <div className="flex gap-6 w-full mx-auto">
      
      {/* Left Column (Main Content) */}
      <div className="flex-1 flex flex-col gap-5">
        
        {/* Profile Card */}
        <div className="bg-white rounded-[20px] p-5 shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)] flex items-center justify-between">
          
          <div className="flex items-center gap-[30px]">
            <div className="size-[140px] rounded-[15px] overflow-hidden bg-gray-200 shrink-0 border border-[#E5E5E5]">
              <img src={`https://i.pravatar.cc/300?u=${user.id}`} alt={user.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex flex-col justify-center gap-1.5">
              <div className="flex items-center gap-3">
                <span className="bg-[#F7F7F7]  px-5 py-2 rounded-[6px] text-[16px] font-semibold">ID:- {user.id}</span>
              
             
              </div>
              <h3 className="text-[50px] font-bold text-[#1C1C1C] leading-tight">{user.name}</h3>
              <div className="flex items-center gap-4 mt-0.5 text-[16px] text-[#6B6B6B]">
                <span className="flex items-center gap-1.5 font-medium"><img src={genderIcon} alt="Gender Icon"  className='size-5.5'/> Male</span>
                <span className="flex items-center gap-1.5 font-medium"><Calendar className="size-5.5 text-[#1C1C1C]" /> Joined | 21 Mar 2023</span>
              </div>
            </div>
          </div>

            <div className = "flex flex-col justify-between h-full items-end">
              <span className={cn("px-3 py-1.5 w-[80px] rounded-[6px] text-center text-[12px] font-semibold", user.status === 'Active' ? 'bg-[#E2FFEB] text-[#00A431]' : 'bg-[#FFECEB] text-[#DD4132]')}>{user.status}</span>
             

          <div className="bg-[#F0F9C5] rounded-[10px] p-4  min-w-[160px]">
            <p className="text-[16px] text-[#1C1C1C] mb-1">Wallet Balance</p>
            <p className="text-[20px] font-bold text-[#1C1C1C]">{user.wallet}</p>
          </div>
          </div>
        </div>

        {/* Lower Details Layout */}
        <div className="grid grid-cols-[1fr_1fr] gap-5">
          
          {/* Left Sub-column */}
          <div className="flex flex-col gap-3  p-5 bg-white  shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)] rounded-[20px]">
            {/* Referral & Device Card */}
            <div className="bg-white rounded-[12px] p-2 px-5  flex items-center justify-between ">
              <div className="flex flex-col gap-1 flex-1 items-center justify-center">
               <div className="flex gap-3 items-center">
                <img src={refferalIcon} alt="Referral Icon" />
                <div>
                 <span className="text-[12px]  flex items-center gap-2">
                  Referral Code
                </span>
                <span className="text-[16px] font-bold text-[#1C1C1C]">XVIHT04</span>
                </div>
               </div>
              </div>
              
              <div className="w-[1px] h-10 bg-[#E5E5E5] mx-4" />
              
              <div className="flex flex-col gap-1 flex-1 items-center justify-center">
              <div className="flex gap-3 items-center">
                {user.device === 'Android' ? (
                  <img src={AndroidLogo} alt="Android Logo" />
                ) : (
                  <img src={AppleLogo} alt="Apple Logo" />
                )}
                <div>
                 <span className="text-[12px] text-[#6B6B6B] flex items-center gap-2">
                 Device Type
                </span>
                <span className="text-[16px] font-bold text-[#00A431] flex items-center gap-1.5">
                   {user.device === 'Android' ? 'Android' : 'Apple'}
                </span>
                </div>
               </div>
              </div>
            </div>

            {/* Temporary Block Card */}
            <div className=" border border-[#FFB500] rounded-[10px] p-2 flex flex-col h-[75px] justify-center">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[16px] font-semibold text-[#FFB500]">Temporary Block</span>
                <ChevronDown className="size-4 text-[#FFB500]" />
              </div>
              <span className="text-[14px] font-medium text-[#1C1C1C]">01 Nov 2026 • 03:25 PM</span>
            </div>
          </div>

          {/* Right Sub-column */}
          <div className=" flex flex-col justify-center ">
            <div className="flex items-center gap-4  p-3 pb-[23px] border-b border-b-[#E5E5E5] rounded-[8px]">
               <Mail className="size-6 text-[#1C1c1c] shrink-0" />
               <div className="flex flex-col w-full">
                  <span className="text-[16px] ">Email</span>
                  <span className="h-[40px] flex items-center bg-[#F7F7F7] w-full px-3 text-[16px] font-medium text-[#1C1C1C] rounded-[10px]">{user.email}</span>
               </div>
            </div>
            <div className="flex items-center gap-4  p-3 pt-[23px] rounded-[8px]">
               <Phone className="size-6 text-[#1C1c1c] shrink-0" />
               <div className="flex flex-col w-full">
                  <span className="text-[16px] ">Phone no.</span>
                  <span className="h-[40px] flex items-center bg-[#F7F7F7] w-full px-3 text-[16px] font-medium text-[#1C1C1C] rounded-[10px] flex items-center gap-2">
                    <span className="text-[16px]">🇨🇦</span> {user.phone}
                  </span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column (Stats Card) */}
      <div className="w-[320px] shrink-0 bg-white rounded-[20px] p-6 border border-[#E5E5E5] shadow-sm flex flex-col gap-4">
        {[
          { label: 'Last App Open', value: '2d ago' },
          { label: 'Last Ride Booked', value: '1h ago' },
          { label: 'Last Ride Completed', value: '5h ago' },
          { label: 'Last Wallet Top-up', value: '1w ago' },
          { label: 'Last Notification Opened', value: '10min ago' },
          { label: 'Total Rides(Lifetime)', value: '75' },
          { label: 'Monthly Ride Count', value: '06' },
        ].map((stat, i) => (
          <div key={i} className="flex items-center justify-between border-b border-[#E5E5E5] pb-3 last:border-0 last:pb-0">
            <span className="text-[14px] ">{stat.label}</span>
            <span className="text-[14px] font-semibold text-[#1C1C1C]">{stat.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// TAB 2: FUNDS & TRANSACTIONS
// ==========================================
function FundsTab({ user }: { user: User }) {
  const [actionType, setActionType] = useState<'add' | 'deduct'>('add');

  const transactions = [
    { type: 'topup', title: 'Wallet top-up', desc: 'Interac E-Transfer • 09:40 AM', id: 'TXN-00008', amount: '+$100.00', status: 'Awaiting approval', date: '02 Nov 2026', color: 'text-[#FFB500]', bg: 'bg-yellow-50' },
    { type: 'ride', title: 'Ride payment', desc: 'MIE-00001 • 09:40 AM', id: 'TXN-00008', amount: '-$35.00', status: 'Completed', date: '02 Nov 2026', color: 'text-[#00A431]', bg: 'bg-green-50' },
    { type: 'refund', title: 'Ride refund', desc: 'MIE-00001 • 09:40 AM', id: 'TXN-00008', amount: '+$20.00', status: 'Completed', date: '01 Nov 2026', color: 'text-blue-600', bg: 'bg-blue-50' },
    { type: 'bonus', title: 'Bonus credit', desc: 'Top-up offer • 09:40 AM', id: 'TXN-00008', amount: '+$24.00', status: 'Completed', date: '01 Nov 2026', color: 'text-purple-600', bg: 'bg-purple-50' },
    { type: 'added', title: 'Money added', desc: 'Interac E-Transfer • 09:40 AM', id: 'TXN-00008', amount: '+$150.00', status: 'Completed', date: '01 Nov 2026', color: 'text-[#00A431]', bg: 'bg-green-50' },
  ];

  const groupedTransactions = transactions.reduce<{ date: string; items: typeof transactions }[]>((acc, txn) => {
    const lastGroup = acc[acc.length - 1];
    if (lastGroup && lastGroup.date === txn.date) {
      lastGroup.items.push(txn);
    } else {
      acc.push({ date: txn.date, items: [txn] });
    }
    return acc;
  }, []);

  return (
    <div className="flex gap-6">
      {/* Left Column (User Funds) */}
      <div className="w-[320px] shrink-0 flex flex-col gap-2">
        <h3 className="text-[16px] font-bold text-[#1C1C1C] flex items-center gap-2.5 pt-4 pb-3">
          <img src={userFunds} /> User Funds
        </h3>
        <div className="flex flex-col justify-between h-full">
          <div className="flex flex-col gap-[15px]">
            <div className="bg-[#F7F7F7] rounded-[10px] p-4 py-3 relative overflow-hidden">
              <span className="text-[14px] text-[#1C1C1C]">MIE Wallet</span>
              <p className="text-[25px] font-bold text-[#1C1C1C]">{user.wallet || '$0.00'}</p>
              <img src={wallet} className="absolute right-[0px] bottom-[2px] text-[#E5E5E5] opacity-50" />
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-semibold text-[#1C1C1C]">Adjustment Type</span>
              <div className="flex bg-[#F7F7F7] p-1 rounded-[25px]">
                <button 
                  type="button"
                  onClick={() => setActionType('add')}
                  className={cn(
                    'flex-1 py-1.5 rounded-[25px] text-[14px] font-medium flex items-center justify-center gap-2.5',
                    actionType === 'add' ? 'bg-[#353535] text-[#FFFFFF]' : 'text-[#1C1C1C]',
                  )}
                >
                  <Plus className="size-4 rounded-full p-0.5 border" /> Add Funds
                </button>
                <button
                  type="button"
                  onClick={() => setActionType('deduct')}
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
                defaultValue="$10.00"
                className="h-[50px] px-3 rounded-[10px] border border-[#6B6B6B] text-[20px] font-bold focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-semibold text-[#1C1C1C]">Reason</span>
              <select className="h-[50px] px-3 rounded-[10px] border border-[#6B6B6B] text-[14px] focus:outline-none bg-white">
                <option>Select reason</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            className="mt-2 w-full py-[13px] bg-[#1C1C1C] text-white rounded-[10px] text-[16px] font-medium hover:bg-black transition-colors"
          >
            Submit
          </button>
        </div>
      </div>

      {/* Right Column (Transactions) */}
      <div className="flex-1 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="flex gap-2 bg-[#F7F7F7] rounded-[20px]">
            {['All', 'Money Added', 'Money Spent', 'Refunds & Adjustments'].map((f, i) => (
              <button
                type="button"
                key={f}
                className={cn(
                  'px-[27px] py-[8.5px] rounded-[22px] text-[12px] font-medium',
                  i === 0 ? 'bg-[#353535] text-white border-transparent' : 'text-[#1C1C1E]',
                )}
              >
                {f}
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
              className="w-full h-[34px] pl-9 pr-3 rounded-full border border-[#6B6B6B] border-[0.5px] text-[12px]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {groupedTransactions.map((group) => (
            <div key={group.date} className="flex flex-col gap-2">
              <p className="text-[12px] font-medium text-[#6B6B6B]">{group.date}</p>
              <div className="rounded-[15px] border border-[#E5E5E5] bg-white">
                {group.items.map((txn, idx) => (
                  <div key={idx}>
                    <div className="flex items-center gap-4 p-4">
                      <div className={cn('size-10 rounded-full flex items-center justify-center shrink-0', txn.bg, txn.color)}>
                        {txn.type === 'topup' && <Clock className="size-5" />}
                        {txn.type === 'ride' && <CreditCard className="size-5" />}
                        {txn.type === 'refund' && <RotateCcw className="size-5" />}
                        {txn.type === 'bonus' && <Gift className="size-5" />}
                        {txn.type === 'added' && <ShoppingBag className="size-5" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-semibold text-[#1C1C1C]">{txn.title}</p>
                        <p className="text-[12px] text-[#6B6B6B]">{txn.desc}</p>
                        <p className="text-[12px] text-[#6B6B6B]">ID: {txn.id}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[16px] font-bold text-[#1C1C1C]">{txn.amount}</p>
                        <p className={cn('text-[12px] font-semibold', txn.color)}>{txn.status}</p>
                      </div>
                    </div>
                    {idx < group.items.length - 1 && (
                      <div className="mx-4 border-b border-[#E5E5E5]" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// TAB 3: RIDE HISTORY
// ==========================================
function RideHistoryTab() {
  const rides = [
    { route: 'Brampton → Bolton', tags: 'Standard Ride • Sharing Assured • 1 Passenger', schedule: 'Scheduled • 09:40 AM', amount: '$5.00 Fee', status: 'Complete', date: '02 Nov 2026', statusColor: 'bg-green-100 text-green-700' },
    { route: 'Caledon → Waterloo', tags: 'Multi-Stop • Personal Saver • 4 Seater', schedule: 'Scheduled • 09:40 AM', amount: '$54.00', status: 'Complete', date: '02 Nov 2026', statusColor: 'bg-green-100 text-green-700' },
    { route: 'Caledon → Waterloo', tags: 'Multi-Stop • Personal Express • 6 Seater', schedule: 'Scheduled • 09:40 AM', amount: '$54.00', status: 'Refunded', date: '02 Nov 2026', statusColor: 'bg-blue-100 text-blue-700' },
    { route: 'Brampton → Bolton', tags: 'Special Deal • Sharing Assured • 4 Passenger', schedule: 'Scheduled • 09:40 AM', amount: '$5.00 fee', status: 'Cancelled', date: '01 Nov 2026', statusColor: 'bg-red-100 text-red-700' },
    { route: 'Caledon → Waterloo', tags: 'Standard Ride • Sharing Saver • 2 Passenger', schedule: 'Scheduled • 09:40 AM', amount: '$20.00 refund', status: 'Refunded', date: '01 Nov 2026', statusColor: 'bg-blue-100 text-blue-700' },
  ];

  const groupedRides = rides.reduce<{ date: string; items: typeof rides }[]>((acc, ride) => {
    const lastGroup = acc[acc.length - 1];
    if (lastGroup && lastGroup.date === ride.date) {
      lastGroup.items.push(ride);
    } else {
      acc.push({ date: ride.date, items: [ride] });
    }
    return acc;
  }, []);

  return (
    <div className="flex flex-col gap-6 bg-white  min-h-[500px]">
      <div className="flex items-center justify-between">
        <div className="flex gap-0 bg-[#F7F7F7] rounded-[20px]">
          {['All Rides', 'Completed', 'Cancelled', 'Refunded', 'No-Show'].map((f, i) => (
            <button key={f} className={cn("px-[34px] py-[8.5px] rounded-[22px] text-[12px] font-medium", i === 0 ? "bg-[#353535] text-white border-transparent" : " text-[#1C1C1E] ")}>
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-[350px]">
          <Search
            className="absolute left-2 top-1/2 size-6 -translate-y-1/2 text-[#1C1C1C]"
            strokeWidth={1.5}
          />
          <input type="text" placeholder="Search..." className="w-full h-[38px] pl-9 pr-3 rounded-full border border-[#6B6B6B] border-[0.5px] text-[13px]" />
        </div>
      </div>

     <div className="flex flex-col gap-4">
  {groupedRides.map((group) => (
    <div key={group.date} className="flex flex-col gap-2">
      <p className="text-[12px] font-medium text-[#6B6B6B]">{group.date}</p>
      <div className="rounded-[15px] border border-[#E5E5E5] bg-white">
        {group.items.map((ride, idx) => (
          <div key={idx}>
            <div className="flex items-center gap-2.5 p-4">
              <div className="size-10 rounded-[10px] bg-[#F3FFC4] text-[#1C1C1C] flex items-center justify-center font-bold text-[14px] shrink-0">
                JD
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-semibold text-[#1C1C1C]">{ride.route}</p>
                <p className="text-[12px] text-[#6B6B6B]">{ride.tags}</p>
                <p className="text-[12px] text-[#6B6B6B]">{ride.schedule}</p>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <div className="flex items-center gap-3">
                  <span className="text-[16px] font-bold text-[#1C1C1C]">{ride.amount}</span>
                  <span className={cn("px-3.5 py-0.5 rounded-[5px] text-[12px] font-medium", ride.statusColor)}>
                    {ride.status}
                  </span>
                </div>
                <button className="text-[12px] font-medium text-[#6B6B6B] flex items-center gap-1 hover:text-[#1C1C1C]">
                  View details <ArrowRight className="size-3" />
                </button>
              </div>
            </div>
            {idx < group.items.length - 1 && (
              <div className="mx-4 border-b border-[#E5E5E5]" />
            )}
          </div>
        ))}
      </div>
    </div>
  ))}
</div>
    </div>
  );
}

// ==========================================
// TAB 4: USER RATING
// ==========================================
function UserRatingTab() {
  const ratings = [
    { score: 5, percent: '30%' },
    { score: 4, percent: '50%' },
    { score: 3, percent: '70%' },
    { score: 2, percent: '40%' },
    { score: 1, percent: '60%' },
  ];

  const reviews = [
    { name: 'John Doe', stars: 5, tags: ['Driving style', 'Route taken', 'Vehicle comfort'], time: '2sec ago' },
    { name: 'John Doe', stars: 4, tags: ['Driving behavior', 'Pickup experience'], time: '2sec ago' },
    { name: 'John Doe', stars: 5, tags: ['Driving behavior', 'Vehicle cleanness', 'Pickup experience'], time: '2sec ago' },
    { name: 'John Doe', stars: 5, tags: ['Driving style', 'Vehicle comfort', 'Driving behavior', 'Vehicle cleanness'], time: '2sec ago' },
    { name: 'John Doe', stars: 3, tags: ['Driving behavior', 'Pickup experience'], time: '2sec ago' },
  ];

  return (
    <div className="flex gap-6">
      {/* Left Column (Overall Rating) */}
      <div className="w-[500px] shrink-0 flex flex-col gap-5 ">
        <div className="bg-white  p-8  flex flex-col items-center shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)] rounded-[20px]">
          
          <div className="flex items-center bg-[#F7F7F7]  gap-7.5 w-full p-2.5 mb-[50px] rounded-[15px]">
            <div className="size-[90px] rounded-full bg-[#353535] text-white flex items-center justify-center text-[30px] font-bold">
              3.0
            </div>
            <div className="flex gap-3">
              {[1, 2, 3].map(s => <Star key={s} className="size-[30px] fill-[#FFB500] text-[#FFB500]" />)}
              {[4, 5].map(s => <Star key={s} className="size-[30px] text-[#FFB500]" />)}
            </div>
          </div>

          <div className="flex flex-col gap-[30px] w-full">
            {ratings.map((r) => (
              <div key={r.score} className="flex items-center gap-4">
                <span className="text-[14px] font-medium text-[#6B6B6B] w-12">{r.score} Star</span>
                <div className="flex-1 h-[25px] bg-[#F5F5F5] rounded-[5px] overflow-hidden">
                  <div className="h-full bg-[#00A431] rounded-[5px]" style={{ width: r.percent }} />
                </div>
                <span className="text-[16px] font-bold text-[#1C1C1C] w-10 text-right">{r.percent}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column (Reviews List) */}
      <div className="flex-1 flex flex-col gap-2.5">
        {reviews.map((rev, i) => (
          <div key={i} className="bg-white border border-[#E5E5E5] border-[0.5px] rounded-[15px] p-[12px] flex items-center gap-4">
             <div className="size-[50px] rounded-full bg-gray-200 overflow-hidden shrink-0">
                <img src={`https://i.pravatar.cc/150?img=${i + 20}`} alt="avatar" />
             </div>
             <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[16px] font-bold text-[#1C1C1C]">{rev.name}</p>
                  <span className="text-[12px] font-medium text-[#6B6B6B]">{rev.time}</span>
                </div>
                <div className="flex gap-[6.4px] mb-[7px]">
                   {[1, 2, 3, 4, 5].map(s => (
                     <Star key={s} className={cn("size-[18px]", s <= rev.stars ? "fill-[#FFB500] text-[#FFB500]" : "text-[#FFB500]")} />
                   ))}
                </div>
                <div className="flex flex-wrap gap-[5px]">
                   {rev.tags.map(tag => (
                     <span key={tag} className="bg-[#F7F7F7] text-[#1C1C1C] px-[15px] py-[9px] rounded-[7px] text-[14px] font-medium">
                       {tag}
                     </span>
                   ))}
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}