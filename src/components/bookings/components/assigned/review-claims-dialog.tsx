/* eslint-disable @typescript-eslint/no-explicit-any */

// // api integrated

// // src/components/bookings/assigned/components/review-claims-dialog.tsx
// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import { Copy, Phone, X } from 'lucide-react';
// import { useNavigate } from 'react-router';
// import { toast } from 'sonner';

// import carFill from '@/assets/icons/carFill.svg';
// import { getErrorMessage } from '@/apis/client';
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';
// import { queryKeys } from '@/config/query-keys';
// import { cn } from '@/utils/cn';

// import {
//   assignRouteClaim,
//   routeClaimsQuery,
// } from '../../apis/ride-routes.api';

// interface Props {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   routeId: number | null; // <-- groupId ki jagah routeId
// }

// const SCROLL_HIDDEN =
//   '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

// export function ReviewClaimsDialog({ open, onOpenChange, routeId }: Props) {
//   const queryClient = useQueryClient();
//   const navigate = useNavigate();

//   // 1. API se claims fetch karo
//   const claimsQuery = useQuery({
//     ...routeClaimsQuery(routeId ?? 0),
//     enabled: open && routeId !== null && routeId > 0,
//   });

//   // 2. Assign mutation
//   const assignMutation = useMutation({
//     mutationFn: (driverId: number) => assignRouteClaim(routeId!, driverId),
//     onSuccess: () => {
//       toast.success('Driver assigned successfully!');
//       queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
//       onOpenChange(false); // Dialog band karo
//     },
//     onError: (err) => {
//       toast.error(getErrorMessage(err));
//     },
//   });

//   const handleCopy = (text: string) => {
//     void navigator.clipboard.writeText(text).catch(() => undefined);
//   };

//   const handleCall = (phone: string) => {
//     console.log('[ReviewClaims] Call driver:', phone);
//   };

//   const handleViewProfile = (driverId: number) => {
//     navigate(`/workspace/directory/drivers/${driverId}`); // Apne route ke according change kar lena
//   };

