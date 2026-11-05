// // src/components/payments/user-payments/interac-e-transfer/interac-new-requests-table.tsx
// import { useQuery } from '@tanstack/react-query';
// import { Download } from 'lucide-react';
// import { useState } from 'react';
// import { cn } from '@/utils/cn';
// import { formatInstant } from '@/utils/date-time';
// import { interacRequestsQuery, useProcessInteracRequest } from './hooks/use-interac-e-transfer';
// import { InteracProofDialog } from './interac-proof-dialog';
// import { Skeleton } from '@/components/common/ui/skeleton'; 

// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';

// const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
// const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-px before:bg-[#E5E5E5]";

// export function InteracNewRequestsTable() {
//   const { data, isLoading } = useQuery(interacRequestsQuery({ state: 'pending' }));
  
//   const requests = data?.items || [];
  
//   const [proofUrl, setProofUrl] = useState<string | null>(null);
  
//   const [rejectingId, setRejectingId] = useState<string | null>(null);
//   const [rejectNote, setRejectNote] = useState('');
  
//   const mutation = useProcessInteracRequest();


//   if (isLoading) {
//     return (
//       <div className="relative overflow-x-auto">
//         <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs">
//           <colgroup>
//             <col className="w-[7%]" />
//             <col className="w-[16%]" />
//             <col className="w-[14%]" />
//             <col className="w-[15%]" />
//             <col className="w-[12%]" />
//             <col className="w-[16%]" />
//             <col className="w-[20%]" />
//           </colgroup>
//           <thead>
//             <tr>
//               <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr.No</th>
//               <th className={HEAD}>Request ID</th>
//               <th className={HEAD}>User</th>
//               <th className={HEAD}>Submitted</th>
//               <th className={HEAD}>Amount</th>
//               <th className={HEAD}>Transaction Proof</th>
//               <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {Array.from({ length: 5 }).map((_, i) => (
//               <tr key={i}>
//                 <td className={cn(CELL, 'text-center flex justify-center items-center')}>
//                   <Skeleton className="h-4 w-6" />
//                 </td>
//                 <td className={cn(CELL, 'text-center')}>
//                   <div className="flex justify-center"><Skeleton className="h-4 w-20" /></div>
//                 </td>
//                 <td className={CELL}>
//                   <div className="flex flex-col items-center gap-1">
//                     <Skeleton className="h-4 w-28" />
//                     <Skeleton className="h-3 w-16" />
//                   </div>
//                 </td>
//                 <td className={cn(CELL, 'text-center')}>
//                   <div className="flex justify-center"><Skeleton className="h-4 w-24" /></div>
//                 </td>
//                 <td className={cn(CELL, 'text-center')}>
//                   <div className="flex justify-center"><Skeleton className="h-[24px] w-[80px] rounded-[5px]" /></div>
//                 </td>
//                 <td className={cn(CELL, 'text-center')}>
//                   <div className="flex justify-center"><Skeleton className="h-[30px] w-[100px] rounded-[7px]" /></div>
//                 </td>
//                 <td className={cn(CELL, 'text-center')}>
//                   <div className="flex justify-center gap-2.5">
//                     <Skeleton className="h-[30px] w-[80px] rounded-[7px]" />
//                     <Skeleton className="h-[30px] w-[80px] rounded-[7px]" />
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     );
//   }

//   const handleAccept = (id: string) => {
//     mutation.mutate({ id, action: 'approve' });
//   };

