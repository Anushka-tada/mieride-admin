// // src/components/operation/driver-availability/availability-details-sheet.tsx
// import { X, MapPin } from 'lucide-react';
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogTitle,
//   DialogDescription,
// } from '@/components/common/ui/dialog';
// import { cn } from '@/utils/cn';
// import type { DriverAvailability } from '@/types/driver-availability.types';

// import sharedRideIcon from '@/assets/icons/sharedColor.svg';
// import privateRideIcon from '@/assets/icons/privateColor.svg';
// import premiumIcon from '@/assets/icons/premiumColor.svg';
// import car from '@/assets/icons/boxicons_car.svg';
// import route from '@/assets/icons/route.svg'

// interface DetailsSheetProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   data: DriverAvailability | null;
// }



// function InfoItem({
//   icon,
//   label,
//   value,
//   withDivider = true,
// }: {
//   icon: React.ReactNode;
//   label: string;
//   value: string;
//   withDivider?: boolean;
// }) {
//   return (
//     <div
//       className={cn(
//         'flex items-center justify-center gap-3 h-full',
//         withDivider && 'border-l border-[#CFCFCF]'
//       )}
//     >
//       {icon}
//       <div>
//         <p className="text-[12px] leading-tight text-[#4B4B4B] mb-0.5">{label}</p>
//         <p className="text-[16px] font-bold leading-tight text-[#1C1C1C]">{value}</p>
//       </div>
//     </div>
//   );
// }

// export function AvailabilityDetailsSheet({ open, onOpenChange, data }: DetailsSheetProps) {
//   if (!data) return null;

//   const getPreferenceIcon = (type: string) => {
//     switch (type) {
//       case 'shared-instant':
//       case 'shared-schedule':
//         return sharedRideIcon;
//       case 'private':
//         return privateRideIcon;
//       case 'premium':
//         return premiumIcon;
//       default:
//         return sharedRideIcon;
//     }
//   };

