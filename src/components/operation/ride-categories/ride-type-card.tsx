// // src/components/operation/ride-categories/ride-type-card.tsx
// import {
//   BriefcaseBusiness,
//   CalendarClock,
//   CarFront,
//   HelpCircle,
//   Sparkles,
//   User,
//   UserCircle,
//   Users,
//   type LucideIcon,
// } from 'lucide-react';

// import { cn } from '@/utils/cn';
// import type { RideItem, RideStatus } from '@/types/ride-categories.types';

// import { CARD_THEMES } from './config/ride-categories.config';

// const ICON_MAP: Record<string, LucideIcon> = {
//   CarFront,
//   CalendarClock,
//   BriefcaseBusiness,
//   Sparkles,
//   Users,
//   User,
//   UserCircle,
// };

// const FALLBACK_THEME = {
//   bg: 'bg-gray-100',
//   softBg: 'bg-gray-50',
//   iconColor: 'text-gray-600',
// };

// interface Props {
//   item: RideItem;
//   onSetStatus: (item: RideItem) => void;
// }

// function resolveStatus(item: RideItem): RideStatus {
//   if (item.status) return item.status;
//   return item.is_active ? 'active' : 'inactive';
// }

// export function RideTypeCard({ item, onSetStatus }: Props) {
//   const Icon = ICON_MAP[item.icon] ?? HelpCircle;
//   const theme = CARD_THEMES[item.theme] ?? FALLBACK_THEME;
//   const status = resolveStatus(item);

//   // Button label depends on whether the ride is currently active.
//   const buttonLabel = status === 'active' ? 'Set Status' : 'Update Status';

//   return (
//     <div
//       className={cn(
//         'flex h-[100px] w-full flex-col justify-between rounded-[10px] p-2.5',
//         theme.softBg,
//       )}
//     >
//       {/* Top row: icon + name + subtitle */}
//       <div className="flex items-start gap-2.5">
//         <div className={cn('flex size-[30px] shrink-0 items-center justify-center rounded-full', theme.bg)}>
//           <Icon className={cn('size-[23px]', theme.iconColor)} />
//         </div>

//         <div className="min-w-0 flex-1">
//           <h3 className="truncate text-[14px] font-semibold text-[#1C1C1C]">{item.name}</h3>
//           {item.subtitle && (
//             <p className="mt-0.5 truncate text-[10px] font-medium text-[#1C1C1C]">
//               {item.subtitle}
//             </p>
//           )}
//         </div>
//       </div>

//       {/* Bottom row: status badge beside button (always side-by-side) */}
//       <div className="mt-2 flex items-center justify-between">
//         <StatusBadge status={status} />
//         <button
//           type="button"
//           onClick={() => onSetStatus(item)}
//           className="flex h-[30px] min-w-[90px] items-center justify-center rounded-[6px] bg-[#1C1C1C] px-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#333333]"
//         >
//           {buttonLabel}
//         </button>
//       </div>
//     </div>
//   );
// }

// /** Compact status badge — same styling used in every ride-type state. */
// function StatusBadge({ status }: { status: RideStatus }) {
//   if (status === 'maintenance') {
//     return (
//         <div className="flex flex-col justify-center w-fit rounded-[7px] h-[35px] bg-[#FFFFFF] px-2.5 shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] leading-[13px]">
//         <p className="text-[11px] font-semibold text-[#FFB500]">Maintenance</p>
//         <p className="text-[10px] text-[#FFB500]">
//          Until Sep 28, 05.00 PM
//         </p>
//       </div>
//     );
//   }

//   if (status === 'scheduled') {
//     return (
//      <div className=" flex flex-col justify-center w-fit rounded-[7px] h-[35px] bg-[#FFFFFF] px-2.5 shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] leading-[13px]">
//         <p className="text-[11px] font-semibold text-[#3B82F6]">Scheduled</p>
//         <p className="text-[10px] text-[#3B82F6]">
//           Start Oct 02, 05.00 PM
//         </p>
//       </div>
//     );
//   }

//   const isActive = status === 'active';
//   return (
//     <span
//       className={cn(
//         'inline-flex h-[30px] w-[80px] items-center justify-center gap-1.5 rounded-[7px] px-2 text-[12px] font-semibold',
//         isActive ? 'bg-[#E5FFEC] text-[#00A431]' : 'bg-gray-100 text-gray-600',
//       )}
//     >
//       <span
//         className={cn(
//           'size-1.5 rounded-full',
//           isActive ? 'bg-[#00A431]' : 'bg-gray-400',
//         )}
//       />
//       {isActive ? 'Active' : 'Inactive'}
//     </span>
//   );
// }