//   const handleRejectSubmit = () => {
//     if (!rejectingId) return;
//     mutation.mutate(
//       { id: rejectingId, action: 'reject', note: rejectNote },
//       { 
//         onSuccess: () => {
//           setRejectingId(null);
//           setRejectNote('');
//         } 
//       }
//     );
//   };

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
//               <td className={cn(CELL, 'text-center tabular-nums')}>{i + 1}.</td>
//               <td className={cn(CELL, 'text-center font-semibold')}>{row.request_id}</td>
//               <td className={CELL}>
//                 <div className="flex items-center gap-2.5 justify-center">
//                   <div className="min-w-0 text-center">
//                      <p className="truncate text-[12px] font-bold text-[#1C1C1C]">{row.user_name}</p>
//                      <p className="truncate text-[12px] font-medium text-[#6B6B6B]">{row.user_unique_id}</p>
//                   </div>
//                 </div>
//               </td>
//               <td className={cn(CELL, 'text-center')}>{formatInstant(row.submitted_at)}</td>
//               <td className={cn(CELL, 'text-center')}>
//                 <span className="inline-flex h-[24px] w-[80px] items-center justify-center rounded-[5px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
//                   ${row.amount}
//                 </span>
//               </td>
//               <td className={cn(CELL, 'text-center')}>
//                 <button 
//                   onClick={() => setProofUrl(row.proof_url)}
//                   className="inline-flex h-[30px] items-center justify-center gap-2.5 rounded-[7px] border border-[#3B82F6] bg-white px-[32px] text-[12px] font-medium text-[#3B82F6] hover:bg-[#F0F6FF] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.15)]"
//                 >
//                   <Download className="size-3.5" /> View proof
//                 </button>
//               </td>
//               <td className={cn(CELL, 'text-center')}>
//                 <div className="flex items-center justify-center gap-2.5">
//                   <button 
//                     disabled={mutation.isPending}
//                     onClick={() => setRejectingId(row.id)} 
//                     className="h-[30px] w-[90px] rounded-[7px] border border-[#DD4132] bg-white text-[12px] font-medium text-[#DD4132] hover:bg-[#FFECEB] disabled:opacity-50"
//                   >
//                     Reject
//                   </button>
//                   <button 
//                     disabled={mutation.isPending}
//                     onClick={() => handleAccept(row.id)}
//                     className="h-[30px] w-[90px] rounded-[7px] bg-[#00A431] text-[12px] font-medium text-white hover:bg-[#008f2a] disabled:opacity-50"
//                   >
//                     Accept
//                   </button>
//                 </div>
//               </td>
//             </tr>
//           ))}
//           {requests.length === 0 && (
//             <tr>
//               <td colSpan={7} className="p-10 text-center text-[#6B6B6B]">No pending requests found.</td>
//             </tr>
//           )}
//         </tbody>
//       </table>

//       <InteracProofDialog 
//         open={proofUrl !== null} 
//         onOpenChange={(open) => !open && setProofUrl(null)} 
//         proofUrl={proofUrl} 
//       />

//       <Dialog open={rejectingId !== null} onOpenChange={(open) => !open && setRejectingId(null)}>
//         <DialogContent className="fixed left-1/2 top-1/2 z-50 w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-[15px] bg-white p-6 shadow-xl">
//           <DialogTitle className="text-[18px] font-bold text-center text-[#1C1C1C]">Reject Request</DialogTitle>
//           <DialogDescription className="text-[13px] text-[#6B6B6B] mt-1 mb-4">
//             Are you sure you want to reject this request? Please provide a reason.
//           </DialogDescription>
          
//           <input
//             type="text"
//             placeholder="Enter rejection reason (optional)..."
//             value={rejectNote}
//             onChange={(e) => setRejectNote(e.target.value)}
//             className="h-[40px] w-full rounded-[8px] border border-[#E5E5E5] px-3 text-[13px] outline-none focus:border-[#1C1C1C] mb-6"
//           />

//           <div className="flex justify-end gap-3">
//             <button
//               onClick={() => setRejectingId(null)}
//               className="h-[36px] px-4 rounded-[8px] border border-[#E5E5E5] bg-white text-[13px] font-medium text-[#1C1C1C] hover:bg-[#F7F7F7]"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={handleRejectSubmit}
//               disabled={mutation.isPending}
//               className="h-[36px] px-4 rounded-[8px] bg-[#1C1C1C] text-[13px] font-medium text-white hover:bg-[#1C1C1C] disabled:opacity-50"
//             >
//               {mutation.isPending ? 'Rejecting...' : 'Confirm Reject'}
//             </button>
//           </div>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }

// src/components/payments/user-payments/interac-e-transfer/interac-new-requests-table.tsx
import { useQuery } from '@tanstack/react-query';
import { Download, Info } from 'lucide-react'; // Added Info icon
import { useState } from 'react';
import { cn } from '@/utils/cn';
import { formatInstant } from '@/utils/date-time';
import { interacRequestsQuery, useProcessInteracRequest } from './hooks/use-interac-e-transfer';
import { InteracProofDialog } from './interac-proof-dialog';
import { Skeleton } from '@/components/common/ui/skeleton'; 

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';

