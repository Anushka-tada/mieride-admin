// // src/components/bookings/accepted/components/accepted-driver-card.tsx
// import { Copy, Eye, Mail,} from 'lucide-react';

// import CarFill from '@/assets/icons/carFill.svg';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
// import { storageUrl } from '@/utils/storage-url';
// import type { AcceptedDriver } from '@/types/accepted.types';
// import Call from '@/assets/icons/call.svg'
// import CallWhite from '@/assets/icons/callWhite.svg';
// import message from '@/assets/icons/messages.svg';
// import remind from '@/assets/icons/remind.svg';
// interface Props {
//   driver: AcceptedDriver;
// }

// export function AcceptedDriverCard({ driver }: Props) {
//   const initials = driver.name
//     .split(/\s+/)
//     .slice(0, 2)
//     .map((w) => w[0]?.toUpperCase())
//     .join('');

//   const handleCopy = (text: string) => {
//     void navigator.clipboard.writeText(text).catch(() => undefined);
//   };

//   return (
//     <div className="h-[210px] bg-white p-2.5 flex flex-col justify-between">
//       {/* Top: avatar + info + vehicle */}
//       <div>
//       <div className="flex items-start gap-3">
//         <Avatar className="!size-[65px] !shrink-0 !rounded-[11px] flex" style={{alignSelf:"center"}}>
//           <AvatarImage
//             src={storageUrl(driver.image)}
//             alt={driver.name}
//             className="!rounded-[10px] object-cover"
//           />
//           <AvatarFallback className="!rounded-[11px] !bg-[#E5E5E5] !text-[22px] !font-semibold !text-[#1C1C1C]">
//             {initials}
//           </AvatarFallback>
//         </Avatar>

//         <div className="min-w-0 flex-1 pt-1" >
//           <span className="inline-block rounded-[5px] bg-[#353535] px-[17px] py-[6px] text-[10px] font-medium text-white">
//             ID: {driver.driver_code}
//           </span>
//           <p className="mt-[1px] text-[16px] font-semibold leading-tight text-[#1C1C1C]">
//             {driver.name}
//           </p>
//           <p className=" text-[12px] font-semibold text-[#1C1C1C]">{driver.meta}</p>
//         </div>

//         <div className="shrink-0 pt-1 text-right">
//           <span className="mb-2 inline-flex h-[30px] items-center gap-2 rounded-[6px] bg-[#E5E5E5] px-9.5">
//             <img src={CarFill} alt="" className="w-[20px]" />
//             <span className="text-[16px] font-bold text-[#1C1C1C]">
//               {driver.vehicle_number}
//             </span>
//           </span>
//           <p className="text-[13.6px] font-semibold text-[#1C1C1C]">{driver.vehicle_name}</p>
//         </div>
//       </div>

     

//       {/* Contact row — email | phone, both with copy button at right */}
//       <div className="flex items-center gap-3 text-[12px] font-semibold text-[#1C1C1C] mt-[21px]">
//         <div className="flex min-w-0 flex-1 items-center gap-2">
//           <Mail className="size-[13px] shrink-0 text-[#1C1C1C]" strokeWidth={1.6} />
//           <span className="truncate text-[12px] font-semibold ">{driver.email}</span>
//           <button
//             type="button"
//             aria-label="Copy email"
//             onClick={() => handleCopy(driver.email)}
//             className="ml-auto shrink-0 text-[#6B6B6B] transition-colors hover:text-[#1C1C1C]"
//           >
//             <Copy className="size-[13px]" strokeWidth={1.6} />
//           </button>
//         </div>

//         <span className="h-4.5 w-px shrink-0 bg-[#6B6B6B]" />

//         <div className="flex min-w-0 flex-1 items-center gap-2">
//             <img src={Call}  className='w-[12px]'/>
//           <span className="truncate">{driver.phone}</span>
//           <button
//             type="button"
//             aria-label="Copy phone"
//             onClick={() => handleCopy(driver.phone)}
//             className="ml-auto shrink-0 text-[#6B6B6B] transition-colors hover:text-[#1C1C1C]"
//           >
//             <Copy className="size-[13px]" strokeWidth={1.6} />
//           </button>
//         </div>
//       </div>
//       </div>

//       {/* Action buttons — dark bg, white text */}
//       <div className="mt-4 grid grid-cols-4 gap-2.5">
//         <DriverAction
//           label="Call"
//           icon={<img src={CallWhite} className='w-[12px]'/>}
//         />
//         <DriverAction
//           label="Message"
//             icon={<img src={message}  className='w-[12px]'/>}
//         />
//         <DriverAction
//           label="Remind"
//         icon={<img src={remind}  className='w-[12px]'/>}
//         />
//         <DriverAction
//           label="Profile"
//           icon={<Eye className="size-[13px]" strokeWidth={1.8} />}
//         />
//       </div>
//     </div>
//   );
// }

// function DriverAction({ label, icon }: { label: string; icon: React.ReactNode }) {
//   return (
//     <button
//       type="button"
//       className="flex h-[30px] items-center justify-center gap-[5px] rounded-[7px] bg-[#353535] text-[14px] font-medium text-white transition-colors hover:bg-[#333333]"
//     >
//       {icon}
//       {label}
//     </button>
//   );
// }

