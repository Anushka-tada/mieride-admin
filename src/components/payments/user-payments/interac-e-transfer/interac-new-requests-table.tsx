// import { useQuery } from '@tanstack/react-query';
// import { Download } from 'lucide-react';
// import { useState } from 'react'; // 👈 Import kiya
// import { cn } from '@/utils/cn';
// import { formatInstant } from '@/utils/date-time';
// import { interacRequestsQuery } from './hooks/use-interac-e-transfer';
// import { InteracProofDialog } from './interac-proof-dialog'; // 👈 Import kiya

// // 👇 Exact design matching CancelledPanel
// const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
// const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-px before:bg-[#E5E5E5]";

// export function InteracNewRequestsTable() {
//   const { data, isLoading } = useQuery(interacRequestsQuery());
//   const requests = data || [];
  
//   // 👈 State for Dialog
//   const [proofUrl, setProofUrl] = useState<string | null>(null);

//   if (isLoading) return <div className="p-10 text-center">Loading...</div>;

//   return (
//     <div className="relative overflow-x-auto">
//       <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs">
//         <colgroup>
//           <col className="w-[7%]" />
//           <col className="w-[16%]" />
//           <col className="w-[14%]" />
//           <col className="w-[15%]" />
//           <col className="w-[12%]" />
//           <col className="w-[16%]" />
//           <col className="w-[20%]" />
//         </colgroup>

//         <thead>
//           <tr>
//             <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr.No</th>
//             <th className={HEAD}>Request ID</th>
//             <th className={HEAD}>User</th>
//             <th className={HEAD}>Submitted</th>
//             <th className={HEAD}>Amount</th>
//             <th className={HEAD}>Transaction Proof</th>
//             <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
//           </tr>
//         </thead>

//         <tbody>
//           {requests.map((row, i) => (
//             <tr key={row.id}>
//               {/* Sr No */}
//               <td className={cn(CELL, 'text-center tabular-nums')}>{i + 1}.</td>

//               {/* Request ID */}
//               <td className={cn(CELL, 'text-center font-semibold')}>{row.request_id}</td>

//               {/* User */}
//               <td className={CELL}>
//                 <div className="flex items-center gap-2.5 justify-center">
                 
//                   <div className="min-w-0 text-center">
//                      <p className="truncate text-[12px] font-bold text-[#1C1C1C]">
//                       {row.user_name}
//                     </p>
//                     <p className="truncate text-[12px] font-medium text-[#6B6B6B]">
//                       {row.user_unique_id}
//                     </p>
                   
//                   </div>
//                 </div>
//               </td>

//               {/* Submitted */}
//               <td className={cn(CELL, 'text-center')}>{formatInstant(row.submitted_at)}</td>

//               {/* Amount */}
//               <td className={cn(CELL, 'text-center')}>
//                 <span className="inline-flex h-[24px] w-[80px] items-center justify-center rounded-[5px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
//                   ${row.amount}
//                 </span>
//               </td>

//               {/* Transaction Proof */}
//               <td className={cn(CELL, 'text-center')}>
//                 {/* 👇 onClick add kiya */}
//                 <button 
//                   onClick={() => setProofUrl(row.proof_url)}
//                   className="inline-flex h-[30px] items-center justify-center gap-2.5 rounded-[7px] border border-[#3B82F6] bg-white px-[32px] text-[12px] font-medium text-[#3B82F6] hover:bg-[#F0F6FF] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)]"
//                 >
//                   <Download className="size-3.5" /> View proof
//                 </button>
//               </td>

//               {/* Action */}
//               <td className={cn(CELL, 'text-center')}>
//                 <div className="flex items-center justify-center gap-2.5">
//                   <button className="h-[30px] w-[90px] rounded-[7px] border border-[#DD4132] bg-white text-[12px] font-medium text-[#DD4132] hover:bg-[#FFECEB]">
//                     Reject
//                   </button>
//                   <button className="h-[30px] w-[90px] rounded-[7px] bg-[#00A431] text-[12px] font-medium text-white hover:bg-[#008f2a]">
//                     Accept
//                   </button>
//                 </div>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* 👇 Dialog component render kiya */}
//       <InteracProofDialog 
//         open={proofUrl !== null} 
//         onOpenChange={(open) => !open && setProofUrl(null)} 
//         proofUrl={proofUrl} 
//       />
//     </div>
//   );
// }

// api integrated
import { useQuery } from '@tanstack/react-query';
import { Download } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/utils/cn';
import { formatInstant } from '@/utils/date-time';
import { interacRequestsQuery, useProcessInteracRequest } from './hooks/use-interac-e-transfer';
import { InteracProofDialog } from './interac-proof-dialog';

// 👇 Custom Modal ke liye imports
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';

