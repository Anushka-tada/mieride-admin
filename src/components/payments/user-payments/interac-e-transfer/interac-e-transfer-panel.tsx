// import { useState } from 'react';
// import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
// import { InteracNewRequestsTable } from './interac-new-requests-table';
// import { InteracHistoryTable } from './interac-history-table';

// // 👇 Props me onViewChange add kiya
// interface Props {
//   onViewChange?: (view: 'new' | 'history') => void;
// }

// export function InteracETransferPanel({ onViewChange }: Props) {
//   const [view, setView] = useState<'new' | 'history'>('new');

//   // 👇 Jab bhi view change ho, parent ko notify karne ke liye function
//   const handleViewChange = (newView: 'new' | 'history') => {
//     setView(newView);
//     onViewChange?.(newView);
//   };

//   return (
//     <div className="flex flex-col gap-4">
//       {/* Header Area */}
//       <div className="flex items-start justify-between">
//         <div>
//           <h2 className="text-[20px] font-bold text-[#1C1C1C]">
//             {view === 'new' ? 'New Interac e-Transfer Request' : 'Interac e-Transfer History'}
//           </h2>
//           <p className="text-[14px] font-medium text-[#000000] ">
//             {view === 'new' ? 'Review and verify new wallet deposit requests.' : 'Search and preview previously accepted or rejected wallet deposit request'}
//           </p>
//         </div>
        
//         {view === 'new' ? (
//           <button 
//             onClick={() => handleViewChange('history')} 
//             className="flex h-[35px] items-center gap-2 rounded-[7px] bg-[#1C1C1C] px-[22px] text-[14px] font-semibold text-white hover:bg-[#333] shadow-[1.75px_1.75px_8.75px_0px_rgba(0,0,0,0.2)]"
//           >
//             View History <ArrowRight className="size-4" />
//           </button>
//         ) : (
//           <div className="flex items-center gap-3">
//             <button className="flex h-[35px] items-center gap-2 rounded-[7px] bg-white border border-[#1C1C1C] px-5 text-[14px] font-semibold text-[#1C1C1C] hover:bg-[#F7F7F7] shadow-[1.75px_1.75px_8.75px_0px_rgba(0,0,0,0.2)]">
//               <Download className="size-4" /> Export History
//             </button>
//             <button 
//               onClick={() => handleViewChange('new')}
//               className="flex h-[35px] items-center gap-2 rounded-[7px] bg-[#1C1C1C] px-5 text-[14px] font-semibold text-white hover:bg-[#333] shadow-[1.75px_1.75px_8.75px_0px_rgba(0,0,0,0.2)]"
//             >
//               <ArrowLeft className="size-4" /> New Request
//             </button>
//           </div>
//         )}
//       </div>

//       {/* Tables */}
//       {view === 'new' ? <InteracNewRequestsTable /> : <InteracHistoryTable />}
      
//       {/* Footer Info */}
//       {view === 'new' && (
//         <div className="mt-2 flex items-center gap-2 rounded-[7px] bg-[#E8F1FF] px-3 py-[6px] text-[12px] text-[#1C1C1C] text-[#3B82F6]">
//           <span className="flex size-3.5 items-center justify-center rounded-full border border-[#3B82F6] text-[10px] font-bold text-[#3B82F6]">i</span>
//           Accepted and rejected requests are automatically moved to history
//         </div>
//       )}
//     </div>
//   );
// }


// api integrated
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { InteracNewRequestsTable } from './interac-new-requests-table';
import { InteracHistoryTable } from './interac-history-table';

interface Props {
  onViewChange?: (view: 'new' | 'history') => void;
}

export function InteracETransferPanel({ onViewChange }: Props) {
  const [view, setView] = useState<'new' | 'history'>('new');

  // Jab bhi view change ho, parent (UserPaymentsPanel) ko notify karne ke liye
  const handleViewChange = (newView: 'new' | 'history') => {
    setView(newView);
    onViewChange?.(newView);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Header Area */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-[20px] font-bold text-[#1C1C1C]">
            {view === 'new' ? 'New Interac e-Transfer Request' : 'Interac e-Transfer History'}
          </h2>
          <p className="text-[14px] font-medium text-[#000000] mt-1">
            {view === 'new' 
              ? 'Review and verify new wallet deposit requests.' 
              : 'Search and preview previously accepted or rejected wallet deposit request'}
          </p>
        </div>
        
        {/* Buttons Area */}
        {view === 'new' ? (
          <button 
            onClick={() => handleViewChange('history')} 
            className="flex h-[35px] items-center gap-2 rounded-[7px] bg-[#1C1C1C] px-[22px] text-[14px] font-semibold text-white hover:bg-[#333] shadow-[1.75px_1.75px_8.75px_0px_rgba(0,0,0,0.2)] transition-colors"
          >
            View History <ArrowRight className="size-4" />
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <button 
              type="button"
              className="flex h-[35px] items-center gap-2 rounded-[7px] bg-white border border-[#1C1C1C] px-5 text-[14px] font-semibold text-[#1C1C1C] hover:bg-[#F7F7F7] shadow-[1.75px_1.75px_8.75px_0px_rgba(0,0,0,0.2)] transition-colors"
            >
              <Download className="size-4" /> Export History
            </button>
            <button 
              onClick={() => handleViewChange('new')}
              className="flex h-[35px] items-center gap-2 rounded-[7px] bg-[#1C1C1C] px-5 text-[14px] font-semibold text-white hover:bg-[#333] shadow-[1.75px_1.75px_8.75px_0px_rgba(0,0,0,0.2)] transition-colors"
            >
              <ArrowLeft className="size-4" /> New Request
            </button>
          </div>
        )}
      </div>

      {/* Tables Render based on state */}
      {view === 'new' ? <InteracNewRequestsTable /> : <InteracHistoryTable />}
      
      {/* Footer Info Banner (Only visible on 'new' view) */}
      {view === 'new' && (
        <div className="mt-2 flex items-center gap-2 rounded-[7px] bg-[#E8F1FF] px-3 py-[6px] text-[12px] text-[#1C1C1C] text-[#3B82F6]">
          <span className="flex size-3.5 items-center justify-center rounded-full border border-[#3B82F6] text-[10px] font-bold text-[#3B82F6]">i</span>
          Accepted and rejected requests are automatically moved to history
        </div>
      )}
    </div>
  );
}