//   const getPrefBgColor = (type: string) => {
//     if (type.includes('shared')) return 'bg-[#FFF1CF]';
//     if (type.includes('private')) return 'bg-[#E2FFEB]';
//     if (type.includes('premium')) return 'bg-[#F4EAFF]';
//     return 'bg-[#F8F9FA]';
//   };

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         overlayClassName={cn(
//           'fixed left-[240px] right-0 top-[62px] z-40 h-[74px]',
//           'bg-black/20 backdrop-blur-sm',
//           '!bottom-auto'
//         )}
//         className={cn(
//           'fixed bottom-0 left-[240px] right-0 top-[136px] z-50',
//           'w-auto max-w-none translate-x-0 translate-y-0',
//           'flex flex-col p-0 bg-white',
//           'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
//           'data-[state=closed]:animate-[slide-down_220ms_ease-in]'
//         )}
//       >
//         <DialogTitle className="sr-only">Availability & Preferences</DialogTitle>
//         <DialogDescription className="sr-only">
//           Details of driver availability and ride preferences.
//         </DialogDescription>

//         {/* Close Button */}
//         <DialogClose asChild>
//           <button
//             type="button"
//             aria-label="Close"
//             className={cn(
//               'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
//               'flex items-center justify-center gap-1.5 rounded-t-[10px]',
//               'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
//               'transition-colors'
//             )}
//           >
//             <X className="size-5" />
//             Close
//           </button>
//         </DialogClose>

//         {/* Content */}
//         <div className="flex h-full flex-col overflow-y-auto bg-white px-5 pt-5 pb-8">
//           {/* Title */}
//           <h2 className="text-[20px] font-bold leading-tight text-[#1C1C1C]">
//             Availability & Preferences
//           </h2>

//           {/* Info bar */}
//           <div className="mt-5 flex h-[50px] items-stretch">
//             {/* Driver name box */}
//             <div className="flex w-[265px] h-[50px] shrink-0 flex-col justify-center bg-[#333333] px-3.5">
//               <p className="text-[12px] leading-tight text-[#D0FF13] mb-0.5">Driver name</p>
//               <p className="text-[16px] font-bold leading-tight text-[#D0FF13]">{data.driverName}</p>
//             </div>

//             {/* 3 equal columns with dividers */}
//             <div className="grid flex-1 grid-cols-3">
//               <InfoItem
//                 withDivider={false}
//                 icon={<img src={car} className="size-[22px] text-[#1C1C1C] fill-[#1C1C1C]"  />}
//                 label="Vehicle number"
//                 value={data.vehicleNumber}
//               />
//               <InfoItem
//                 icon={<MapPin className="size-[22px] text-[#1C1C1C]" strokeWidth={1.6} />}
//                 label="Start city"
//                 value={data.startCity}
//               />
//               <InfoItem
//                 icon={<img src={route} className="size-[24px] text-[#1C1C1C]" />}
//                 label="Distance range"
//                 value={data.distanceRange}
//               />
//             </div>
//           </div>

//           {/* Divider */}
//           <div className="mt-6 border-t border-[#D4D4D4]" />

//           {/* Two columns */}
//           <div className="mt-6 grid grid-cols-2 items-start gap-[39px]">
//             {/* Availability */}
//             <div>
//               <h3 className="mb-3 text-[18px] font-semibold text-[#1C1C1C]">Availability</h3>
//               <div className="rounded-[15px] border border-[#E5E5E5] bg-white px-5">
//                 {data.availability.map((slot, idx) => (
//                   <div
//                     key={slot.id}
//                     className={cn(
//                       'py-[15px]',
//                       idx !== data.availability.length - 1 && 'border-b border-[#EFEFEF]'
//                     )}
//                   >
//                     <p className="mb-1 text-[14px] font-medium leading-tight text-[#1C1C1C]">{slot.label}</p>
//                     <p className="text-[20px] font-bold leading-tight text-[#1C1C1C]">
//                       {slot.startTime} to {slot.endTime}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Preferences */}
//             <div>
//               <h3 className="mb-3 text-[18px] font-medium text-[#1C1C1C]">Preferences</h3>
//               <div className="rounded-[15px] border border-[#E5E5E5] bg-white px-5">
//                 {data.preferences.map((pref, idx) => (
//                   <div
//                     key={pref.id}
//                     className={cn(
//                       'flex items-center gap-3.5 py-[18px]',
//                       idx !== data.preferences.length - 1 && 'border-b border-[#EFEFEF]'
//                     )}
//                   >
//                     <div
//                       className={cn(
//                         'flex size-[40px] shrink-0 items-center justify-center rounded-[10px]',
//                         getPrefBgColor(pref.type)
//                       )}
//                     >
//                       <img
//                         src={getPreferenceIcon(pref.type)}
//                         alt={pref.title}
//                         className="size-6 object-contain"
//                       />
//                     </div>
//                     <div>
//                       <p className="text-[16px] font-semibold leading-tight text-[#1C1C1C] mb-1">
//                         {pref.title}
//                       </p>
//                       <p className="text-[14px] leading-tight text-[#6B6B6B]">{pref.description}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

import { X, MapPin } from 'lucide-react';
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogDescription } from '@/components/common/ui/dialog';
import { cn } from '@/utils/cn';
import type { DriverAvailability, Preference } from '@/types/driver-availability.types';

import sharedRideIcon from '@/assets/icons/sharedColor.svg';
import privateRideIcon from '@/assets/icons/privateColor.svg';
import premiumIcon from '@/assets/icons/premiumColor.svg';
import car from '@/assets/icons/boxicons_car.svg';
import route from '@/assets/icons/route.svg';

interface DetailsSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: DriverAvailability | null;
}