// src/components/bookings/accepted/components/accepted-driver-card.tsx
import { Copy, Eye, Mail } from 'lucide-react';
import { toast } from 'sonner';

import CarFill from '@/assets/icons/carFill.svg';
import { useCallStore } from '@/call';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import type { AcceptedDriver } from '@/types/accepted.types';
import { storageUrl } from '@/utils/storage-url';
import { toE164 } from '@/utils/phone';

import Call from '@/assets/icons/call.svg';
import CallWhite from '@/assets/icons/callWhite.svg';
import remind from '@/assets/icons/remind.svg';
import { DriverLevelBadge } from '@/components/common/ui/driver-level-badge';
import { DriverMetaLine } from '@/components/common/ui/driver-meta-line';
import { useRemindDriver } from './hooks/use-remind-driver';
interface Props {
  driver: AcceptedDriver;
}

export function AcceptedDriverCard({ driver }: Props) {

   const remindMutation = useRemindDriver();

  const initials = driver.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const handleCopy = (text: string) => {
    void navigator.clipboard.writeText(text).catch(() => undefined);
  };

  const handleCall = () => {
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

   const handleRemind = () => {
    if (!driver.routeId) {
      toast.error('Route id missing');
      return;
    }
    remindMutation.mutate(driver.routeId);
  };

  return (
    <div className="flex h-[210px] flex-col justify-between bg-white p-2.5">
      {/* Top: avatar + info + vehicle */}
      <div>
        <div className="flex items-start gap-3">
          <Avatar
            className="flex !size-[65px] !shrink-0 !rounded-[11px]"
            style={{ alignSelf: 'center' }}
          >
            <AvatarImage
              src={storageUrl(driver.image)}
              alt={driver.name}
              className="!rounded-[10px] object-cover"
            />
            <AvatarFallback className="!rounded-[11px] !bg-[#E5E5E5] !text-[22px] !font-semibold !text-[#1C1C1C]">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1 pt-1">
             <div className="flex items-center gap-2">
              <span className="inline-block rounded-[5px] bg-[#353535] px-[17px] py-[6px] text-[10px] font-medium text-white">
                ID: {driver.driver_code}
              </span>
              <DriverLevelBadge level={driver.level} />
            </div>

            <p className="mt-[1px] text-[16px] leading-tight font-semibold text-[#1C1C1C]">
              {driver.name}
            </p>
            {/* <p className="text-[12px] font-semibold text-[#1C1C1C]">{driver.meta}</p> */}
            <DriverMetaLine
              rating={driver.rating}
              routes_completed={driver.routes_completed}
              acceptance_rate={driver.acceptance_rate}
            />
          </div>

          <div className="shrink-0 pt-1 text-right">
            <span className="mb-2 inline-flex h-[30px] items-center gap-2 rounded-[6px] bg-[#E5E5E5] px-9.5">
              <img src={CarFill} alt="" className="w-[20px]" />
              <span className="text-[16px] font-bold text-[#1C1C1C]">
                {driver.vehicle_number}
              </span>
            </span>
            <p className="text-[13.6px] font-semibold text-[#1C1C1C]">{driver.vehicle_name}</p>
          </div>
        </div>

        {/* Contact row — email | phone, both with copy button at right */}
        <div className="mt-[21px] flex items-center gap-3 text-[12px] font-semibold text-[#1C1C1C]">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <Mail className="size-[13px] shrink-0 text-[#1C1C1C]" strokeWidth={1.6} />
            <span className="truncate text-[12px] font-semibold">{driver.email}</span>
            <button
              type="button"
              aria-label="Copy email"
              onClick={() => handleCopy(driver.email)}
              className="ml-auto shrink-0 text-[#6B6B6B] transition-colors hover:text-[#1C1C1C]"
            >
              <Copy className="size-[13px]" strokeWidth={1.6} />
            </button>
          </div>

          <span className="h-4.5 w-px shrink-0 bg-[#6B6B6B]" />

          <div className="flex min-w-0 flex-1 items-center gap-2">
            <img src={Call} className="w-[12px]" alt="" />
            <span className="truncate">{driver.phone}</span>
            <button
              type="button"
              aria-label="Copy phone"
              onClick={() => handleCopy(driver.phone)}
              className="ml-auto shrink-0 text-[#6B6B6B] transition-colors hover:text-[#1C1C1C]"
            >
              <Copy className="size-[13px]" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>

      {/* Action buttons — dark bg, white text */}
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <DriverAction
          label="Call"
          icon={<img src={CallWhite} className="w-[12px]" alt="" />}
          onClick={handleCall}
          disabled={!driver.phone}
        />
       
        <DriverAction
          label="Remind"
          icon={<img src={remind} className="w-[12px]" alt="" />}
            onClick={handleRemind}
            disabled={remindMutation.isPending}
        
        />
        <DriverAction
          label="Profile"
          icon={<Eye className="size-[13px]" strokeWidth={1.8} />}
            disabled    
        />
      </div>
    </div>
  );
}

function DriverAction({
  label,
  icon,
  onClick,
  disabled,
}: {
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex h-[30px] items-center justify-center gap-[5px] rounded-[7px] bg-[#353535] text-[14px] font-medium text-white transition-colors hover:bg-[#333333] disabled:cursor-not-allowed disabled:opacity-50"
    >
      {icon}
      {label}
    </button>
  );
}