//   const drivers = claimsQuery.data ?? [];

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         overlayClassName={cn(
//           'fixed left-[240px] right-0 top-[60px] z-40 h-[75px]',
//           'bg-black/20 backdrop-blur-sm',
//           '!bottom-auto',
//         )}
//         className={cn(
//           'fixed bottom-0 left-[240px] right-0 top-[136px] z-50',
//           'w-auto max-w-none translate-x-0 translate-y-0',
//           'flex flex-col p-0',
//           'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
//         )}
//       >
//         <DialogTitle className="sr-only">Select a Driver</DialogTitle>
//         <DialogDescription className="sr-only">
//           Review drivers who claimed this ride and choose one to assign.
//         </DialogDescription>

//         <DialogClose asChild>
//           <button
//             type="button"
//             aria-label="Close"
//             className={cn(
//               'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
//               'flex items-center justify-center gap-1.5 rounded-t-[10px]',
//               'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
//             )}
//           >
//             <X className="size-5" />
//             Close
//           </button>
//         </DialogClose>

//         <div className="flex h-full min-h-0 flex-col overflow-hidden bg-white">
//           {/* Header */}
//           <div className="shrink-0 px-5 pt-5 pb-3">
//             <h2 className="text-[20px] font-bold text-[#1C1C1C]">Select a Driver</h2>
//             <p className="mt-0.5 text-[14px] font-medium text-[#1C1C1C]">
//               Review drivers who claimed this ride and choose one to assign.
//             </p>
//           </div>

//           {/* Table — scrollable */}
//           <div className={cn('min-h-0 flex-1 overflow-auto px-6 pb-6', SCROLL_HIDDEN)}>
//             {claimsQuery.isPending ? (
//               <div className="py-10 text-center text-[14px] text-[#6B6B6B]">
//                 Loading claims...
//               </div>
//             ) : claimsQuery.isError ? (
//               <div className="py-10 text-center text-[14px] text-[#DD4132]">
//                 Failed to load claims.
//               </div>
//             ) : drivers.length === 0 ? (
//               <div className="py-10 text-center text-[14px] text-[#6B6B6B]">
//                 No claims on this route yet.
//               </div>
//             ) : (
//               <table className="w-full min-w-[1000px] table-fixed border-separate border-spacing-0 text-left text-[12px]">
//                 <colgroup>
//                   <col className="w-[6%]" />
//                   <col className="w-[14%]" />
//                   <col className="w-[14%]" />
//                   <col className="w-[20%]" />
//                   <col className="w-[10%]" />
//                   <col className="w-[10%]" />
//                   <col className="w-[26%]" />
//                 </colgroup>
//                 <thead>
//                   <tr>
//                     <Th>Sr. no</Th>
//                     <Th>Driver Name</Th>
//                     <Th>Vehicle No.</Th>
//                     <Th>Phone No.</Th>
//                     <Th>Total Ride</Th>
//                     <Th>Complete Ride</Th>
//                     <Th last>Action</Th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {drivers.map((d, i) => (
//                     <tr key={d.driver_id} className="bg-white">
//                       <td className={CELL}>{i + 1}.</td>
//                       <td className={CELL}>{d.name}</td>
//                       <td className={CELL}>
//                         <span className="mx-auto inline-flex h-[30px] justify-center w-[120px] items-center gap-1.5 rounded-[7px] bg-[#E5E5E5] px-2.5">
//                           <img src={carFill} alt="" />
//                           <span className="text-[14px] font-semibold text-[#1C1C1C]">
//                             {d.vehicle_no || '--'}
//                           </span>
//                         </span>
//                       </td>
//                       <td className={CELL}>
//                         <div className="flex items-center justify-center gap-4">
//                           <span className="text-[12px] font-medium text-[#1C1C1C]">
//                             {d.phone}
//                           </span>
//                           <button
//                             type="button"
//                             aria-label="Copy phone"
//                             onClick={() => handleCopy(d.phone)}
//                             className="text-[#6B6B6B] transition-colors hover:text-[#1C1C1C]"
//                           >
//                             <Copy className="size-[16px]" strokeWidth={1.6} />
//                           </button>
//                           <button
//                             type="button"
//                             aria-label="Call driver"
//                               title="Call"
//                             onClick={() => handleCall(d.phone)}
//                             className="grid size-[30px] place-items-center rounded-[7px] bg-[#3B82F6] text-white transition-colors hover:bg-[#2563EB]"
//                           >
//                             <Phone className="size-[14px] fill-current" strokeWidth={2} />
//                           </button>
//                         </div>
//                       </td>
//                       <td className={CELL}>{d.total_rides}</td>
//                       <td className={CELL}>{d.completed_rides}</td>
//                       <td className={cn(CELL, 'text-center')}>
//                         <div className="flex items-center justify-center gap-2">
//                           <button
//                             type="button"
//                             onClick={() => handleViewProfile(d.driver_id)}
//                             className="h-[30px] rounded-[7px] w-[100px] text-center border border-[#1C1C1C] bg-white px-2 text-[12px] font-medium text-[#1C1C1C] transition-colors hover:bg-[#F7F7F7] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
//                           >
//                             View Profile
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => assignMutation.mutate(d.driver_id)}
//                             disabled={assignMutation.isPending}
//                             className="h-[30px] rounded-[7px] w-[100px] text-center bg-[#1C1C1C] px-2 text-[12px] font-medium text-white transition-colors hover:bg-[#333] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] disabled:opacity-50"
//                           >
//                             {assignMutation.isPending ? 'Assigning...' : 'Assign'}
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// /* ─────────────── Small pieces ─────────────── */

// const CELL =
//   'h-[60px] border-b border-b-[#E5E5E5]  px-2 text-center text-[12px] font-medium text-[#1C1C1E]';

// function Th({
//   children,
//   last = false,
// }: {
//   children: React.ReactNode;
//   last?: boolean;
// }) {
//   return (
//     <th
//       className={cn(
//         'bg-[#E5E5E5] px-2 py-[11px] text-center text-[12px] font-semibold whitespace-nowrap text-[#1C1C1C]',
//         'first:rounded-l-[10px]',
//         last && 'last:rounded-r-[10px]',
//       )}
//     >
//       {children}
//     </th>
//   );
// }

// src/components/bookings/assigned/components/review-claims-dialog.tsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Copy, Phone, X } from 'lucide-react';
//import { useNavigate } from 'react-router';
import { toast } from 'sonner';

import carFill from '@/assets/icons/carFill.svg';
import { getErrorMessage } from '@/apis/client';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { queryKeys } from '@/config/query-keys';
import { cn } from '@/utils/cn';
import { useCallStore } from '@/call';
import { storageUrl } from '@/utils/storage-url';
import { toE164 } from '@/utils/phone';

import {
  assignRouteClaim,
  routeClaimsQuery,
} from '../../apis/ride-routes.api';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  routeId: number | null;
}