const formatTime = (timeStr: string) => {
  const [h = '00', m = '00'] = timeStr.split(':'); 
  let hour = parseInt(h, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12;
  return `${String(hour).padStart(2, '0')}:${m} ${ampm}`;
};

function InfoItem({ icon, label, value, withDivider = true }: { icon: React.ReactNode; label: string; value: string; withDivider?: boolean; }) {
  return (
    <div className={cn('flex items-center justify-center gap-3 h-full', withDivider && 'border-l border-[#CFCFCF]')}>
      {icon}
      <div>
        <p className="text-[12px] leading-tight text-[#4B4B4B] mb-0.5">{label}</p>
        <p className="text-[16px] font-bold leading-tight text-[#1C1C1C]">{value}</p>
      </div>
    </div>
  );
}

export function AvailabilityDetailsSheet({ open, onOpenChange, data }: DetailsSheetProps) {
  if (!data) return null;

  const getPreferenceIcon = (pref: Preference) => {
    if (pref.is_premium) return premiumIcon;
    if (pref.is_shared) return sharedRideIcon;
    return privateRideIcon;
  };

  const getPrefBgColor = (pref: Preference) => {
    if (pref.is_premium) return 'bg-[#F4EAFF]';
    if (pref.is_shared) return 'bg-[#FFF1CF]';
    return 'bg-[#E2FFEB]';
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn('fixed left-[240px] right-0 top-[62px] z-40 h-[74px]', 'bg-black/20 backdrop-blur-sm', '!bottom-auto')}
        className={cn('fixed bottom-0 left-[240px] right-0 top-[136px] z-50', 'w-auto max-w-none translate-x-0 translate-y-0', 'flex flex-col p-0 bg-white', 'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]', 'data-[state=closed]:animate-[slide-down_220ms_ease-in]')}
      >
        <DialogTitle className="sr-only">Availability & Preferences</DialogTitle>
        <DialogDescription className="sr-only">Details of driver availability and ride preferences.</DialogDescription>

        <DialogClose asChild>
          <button type="button" aria-label="Close" className={cn('absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]', 'flex items-center justify-center gap-1.5 rounded-t-[10px]', 'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white', 'transition-colors')}>
            <X className="size-5" /> Close
          </button>
        </DialogClose>

        <div className="flex h-full flex-col overflow-y-auto bg-white px-5 pt-5 pb-8">
          <h2 className="text-[20px] font-bold leading-tight text-[#1C1C1C]">Availability & Preferences</h2>

          <div className="mt-5 flex h-[50px] items-stretch">
            <div className="flex w-[265px] h-[50px] shrink-0 flex-col justify-center bg-[#333333] px-3.5">
              <p className="text-[12px] leading-tight text-[#D0FF13] mb-0.5">Driver name</p>
              <p className="text-[16px] font-bold leading-tight text-[#D0FF13]">{data.driver_name}</p>
            </div>

            <div className="grid flex-1 grid-cols-3">
              <InfoItem
                withDivider={false}
                icon={<img src={car} className="size-[22px] text-[#1C1C1C] fill-[#1C1C1C]" />}
                label="Vehicle number"
                value={data.vehicle_no ?? '--'}
              />
              <InfoItem
                icon={<MapPin className="size-[22px] text-[#1C1C1C]" strokeWidth={1.6} />}
                label="Start city"
                value={data.start_city ?? '--'}
              />
              <InfoItem
                icon={<img src={route} className="size-[24px] text-[#1C1C1C]" />}
                label="Distance range"
                value={data.max_distance_km != null ? `${data.max_distance_km} KM` : '--'}
              />
            </div>
          </div>

          <div className="mt-6 border-t border-[#D4D4D4]" />

          <div className="mt-6 grid grid-cols-2 items-start gap-[39px]">
            <div>
              <h3 className="mb-3 text-[18px] font-semibold text-[#1C1C1C]">Availability</h3>
              <div className="rounded-[15px] border border-[#E5E5E5] bg-white px-5">
                {data.availability.map((slot, idx) => (
                  <div key={slot.id} className={cn('py-[15px]', idx !== data.availability.length - 1 && 'border-b border-[#EFEFEF]')}>
                    <p className="mb-1 text-[14px] font-medium leading-tight text-[#1C1C1C]">{slot.name.split(' - ')[0]}</p>
                    <p className="text-[20px] font-bold leading-tight text-[#1C1C1C]">
                      {formatTime(slot.start_time)} to {formatTime(slot.end_time)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-[18px] font-medium text-[#1C1C1C]">Preferences</h3>
              <div className="rounded-[15px] border border-[#E5E5E5] bg-white px-5">
                {data.preferences.map((pref, idx) => (
                  <div key={pref.id} className={cn('flex items-center gap-3.5 py-[18px]', idx !== data.preferences.length - 1 && 'border-b border-[#EFEFEF]')}>
                    <div className={cn('flex size-[40px] shrink-0 items-center justify-center rounded-[10px]', getPrefBgColor(pref))}>
                      <img src={getPreferenceIcon(pref)} alt={pref.name} className="size-6 object-contain" />
                    </div>
                    <div>
                      <p className="text-[16px] font-semibold leading-tight text-[#1C1C1C] mb-1">{pref.name}</p>
                      <p className="text-[14px] leading-tight text-[#6B6B6B]">{pref.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}