const HEAD = 'bg-[#E5E5E5] px-3 py-3 text-[12px] font-semibold whitespace-nowrap text-center text-[#1C1C1C]';
const CELL = "relative px-3 h-[50px] align-middle text-[12px] font-medium text-[#1C1C1C] bg-white border-t-[5px] border-t-[#F9FAF4] border-b-[0.5px] border-b-[#E5E5E5] before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-px before:bg-[#E5E5E5]";

const renderElayaBadge = (status?: string | null) => {
   if (!status) {
    return <span className="text-[12px] font-medium text-[#6B6B6B]">--</span>;
  }

  switch (status.toLowerCase()) {
    case 'matched':
      return <span className="inline-flex h-[22px] w-[80px] items-center justify-center rounded-[5px] bg-[#E2FFEB] px-1 text-[12px] font-medium text-[#00A431]">Matched</span>;
    case 'partial':
      return <span className="inline-flex h-[22px] w-[80px] items-center justify-center rounded-[5px] bg-[#FFF1CF] px-1 text-[12px] font-medium text-[#FFB500]">Partial</span>;
    case 'mismatch':
      return <span className="inline-flex h-[22px] w-[80px] items-center justify-center rounded-[5px] bg-[#FFECEB] px-1 text-[12px] font-medium text-[#DD4132]">Mismatch</span>;
    case 'unverified':
      return <span className="inline-flex h-[22px] w-[80px] items-center justify-center rounded-[5px] bg-[#E8F1FF] px-1 text-[12px] font-medium text-[#3B82F6]">Unverified</span>;
    default:
  
      return <span className="text-[12px] font-medium text-[#6B6B6B]">--</span>;
  }
};