const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-px before:bg-[#E5E5E5]";

export function InteracNewRequestsTable() {
  // 👇 FIX: Object format me pass kiya
  const { data, isLoading } = useQuery(interacRequestsQuery({ state: 'pending' }));
  
  const requests = data?.items || [];
  
  const [proofUrl, setProofUrl] = useState<string | null>(null);
  
  // 👇 Reject Modal States
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectNote, setRejectNote] = useState('');
  
  const mutation = useProcessInteracRequest();

  if (isLoading) {
    return <div className="p-10 text-center animate-pulse text-[#6B6B6B]">Loading requests...</div>;
  }

  const handleAccept = (id: string) => {
    mutation.mutate({ id, action: 'approve' });
  };

  const handleRejectSubmit = () => {
    if (!rejectingId) return;
    mutation.mutate(
      { id: rejectingId, action: 'reject', note: rejectNote },
      { 
        onSuccess: () => {
          setRejectingId(null);
          setRejectNote('');
        } 
      }
    );
  };

  return (
    <div className="relative overflow-x-auto">
      <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs">
        <colgroup>
          <col className="w-[7%]" />
          <col className="w-[16%]" />
          <col className="w-[14%]" />
          <col className="w-[15%]" />
          <col className="w-[12%]" />
          <col className="w-[16%]" />
          <col className="w-[20%]" />
        </colgroup>

        <thead>
          <tr>
            <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr.No</th>
            <th className={HEAD}>Request ID</th>
            <th className={HEAD}>User</th>
            <th className={HEAD}>Submitted</th>
            <th className={HEAD}>Amount</th>
            <th className={HEAD}>Transaction Proof</th>
            <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
          </tr>
        </thead>

        <tbody>
          {requests.map((row, i) => (
            <tr key={row.id}>
              <td className={cn(CELL, 'text-center tabular-nums')}>{i + 1}.</td>
              <td className={cn(CELL, 'text-center font-semibold')}>{row.request_id}</td>
              <td className={CELL}>
                <div className="flex items-center gap-2.5 justify-center">
                  <div className="min-w-0 text-center">
                     <p className="truncate text-[12px] font-bold text-[#1C1C1C]">{row.user_name}</p>
                     <p className="truncate text-[12px] font-medium text-[#6B6B6B]">{row.user_unique_id}</p>
                  </div>
                </div>
              </td>
              <td className={cn(CELL, 'text-center')}>{formatInstant(row.submitted_at)}</td>
              <td className={cn(CELL, 'text-center')}>
                <span className="inline-flex h-[24px] w-[80px] items-center justify-center rounded-[5px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
                  ${row.amount}
                </span>
              </td>
              <td className={cn(CELL, 'text-center')}>
                <button 
                  onClick={() => setProofUrl(row.proof_url)}
                  className="inline-flex h-[30px] items-center justify-center gap-2.5 rounded-[7px] border border-[#3B82F6] bg-white px-[32px] text-[12px] font-medium text-[#3B82F6] hover:bg-[#F0F6FF] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)]"
                >
                  <Download className="size-3.5" /> View proof
                </button>
              </td>
              <td className={cn(CELL, 'text-center')}>
                <div className="flex items-center justify-center gap-2.5">
                  <button 
                    disabled={mutation.isPending}
                    onClick={() => setRejectingId(row.id)} // 👈 Custom Modal trigger
                    className="h-[30px] w-[90px] rounded-[7px] border border-[#DD4132] bg-white text-[12px] font-medium text-[#DD4132] hover:bg-[#FFECEB] disabled:opacity-50"
                  >
                    Reject
                  </button>
                  <button 
                    disabled={mutation.isPending}
                    onClick={() => handleAccept(row.id)}
                    className="h-[30px] w-[90px] rounded-[7px] bg-[#00A431] text-[12px] font-medium text-white hover:bg-[#008f2a] disabled:opacity-50"
                  >
                    Accept
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {requests.length === 0 && (
            <tr>
              <td colSpan={7} className="p-10 text-center text-[#6B6B6B]">No pending requests found.</td>
            </tr>
          )}
        </tbody>
      </table>

      <InteracProofDialog 
        open={proofUrl !== null} 
        onOpenChange={(open) => !open && setProofUrl(null)} 
        proofUrl={proofUrl} 
      />

      {/* 👇 Custom Reject Modal */}
      <Dialog open={rejectingId !== null} onOpenChange={(open) => !open && setRejectingId(null)}>
        <DialogContent className="fixed left-1/2 top-1/2 z-50 w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-[15px] bg-white p-6 shadow-xl">
          <DialogTitle className="text-[18px] font-bold text-center text-[#1C1C1C]">Reject Request</DialogTitle>
          <DialogDescription className="text-[13px] text-[#6B6B6B] mt-1 mb-4">
            Are you sure you want to reject this request? Please provide a reason.
          </DialogDescription>
          
          <input
            type="text"
            placeholder="Enter rejection reason (optional)..."
            value={rejectNote}
            onChange={(e) => setRejectNote(e.target.value)}
            className="h-[40px] w-full rounded-[8px] border border-[#E5E5E5] px-3 text-[13px] outline-none focus:border-[#1C1C1C] mb-6"
          />

          <div className="flex justify-end gap-3">
            <button
              onClick={() => setRejectingId(null)}
              className="h-[36px] px-4 rounded-[8px] border border-[#E5E5E5] bg-white text-[13px] font-medium text-[#1C1C1C] hover:bg-[#F7F7F7]"
            >
              Cancel
            </button>
            <button
              onClick={handleRejectSubmit}
              disabled={mutation.isPending}
              className="h-[36px] px-4 rounded-[8px] bg-[#1C1C1C] text-[13px] font-medium text-white hover:bg-[#1C1C1C] disabled:opacity-50"
            >
              {mutation.isPending ? 'Rejecting...' : 'Confirm Reject'}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}