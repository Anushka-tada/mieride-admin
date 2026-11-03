// src/components/directory/user-directory/user-profile-modal.tsx
import { useState } from 'react';
import { 
  X, Mail, Phone, Calendar, User as UserIcon, 
  Wallet, ArrowRight, Plus, Minus, Search,
  Clock, CreditCard, RotateCcw, Gift, ShoppingBag, 
  ChevronDown, Star
} from 'lucide-react';
import { cn } from '@/utils/cn';
import type { User } from '@/types/directory.types';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-[1200px] h-[90vh] rounded-[20px] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Header & Close Button */}
        <div className="flex items-center justify-end px-6 py-4">
          <button onClick={onClose} className="flex items-center gap-2 px-5 py-2.5 bg-[#1C1C1C] text-white rounded-[8px] text-[13px] font-semibold hover:bg-black transition-colors shadow-sm">
            <X className="size-4" /> Close
          </button>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 px-6 pb-6">
          {TABS.map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex-1 max-w-[250px] py-3 rounded-[10px] text-[14px] font-semibold transition-colors border",
                activeTab === tab.id 
                  ? "bg-[#353535] text-white border-transparent shadow-md" 
                  : "bg-white text-[#1C1C1C] border-[#E5E5E5] hover:bg-gray-50"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto px-8 pb-8 bg-[#F8F9FA] rounded-t-[30px] border-t border-[#E5E5E5]">
          
          {activeTab === 'personal' && <PersonalDetailsTab user={user} />}
          {activeTab === 'funds' && <FundsTab user={user} />}
          {activeTab === 'rides' && <RideHistoryTab />}
          {activeTab === 'ratings' && <UserRatingTab />}

        </div>
      </div>
    </div>
  );
}