export function InteracNewRequestsTable() {
  const { data, isLoading } = useQuery(interacRequestsQuery({ state: 'pending' }));
  
  const requests = data?.items || [];
  
  const [proofUrl, setProofUrl] = useState<string | null>(null);

  const [isElayaHovered, setIsElayaHovered] = useState(false);
  
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectNote, setRejectNote] = useState('');
  
  const mutation = useProcessInteracRequest();

  if (isLoading) {
    return (
      <div className="relative overflow-x-auto">
        <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs">
          <colgroup>
            <col className="w-[6%]" />
            <col className="w-[13%]" />
            <col className="w-[14%]" />
            <col className="w-[14%]" />
            <col className="w-[10%]" />
            <col className="w-[14%]" />
            <col className="w-[13%]" />
            <col className="w-[16%]" />
          </colgroup>
          <thead>
            <tr>
              <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr.No</th>
              <th className={HEAD}>Request ID</th>
              <th className={HEAD}>User</th>
              <th className={HEAD}>Submitted</th>
              <th className={HEAD}>Amount</th>
              <th className={HEAD}>Transaction Proof</th>
              <th className={HEAD}>ELAYA Check</th>
              <th className={cn(HEAD, 'rounded-r-[10px]')}>Action</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => (
              <tr key={i}>
                <td className={cn(CELL, 'text-center flex justify-center items-center')}>
                  <Skeleton className="h-4 w-6" />
                </td>
                <td className={cn(CELL, 'text-center')}>
                  <div className="flex justify-center"><Skeleton className="h-4 w-20" /></div>
                </td>
                <td className={CELL}>
                  <div className="flex flex-col items-center gap-1">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </td>
                <td className={cn(CELL, 'text-center')}>
                  <div className="flex justify-center"><Skeleton className="h-4 w-24" /></div>
                </td>
                <td className={cn(CELL, 'text-center')}>
                  <div className="flex justify-center"><Skeleton className="h-[24px] w-[80px] rounded-[5px]" /></div>
                </td>
                <td className={cn(CELL, 'text-center')}>
                  <div className="flex justify-center"><Skeleton className="h-[30px] w-[100px] rounded-[7px]" /></div>
                </td>
                <td className={cn(CELL, 'text-center')}>
                  <div className="flex justify-center"><Skeleton className="h-[24px] w-[70px] rounded-[5px]" /></div>
                </td>
                <td className={cn(CELL, 'text-center')}>
                  <div className="flex justify-center gap-2.5">
                    <Skeleton className="h-[30px] w-[80px] rounded-[7px]" />
                    <Skeleton className="h-[30px] w-[80px] rounded-[7px]" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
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
    <div className="relative overflow-x-auto pb-10" style={{ minHeight: '60vh' }}>


{isElayaHovered && (
  <div className="fixed left-[240px] right-0 top-[62px] bottom-0 bg-white/30 backdrop-blur-[3px] z-[40] pointer-events-none transition-all duration-200" />
)}

      <table className="w-full table-fixed border-separate border-spacing-0 text-left text-xs" >
        <colgroup>
          <col className="w-[6%]" />
          <col className="w-[13%]" />
          <col className="w-[13%]" />
          <col className="w-[13%]" />
          <col className="w-[10%]" />
          <col className="w-[14%]" />
          <col className="w-[13%]" />
          <col className="w-[18%]" />
        </colgroup>

        <thead>
          <tr>
            <th className={cn(HEAD, 'rounded-l-[10px]')}>Sr.No</th>
            <th className={HEAD}>Request ID</th>
            <th className={HEAD}>User</th>
            <th className={HEAD}>Submitted</th>
            <th className={HEAD}>Amount</th>
            <th className={HEAD}>Transaction Proof</th>
         <th className={HEAD}>
  <div 
    className="relative inline-flex items-center justify-center cursor-help"
    onMouseEnter={() => setIsElayaHovered(true)}
    onMouseLeave={() => setIsElayaHovered(false)}
  >
    <span>ELAYA Check</span>
    <Info className="size-3.5 ml-1 " />
    
    {/* Tooltip */}
    {isElayaHovered && (
      <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 flex flex-col gap-2 w-[400px] p-4 bg-white rounded-[20px] shadow-[5px_5px_20px_0px_rgba(0,0,0,0.25)] border border-[#E5E5E5] z-50 text-left pointer-events-none">
        <div className="flex flex-col gap-1.5 p-4 bg-[#E2FFEB] rounded-[8px]">
          <span className="text-[16px] font-bold text-[#00A431]">Matched</span>
          <span className="text-[14px] font-medium text-[#1C1C1C]">Screenshot details match the payment email.</span>
        </div>
        <div className="flex flex-col gap-1.5 p-4 bg-[#FFF6E6] rounded-[8px]">
          <span className="text-[16px] font-bold text-[#FFB500]">Partial</span>
          <span className="text-[14px] font-medium text-[#1C1C1C]">Some payment details match.</span>
        </div>
        <div className="flex flex-col gap-1.5 p-4 bg-[#FFECEB] rounded-[8px]">
          <span className="text-[16px] font-bold text-[#DD4132]">Mismatch</span>
          <span className="text-[14px] font-medium text-[#1C1C1C]">Payment details do not match.</span>
        </div>
        <div className="flex flex-col gap-1.5 p-4 bg-[#E8F1FF] rounded-[8px]">
          <span className="text-[16px] font-bold text-[#3B82F6]">Unverified</span>
          <span className="text-[14px] font-medium text-[#1C1C1C]">Details could not be verified.</span>
        </div>
      </div>
    )}
  </div>
</th>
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
                <span className="inline-flex h-[24px] min-w-[80px] items-center justify-center rounded-[5px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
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
                 {renderElayaBadge(row?.elaya_check_status)}
              </td>
              <td className={cn(CELL, 'text-center')}>
                <div className="flex items-center justify-center gap-2.5">
                  <button 
                    disabled={mutation.isPending}
                    onClick={() => setRejectingId(row.id)} 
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
              <td colSpan={8} className="p-10 text-center text-[#6B6B6B]">No pending requests found.</td>
            </tr>
          )}
        </tbody>
      </table>

      <InteracProofDialog 
        open={proofUrl !== null} 
        onOpenChange={(open) => !open && setProofUrl(null)} 
        proofUrl={proofUrl} 
      />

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