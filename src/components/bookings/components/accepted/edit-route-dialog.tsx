// // src/components/bookings/accepted/components/edit-route-dialog.tsx
// import { useState } from 'react';
// import { MoveRight, RefreshCw, X } from 'lucide-react';

// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';
// import { cn } from '@/utils/cn';

// import reorderTop from '@/assets/icons/citytop.svg';
// import reorderMiddle from '@/assets/icons/cityMedium.svg';
// import reorderBottom from '@/assets/icons/citybottom.svg';
// import sourceLocation from '@/assets/icons/sourceIcon.svg';
// import DestinationLocation from '@/assets/icons/destinationIcon.svg';

// const SCROLL_HIDDEN =
//   '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

// interface Props {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
// }

// interface StopItem {
//   id: number;
//   label: string;
//   address: string;
//   hasFetch?: boolean;
// }

// const PICKUP_STOPS: StopItem[] = [
//   { id: 1, label: 'Pickup-1', address: '9 Iguana Trail, Brampton' },
//   { id: 2, label: 'Pickup-2', address: '9 Iguana Trail, Brampton' },
//   { id: 3, label: 'Pickup-3', address: '9 Iguana Trail, Brampton' },
//   { id: 4, label: 'Pickup-4', address: '', hasFetch: true },
// ];

// const DROP_STOPS: StopItem[] = [
//   { id: 1, label: 'Drop-off-1', address: '12258 Coleraine Dr, Bolton, ON' },
//   { id: 2, label: 'Drop-off-2', address: '12258 Coleraine Dr, Bolton, ON' },
//   { id: 3, label: 'Drop-off-3', address: '12258 Coleraine Dr, Bolton, ON' },
//   { id: 4, label: 'Final Drop-off', address: '12258 Coleraine Dr, Bolton, ON' },
// ];

