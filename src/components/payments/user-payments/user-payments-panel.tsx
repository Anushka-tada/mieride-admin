import { useState } from 'react';
import { cn } from '@/utils/cn';
import { InteracETransferPanel } from './interac-e-transfer/interac-e-transfer-panel';

const SUB_TABS = ['Interac e-Transfer', 'Quick Deposit', 'Email'] as const;
type SubTab = typeof SUB_TABS[number];

export function UserPaymentsPanel() {
  const [activeTab, setActiveTab] = useState<SubTab>('Interac e-Transfer');
  
  // History view me tabs hide karne ke liye state
  const [hideTabs, setHideTabs] = useState(false);

  return (
    <div className="flex flex-col gap-5">
      {/* 
        👇 Tabs design updated: 
        Cancellation tab ki tarah flat border-bottom style lagaya hai.
      */}
      {!hideTabs && (
        <div className="flex w-full p-[1px] border-b border-b-[#E5E5E5]  ">
          {SUB_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'flex-1 text-center py-[6px] rounded-[7px] text-[12px] font-medium transition-colors',
                activeTab === tab ? 'bg-[#353535] text-white' : 'text-[#1C1C1C] '
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      {/* Content */}
      {activeTab === 'Interac e-Transfer' && (
        <InteracETransferPanel 
          onViewChange={(view) => setHideTabs(view === 'history')} 
        />
      )}
      {activeTab === 'Quick Deposit' && <div className="p-10 text-center">Quick Deposit Coming Soon...</div>}
      {activeTab === 'Email' && <div className="p-10 text-center">Email Coming Soon...</div>}
    </div>
  );
}