// // src/components/operation/ride-categories/ride-category-card.tsx
// import BoxiconsCar from '@/assets/icons/boxicons_car.svg';
// import { cn } from '@/utils/cn';
// import type { RideItem, RideStatus } from '@/types/ride-categories.types';

// import { CARD_THEMES } from './config/ride-categories.config';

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

// function formatShortDate(iso: string): string {
//   const date = new Date(iso);
//   if (Number.isNaN(date.getTime())) return '';
//   const month = date.toLocaleString('en-US', { month: 'short' });
//   const day = date.getDate();
//   const time = date.toLocaleString('en-US', {
//     hour: '2-digit',
//     minute: '2-digit',
//     hour12: true,
//   });
//   return `${month} ${String(day).padStart(2, '0')}, ${time}`;
// }

// export function RideCategoryCard({ item, onSetStatus }: Props) {
//   const theme = CARD_THEMES[item.theme] ?? FALLBACK_THEME;
//   const status = resolveStatus(item);

//   /** Active/Inactive → compact footer. Maintenance/Scheduled → info pill + full-width button. */
//   const isCompactFooter = status === 'active' || status === 'inactive';

//   return (
//     <div className="relative flex h-[200px] w-full flex-col justify-between overflow-hidden rounded-[15px] bg-white p-2.5 shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)]">
//       {/* Decorative top-right corner */}
//       <div
//         aria-hidden
//         className={cn(
//           'pointer-events-none absolute -top-8 -right-8 size-28 rounded-[70%] opacity-70',
//           theme.softBg,
//         )}
//       />

//       {/* Top: icon + name + description/subtitle */}
//       <div className="relative space-y-2.5">
//         <div className="flex items-start gap-2.5">
//           <div className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', theme.bg)}>
//             {/* Yahan downloaded custom SVG use kiya gaya hai */}
//             <img src={BoxiconsCar} alt={item.name} className="size-5 object-contain" />
            
//             {/* NOTE: Agar aap 'vite-plugin-svgr' use kar rahe hain (SVG as React Component), 
//                 toh upar wale <img> tag ki jagah ye use karein: 
//                 <BoxiconsCar className="size-5" /> 
//             */}
//           </div>

//           <div className="min-w-0 flex-1">
//             <h3 className="text-[14px] font-semibold text-[#1C1C1C]">{item.name}</h3>
//           </div>
//         </div>

//         {item.description && (
//           <p className="mt-0.5 line-clamp-2 text-[12px] text-[#6B6B6B]">
//             {item.description}
//           </p>
//         )}

//         {item.subtitle && (
//           <p className="mt-0.5 line-clamp-1 text-[11px] font-medium text-[#6B6B6B]">
//             {item.subtitle}
//           </p>
//         )}
//       </div>

//       {/* Footer */}
//       <div className="relative mt-4">
//         {isCompactFooter ? (
//           /* Compact: status badge + Set Status / Primary */
//           <div className="flex items-center justify-between">
//             <StatusBadge status={status} />

//             {item.is_primary ? (
//               <button
//                 type="button"
//                 disabled
//                 className="flex h-[30px] min-w-[80px] items-center justify-center rounded-[7px] bg-[#F7F7F7] px-3 text-[12px] font-semibold text-[#1C1C1C]"
//               >
//                 Primary
//               </button>
//             ) : (
//               <button
//                 type="button"
//                 onClick={() => onSetStatus(item)}
//                 className="flex h-[30px] min-w-[80px] items-center justify-center rounded-[6px] bg-[#1C1C1C] px-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#333333]"
//               >
//                 Set Status
//               </button>
//             )}
//           </div>
//         ) : (
//           /* Extended: info pill above + full-width Update Status */
//           <div className="flex flex-col gap-2.5">
//             <InfoPill item={item} status={status} />
//             <button
//               type="button"
//               onClick={() => onSetStatus(item)}
//               className="flex h-[34px] w-full items-center justify-center rounded-[8px] bg-[#1C1C1C] text-[13px] font-semibold text-white transition-colors hover:bg-[#333333]"
//             >
//               Update Status
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// /** Compact status badge — green (active) / gray (inactive). */
// function StatusBadge({ status }: { status: RideStatus }) {
//   const isActive = status === 'active';
//   return (
//     <span
//       className={cn(
//         'inline-flex h-[30px] w-[70px] items-center justify-center gap-1.5 rounded-[6px] px-2 text-[11px] font-medium',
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

// /** Two-line info pill for maintenance/scheduled — shows the schedule date. */
// function InfoPill({ item, status }: { item: RideItem; status: RideStatus }) {
//   if (status === 'maintenance' && item.maintenance_until) {
//     return (
//       <div className=" flex flex-col justify-center w-fit rounded-[7px] h-[35px] bg-[#FFFFFF] px-2.5 shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] leading-[13px]">
//         <p className="text-[11px] font-semibold text-[#FFB500]">Maintenance</p>
//         <p className="text-[10px] text-[#FFB500]">
//           Until {formatShortDate(item.maintenance_until)}
//         </p>
//       </div>
//     );
//   }