// export function EditRouteDialog({ open, onOpenChange }: Props) {
//   const [notifyDriver, setNotifyDriver] = useState(false);

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         overlayClassName={cn(
//           'fixed left-[240px] right-0 top-[62px] bottom-0 z-40',
//           'bg-black/10 backdrop-blur-xs',
//         )}
//         className={cn(
//           'fixed right-0 top-[62px] bottom-0 left-auto z-50',
//           'translate-x-0 translate-y-0',
//           'w-[500px] max-w-full',
//           'flex flex-col gap-0 p-0',
//           'bg-transparent',
//           'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]',
//         )}
//       >
//         <DialogTitle className="sr-only">Edit Route</DialogTitle>
//         <DialogDescription className="sr-only">
//           Update stop order, distance, and pickup times.
//         </DialogDescription>

//         {/* Vertical Close tab */}
//         <DialogClose asChild>
//           <button
//             type="button"
//             aria-label="Close"
//             className={cn(
//               'absolute -left-9 top-1/2 z-30 -translate-y-1/2',
//               'flex h-[120px] w-[35px] flex-col items-center justify-center gap-2',
//               'rounded-l-[10px] bg-[#1C1C1C] text-[12px] font-semibold text-white',
//               'transition-colors hover:bg-[#333333]',
//             )}
//           >
//             <span className="rotate-180 [writing-mode:vertical-rl] tracking-wide">
//               Close
//             </span>
//             <X className="size-4" />
//           </button>
//         </DialogClose>

//         <div className="flex h-full w-full flex-col overflow-hidden rounded-l-2xl bg-white shadow-[-8px_0_30px_rgba(0,0,0,0.15)]">
//           {/* ───── Header ───── */}
//           <div className="shrink-0  p-5 pb-4">
//             <h2 className="text-[20px] font-bold text-[#1C1C1C]">Edit Route</h2>
//             <p className="text-[14px] text-[#1C1C1C]">
//               Update stop order, distance, and pickup times.
//             </p>
//           </div>

//           <div className={cn('min-h-0 flex-1 overflow-y-auto px-5 pb-4', SCROLL_HIDDEN)}>
//             {/* Source → Destination */}
//             <div className="flex h-[50px] items-center justify-between rounded-[10px] bg-[#F7F7F7] px-[30px]">
//               <div className="flex items-center gap-[5px]">
//                 <img src={sourceLocation} alt="" className="size-4 shrink-0" />
//                 <span className="text-[16px] font-medium text-[#1C1C1C]">Brampton</span>
//               </div>
//               <MoveRight className="size-[18px] text-[#1C1C1C]" strokeWidth={1.6} />
//               <div className="flex items-center gap-[5px]">
//                  <img src={DestinationLocation} alt="" className="size-4 shrink-0" />
//                 <span className="text-[16px] font-medium text-[#1C1C1C]">Bolton</span>
               
//               </div>
//             </div>

//     {/* 3-field row */}
// <div className="mt-4 grid h-[80px] grid-cols-[43%_33%_24%] overflow-hidden rounded-[10px] border border-[0.5px] border-[#E5E5E5] bg-[#F7F7F7]">
//   {/* First Pickup Time */}
//   <div className="relative flex h-full flex-col items-center justify-center gap-1.5 px-3">
//     <label htmlFor="first-pickup" className="text-[12px] text-[#1C1C1C]">
//       First Pickup Time
//     </label>
//     <div className="relative w-full">
//       <select
//         id="first-pickup"
//         defaultValue="29 Sep, 02:45 AM"
//         className="h-[40px] w-full appearance-none rounded-[8px] border border-[#6B6B6B] bg-white px-3 pr-8 text-[16px]  text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
//       >
//         <option>29 Sep, 02:45 AM</option>
//         <option>29 Sep, 03:00 AM</option>
//         <option>29 Sep, 03:15 AM</option>
//       </select>
//       <svg
//         width="10"
//         height="6"
//         viewBox="0 0 10 6"
//         fill="none"
//         className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
//       >
//         <path
//           d="M1 1L5 5L9 1"
//           stroke="#6B6B6B"
//           strokeWidth="1.4"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         />
//       </svg>
//     </div>

//     {/* Short divider on right */}
//     <span className="absolute top-[16px] right-0 bottom-[16px] w-px bg-[#E5E5E5]" />
//   </div>

//   {/* Route Time */}
//   <div className="relative flex h-full flex-col items-center justify-center gap-1.5 px-3">
//     <label htmlFor="route-time" className="text-[12px] text-[#1C1C1C]">
//       Route Time
//     </label>
//     <div className="relative w-full">
//       <select
//         id="route-time"
//         defaultValue="45 min"
//         className="h-[40px] w-full appearance-none rounded-[8px] border border-[#6B6B6B] bg-white px-3 pr-8 text-[16px]  text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
//       >
//         <option>30 min</option>
//         <option>45 min</option>
//         <option>60 min</option>
//       </select>
//       <svg
//         width="10"
//         height="6"
//         viewBox="0 0 10 6"
//         fill="none"
//         className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
//       >
//         <path
//           d="M1 1L5 5L9 1"
//           stroke="#6B6B6B"
//           strokeWidth="1.4"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         />
//       </svg>
//     </div>

//     {/* Short divider on right */}
//     <span className="absolute top-[16px] right-0 bottom-[16px] w-px bg-[#E5E5E5]" />
//   </div>

//   {/* Distance */}
//   <div className="flex h-full flex-col items-center justify-center gap-1.5 px-3">
//     <label htmlFor="distance" className="text-[12px] text-[#1C1C1C]">
//       Distance
//     </label>
//     <div className="flex w-full items-center gap-2">
//       <input
//         id="distance"
//         type="text"
//         defaultValue="15"
//         className="h-[40px] min-w-0 flex-1 rounded-[8px] border border-[#6B6B6B] bg-white px-3 text-center text-[16px]  text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
//       />
//       <span className="shrink-0 text-[12px] text-[#1C1C1C]">Km</span>
//     </div>
//   </div>
// </div>
//             {/* Pickup stops */}
//             <div className="mt-4 mb-[15px] space-y-5">
//               {PICKUP_STOPS.map((stop, i) => (
//                 <PickupStopRow
//                   key={stop.id}
//                   stop={stop}
//                   isFirst={i === 0}
//                   isLast={i === PICKUP_STOPS.length - 1}
//                 />
//               ))}
//             </div>

//             <div className='border-t border-t-[#E5E5E5] w-full height-[0.5px]'></div>

//             {/* Drop-off stops */}
//             <div className="mt-[15px] space-y-5">
//               {DROP_STOPS.map((stop, i) => (
//                 <DropStopRow
//                   key={stop.id}
//                   stop={stop}
//                   isFirst={i === 0}
//                   isLast={i === DROP_STOPS.length - 1}
//                 />
//               ))}
//             </div>

//             {/* Payout section */}
//            <div className="relative mt-4 grid h-[70px] grid-cols-2 overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-[#F7F7F7]">
//   {/* Driver Payout */}
//   <div className="flex flex-col items-center justify-center gap-1.5 px-4">
//     <p className="text-[12px] text-[#1C1C1C]">Driver Payout</p>
//     <p className="text-[16px] font-bold text-[#1C1C1C]">$45.00</p>
//   </div>

//   {/* New Driver Payout */}
//   <div className="flex flex-col items-center justify-center gap-1.5 px-4">
//     <p className="text-[12px] text-[#1C1C1C]">New Driver Payout</p>
//     <input
//       defaultValue="$50.00"
//       className="h-[30px] w-[100px] rounded-[7px] border border-[#6B6B6B] bg-white text-center text-[14px] text-[#1C1C1C] outline-none"
//     />
//   </div>

//   {/* Short divider in center */}
//   <span className="absolute top-[14px] bottom-[14px] left-1/2 w-px -translate-x-1/2 bg-[#E5E5E5]" />
// </div>
//           </div>

//           {/* ───── Footer ───── */}
//           <div className="shrink-0 space-y-[15px]  px-5 pb-5">
//             <label className="flex cursor-pointer items-center gap-2.5">
//               <input
//                 type="checkbox"
//                 checked={notifyDriver}
//                 onChange={(e) => setNotifyDriver(e.target.checked)}
//                 className="peer sr-only"
//               />
//               <span
//                 className={cn(
//                   'flex size-[15px] items-center justify-center rounded-[3px] border transition-colors',
//                   notifyDriver
//                     ? 'border-[#1C1C1C] bg-[#1C1C1C]'
//                     : 'border-[#6B6B6B] bg-white',
//                 )}
//               >
//                 {notifyDriver && (
//                   <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
//                     <path
//                       d="M1 4L3.5 6.5L9 1"
//                       stroke="white"
//                       strokeWidth="1.6"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                   </svg>
//                 )}
//               </span>
//               <span className="text-[14px] font-semiblod text-[#000000]">
//                 Notify driver about route changes
//               </span>
//             </label>

//             <button
//               type="button"
//               className="flex h-[40px] w-full items-center justify-center rounded-full bg-[#D0FF13] text-[14px] font-semibold text-[#1C1C1C] transition-colors hover:bg-[#D0FF13] shadow-[2px_2px_4px_0px_rgba(0,0,0,0.25)]"
//             >
//               Update Route
//             </button>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// /* ─────────────── Pickup row ─────────────── */

// /* ─────────────── Pickup row ─────────────── */

// function PickupStopRow({
//   stop,
//   isFirst,
//   isLast,
// }: {
//   stop: StopItem;
//   isFirst: boolean;
//   isLast: boolean;
// }) {
//   const handleIcon = isFirst ? reorderTop : isLast ? reorderBottom : reorderMiddle;

//   return (
//     <div className="relative flex items-stretch gap-2.5">
//       {/* Circle + dashed connector */}
//       <div className="relative flex w-[14px] shrink-0 flex-col items-center self-stretch">
//         <span className="z-10 mt-[3px] size-[20px] shrink-0 rounded-full bg-[#1C1C1C]" />
//         {!isLast && (
//           <span className="absolute top-[25px] bottom-[-20px] left-1/2 -translate-x-1/2 border-l border-dashed border-[#BDBDBD]" />
//         )}
//       </div>

//       <span className="mt-[2px] w-[70px] shrink-0 text-[10px] text-[#6B6B6B]">
//         {stop.label}
//       </span>

//       <span className="my-[3px] w-px shrink-0 self-stretch bg-[#8e8e8e]" />

//       {stop.hasFetch ? (
//         <div className="mt-[1px] flex flex-1 items-center">
//           <button
//             type="button"
//             className="flex h-[20px] items-center gap-1.5 rounded-[5px] bg-[#1C1C1C] px-3 text-[12px] font-semibold text-white hover:bg-[#333]"
//           >
//             <RefreshCw className="size-[12px]" strokeWidth={2} />
//             Fetch
//           </button>
//         </div>
//       ) : (
//         <span className="mt-[2px] min-w-0 flex-1 truncate text-[14px] font-semibold text-[#1C1C1C]">
//           {stop.address}
//         </span>
//       )}

//       <div className="flex shrink-0 items-center gap-2 self-center">
//         <img src={handleIcon} alt="" className="size-[16px] cursor-grab" />
//         <button
//           type="button"
//           aria-label={`Remove ${stop.label}`}
//           className="text-[#1C1C1C] transition-colors hover:text-[#DD4132]"
//         >
//           <X className="size-[16px]" strokeWidth={1.8} />
//         </button>
//       </div>
//     </div>
//   );
// }

// /* ─────────────── Drop-off row ─────────────── */

// function DropStopRow({
//   stop,
//   isFirst,
//   isLast,
// }: {
//   stop: StopItem;
//   isFirst: boolean;
//   isLast: boolean;
// }) {
//   const handleIcon = isFirst ? reorderTop : isLast ? reorderBottom : reorderMiddle;

//   return (
//     <div className="relative flex items-stretch gap-2.5">
//       <div className="relative flex w-[14px] shrink-0 flex-col items-center self-stretch">
//         <span className="z-10 mt-[3px] size-[20px] shrink-0 rounded-[3px] bg-[#1C1C1C]" />
//         {!isLast && (
//           <span className="absolute absolute top-[25px] bottom-[-20px] left-1/2 -translate-x-1/2 border-l border-dashed border-[#BDBDBD]" />
//         )}
//       </div>

//       <span className="mt-[2px] w-[80px] shrink-0 text-[10px] text-[#6B6B6B]">
//         {stop.label}
//       </span>

//       <span className="my-[3px] w-px shrink-0 self-stretch bg-[#8e8e8e]" />

//       <span className="mt-[2px] min-w-0 flex-1 truncate text-[12px] font-medium text-[#1C1C1C]">
//         {stop.address}
//       </span>

//       <div className="flex shrink-0 items-center gap-2 self-center">
//         <img src={handleIcon} alt="" className="size-[16px] cursor-grab" />
//       </div>
//     </div>
//   );
// }


// src/components/bookings/accepted/components/edit-route-dialog.tsx
import { useState } from 'react';
import { MoveRight, RefreshCw, X } from 'lucide-react';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { cn } from '@/utils/cn';

import reorderTop from '@/assets/icons/citytop.svg';
import reorderMiddle from '@/assets/icons/cityMedium.svg';
import reorderBottom from '@/assets/icons/citybottom.svg';
import sourceLocation from '@/assets/icons/sourceIcon.svg';
import DestinationLocation from '@/assets/icons/destinationIcon.svg';

const SCROLL_HIDDEN =
  '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface StopItem {
  id: number;
  label: string;
  address: string;
}

const PICKUP_STOPS: StopItem[] = [
  { id: 1, label: 'Pickup-1', address: '9 Iguana Trail, Brampton' },
  { id: 2, label: 'Pickup-2', address: '9 Iguana Trail, Brampton' },
  { id: 3, label: 'Pickup-3', address: '9 Iguana Trail, Brampton' },
  { id: 4, label: 'Pickup-4', address: '' },
];

const DROP_STOPS: StopItem[] = [
  { id: 1, label: 'Drop-off-1', address: '12258 Coleraine Dr, Bolton, ON' },
  { id: 2, label: 'Drop-off-2', address: '12258 Coleraine Dr, Bolton, ON' },
  { id: 3, label: 'Drop-off-3', address: '12258 Coleraine Dr, Bolton, ON' },
  { id: 4, label: 'Final Drop-off', address: '12258 Coleraine Dr, Bolton, ON' },
];

export function EditRouteDialog({ open, onOpenChange }: Props) {
  const [notifyDriver, setNotifyDriver] = useState(false);
  const [removedPickupIds, setRemovedPickupIds] = useState<Set<number>>(
    new Set(PICKUP_STOPS.filter((s) => s.address === '').map((s) => s.id)),
  );

  const handleRemovePickup = (id: number) => {
    setRemovedPickupIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn(
          'fixed left-[240px] right-0 top-[62px] bottom-0 z-40',
          'bg-black/10 backdrop-blur-xs',
        )}
        className={cn(
          'fixed right-0 top-[62px] bottom-0 left-auto z-50',
          'translate-x-0 translate-y-0',
          'w-[500px] max-w-full',
          'flex flex-col gap-0 p-0',
          'bg-transparent',
          'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Edit Route</DialogTitle>
        <DialogDescription className="sr-only">
          Update stop order, distance, and pickup times.
        </DialogDescription>

        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -left-9 top-1/2 z-30 -translate-y-1/2',
              'flex h-[120px] w-[35px] flex-col items-center justify-center gap-2',
              'rounded-l-[10px] bg-[#1C1C1C] text-[12px] font-semibold text-white',
              'transition-colors hover:bg-[#333333]',
            )}
          >
            <span className="rotate-180 [writing-mode:vertical-rl] tracking-wide">
              Close
            </span>
            <X className="size-4" />
          </button>
        </DialogClose>

        <div className="flex h-full w-full flex-col overflow-hidden rounded-l-2xl bg-white shadow-[-8px_0_30px_rgba(0,0,0,0.15)]">
          {/* ───── Header ───── */}
          <div className="shrink-0 p-5 pb-4">
            <h2 className="text-[20px] font-bold text-[#1C1C1C]">Edit Route</h2>
            <p className="text-[14px] text-[#1C1C1C]">
              Update stop order, distance, and pickup times.
            </p>
          </div>

          <div className={cn('min-h-0 flex-1 overflow-y-auto px-5 pb-4', SCROLL_HIDDEN)}>
            {/* Source → Destination */}
            <div className="flex h-[50px] items-center justify-between rounded-[10px] bg-[#F7F7F7] px-[30px]">
              <div className="flex items-center gap-[5px]">
                <img src={sourceLocation} alt="" className="size-4 shrink-0" />
                <span className="text-[16px] font-medium text-[#1C1C1C]">Brampton</span>
              </div>
              <MoveRight className="size-[18px] text-[#1C1C1C]" strokeWidth={1.6} />
              <div className="flex items-center gap-[5px]">
                <img src={DestinationLocation} alt="" className="size-4 shrink-0" />
                <span className="text-[16px] font-medium text-[#1C1C1C]">Bolton</span>
              </div>
            </div>

            {/* 3-field row */}
            <div className="mt-4 grid h-[80px] grid-cols-[43%_33%_24%] overflow-hidden rounded-[10px] border border-[0.5px] border-[#E5E5E5] bg-[#F7F7F7]">
              <div className="relative flex h-full flex-col items-center justify-center gap-1.5 px-3">
                <label htmlFor="first-pickup" className="text-[12px] text-[#1C1C1C]">
                  First Pickup Time
                </label>
                <div className="relative w-full">
                  <select
                    id="first-pickup"
                    defaultValue="29 Sep, 02:45 AM"
                    className="h-[40px] w-full appearance-none rounded-[8px] border border-[#6B6B6B] bg-white px-3 pr-8 text-[16px] text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
                  >
                    <option>29 Sep, 02:45 AM</option>
                    <option>29 Sep, 03:00 AM</option>
                    <option>29 Sep, 03:15 AM</option>
                  </select>
                  <svg
                    width="10"
                    height="6"
                    viewBox="0 0 10 6"
                    fill="none"
                    className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
                  >
                    <path
                      d="M1 1L5 5L9 1"
                      stroke="#6B6B6B"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="absolute top-[16px] right-0 bottom-[16px] w-px bg-[#E5E5E5]" />
              </div>

              <div className="relative flex h-full flex-col items-center justify-center gap-1.5 px-3">
                <label htmlFor="route-time" className="text-[12px] text-[#1C1C1C]">
                  Route Time
                </label>
                <div className="relative w-full">
                  <select
                    id="route-time"
                    defaultValue="45 min"
                    className="h-[40px] w-full appearance-none rounded-[8px] border border-[#6B6B6B] bg-white px-3 pr-8 text-[16px] text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
                  >
                    <option>30 min</option>
                    <option>45 min</option>
                    <option>60 min</option>
                  </select>
                  <svg
                    width="10"
                    height="6"
                    viewBox="0 0 10 6"
                    fill="none"
                    className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
                  >
                    <path
                      d="M1 1L5 5L9 1"
                      stroke="#6B6B6B"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="absolute top-[16px] right-0 bottom-[16px] w-px bg-[#E5E5E5]" />
              </div>

              <div className="flex h-full flex-col items-center justify-center gap-1.5 px-3">
                <label htmlFor="distance" className="text-[12px] text-[#1C1C1C]">
                  Distance
                </label>
                <div className="flex w-full items-center gap-2">
                  <input
                    id="distance"
                    type="text"
                    defaultValue="15"
                    className="h-[40px] min-w-0 flex-1 rounded-[8px] border border-[#6B6B6B] bg-white px-3 text-center text-[16px] text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
                  />
                  <span className="shrink-0 text-[12px] text-[#1C1C1C]">Km</span>
                </div>
              </div>
            </div>

            {/* Pickup stops */}
            <div className="mt-4 mb-[15px] space-y-5">
              {PICKUP_STOPS.map((stop, i) => (
                <PickupStopRow
                  key={stop.id}
                  stop={stop}
                  isFirst={i === 0}
                  isLast={i === PICKUP_STOPS.length - 1}
                  removed={removedPickupIds.has(stop.id)}
                  onRemove={() => handleRemovePickup(stop.id)}
                />
              ))}
            </div>

            <div className="h-[0.5px] w-full border-t border-t-[#E5E5E5]" />

            {/* Drop-off stops */}
            <div className="mt-[15px] space-y-5">
              {DROP_STOPS.map((stop, i) => (
                <DropStopRow
                  key={stop.id}
                  stop={stop}
                  isFirst={i === 0}
                  isLast={i === DROP_STOPS.length - 1}
                />
              ))}
            </div>

            {/* Payout section */}
            <div className="relative mt-4 grid h-[70px] grid-cols-2 overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-[#F7F7F7]">
              <div className="flex flex-col items-center justify-center gap-1.5 px-4">
                <p className="text-[12px] text-[#1C1C1C]">Driver Payout</p>
                <p className="text-[16px] font-bold text-[#1C1C1C]">$45.00</p>
              </div>
              <div className="flex flex-col items-center justify-center gap-1.5 px-4">
                <p className="text-[12px] text-[#1C1C1C]">New Driver Payout</p>
                <input
                  defaultValue="$50.00"
                  className="h-[30px] w-[100px] rounded-[7px] border border-[#6B6B6B] bg-white text-center text-[14px] text-[#1C1C1C] outline-none"
                />
              </div>
              <span className="absolute top-[14px] bottom-[14px] left-1/2 w-px -translate-x-1/2 bg-[#E5E5E5]" />
            </div>
          </div>

          {/* ───── Footer ───── */}
          <div className="shrink-0 space-y-[15px] px-5 pb-5">
            <label className="flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={notifyDriver}
                onChange={(e) => setNotifyDriver(e.target.checked)}
                className="peer sr-only"
              />
              <span
                className={cn(
                  'flex size-[15px] items-center justify-center rounded-[3px] border transition-colors',
                  notifyDriver
                    ? 'border-[#1C1C1C] bg-[#1C1C1C]'
                    : 'border-[#6B6B6B] bg-white',
                )}
              >
                {notifyDriver && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path
                      d="M1 4L3.5 6.5L9 1"
                      stroke="white"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <span className="text-[14px] text-[#000000]">
                Notify driver about route changes
              </span>
            </label>

            <button
              type="button"
              className="flex h-[40px] w-full items-center justify-center rounded-full bg-[#D0FF13] text-[14px] font-semibold text-[#1C1C1C] shadow-[2px_2px_4px_0px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#D0FF13]"
            >
              Update Route
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ─────────────── Pickup row ─────────────── */

function PickupStopRow({
  stop,
  isFirst,
  isLast,
  removed,
  onRemove,
}: {
  stop: StopItem;
  isFirst: boolean;
  isLast: boolean;
  removed: boolean;
  onRemove: () => void;
}) {
  const handleIcon = isFirst ? reorderTop : isLast ? reorderBottom : reorderMiddle;

  return (
    <div className="relative flex items-stretch gap-2.5">
      {/* Circle + dashed connector */}
      <div className="relative flex w-[14px] shrink-0 flex-col items-center self-stretch">
        <span className="z-10 mt-[3px] size-[20px] shrink-0 rounded-full bg-[#1C1C1C]" />
        {!isLast && (
          <span className="absolute top-[25px] bottom-[-20px] left-1/2 -translate-x-1/2 border-l border-dashed border-[#BDBDBD]" />
        )}
      </div>

      <span className="mt-[2px] w-[70px] shrink-0 text-[10px] text-[#6B6B6B]">
        {stop.label}
      </span>

      <span className="my-[3px] w-px shrink-0 self-stretch bg-[#8e8e8e]" />

      {removed ? (
        /* ── Removed state: input + Fetch button on right ── */
        <>
          <input
            type="text"
            placeholder="Enter Booking ID"
            className="mt-[2px] min-w-0 flex-1 bg-transparent text-[14px] text-[#1C1C1C] outline-none placeholder:text-[#8e8e8e]"
          />
          <button
            type="button"
            className="flex h-[24px] shrink-0 items-center gap-1.5 self-center rounded-[5px] bg-[#1C1C1C] px-4 text-[12px] font-semibold text-white hover:bg-[#333]"
          >
            <RefreshCw className="size-[12px]" strokeWidth={2} />
            Fetch
          </button>
        </>
      ) : (
        /* ── Normal state: address + drag + remove ── */
        <>
          <span className="mt-[2px] min-w-0 flex-1 truncate text-[14px] font-semibold text-[#1C1C1C]">
            {stop.address}
          </span>
          <div className="flex shrink-0 items-center gap-2 self-center">
            <img src={handleIcon} alt="" className="size-[16px] cursor-grab" />
            <button
              type="button"
              aria-label={`Remove ${stop.label}`}
              onClick={onRemove}
              className="text-[#1C1C1C] transition-colors hover:text-[#DD4132]"
            >
              <X className="size-[16px]" strokeWidth={1.8} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/* ─────────────── Drop-off row ─────────────── */

function DropStopRow({
  stop,
  isFirst,
  isLast,
}: {
  stop: StopItem;
  isFirst: boolean;
  isLast: boolean;
}) {
  const handleIcon = isFirst ? reorderTop : isLast ? reorderBottom : reorderMiddle;

  return (
    <div className="relative flex items-stretch gap-2.5">
      <div className="relative flex w-[14px] shrink-0 flex-col items-center self-stretch">
        <span className="z-10 mt-[3px] size-[20px] shrink-0 rounded-[3px] bg-[#1C1C1C]" />
        {!isLast && (
          <span className="absolute top-[25px] bottom-[-20px] left-1/2 -translate-x-1/2 border-l border-dashed border-[#BDBDBD]" />
        )}
      </div>

      <span className="mt-[2px] w-[80px] shrink-0 text-[10px] text-[#6B6B6B]">
        {stop.label}
      </span>

      <span className="my-[3px] w-px shrink-0 self-stretch bg-[#8e8e8e]" />

      <span className="mt-[2px] min-w-0 flex-1 truncate text-[12px] font-medium text-[#1C1C1C]">
        {stop.address}
      </span>

      <div className="flex shrink-0 items-center gap-2 self-center">
        <img src={handleIcon} alt="" className="size-[16px] cursor-grab" />
      </div>
    </div>
  );
}