// api integration

// src/components/operation/ride-categories/ride-type-card.tsx
import {
  BriefcaseBusiness,
  CalendarClock,
  CarFront,
  HelpCircle,
  Sparkles,
  User,
  UserCircle,
  Users,
  type LucideIcon,
} from 'lucide-react';

import { cn } from '@/utils/cn';
import type { RideItem, DisplayStatus } from '@/types/ride-categories.types';

import { CARD_THEMES } from './config/ride-categories.config';

const ICON_MAP: Record<string, LucideIcon> = {
  CarFront,
  CalendarClock,
  BriefcaseBusiness,
  Sparkles,
  Users,
  User,
  UserCircle,
};

const FALLBACK_THEME = {
  bg: 'bg-gray-100',
  softBg: 'bg-gray-50',
  iconColor: 'text-gray-600',
};

interface Props {
  item: RideItem;
  onSetStatus: (item: RideItem) => void;
}

function formatShortDate(iso: string | null | undefined): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const month = date.toLocaleString('en-US', { month: 'short' });
  const day = date.getDate();
  const time = date.toLocaleString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  return `${month} ${String(day).padStart(2, '0')}, ${time}`;
}

export function RideTypeCard({ item, onSetStatus }: Props) {
  const Icon = ICON_MAP[item.icon || 'CarFront'] ?? HelpCircle;
  const theme = CARD_THEMES[item.accent || 'default'] ?? FALLBACK_THEME;
  const status = item.display_status;

  const buttonLabel = status === 'active' ? 'Set Status' : 'Update Status';

  return (
    <div
      className={cn(
        'flex h-[100px] w-full flex-col justify-between rounded-[10px] p-2.5',
        theme.softBg,
      )}
    >
      <div className="flex items-start gap-2.5">
        <div className={cn('flex size-[30px] shrink-0 items-center justify-center rounded-full', theme.bg)}>
          <Icon className={cn('size-[23px]', theme.iconColor)} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[14px] font-semibold text-[#1C1C1C]">{item.name}</h3>
          {item.description && (
            <p className="mt-0.5 truncate text-[10px] font-medium text-[#1C1C1C]">
              {item.description}
            </p>
          )}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <StatusBadge item={item} status={status} />
        <button
          type="button"
          onClick={() => onSetStatus(item)}
          className="flex h-[30px] min-w-[90px] items-center justify-center rounded-[6px] bg-[#1C1C1C] px-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#333333]"
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}

function StatusBadge({ item, status }: { item: RideItem; status: DisplayStatus }) {
  if (status === 'maintenance' && item.maintenance?.end) {
    return (
      <div className="flex flex-col justify-center w-fit rounded-[7px] h-[35px] bg-[#FFFFFF] px-2.5 shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] leading-[13px]">
        <p className="text-[11px] font-semibold text-[#FFB500]">Maintenance</p>
        <p className="text-[10px] text-[#FFB500]">
          Until {formatShortDate(item.maintenance.end)}
        </p>
      </div>
    );
  }

  if (status === 'scheduled' && item.maintenance?.start) {
    return (
      <div className="flex flex-col justify-center w-fit rounded-[7px] h-[35px] bg-[#FFFFFF] px-2.5 shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] leading-[13px]">
        <p className="text-[11px] font-semibold text-[#3B82F6]">Scheduled</p>
        <p className="text-[10px] text-[#3B82F6]">
          Start {formatShortDate(item.maintenance.start)}
        </p>
      </div>
    );
  }

  const isActive = status === 'active';
  const cardAccent = item.accent?.toLowerCase();
  const CLASHING_ACCENTS = ['#e5ffec', '#e2ffeb' ]; // same family greens
  const useWhiteBadge = cardAccent ? CLASHING_ACCENTS.includes(cardAccent) : false;

  return (
    <span
      className={cn(
        'inline-flex h-[30px] w-[80px] items-center justify-center gap-1.5 rounded-[7px] px-2 text-[12px] font-semibold',
        isActive
          ? useWhiteBadge
            ? 'bg-white text-[#00A431]'      
            : 'bg-[#E5FFEC] text-[#00A431]' 
          : 'bg-gray-100 text-gray-600',
      )}
    >
      <span
        className={cn(
          'size-1.5 rounded-full',
          isActive ? 'bg-[#00A431]' : 'bg-gray-400',
        )}
      />
      {isActive ? 'Active' : 'Inactive'}
    </span>
  );
}