//   if (status === 'scheduled' && item.scheduled_start) {
//     return (
//       <div className=" flex flex-col justify-center w-fit rounded-[7px] h-[35px] bg-[#FFFFFF] px-2.5 shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] leading-[13px]">
//         <p className="text-[11px] font-semibold text-[#3B82F6]">Scheduled</p>
//         <p className="text-[10px] text-[#3B82F6]">
//           Start {formatShortDate(item.scheduled_start)}
//         </p>
//       </div>
//     );
//   }

//   // Fallback for any other non-compact status — reuse the compact badge.
//   return <StatusBadge status={status} />;
// }

// Api integration

// src/components/operation/ride-categories/ride-category-card.tsx
import BoxiconsCar from '@/assets/icons/boxicons_car.svg';
import { cn } from '@/utils/cn';
import type { RideItem, DisplayStatus } from '@/types/ride-categories.types';

import { CARD_THEMES } from './config/ride-categories.config';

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

export function RideCategoryCard({ item, onSetStatus }: Props) {
  const theme = CARD_THEMES[item.accent || 'default'] ?? FALLBACK_THEME;
  const status = item.display_status; 

  /** Active/Inactive → compact footer. Maintenance/Scheduled → info pill + full-width button. */
  const isCompactFooter = status === 'active';

  return (
    <div className="relative flex h-[200px] w-full flex-col justify-between overflow-hidden rounded-[15px] bg-white p-2.5 shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)]">
      {/* Decorative top-right corner */}
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute -top-8 -right-8 size-28 rounded-[70%] ',
          theme.softBg,
        )}
      />

      {/* Top: icon + name + description/subtitle */}
      <div className="relative space-y-2.5">
        <div className="flex items-start gap-2.5">
          <div className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', theme.bg)}>
            <img src={BoxiconsCar} alt={item.name} className="size-5 object-contain" />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-[14px] font-semibold text-[#1C1C1C]">{item.name}</h3>
          </div>
        </div>

        {item.description && (
          <p className="mt-0.5 line-clamp-2 text-[12px] text-[#6B6B6B]">
            {item.description}
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="relative mt-4">
        {isCompactFooter ? (
          /* Compact: status badge + Set Status / Primary */
          <div className="flex items-center justify-between">
            <StatusBadge status={status} />

            {item.is_primary ? (
              <button
                type="button"
                disabled
                className="flex h-[30px] min-w-[80px] items-center justify-center rounded-[7px] bg-[#F7F7F7] px-3 text-[12px] font-semibold text-[#1C1C1C]"
              >
                Primary
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSetStatus(item)}
                className="flex h-[30px] min-w-[80px] items-center justify-center rounded-[6px] bg-[#1C1C1C] px-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#333333]"
              >
                Set Status
              </button>
            )}
          </div>
        ) : (
          /* Extended: info pill above + full-width Update Status */
          <div className="flex flex-col gap-2.5">
            <InfoPill item={item} status={status} />
            <button
              type="button"
              onClick={() => onSetStatus(item)}
              className="flex h-[34px] w-full items-center justify-center rounded-[8px] bg-[#1C1C1C] text-[13px] font-semibold text-white transition-colors hover:bg-[#333333]"
            >
              Update Status
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** Compact status badge — green (active) / gray (inactive). */
function StatusBadge({ status }: { status: DisplayStatus }) {
  const isActive = status === 'active';
  return (
    <span
      className={cn(
        'inline-flex h-[30px] w-[70px] items-center justify-center gap-1.5 rounded-[6px] px-2 text-[11px] font-medium',
        isActive ? 'bg-[#E5FFEC] text-[#00A431]' : 'bg-gray-100 text-gray-600',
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

/** Two-line info pill for maintenance/scheduled — shows the schedule date. */
function InfoPill({ item, status }: { item: RideItem; status: DisplayStatus }) {
  if (status === 'maintenance' && item.maintenance?.end) {
    return (
      <div className=" flex flex-col justify-center w-fit rounded-[7px] h-[35px] bg-[#FFFFFF] px-2.5 shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] leading-[13px]">
        <p className="text-[11px] font-semibold text-[#FFB500]">Maintenance</p>
        <p className="text-[10px] text-[#FFB500]">
          Until {formatShortDate(item.maintenance.end)}
        </p>
      </div>
    );
  }

  if (status === 'scheduled' && item.maintenance?.start) {
    return (
      <div className=" flex flex-col justify-center w-fit rounded-[7px] h-[35px] bg-[#FFFFFF] px-2.5 shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] leading-[13px]">
        <p className="text-[11px] font-semibold text-[#3B82F6]">Scheduled</p>
        <p className="text-[10px] text-[#3B82F6]">
          Start {formatShortDate(item.maintenance.start)}
        </p>
      </div>
    );
  }

  return <StatusBadge status={status} />;
}