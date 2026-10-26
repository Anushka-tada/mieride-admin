import { useState } from 'react';
import { cn } from '@/utils/cn';
import { UserPaymentsPanel } from './user-payments/user-payments-panel';

const TABS = ['User Payments', 'Driver Payouts'] as const;
type Tab = typeof TABS[number];

// 👇 Naya Prop add kiya
export function PaymentsPanel({ initialTab = 'user' }: { initialTab?: 'user' | 'driver' }) {
  const defaultTab = initialTab === 'driver' ? 'Driver Payouts' : 'User Payments';
  const [activeTab, setActiveTab] = useState<Tab>(defaultTab);

  return (
    <div className="flex flex-col gap-6">
      {/* Main Tabs */}
      <div className="flex items-center gap-2 border-b border-b-[#E5E5E5] py-[1px] mt-2">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'w-[250px] text-center py-[6px] rounded-[7px] text-[12px] font-medium transition-colors',
              activeTab === tab ? 'bg-[#353535] text-white' : 'text-[#1C1C1C] hover:bg-[#F7F7F7]'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'User Payments' && <UserPaymentsPanel />}
      {activeTab === 'Driver Payouts' && (
        <div className="p-10 text-center bg-white rounded-[15px] shadow-[0px_6px_20px_0px_rgba(0,0,0,0.06)] text-[14px] text-[#6B6B6B]">
          Driver Payouts Coming Soon...
        </div>
      )}
    </div>
  );
}