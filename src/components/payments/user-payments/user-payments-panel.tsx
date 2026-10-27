import { useState } from 'react';
import { cn } from '@/utils/cn';
import { InteracETransferPanel } from './interac-e-transfer/interac-e-transfer-panel';
import { QuickDepositPanel } from './quick-deposit/quick-deposit-panel';
import { EmailPanel } from './email/email-panel'; // 👈 Naya Import

const SUB_TABS = ['Interac e-Transfer', 'Quick Deposit', 'Email'] as const;
type SubTab = typeof SUB_TABS[number];

export function UserPaymentsPanel() {
  const [activeTab, setActiveTab] = useState<SubTab>('Interac e-Transfer');
  const [hideTabs, setHideTabs] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      {!hideTabs && (
        <div className="flex w-full p-[1px] border-b border-b-[#E5E5E5] mb-2 mt-2">
          {SUB_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setHideTabs(false); 
              }}
              className={cn(
                'flex-1 text-center py-[6px] rounded-[7px] text-[12px] font-medium transition-colors',
                activeTab === tab ? 'bg-[#353535] text-white' : 'text-[#6B6B6B] hover:bg-[#F7F7F7]'
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      {activeTab === 'Interac e-Transfer' && (
        <InteracETransferPanel onViewChange={(view) => setHideTabs(view === 'history')} />
      )}
      
      {activeTab === 'Quick Deposit' && <QuickDepositPanel />}
      
      {/* 👇 Email Panel Render kiya */}
      {activeTab === 'Email' && <EmailPanel />}
    </div>
  );
}