interface ClaimDriver {
  driver_id: number;
  name: string;
  phone: string;
  image?: string | null;
  vehicle_no?: string;
  total_rides?: number;
  completed_rides?: number;
   driver_level?: { id: number; name: string; position: number } | null;
}

const SCROLL_HIDDEN =
  '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

export function ReviewClaimsDialog({ open, onOpenChange, routeId }: Props) {
  const queryClient = useQueryClient();
  // const navigate = useNavigate();

  const claimsQuery = useQuery({
    ...routeClaimsQuery(routeId ?? 0),
    enabled: open && routeId !== null && routeId > 0,
  });

  const assignMutation = useMutation({
    mutationFn: (driverId: number) => assignRouteClaim(routeId!, driverId),
    onSuccess: () => {
      toast.success('Driver assigned successfully!');
      queryClient.invalidateQueries({ queryKey: queryKeys.dispatch.all });
      onOpenChange(false);
    },
    onError: (err) => {
      toast.error(getErrorMessage(err));
    },
  });

  const handleCopy = (text: string) => {
    void navigator.clipboard.writeText(text).catch(() => undefined);
  };

  const handleCall = (driver: ClaimDriver) => {
    const phoneNumber = toE164(driver.phone);
    if (!phoneNumber) {
      toast.error('Driver has no phone number');
      return;
    }
    useCallStore.getState().startCall({
      phoneNumber,
      riderName: driver.name,
      riderImage: driver.image ? storageUrl(driver.image) : null,
    });
  };

  // const handleViewProfile = (driverId: number) => {
  //   navigate(`/workspace/directory/drivers/${driverId}`);
  // };

  const drivers = (claimsQuery.data ?? []) as ClaimDriver[];



const LEVEL_BY_POSITION: Record<number, string> = {
  1: 'bg-gradient-to-r from-[#E5EDEF] to-[#B3C4CC] text-[#1C1C1C]', 
  2: 'bg-gradient-to-r from-[#F1E8D9] to-[#EAC986] text-[#1C1C1C]', // Gold
  3: 'bg-gradient-to-r from-[#EDE7F3] to-[#D6CFF9] text-[#1C1C1C]', // Platinum
  4: 'bg-gradient-to-r from-[#E4EDEB] to-[#9CE5EC] text-[#1C1C1C]', // Diamond
};

function DriverLevelBadge({
  level,
}: {
  level?: { id: number; name: string; position: number } | null;
}) {
  if (!level) return <span className="text-[#6B6B6B]">--</span>;
  const style = LEVEL_BY_POSITION[level.position] ?? 'bg-[#F0F0F0] text-[#1C1C1C]';
  return (
    <span
      className={cn(
        'inline-flex h-[22px] items-center justify-center rounded-[5px] px-3 text-[11px] font-medium leading-none',
        style,
      )}
    >
      {level.name}
    </span>
  );
}

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn(
          'fixed left-[240px] right-0 top-[60px] z-40 h-[75px]',
          'bg-black/20 backdrop-blur-sm',
          '!bottom-auto',
        )}
        className={cn(
          'fixed bottom-0 left-[240px] right-0 top-[136px] z-50',
          'w-auto max-w-none translate-x-0 translate-y-0',
          'flex flex-col p-0',
          'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Select a Driver</DialogTitle>
        <DialogDescription className="sr-only">
          Review drivers who claimed this ride and choose one to assign.
        </DialogDescription>

        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
              'flex items-center justify-center gap-1.5 rounded-t-[10px]',
              'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
            )}
          >
            <X className="size-5" />
            Close
          </button>
        </DialogClose>

        <div className="flex h-full min-h-0 flex-col overflow-hidden bg-white">
          <div className="shrink-0 px-5 pt-5 pb-3">
            <h2 className="text-[20px] font-bold text-[#1C1C1C]">Select a Driver</h2>
            <p className="mt-0.5 text-[14px] font-medium text-[#1C1C1C]">
              Review drivers who claimed this ride and choose one to assign.
            </p>
          </div>

          <div className={cn('min-h-0 flex-1 overflow-auto px-6 pb-6', SCROLL_HIDDEN)}>
            {claimsQuery.isPending ? (
              <div className="py-10 text-center text-[14px] text-[#6B6B6B]">
                Loading claims...
              </div>
            ) : claimsQuery.isError ? (
              <div className="py-10 text-center text-[14px] text-[#DD4132]">
                Failed to load claims.
              </div>
            ) : drivers.length === 0 ? (
              <div className="py-10 text-center text-[14px] text-[#6B6B6B]">
                No claims on this route yet.
              </div>
            ) : (
              <table className="w-full min-w-[1000px] table-fixed border-separate border-spacing-0 text-left text-[12px]">
               <colgroup>
  <col className="w-[6%]" />   {/* Sr. no */}
  <col className="w-[14%]" />  {/* Driver Name */}
  <col className="w-[12%]" />  {/* Driver Level (NEW) */}
  <col className="w-[14%]" />  {/* Vehicle No. */}
  <col className="w-[18%]" />  {/* Phone No. */}
  <col className="w-[10%]" />  {/* Total Ride */}
  <col className="w-[10%]" />  {/* Complete Ride */}
  <col className="w-[16%]" />  {/* Action */}
</colgroup>
                <thead>
                  <tr>
                    <Th>Sr. no</Th>
                    <Th>Driver Name</Th>
                     <Th>Driver Level</Th>
                    <Th>Vehicle No.</Th>
                    <Th>Phone No.</Th>
                    <Th>Total Ride</Th>
                    <Th>Complete Ride</Th>
                    <Th last>Action</Th>
                  </tr>
                </thead>
                <tbody>
                  {drivers.map((d, i) => (
                    <tr key={d.driver_id} className="bg-white">
                      <td className={CELL}>{i + 1}.</td>
                      <td className={CELL}>{d.name}</td>

                     <td className={CELL}>
  <DriverLevelBadge level={d.driver_level} />
</td>
    
                      <td className={CELL}>
                        <span className="mx-auto inline-flex h-[30px] justify-center w-[120px] items-center gap-1.5 rounded-[7px] bg-[#E5E5E5] px-2.5">
                          <img src={carFill} alt="" />
                          <span className="text-[14px] font-semibold text-[#1C1C1C]">
                            {d.vehicle_no || '--'}
                          </span>
                        </span>
                      </td>
                      <td className={CELL}>
                        <div className="flex items-center justify-center gap-4">
                          <span className="text-[12px] font-medium text-[#1C1C1C]">
                          {d.phone ? `+${d.phone}` : '--'}
                          </span>
                          <button
                            type="button"
                            aria-label="Copy phone"
                            onClick={() => handleCopy(d.phone)}
                            className="text-[#6B6B6B] transition-colors hover:text-[#1C1C1C]"
                          >
                            <Copy className="size-[16px]" strokeWidth={1.6} />
                          </button>
                          <button
                            type="button"
                            aria-label="Call driver"
                            title="Call"
                            onClick={() => handleCall(d)}
                            disabled={!d.phone}
                            className="grid size-[30px] place-items-center rounded-[7px] bg-[#3B82F6] text-white transition-colors hover:bg-[#3B82F6] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <Phone className="size-[14px] fill-current" strokeWidth={2} />
                          </button>
                        </div>
                      </td>
                      <td className={CELL}>{d.total_rides ?? '--'}</td>
                      <td className={CELL}>{d.completed_rides ?? '--'}</td>
                      <td className={cn(CELL, 'text-center')}>
                        <div className="flex items-center justify-center gap-2">
                        <button
  type="button"
  disabled
  // onClick={() => handleViewProfile(d.driver_id)}
  className="h-[30px] rounded-[7px] w-[100px] text-center border border-[#1C1C1C] bg-white px-2 text-[12px] font-medium text-[#1C1C1C] transition-colors hover:bg-[#F7F7F7] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
>
  View Profile
</button>
                          <button
                            type="button"
                            onClick={() => assignMutation.mutate(d.driver_id)}
                            disabled={assignMutation.isPending}
                            className="h-[30px] rounded-[7px] w-[100px] text-center bg-[#1C1C1C] px-2 text-[12px] font-medium text-white transition-colors hover:bg-[#333] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] disabled:opacity-50"
                          >
                            {assignMutation.isPending ? 'Assigning...' : 'Assign'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

const CELL =
  'h-[60px] border-b border-b-[#E5E5E5]  px-2 text-center text-[12px] font-medium text-[#1C1C1E]';

function Th({
  children,
  last = false,
}: {
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <th
      className={cn(
        'bg-[#E5E5E5] px-2 py-[11px] text-center text-[12px] font-semibold whitespace-nowrap text-[#1C1C1C]',
        'first:rounded-l-[10px]',
        last && 'last:rounded-r-[10px]',
      )}
    >
      {children}
    </th>
  );
}