// // src/components/bookings/components/current-group/current-ride-details-dialog.tsx
// import { X, Copy, ArrowRight, Clock } from 'lucide-react';

// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
// import { cn } from '@/utils/cn';
// import { formatWallClock } from '@/utils/date-time';
// import { storageUrl } from '@/utils/storage-url';
// import type { GroupBooking } from '@/types/current-group.types';
// import userBg from '@/assets/icons/user-bg.png';
// import balance from '@/assets/icons/balance.svg';
// import genderMale from '@/assets/icons/gender-male.svg';
// import call from '@/assets/icons/call.svg';
// import mail from '@/assets/icons/mail.svg';
// import { useState, useEffect } from 'react';
// import { CallDialog, type CallStatus } from '@/components/common/ui/call-dialog';

// interface Props {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   booking?: GroupBooking | null;
// }

// const SCROLL_HIDDEN = '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';
// const BODY_BORDER = 'border-r border-[#6B6B6B] border-t border-t-[#6B6B6B]';

// export function CurrentRideDetailsDialog({ open, onOpenChange, booking }: Props) {
//   const [callStatus, setCallStatus] = useState<CallStatus>('idle');

//   useEffect(() => {
//     // eslint-disable-next-line react-hooks/set-state-in-effect
//     if (!open) setCallStatus('idle');
//   }, [open]);

