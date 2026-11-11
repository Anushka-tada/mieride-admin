// src/components/payments/driver-payouts/driver-payouts-layout.tsx
import { useState } from 'react';
import { cn } from '@/utils/cn';
import { WeeklyPayoutsPanel } from './weekly-payouts-panel';

const TABS = [
  { id: 'earnings', label: 'Driver Earnings' },
  { id: 'requests', label: 'Instant Payout Requests' },
  { id: 'weekly', label: 'Weekly Payouts' },
  { id: 'history', label: 'Payout History' },
];

export function DriverPayoutsLayout() {
  // Default tab 'weekly' rakha hai kyunki abhi wahi banaya hai
  const [activeTab, setActiveTab] = useState('weekly');

  return (
    <div className="flex flex-col h-full w-full gap-4">
      
      {/* 👇 Tabs Header (UserPaymentsPanel style) */}
      <div className="flex w-full p-[1px] border-b border-b-[#E5E5E5]">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex-1 text-center py-[7px] rounded-[7px] text-[12px] font-medium transition-colors',
              activeTab === tab.id ? 'bg-[#353535] text-white' : 'text-[#1C1C1C] hover:bg-[#F7F7F7]'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 w-full overflow-hidden">
        {activeTab === 'weekly' && <WeeklyPayoutsPanel />}

        {activeTab === 'earnings' && (
          <div className="p-10 text-center bg-white rounded-[15px] border border-[#E5E5E5] text-[14px] text-[#6B6B6B]">
            Driver Earnings Coming Soon...
          </div>
        )}
        {activeTab === 'requests' && (
          <div className="p-10 text-center bg-white rounded-[15px] border border-[#E5E5E5] text-[14px] text-[#6B6B6B]">
            Instant Payout Requests Coming Soon...
          </div>
        )}
        {activeTab === 'history' && (
          <div className="p-10 text-center bg-white rounded-[15px] border border-[#E5E5E5] text-[14px] text-[#6B6B6B]">
            Payout History Coming Soon...
          </div>
        )}
      </div>
    </div>
  );
}