// ==========================================
// TAB 1: PERSONAL DETAILS
// ==========================================
function PersonalDetailsTab({ user }: { user: User }) {
  return (
    <div className="flex gap-6 pt-6">
      {/* Left Column */}
      <div className="flex-1 flex flex-col gap-5">
        
        {/* Profile Card */}
        <div className="bg-white rounded-[15px] p-6 border border-[#E5E5E5] shadow-sm flex gap-6 relative">
          <div className="size-[100px] rounded-[15px] overflow-hidden bg-gray-200 shrink-0 border border-[#E5E5E5]">
            <img src={`https://i.pravatar.cc/300?u=${user.id}`} alt={user.name} className="w-full h-full object-cover" />
          </div>
          
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-[#F3F4F6] text-[#1C1C1C] px-3 py-1 rounded-[6px] text-[12px] font-semibold border border-[#E5E5E5]">ID:- {user.id}</span>
              <span className={cn("px-3 py-1 rounded-[6px] text-[11px] font-bold", user.status === 'Active' ? 'bg-[#E2FFEB] text-[#00A431]' : 'bg-[#FFECEB] text-[#DD4132]')}>{user.status}</span>
            </div>
            <h3 className="text-[32px] font-bold text-[#1C1C1C] leading-tight">{user.name}</h3>
            <div className="flex items-center gap-4 mt-2 text-[13px] text-[#6B6B6B]">
              <span className="flex items-center gap-1.5 font-medium"><UserIcon className="size-4" /> Male</span>
              <span className="flex items-center gap-1.5 font-medium"><Calendar className="size-4" /> Joined | 21 Mar 2023</span>
            </div>
          </div>

          <div className="absolute top-6 right-6 bg-[#F3FFC4] rounded-[10px] p-4 text-center min-w-[140px]">
            <p className="text-[12px] font-semibold text-[#6B6B6B] mb-1">Wallet Balance</p>
            <p className="text-[22px] font-bold text-[#1C1C1C]">{user.wallet}</p>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-[1fr_1fr_1.5fr] gap-4">
          <div className="bg-white border border-[#E5E5E5] rounded-[10px] p-4 flex flex-col gap-1 shadow-sm">
            <span className="text-[12px] text-[#6B6B6B] flex items-center gap-2"><UserIcon className="size-4"/> Referral Code</span>
            <span className="text-[16px] font-bold text-[#1C1C1C]">XVIHT04</span>
          </div>
          <div className="bg-white border border-[#E5E5E5] rounded-[10px] p-4 flex flex-col gap-1 shadow-sm">
            <span className="text-[12px] text-[#6B6B6B] flex items-center gap-2"><Phone className="size-4"/> Device Type</span>
            <span className="text-[16px] font-bold text-[#00A431] flex items-center gap-2">
               {user.device === 'Android' ? '🤖 Android' : '🍎 Apple'}
            </span>
          </div>
          <div className="bg-[#FFF8E6] border border-[#FBBF24] rounded-[10px] p-4 flex flex-col justify-center shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[14px] font-bold text-[#AA7B0A]">Temporary Block</span>
              <ChevronDown className="size-4 text-[#AA7B0A]" />
            </div>
            <span className="text-[13px] font-medium text-[#1C1C1C]">01 Nov 2026 • 03:25 PM</span>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white border border-[#E5E5E5] rounded-[15px] p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-4">
             <Mail className="size-5 text-[#6B6B6B]" />
             <div className="flex flex-col">
                <span className="text-[12px] text-[#6B6B6B]">Email</span>
                <span className="text-[14px] font-semibold text-[#1C1C1C]">{user.email}</span>
             </div>
          </div>
          <div className="h-[1px] w-full bg-[#E5E5E5]" />
          <div className="flex items-center gap-4">
             <Phone className="size-5 text-[#6B6B6B]" />
             <div className="flex flex-col">
                <span className="text-[12px] text-[#6B6B6B]">Phone no.</span>
                <span className="text-[14px] font-semibold text-[#1C1C1C]">{user.phone}</span>
             </div>
          </div>
        </div>
      </div>

      {/* Right Column (Stats) */}
      <div className="w-[320px] shrink-0 bg-white rounded-[15px] p-6 border border-[#E5E5E5] shadow-sm flex flex-col gap-5">
        {[
          { label: 'Last App Open', value: '2d ago' },
          { label: 'Last Ride Booked', value: '1h ago' },
          { label: 'Last Ride Completed', value: '5h ago' },
          { label: 'Last Wallet Top-up', value: '1w ago' },
          { label: 'Last Notification Opened', value: '10min ago' },
          { label: 'Total Rides(Lifetime)', value: '75' },
          { label: 'Monthly Ride Count', value: '06' },
        ].map((stat, i) => (
          <div key={i} className="flex items-center justify-between border-b border-[#F3F4F6] pb-3 last:border-0 last:pb-0">
            <span className="text-[13px] text-[#6B6B6B] font-medium">{stat.label}</span>
            <span className="text-[13px] font-bold text-[#1C1C1C]">{stat.value}</span>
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
    { type: 'topup', title: 'Wallet top-up', desc: 'Interac E-Transfer • 09:40 AM', id: 'TXN-00008', amount: '+$100.00', status: 'Awaiting approval', date: '02 Nov 2026', color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { type: 'ride', title: 'Ride payment', desc: 'MIE-00001 • 09:40 AM', id: 'TXN-00008', amount: '-$35.00', status: 'Completed', date: '02 Nov 2026', color: 'text-green-600', bg: 'bg-green-50' },
    { type: 'refund', title: 'Ride refund', desc: 'MIE-00001 • 09:40 AM', id: 'TXN-00008', amount: '+$20.00', status: 'Completed', date: '01 Nov 2026', color: 'text-blue-600', bg: 'bg-blue-50' },
    { type: 'bonus', title: 'Bonus credit', desc: 'Top-up offer • 09:40 AM', id: 'TXN-00008', amount: '+$24.00', status: 'Completed', date: '01 Nov 2026', color: 'text-purple-600', bg: 'bg-purple-50' },
    { type: 'added', title: 'Money added', desc: 'Interac E-Transfer • 09:40 AM', id: 'TXN-00008', amount: '+$150.00', status: 'Completed', date: '01 Nov 2026', color: 'text-green-600', bg: 'bg-green-50' },
  ];

  return (
    <div className="flex gap-6 pt-6">
      {/* Left Column (User Funds) */}
      <div className="w-[320px] shrink-0 flex flex-col gap-5">
        <div className="bg-white border border-[#E5E5E5] rounded-[15px] p-6 shadow-sm flex flex-col gap-5">
          <h3 className="text-[16px] font-bold text-[#1C1C1C] flex items-center gap-2">
             <Wallet className="size-5" /> User Funds
          </h3>
          
          <div className="bg-[#F8F9FA] rounded-[10px] p-4 relative overflow-hidden">
            <span className="text-[13px] text-[#6B6B6B] font-medium">MIE Wallet</span>
            <p className="text-[24px] font-bold text-[#1C1C1C] mt-1">{user.wallet || '$0.00'}</p>
            <Wallet className="absolute right-[-10px] bottom-[-10px] size-20 text-[#E5E5E5] opacity-50" />
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-semibold text-[#1C1C1C]">Adjustment Type</span>
            <div className="flex bg-[#F3F4F6] p-1 rounded-[8px]">
              <button onClick={() => setActionType('add')} className={cn("flex-1 py-1.5 rounded-[6px] text-[13px] font-medium flex items-center justify-center gap-1", actionType === 'add' ? "bg-white shadow-sm text-[#1C1C1C]" : "text-[#6B6B6B]")}>
                <Plus className="size-4" /> Add Funds
              </button>
              <button onClick={() => setActionType('deduct')} className={cn("flex-1 py-1.5 rounded-[6px] text-[13px] font-medium flex items-center justify-center gap-1", actionType === 'deduct' ? "bg-white shadow-sm text-[#1C1C1C]" : "text-[#6B6B6B]")}>
                <Minus className="size-4" /> Deduct Funds
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-semibold text-[#1C1C1C]">Adjustment Amount</span>
            <input type="text" defaultValue="$10.00" className="h-[40px] px-3 rounded-[8px] border border-[#E5E5E5] text-[14px] font-semibold focus:outline-none" />
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-semibold text-[#1C1C1C]">Reason</span>
            <select className="h-[40px] px-3 rounded-[8px] border border-[#E5E5E5] text-[14px] focus:outline-none bg-white">
              <option>Select reason</option>
            </select>
          </div>

          <button className="mt-2 w-full py-3 bg-[#1C1C1C] text-white rounded-[8px] text-[14px] font-semibold hover:bg-black transition-colors">
            Submit
          </button>
        </div>
      </div>

      {/* Right Column (Transactions) */}
      <div className="flex-1 bg-white border border-[#E5E5E5] rounded-[15px] p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {['All', 'Money Added', 'Money Spent', 'Refunds & Adjustments'].map((f, i) => (
              <button key={f} className={cn("px-4 py-1.5 rounded-full text-[12px] font-medium border", i === 0 ? "bg-[#1C1C1C] text-white border-transparent" : "bg-white text-[#6B6B6B] border-[#E5E5E5]")}>
                {f}
              </button>
            ))}
          </div>
          <div className="relative w-[200px]">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9CA3AF]" />
            <input type="text" placeholder="Search..." className="w-full h-[34px] pl-9 pr-3 rounded-full border border-[#E5E5E5] text-[12px]" />
          </div>
        </div>

        <div className="flex flex-col gap-4 mt-2">
          {transactions.map((txn, i) => (
            <div key={i}>
              {/* 👇 Yahan Optional Chaining (?) lagaya hai */}
              {(i === 0 || txn.date !== transactions[i-1]?.date) && (
                <p className="text-[12px] font-medium text-[#6B6B6B] mb-2">{txn.date}</p>
              )}
              <div className="flex items-center gap-4 p-3 rounded-[10px] border border-[#F3F4F6] bg-[#F9FAFB]">
                <div className={cn("size-10 rounded-full flex items-center justify-center shrink-0", txn.bg, txn.color)}>
                   {txn.type === 'topup' && <Clock className="size-5" />}
                   {txn.type === 'ride' && <CreditCard className="size-5" />}
                   {txn.type === 'refund' && <RotateCcw className="size-5" />}
                   {txn.type === 'bonus' && <Gift className="size-5" />}
                   {txn.type === 'added' && <ShoppingBag className="size-5" />}
                </div>
                <div className="flex-1">
                  <p className="text-[14px] font-semibold text-[#1C1C1C]">{txn.title}</p>
                  <p className="text-[12px] text-[#6B6B6B]">{txn.desc}</p>
                  <p className="text-[11px] text-[#9CA3AF]">ID: {txn.id}</p>
                </div>
                <div className="text-right">
                  <p className={cn("text-[15px] font-bold", txn.amount.startsWith('+') ? 'text-[#1C1C1C]' : 'text-[#1C1C1C]')}>{txn.amount}</p>
                  <p className={cn("text-[11px] font-semibold", txn.color)}>{txn.status}</p>
                </div>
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

  return (
    <div className="flex flex-col gap-6 pt-6 bg-white rounded-[15px] p-6 border border-[#E5E5E5] shadow-sm min-h-[500px]">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {['All Rides', 'Completed', 'Cancelled', 'Refunded', 'No-Show'].map((f, i) => (
            <button key={f} className={cn("px-5 py-2 rounded-full text-[13px] font-medium border", i === 0 ? "bg-[#353535] text-white border-transparent" : "bg-white text-[#6B6B6B] border-[#E5E5E5] hover:bg-gray-50")}>
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-[250px]">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9CA3AF]" />
          <input type="text" placeholder="Search..." className="w-full h-[38px] pl-9 pr-3 rounded-full border border-[#E5E5E5] text-[13px]" />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {rides.map((ride, i) => (
          <div key={i}>
             {/* 👇 Yahan bhi Optional Chaining (?) lagaya hai */}
            {(i === 0 || ride.date !== rides[i-1]?.date) && (
              <p className="text-[12px] font-medium text-[#6B6B6B] mb-3">{ride.date}</p>
            )}
            <div className="flex items-center gap-4 p-4 rounded-[12px] border border-[#E5E5E5] bg-[#F9FAFB]">
              <div className="size-10 rounded-full bg-[#D0FF13] text-[#1C1C1C] flex items-center justify-center font-bold text-[14px]">
                JD
              </div>
              <div className="flex-1">
                <p className="text-[14px] font-bold text-[#1C1C1C]">{ride.route}</p>
                <p className="text-[12px] text-[#6B6B6B]">{ride.tags}</p>
                <p className="text-[12px] text-[#9CA3AF]">{ride.schedule}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-3">
                   <span className="text-[15px] font-bold text-[#1C1C1C]">{ride.amount}</span>
                   <span className={cn("px-3 py-1 rounded-[6px] text-[11px] font-bold", ride.statusColor)}>
                     {ride.status}
                   </span>
                </div>
                <button className="text-[12px] font-semibold text-[#6B6B6B] flex items-center gap-1 hover:text-[#1C1C1C]">
                  View details <ArrowRight className="size-3" />
                </button>
              </div>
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
    <div className="flex gap-6 pt-6">
      {/* Left Column (Overall Rating) */}
      <div className="w-[400px] shrink-0 flex flex-col gap-5">
        <div className="bg-white border border-[#E5E5E5] rounded-[15px] p-8 shadow-sm flex flex-col items-center">
          
          <div className="flex items-center gap-6 w-full justify-center mb-8">
            <div className="size-24 rounded-full bg-[#353535] text-white flex items-center justify-center text-[36px] font-bold">
              3.0
            </div>
            <div className="flex gap-1">
              {[1, 2, 3].map(s => <Star key={s} className="size-8 fill-[#FBBF24] text-[#FBBF24]" />)}
              {[4, 5].map(s => <Star key={s} className="size-8 text-[#FBBF24]" />)}
            </div>
          </div>

          <div className="flex flex-col gap-4 w-full">
            {ratings.map((r) => (
              <div key={r.score} className="flex items-center gap-4">
                <span className="text-[13px] font-medium text-[#6B6B6B] w-12">{r.score} Star</span>
                <div className="flex-1 h-3 bg-[#F3F4F6] rounded-full overflow-hidden">
                  <div className="h-full bg-[#00A431] rounded-full" style={{ width: r.percent }} />
                </div>
                <span className="text-[13px] font-bold text-[#1C1C1C] w-10 text-right">{r.percent}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column (Reviews List) */}
      <div className="flex-1 flex flex-col gap-4">
        {reviews.map((rev, i) => (
          <div key={i} className="bg-white border border-[#E5E5E5] rounded-[15px] p-5 shadow-sm flex items-start gap-4">
             <div className="size-10 rounded-full bg-gray-200 overflow-hidden shrink-0">
                <img src={`https://i.pravatar.cc/150?img=${i + 20}`} alt="avatar" />
             </div>
             <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[14px] font-bold text-[#1C1C1C]">{rev.name}</p>
                  <span className="text-[11px] text-[#6B6B6B]">{rev.time}</span>
                </div>
                <div className="flex gap-0.5 mb-2">
                   {[1, 2, 3, 4, 5].map(s => (
                     <Star key={s} className={cn("size-4", s <= rev.stars ? "fill-[#FBBF24] text-[#FBBF24]" : "text-[#E5E5E5]")} />
                   ))}
                </div>
                <div className="flex flex-wrap gap-2">
                   {rev.tags.map(tag => (
                     <span key={tag} className="bg-[#F3F4F6] text-[#6B6B6B] px-3 py-1 rounded-[6px] text-[11px] font-medium">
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