//   const rider = booking?.user_details;
//   const riderName =
//     booking?.username || [rider?.first_name, rider?.last_name].filter(Boolean).join(' ') || '--';

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         overlayClassName={cn(
//           'fixed top-[62px] right-0 left-[240px] z-40 h-[74px]',
//           'bg-black/20 backdrop-blur-sm',
//           '!bottom-auto',
//         )}
//         className={cn(
//           'fixed top-[136px] right-0 bottom-0 left-[240px] z-50',
//           'w-auto max-w-none translate-x-0 translate-y-0',
//           'flex flex-col p-0',
//           'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
//         )}
//       >
//         <DialogTitle className="sr-only">Ride Details</DialogTitle>
//         <DialogDescription className="sr-only">
//           Details, profile and history of the selected ride.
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

//         <div className="grid h-full grid-cols-3 overflow-hidden bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.15)]">
//           <CurrentRideDetailsColumn booking={booking} />
//           <ProfileColumn booking={booking} callStatus={callStatus} onCall={() => setCallStatus('calling')} />
//           <RideHistoryColumn />
//         </div>
//         <CallDialog
//           open={callStatus !== 'idle'}
//           status={callStatus}
//           riderName={riderName}
//           riderImage={rider?.image ? storageUrl(rider.image) : null}
//           onEnd={() => setCallStatus('idle')}
//         />
//       </DialogContent>
//     </Dialog>
//   );
// }

// function CurrentRideDetailsColumn({ booking }: { booking?: GroupBooking | null }) {
//   const schedule = formatWallClock(booking?.booking_date, booking?.booking_time);
//   const scheduleLabel = booking?.time_choice === 'dropoffat' ? 'Drop-off at' : 'Pickup at';

//   const rows: { label: string; value: string }[] = [
//     { label: 'Pickup Address', value: booking?.source ?? '--' },
//     { label: 'Drop-off Address', value: booking?.destination ?? '--' },
//     {
//       label: 'Ride Scheduled For',
//       value: schedule ? `${scheduleLabel} ${schedule}` : '--',
//     },
//     { label: 'Group Status', value: '3/3 Riders Joined' },
//     { label: 'Ride Category', value: booking?.category_details?.name ?? '--' },
//     {
//       label: 'Ride Type',
//       value: booking?.trip_guarantee ? 'MIE Sharing Assured' : 'MIE Sharing Saver',
//     },
//     { label: 'Passenger', value: String(booking?.number_of_people ?? '0').padStart(2, '0') },
//     { label: 'Ride Booked At', value: '01 Jun 2026(05:40 PM)' },
//     { label: 'Amount', value: '$38.00' },
//     { label: 'Payment Status', value: 'Paid' },
//     { label: 'Payment Method', value: 'Apple Pay' },
//   ];

//   return (
//     <section className="flex h-full min-h-0 flex-col">
//       <h2 className="shrink-0 px-5 py-3 text-center text-[20px] font-semibold text-[#1C1C1C]">
//         Current Ride Details
//       </h2>

//       <div className={cn('min-h-0 flex-1 overflow-y-auto p-[25px]', SCROLL_HIDDEN, BODY_BORDER)}>
//         <div className="space-y-4">
//           <div className="flex h-[50px] items-center justify-between gap-3 bg-[#F7F7F7]">
//             <div>
//               <p className="text-[12px] font-medium text-[#1C1C1C]">Group ID</p>
//               <p className="text-[14px] font-semibold text-[#1C1C1C]">
//                 GR-{String(booking?.group_id ?? '').padStart(5, '0')}
//               </p>
//             </div>
//             <div className="flex h-[40px] w-[90px] flex-col items-center justify-center gap-1 bg-[#1C1C1C] text-center">
//               <p className="text-[10px] leading-3 text-white/80">Booking ID</p>
//               <p className="text-[12px] leading-3 font-semibold text-white">
//                 {booking?.custom_booking_id ?? '--'}
//               </p>
//             </div>
//           </div>

//           <div>
//             {rows.map((row) => (
//               <div
//                 key={row.label}
//                 className="flex items-start justify-between gap-4 border-b border-dashed border-[#E5E5E5] py-[7px] last:border-b-0"
//               >
//                 <span className="text-[12px] font-light text-[#000000]">{row.label}</span>
//                 <span className="max-w-[60%] text-right text-[14px] font-semibold text-[#000000]">
//                   {row.value}
//                 </span>
//               </div>
//             ))}
//           </div>

//           <div className="flex h-[40px] items-center justify-center gap-2.5 rounded-[6px] bg-[#F5F5F5] px-4">
//             <span className="text-[14px] font-light text-[#1C1C1C]">AI Confidence</span>
//             <AIConfidencePill confidence={booking?.ai_confidence ?? null} />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// function ProfileColumn({
//   booking,
//   callStatus,
//   onCall,
// }: {
//   booking?: GroupBooking | null;
//   callStatus: CallStatus;
//   onCall: () => void;
// }) {
//   const rider = booking?.user_details;
//   const name = booking?.username || [rider?.first_name, rider?.last_name].filter(Boolean).join(' ') || '--';
//   const initials = name
//     .split(/\s+/)
//     .filter(Boolean)
//     .slice(0, 2)
//     .map((word) => word[0]?.toUpperCase())
//     .join('');

//   const handleCopy = (text: string) => {
//     void navigator.clipboard.writeText(text).catch(() => undefined);
//   };

//   return (
//     <section className="flex h-full min-h-0 flex-col">
//       <h2 className="shrink-0 px-5 py-3 text-center text-[20px] font-semibold text-[#1C1C1C]">Profile</h2>

//       <div className={cn('min-h-0 flex-1 overflow-y-auto p-[25px]', SCROLL_HIDDEN, BODY_BORDER)}>
//         <div className="space-y-4">
//           <div className="flex flex-col items-center">
//             <Avatar className="mb-[10px] size-[120px] shadow-[2.14px_2.14px_8.57px_0px_rgba(0,0,0,0.2)]">
//               <AvatarImage src={storageUrl(rider?.image)} alt={name} />
//               <AvatarFallback>{initials || '--'}</AvatarFallback>
//             </Avatar>
//             <p className="text-[25px] font-bold text-[#1C1C1C]">{name}</p>
//             <span className="rounded-full bg-[#F7F7F7] px-3 py-1 text-[12px] font-medium text-[#1C1C1C]">
//               ID : {booking?.unique_id ?? rider?.unique_id ?? '--'}
//             </span>
//           </div>

//           <div className="pt-4">
//             <div className="flex items-center gap-2.5 border-b border-b-[0.5px] border-b-[#E5E5E5] py-3">
//               {/* <User className="size-4 text-[#1C1C1C]"/> */}
//               <img src={genderMale} />
//               <span className="text-[14px] font-semibold text-[#1C1C1C]">Male</span>
//             </div>

//             <div className="flex items-center justify-between gap-2.5 border-b border-b-[0.5px] border-b-[#E5E5E5] py-3">
//               <div className="flex items-center gap-2.5">
//                 {/* <Phone className="size-4 shrink-0 text-[#1C1C1C]" /> */}
//                 <img src={call} />
//                 <span className="text-[14px] font-semibold text-[#1C1C1C]">+1 (416) 555-0199</span>
//                 <button
//                   type="button"
//                   aria-label="Copy phone"
//                   onClick={() => handleCopy('+14165550199')}
//                   className="text-[#6B6B6B] hover:text-[#1C1C1C]"
//                 >
//                   <Copy className="size-4.5" strokeWidth={1.5} />
//                 </button>
//               </div>
//               {callStatus === 'idle' ? (
//                 <button
//                   type="button"
//                   onClick={onCall}
//                   className="flex h-[30px] items-center justify-self-end rounded-[15px] bg-[#D0FF13] px-7 text-[12px] font-semibold text-[#1C1C1C] hover:bg-[#E5E5E5]"
//                 >
//                   Call
//                 </button>
//               ) : (
//                 <span className="flex h-[30px] items-center justify-self-end rounded-[15px] bg-[#E5E5E5] px-5 text-[12px] font-medium text-[#1C1C1C]">
//                   In Progress
//                 </span>
//               )}
//             </div>

//             <div className="flex items-center gap-2.5 border-b border-b-[0.5px] border-b-[#E5E5E5] py-3">
//               <img src={mail}></img>
//               <span className="truncate text-[14px] font-semibold text-[#1C1C1C]">johndoe123@gmail.com</span>
//               <button
//                 type="button"
//                 aria-label="Copy email"
//                 onClick={() => handleCopy('johndoe123@gmail.com')}
//                 className="text-[#6B6B6B] hover:text-[#1C1C1C]"
//               >
//                 <Copy className="size-4.5" strokeWidth={1.5} />
//               </button>
//             </div>

//             <div className="flex items-center gap-2.5 border-b border-b-[0.5px] border-b-[#E5E5E5] py-3">
//               <img src={balance} />
//               <span className="text-[14px] text-[#1C1C1C]">
//                 Balance : <span className="font-semibold">$125.00</span>
//               </span>
//             </div>
//           </div>

//           <div className="grid grid-cols-3 gap-2 p-3">
//             <StatBox label="Total Rides" value="115" />
//             <StatBox label="Completed" value="100" />
//             <StatBox label="Cancelled" value="15" />
//           </div>

//           <p className="text-center text-[14px] text-[#6B6B6B]">
//             Completed Last Ride : <span className="font-semibold text-[#1C1C1E]">27 Sep 2026(06:00 AM)</span>
//           </p>

//           <button
//             type="button"
//             className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D0FF13] h-[40px] text-[16px] font-semibold text-[#1C1C1C] hover:bg-[#D0FF13]"
//           >
//             View Profile <ArrowRight className="size-4" />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

// function StatBox({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="px-2 py-2 text-center shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)]">
//       <p className="border-b border-b-[0.3px] border-b-[#E5E5E5] pb-2 text-[14px] text-[#1C1C1C]">{label}</p>
//       <p className="text-[25px] font-bold text-[#1C1C1C]">{value}</p>
//     </div>
//   );
// }

// interface HistoryItem {
//   id: string;
//   source: string;
//   sourceAddr: string;
//   dest: string;
//   destAddr: string;
//   pickupAt: string;
//   passengers: string;
//   amountLabel: string;
//   amount: string;
//   status: 'Completed' | 'Cancelled' | 'Refunded';
// }

// function RideHistoryColumn() {
//   const history: HistoryItem[] = [
//     {
//       id: 'BID0001',
//       source: 'Brampton',
//       sourceAddr: '9 Iguana Trail...',
//       dest: 'Bolton',
//       destAddr: '12258 Coleraine Dr...',
//       pickupAt: '10 Sep 2026(04:30 PM)',
//       passengers: '03',
//       amountLabel: 'Fare Amount',
//       amount: '$22.00',
//       status: 'Completed',
//     },
//     {
//       id: 'BID0001',
//       source: 'Brampton',
//       sourceAddr: '9 Iguana Trail...',
//       dest: 'Bolton',
//       destAddr: '12258 Coleraine Dr...',
//       pickupAt: '10 Sep 2026(04:30 PM)',
//       passengers: '03',
//       amountLabel: 'Fare Amount',
//       amount: '$22.00',
//       status: 'Cancelled',
//     },
//     {
//       id: 'BID0001',
//       source: 'Brampton',
//       sourceAddr: '9 Iguana Trail...',
//       dest: 'Bolton',
//       destAddr: '12258 Coleraine Dr...',
//       pickupAt: '10 Sep 2026(04:30 PM)',
//       passengers: '03',
//       amountLabel: 'Refund Amount',
//       amount: '$19.00',
//       status: 'Refunded',
//     },
//     {
//       id: 'BID0001',
//       source: 'Brampton',
//       sourceAddr: '9 Iguana Trail...',
//       dest: 'Bolton',
//       destAddr: '12258 Coleraine Dr...',
//       pickupAt: '10 Sep 2026(04:30 PM)',
//       passengers: '03',
//       amountLabel: 'Fare Amount',
//       amount: '$22.00',
//       status: 'Completed',
//     },
//   ];

//   return (
//     <section className="flex h-full min-h-0 flex-col">
//       <h2 className="shrink-0 px-5 py-3 text-center text-[20px] font-semibold text-[#1C1C1C]">
//         Ride History
//       </h2>
//       <div
//         className={cn(
//           'min-h-0 flex-1 space-y-[12px] overflow-y-auto border-t border-t-[#6B6B6B] p-[25px]',
//           SCROLL_HIDDEN,
//         )}
//       >
//         {history.length === 0 ? (
//           <RideHistoryEmpty />
//         ) : (
//           <div className="space-y-[12px]">
//             {history.map((item, i) => (
//               <RideHistoryCard key={i} item={item} />
//             ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

// function RideHistoryCard({ item }: { item: HistoryItem }) {
//   const statusStyles: Record<HistoryItem['status'], string> = {
//     Completed: 'bg-[#E2FFEB] text-[#00A431]',
//     Cancelled: 'bg-[#FFEAE8] text-[#DD4132]',
//     Refunded: 'bg-[#F7F7F7] text-[#1C1C1C]',
//   };

//   return (
//     <div className="rounded-[15px] border border-[0.5px] border-[#E5E5E5] bg-white px-[14px] py-[12px]">
//       <div className="flex items-start justify-between gap-3">
//         <div className="min-w-0 flex-1">
//           <p className="text-[14px] leading-[18px] font-semibold text-[#1C1C1C]">{item.source}</p>
//           <p className="truncate text-[12px] leading-[16px] font-light text-[#1C1C1C]">{item.sourceAddr}</p>
//         </div>
//         <ArrowRight className="mt-[3px] size-[18px] shrink-0 text-[#1C1C1C]" strokeWidth={1.5} />
//         <div className="min-w-0 flex-1 text-right">
//           <p className="text-[14px] leading-[18px] font-semibold text-[#1C1C1C]">{item.dest}</p>
//           <p className="truncate text-[12px] leading-[16px] font-light text-[#1C1C1C]">{item.destAddr}</p>
//         </div>
//       </div>

//       <div className="mt-[8px] flex items-center justify-between gap-2 border-b border-[#F0F0F0] pb-[8px]">
//         <span className="text-[12px] text-[#6B6B6B]">Pickup At: {item.pickupAt}</span>
//         <span className="flex items-center gap-[3px] rounded-[4px] bg-[#E5E5E5] px-[6px] text-[12px] font-semibold text-[#1C1C1C]">
//           <img src={userBg}></img> {item.passengers}
//         </span>
//       </div>

//       <div className="mt-[10px] grid grid-cols-3 items-end gap-2.5">
//         <div className="min-w-0 text-center">
//           <p className="mb-0.5 text-[10px] leading-[14px] font-light text-[#1C1C1C]">Booking ID</p>
//           <p className="text-[12px] leading-[16px] font-bold text-[#1C1C1C]">{item.id}</p>
//         </div>
//         <div className="min-w-0 text-center">
//           <p className="mb-0.5 text-[10px] leading-[14px] font-light text-[#1C1C1C]">{item.amountLabel}</p>
//           <p className="text-[12px] leading-[16px] font-bold text-[#1C1C1C]">{item.amount}</p>
//         </div>
//         <div className="flex items-center justify-center">
//           <span
//             className={cn(
//               'flex h-[30px] w-full items-center justify-center rounded-[6px] text-[12px] leading-none font-medium',
//               statusStyles[item.status],
//             )}
//           >
//             {item.status}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// }

// function RideHistoryEmpty() {
//   return (
//     <div className="flex h-full flex-col items-center justify-center gap-3">
//       <Clock className="size-[37px] text-[#1C1C1C]" strokeWidth={1.5} />
//       <p className="text-[20px] font-medium text-[#1C1C1C]">No previous rides yet.</p>
//     </div>
//   );
// }

// function AIConfidencePill({ confidence }: { confidence: string | null }) {
//   if (!confidence) return <span className="w-[60px] text-[10px] text-[#6B6B6B]">--</span>;

//   const styles: Record<string, string> = {
//     high: 'bg-[#00A431] text-white',
//     moderate: 'bg-[#FFB500] text-white',
//     low: 'bg-[#DD4132] text-white',
//   };
//   const cls = styles[confidence] ?? 'bg-gray-100 text-gray-700';

//   return (
//     <span
//       className={cn('inline-block rounded-[5px] px-4.5 py-[3px] text-[10px] font-semibold capitalize', cls)}
//     >
//       {confidence}
//     </span>
//   );
// }



// api integrated


// src/components/bookings/components/current-group/current-ride-details-dialog.tsx
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Check, Clock, Copy, X } from 'lucide-react'; 
import { useCallStore } from '@/call';
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { Skeleton } from '@/components/common/ui/skeleton';
import type { GroupBooking } from '@/types/current-group.types';
import type {
  BookingDetail,
  RiderHistoryItem,
} from '@/types/ride-routes.types';
import { cn } from '@/utils/cn';
import { storageUrl } from '@/utils/storage-url';

import userBg from '@/assets/icons/user-bg.png';
import balance from '@/assets/icons/balance.svg';
import genderMale from '@/assets/icons/gender-male.svg';
import call from '@/assets/icons/call.svg';
import mail from '@/assets/icons/mail.svg';

import { bookingDetailQuery } from '../../apis/ride-routes.api';
import { toast } from 'sonner';
import nextArrow from "@/assets/icons/nextArrow.svg";
import type { User } from '@/types/directory.types';
// eslint-disable-next-line no-restricted-imports
import { UserProfileModal } from '@/components/directory/user-directory/user-profile-modal';

function formatPhoneNumber(phone: string | number | null | undefined): string {
  if (!phone) return '--';
  const cleaned = String(phone).replace(/\D/g, ''); 

  if (cleaned.length === 10) {
    return `+1 (${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  if (cleaned.length === 11 && cleaned.startsWith('1')) {
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  }
 if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return `+91 ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`;
  }

   return String(phone); 
}
interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  booking?: GroupBooking | null;
}

const SCROLL_HIDDEN =
  '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';
const BODY_BORDER = 'border-r border-[#6B6B6B] border-t border-t-[#6B6B6B]';


export function CurrentRideDetailsDialog({ open, onOpenChange, booking }: Props) {
 
  const detail = useQuery({
    ...bookingDetailQuery(booking?.id ?? 0),
    enabled: open && !!booking,
  });

 

  const data = detail.data;
  // const riderName =
  //   data?.rider?.name ?? booking?.username ?? '--';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn(
          'fixed top-[62px] right-0 left-[240px] z-40 h-[74px]',
          'bg-black/20 backdrop-blur-sm',
          '!bottom-auto',
        )}
        className={cn(
          'fixed top-[136px] right-0 bottom-0 left-[240px] z-50',
          'w-auto max-w-none translate-x-0 translate-y-0',
          'flex flex-col p-0',
          'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Ride Details</DialogTitle>
        <DialogDescription className="sr-only">
          Details, profile and history of the selected ride.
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

        <div className="grid h-full grid-cols-3 overflow-hidden bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.15)]">
          <RideDetailsColumn booking={booking} data={data} isLoading={detail.isLoading} />
        <ProfileColumn
  data={data}

/>
          <RideHistoryColumn history={data?.history ?? []} isLoading={detail.isLoading} />
        </div>

      
      </DialogContent>
    </Dialog>
  );
}

/* ─────────────── Column 1: Ride Details ─────────────── */

function RideDetailsColumn({
  booking,
  data,
  isLoading,
}: {
  booking?: GroupBooking | null;
  data?: BookingDetail;
  isLoading: boolean;
}) {
  if (isLoading || !data) return <ColumnSkeleton title="Current Ride Details" />;

  const { ride, ai_confidence } = data;

  const schedule = formatSchedule(ride.depart_date, ride.depart_time);
  const scheduleLabel = ride.time_choice === 'dropoff_by' ? 'Drop-off' : 'Pickup at';

  const rows: { label: string; value: string }[] = [
    { label: 'Pickup Address', value: ride.pickup_address || '--' },
    { label: 'Drop-off Address', value: ride.dropoff_address || '--' },
    {
      label: 'Ride Scheduled For',
      value: schedule ? `${scheduleLabel} ${schedule}` : '--',
    },
    {
      label: 'Group Status',
      value: ride.group
        ? `${ride.group.joined ?? 0}/${ride.group.capacity ?? ride.group.min_to_confirm ?? '--'} Riders Joined`
        : 'Private Ride',
    },
    { label: 'Ride Category', value: ride.category || '--' },
    { label: 'Ride Type', value: ride.ride_name || '--' },
    { label: 'Passenger', value: String(ride.passengers ?? 0).padStart(2, '0') },
    { label: 'Ride Booked At', value: formatBookedAt(ride.created_at) },
    { label: 'Amount', value: ride.fare_total ? `$${ride.fare_total}` : '--' },
    { label: 'Payment Status', value: ride.payment_status || '--' },
    { label: 'Payment Method', value: ride.payment_method ?? '--' },
  ];

  return (
    <section className="flex h-full min-h-0 flex-col">
      <h2 className="shrink-0 px-5 py-3 text-center text-[20px] font-semibold text-[#1C1C1C]">
        Current Ride Details
      </h2>

      <div className={cn('min-h-0 flex-1 overflow-y-auto p-[25px]', SCROLL_HIDDEN, BODY_BORDER)}>
        <div className="space-y-4">
          <div className="flex h-[50px] items-center justify-between gap-3 bg-[#F7F7F7]">
            <div>
              <p className="text-[12px] font-medium text-[#1C1C1C]">Group ID</p>
              <p className="text-[14px] font-semibold text-[#1C1C1C]">
                {ride.group?.id
                  ? `GR-${String(ride.group.id).padStart(5, '0')}`
                  : 'Private Ride'}
              </p>
            </div>
            <div className="flex h-[40px] w-[90px] flex-col items-center justify-center gap-1 bg-[#1C1C1C] text-center">
              <p className="text-[10px] leading-3 text-white/80">Booking ID</p>
              <p className="text-[12px] leading-3 font-semibold text-white">
                {booking?.custom_booking_id ?? `BID${String(ride.id).padStart(5, '0')}`}
              </p>
            </div>
          </div>

          <div>
            {rows.map((row) => (
              <div
                key={row.label}
                className="flex items-start justify-between gap-4 border-b border-dashed border-[#E5E5E5] py-[7px] last:border-b-0"
              >
                <span className="text-[12px] font-light text-[#000000]">{row.label}</span>
                <span className="max-w-[60%] text-right text-[14px] font-semibold text-[#000000]">
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex h-[40px] items-center justify-center gap-2.5 rounded-[6px] bg-[#F5F5F5] px-4">
            <span className="text-[14px] font-light text-[#1C1C1C]">AI Confidence</span>
            <AIConfidencePill confidence={ai_confidence} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Column 2: Profile ─────────────── */

function ProfileColumn({
  data
}: {
  data?: BookingDetail;
}) {
  const rider = data?.rider;
  const name = rider?.name ?? '--';
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

    const isCallActive = useCallStore((s) => !!s.activeCall);

      const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
const [selectedUser, setSelectedUser] = useState<User | null>(null);


  const handleCopy = (text: string, field: 'phone' | 'email') => {
    void navigator.clipboard.writeText(text).catch(() => undefined);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000); 
  };
  return (
    <>
    <section className="flex h-full min-h-0 flex-col">
      <h2 className="shrink-0 px-5 py-3 text-center text-[20px] font-semibold text-[#1C1C1C]">Profile</h2>

      <div className={cn('min-h-0 flex-1 overflow-y-auto p-[25px]', SCROLL_HIDDEN, BODY_BORDER)}>
        {!rider ? (
          <ProfileEmpty />
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col items-center">
              <Avatar className="mb-[10px] size-[120px] shadow-[2.14px_2.14px_8.57px_0px_rgba(0,0,0,0.2)]">
                <AvatarImage src={storageUrl(rider.image)} alt={name} />
                <AvatarFallback>{initials || '--'}</AvatarFallback>
              </Avatar>
              <p className="text-[25px] font-bold text-[#1C1C1C]">{name}</p>
              <span className="rounded-full bg-[#F7F7F7] px-3 py-1 text-[12px] font-medium text-[#1C1C1C]">
                ID : {rider.unique_id ?? '--'}
              </span>
            </div>

            <div className="pt-4">
              <div className="flex items-center gap-2.5 border-b border-b-[0.5px] border-b-[#E5E5E5] py-3">
                <img src={genderMale} alt="" />
                <span className="text-[14px] font-semibold text-[#1C1C1C] capitalize">
                  {rider.gender ?? '--'}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2.5 border-b border-b-[0.5px] border-b-[#E5E5E5] py-3">
                <div className="flex items-center gap-2.5">
                  <img src={call} alt="" />
                  <span className="text-[14px] font-semibold text-[#1C1C1C]">
                    { formatPhoneNumber(rider.phone) ?? '--'}
                  </span>
                  {rider.phone && (
                  <button
  type="button"
  aria-label="Copy phone"
  onClick={() => handleCopy(rider.phone!, 'phone')} 
  className="text-[#6B6B6B] hover:text-[#1C1C1C] transition-colors"
>
  {copiedField === 'phone' ? (
    <Check className="size-4.5 text-[#00A431]" strokeWidth={2.5} /> 
  ) : (
    <Copy className="size-4.5" strokeWidth={1.5} />
  )}
</button>
                  )}
                </div>
                {/* {callStatus === 'idle' ? ( */}
            {!isCallActive ? (
  <button
    type="button"
    onClick={() => {
       const rawPhone = rider?.phone ?? '';
     // const rawPhone = '+916267023142'
      const e164Phone = rawPhone
        ? rawPhone.startsWith('+')
          ? rawPhone
          : `+${rawPhone}`
        : '';

      if (!e164Phone) {
        toast.error('Rider has no phone number');
        return;
      }

      useCallStore.getState().startCall({
        phoneNumber: e164Phone,
        riderName: rider?.name ?? 'Rider',
        riderImage: rider?.image ? storageUrl(rider.image) : null,
      });
    }}
    disabled={!rider?.phone}
    className="flex h-[30px] items-center justify-self-end rounded-[15px] bg-[#D0FF13] px-7 text-[12px] font-semibold text-[#1C1C1C] hover:bg-[#E5E5E5] disabled:opacity-50"
  >
    Call
  </button>
) : (
  <span className="flex h-[30px] items-center justify-self-end rounded-[15px] bg-[#E5E5E5] px-[17px] text-[12px] font-medium text-[#1C1C1C]">
    In Progress
  </span>
)}
                {/* ) : (
                  <span className="flex h-[30px] items-center justify-self-end rounded-[15px] bg-[#E5E5E5] px-5 text-[12px] font-medium text-[#1C1C1C]">
                    In Progress
                  </span>
                )} */}
              </div>

              <div className="flex items-center gap-2.5 border-b border-b-[0.5px] border-b-[#E5E5E5] py-3">
                <img src={mail} alt="" />
                <span className="truncate text-[14px] font-semibold text-[#1C1C1C]">
                  {rider.email ?? '--'}
                </span>
                {rider.email && (
                <button
  type="button"
  aria-label="Copy email"
  onClick={() => handleCopy(rider.email!, 'email')} 
  className="text-[#6B6B6B] hover:text-[#1C1C1C] transition-colors"
>
  {copiedField === 'email' ? (
    <Check className="size-4.5 text-[#00A431]" strokeWidth={2.5} /> 
  ) : (
    <Copy className="size-4.5" strokeWidth={1.5} />
  )}
</button>
                )}
              </div>

              <div className="flex items-center gap-2.5 border-b border-b-[0.5px] border-b-[#E5E5E5] py-3">
                <img src={balance} alt="" />
                <span className="text-[14px] text-[#1C1C1C]">
                  Balance :{' '}
                  <span className="font-semibold">
                    {rider.wallet_balance ? `$${rider.wallet_balance}` : '--'}
                  </span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 p-3">
              <StatBox label="Total Rides" value={String(rider.total_rides)} />
              <StatBox label="Completed" value={String(rider.completed)} />
              <StatBox label="Cancelled" value={String(rider.cancelled)} />
            </div>

            <p className="text-center text-[14px] text-[#6B6B6B] h-[40px] flex justify-center items-center bg-[#F7F7F7] rounded-[10px]">
              Completed Last Ride : {' '}
              <span className="font-semibold text-[#1C1C1E]">
                { rider.last_completed_at ? formatBookedAt(rider.last_completed_at) : '--'}
              </span>
            </p>

           <button
  onClick={() => setSelectedUser(rider as unknown as User)}
  type="button"
  className="flex h-[40px] w-full  items-center justify-center gap-2 rounded-full bg-[#D0FF13] text-[16px] font-semibold text-[#1C1C1C]  transition-opacity"
>
  View Profile <ArrowRight className="size-4" />
</button>
          </div>
        )}
      </div>
    
    </section>
      <UserProfileModal
  isOpen={!!selectedUser}
  onClose={() => setSelectedUser(null)}
  user={selectedUser}
/>
    </>
  );
}

function ProfileEmpty() {
  return (
    <div className="flex h-full items-center justify-center">
      <p className="text-[13px] text-[#6B6B6B]">Rider profile unavailable.</p>
    </div>
  );
}

/* ─────────────── Column 3: History ─────────────── */

function RideHistoryColumn({
  history,
  isLoading,
}: {
  history: RiderHistoryItem[];
  isLoading: boolean;
}) {
  return (
    <section className="flex h-full min-h-0 flex-col">
      <h2 className="shrink-0 px-5 py-3 text-center text-[20px] font-semibold text-[#1C1C1C]">
        Ride History
      </h2>
      <div
        className={cn(
          'min-h-0 flex-1 space-y-[12px] overflow-y-auto border-t border-t-[#6B6B6B] p-[25px]',
          SCROLL_HIDDEN,
        )}
      >
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-[100px] rounded-[15px]" />
            <Skeleton className="h-[100px] rounded-[15px]" />
            <Skeleton className="h-[100px] rounded-[15px]" />
          </div>
        ) : history.length === 0 ? (
          <RideHistoryEmpty />       
        ) : (
          <div className="space-y-[12px]">
            {history.map((item) => (
              <RideHistoryCard key={item.booking_id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function RideHistoryCard({ item }: { item: RiderHistoryItem }) {
  const statusStyles: Record<RiderHistoryItem['status'], string> = {
    completed: 'bg-[#E2FFEB] text-[#00A431]',
    cancelled: 'bg-[#FFEAE8] text-[#DD4132]',
    refunded: 'bg-[#F7F7F7] text-[#1C1C1C]',
    upcoming: 'bg-[#EFF6FF] text-[#3B82F6]',
  };

  const statusLabel: Record<RiderHistoryItem['status'], string> = {
    completed: 'Completed',
    cancelled: 'Cancelled',
    refunded: 'Refunded',
    upcoming: 'Upcoming',
  };

  const amountLabel = item.refund_amount ? 'Refund Amount' : 'Fare Amount';
  const amount = item.refund_amount ?? item.fare_amount;

  return (
    <div className="rounded-[15px] border border-[0.5px] border-[#E5E5E5] bg-white px-[14px] py-[12px]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[14px] leading-[18px] font-semibold text-[#1C1C1C]">
            {item.from_city || '--'}
          </p>
          <p className="truncate text-[12px] leading-[16px] font-light text-[#1C1C1C]">
            {item.source || '--'}
          </p>
        </div>
        {/* <ArrowRight className="mt-[3px] size-[18px] shrink-0 text-[#1C1C1C]" strokeWidth={1.5} /> */}
        <img src={nextArrow} className="mt-[8px]"/>
        <div className="min-w-0 flex-1 text-right">
          <p className="text-[14px] leading-[18px] font-semibold text-[#1C1C1C]">
            {item.to_city || '--'}
          </p>
          <p className="truncate text-[12px] leading-[16px] font-light text-[#1C1C1C]">
            {item.destination || '--'}
          </p>
        </div>
      </div>

      <div className="mt-[8px] flex items-center justify-between gap-2 border-b border-[#F0F0F0] pb-[8px]">
        <span className="text-[12px] text-[#6B6B6B]">
          Pickup At: {item.depart_at ? formatBookedAt(item.depart_at) : '--'}
        </span>
        <span className="flex items-center gap-[3px] rounded-[4px] bg-[#E5E5E5] px-[6px] text-[12px] font-semibold text-[#1C1C1C]">
          <img src={userBg} alt="" /> {String(item.passengers).padStart(2, '0')}
        </span>
      </div>

      <div className="mt-[10px] grid grid-cols-3 items-end gap-2.5">
        <div className="min-w-0 text-center">
          <p className="mb-0.5 text-[10px] leading-[14px] font-light text-[#1C1C1C]">Booking ID</p>
          <p className="text-[12px] leading-[16px] font-bold text-[#1C1C1C]">
            BID{String(item.booking_id).padStart(5, '0')}
          </p>
        </div>
        <div className="min-w-0 text-center">
          <p className="mb-0.5 text-[10px] leading-[14px] font-light text-[#1C1C1C]">
            {amountLabel}
          </p>
          <p className="text-[12px] leading-[16px] font-bold text-[#1C1C1C]">
            {amount ? `$${amount}` : '--'}
          </p>
        </div>  
        <div className="flex items-center justify-center">
          <span
            className={cn(
              'flex h-[30px] w-full items-center justify-center rounded-[6px] text-[12px] leading-none font-medium',
              statusStyles[item.status],
            )}
          >
            {statusLabel[item.status]}
          </span>
        </div>
      </div>
    </div>
  );
}

function RideHistoryEmpty() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <Clock className="size-[37px] text-[#1C1C1C]" strokeWidth={1.5} />
      <p className="text-[20px] font-medium text-[#1C1C1C]">No previous rides yet.</p>
    </div>
  );
}

/* ─────────────── Small shared pieces ─────────────── */

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-2 py-2 text-center shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)]">
      <p className="border-b border-b-[0.3px] border-b-[#E5E5E5] pb-2 text-[14px] text-[#1C1C1C]">
        {label}
      </p>
      <p className="text-[25px] font-bold text-[#1C1C1C]">{value}</p>
    </div>
  );
}

function ColumnSkeleton({ title }: { title: string }) {
  return (
    <section className="flex h-full min-h-0 flex-col">
      <h2 className="shrink-0 px-5 py-3 text-center text-[20px] font-semibold text-[#1C1C1C]">
        {title}
      </h2>
      <div className={cn('min-h-0 flex-1 space-y-3 overflow-y-auto p-[25px]', SCROLL_HIDDEN, BODY_BORDER)}>
        <Skeleton className="h-[50px] w-full" />
        <Skeleton className="h-[30px] w-full" />
        <Skeleton className="h-[30px] w-full" />
        <Skeleton className="h-[30px] w-full" />
        <Skeleton className="h-[30px] w-full" />
      </div>
    </section>
  );
}

function AIConfidencePill({ confidence }: { confidence: string | null }) {
  if (!confidence) return <span className="w-[60px] text-[10px] text-[#6B6B6B]">--</span>;

  const styles: Record<string, string> = {
    high: 'bg-[#00A431] text-white',
    moderate: 'bg-[#FFB500] text-white',
    medium: 'bg-[#FFB500] text-white',
    low: 'bg-[#DD4132] text-white',
  };
  const cls = styles[confidence] ?? 'bg-gray-100 text-gray-700';

  return (
    <span
      className={cn(
        'inline-block rounded-[5px] px-4.5 py-[3px] text-[10px] font-semibold capitalize',
        cls,
      )}
    >
      {confidence}
    </span>
  );
}

/* ─────────────── helpers ─────────────── */

function formatSchedule(date: string | null, time: string | null): string {
  if (!date || !time) return '';
  const d = new Date(`${date}T${time}`);
  if (Number.isNaN(d.getTime())) return `${date} ${time}`;
  return d.toLocaleString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

function formatBookedAt(iso: string | null): string {
  if (!iso) return '--';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}