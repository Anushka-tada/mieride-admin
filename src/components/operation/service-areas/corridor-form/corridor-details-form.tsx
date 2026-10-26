

// // src/components/operation/service-areas/corridor-form/corridor-details-form.tsx
// import { useQuery } from '@tanstack/react-query';
// // import { useState } from 'react';

// // import { DateTimePickerField } from '@/components/common/ui/date-time-picker-field';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/common/ui/select';
// import { cn } from '@/utils/cn';
// import type {
//   CorridorDirection,
//   CorridorFormData,
//     CorridorStatus,  
// } from '@/types/service-areas.types';

// import { CorridorCitiesList } from './corridor-cities-list';
// import {
//   DIRECTION_OPTIONS,
//   RIDE_FREQUENCY_OPTIONS,
// } from './corridor-form.config';
// import { StatusSelect } from './status-select';
// import { pricingModelsQuery } from '../hooks/use-service-areas';

// interface Props {
//   data: CorridorFormData;
//   onChange: (patch: Partial<CorridorFormData>) => void;
//    onStatusChangeRequest: (newStatus: CorridorStatus) => void; 
//     isEditMode: boolean; 
//      pendingStatus: CorridorStatus | null;
// }

// const FIELD_LABEL = 'text-[12px] font-semibold text-[#1C1C1C]';
// const FIELD_BOX =
//   'h-[40px] w-full rounded-[10px] border border-[0.5px] border-[#c1c1c1] bg-white text-[14px] outline-none';

// export function CorridorDetailsForm({ data, onChange ,   onStatusChangeRequest, isEditMode , pendingStatus}: Props) {
//   const modelsQuery = useQuery(pricingModelsQuery());
//   // const isMaintenance = data.status === 'maintenance';
//   // const [untilPickerOpen, setUntilPickerOpen] = useState(false);

//   return (
//     <div className="space-y-4">
//       {/* Header */}
//       <div>
//         <h2 className="text-[20px] font-bold text-[#000000]">Corridor Details</h2>
//         <p className="text-[14px] font-medium text-[#000000]">
//           Enter and configure the corridor information.
//         </p>
//       </div>

//       {/* Corridor Name */}
//       <div className="space-y-[5px]">
//         <label className={FIELD_LABEL}>Corridor Name</label>
//         <input
//           type="text"
//           value={data.name}
//           onChange={(e) => onChange({ name: e.target.value })}
//           placeholder="Enter a corridor name"
//           className={cn(
//             FIELD_BOX,
//             'px-3.5 text-[#1C1C1C] placeholder:text-[#9B9B9B] focus:border-[#1C1C1C]',
//           )}
//         />
//       </div>

//       {/* Pricing Model + Ride Frequency */}
//       <div className="grid grid-cols-2 gap-4">
//         <div className="space-y-[5px]">
//           <label className={FIELD_LABEL}>Pricing Model</label>
//           <Select
//             value={data.pricing_model_id?.toString() ?? ''}
//             onValueChange={(v) => onChange({ pricing_model_id: Number(v) })}
//           >
//             <SelectTrigger
//               className={cn(
//                 FIELD_BOX,
//                 'px-3.5 text-[#6B6B6B] data-[state=open]:text-[#1C1C1C]',
//               )}
//             >
//               <SelectValue placeholder="Select a pricing model" />
//             </SelectTrigger>
//             <SelectContent>
//               {(modelsQuery.data ?? []).map((opt) => (
//                 <SelectItem key={opt.id} value={opt.id.toString()}>
//                   {opt.name}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </div>

//         <div className="space-y-[5px]">
//           <label className={FIELD_LABEL}>Ride Frequency</label>
//           <Select
//             value={data.ride_frequency_minutes?.toString() ?? ''}
//             onValueChange={(v) => onChange({ ride_frequency_minutes: Number(v) })}
//           >
//             <SelectTrigger
//               className={cn(
//                 FIELD_BOX,
//                 'px-3.5 text-[#6B6B6B] data-[state=open]:text-[#1C1C1C]',
//               )}
//             >
//               <SelectValue placeholder="Select ride frequency" />
//             </SelectTrigger>
//             <SelectContent>
//               {RIDE_FREQUENCY_OPTIONS.map((opt) => (
//                 <SelectItem key={opt.value} value={opt.value.toString()}>
//                   {opt.label}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </div>
//       </div>

//       {/* Direction */}
//       <div className="flex items-center gap-5">
//         <span className="text-[16px] font-semibold text-[#1C1C1C]">Direction</span>
//         <div className="flex gap-3">
//           {DIRECTION_OPTIONS.map((opt) => {
//             const isActive = data.direction === opt.value;
//             return (
//               <button
//                 key={opt.value}
//                 type="button"
//                 onClick={() =>
//                   onChange({ direction: opt.value as CorridorDirection })
//                 }
//                 className={cn(
//                   'flex h-[30px] w-[120px] items-center gap-2 rounded-[7px] px-4 text-[14px] font-semibold transition-colors',
//                   isActive
//                     ? 'bg-[#1C1C1C] text-white'
//                     : 'border-[0.5px] border-[#E5E5E5] bg-white text-[#1C1C1C] hover:bg-[#FAFAFA]',
//                 )}
//               >
//                 <span
//                   className={cn(
//                     'flex size-[14px] items-center justify-center rounded-full border transition-colors',
//                     isActive
//                       ? 'border-[#D0FF13] bg-[#1C1C1C]'
//                       : 'border-[#1C1C1C] bg-transparent',
//                   )}
//                 >
//                   {isActive && <span className="size-2.5 rounded-full bg-[#D0FF13]" />}
//                 </span>
//                 {opt.label}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* Cities list */}
//       <CorridorCitiesList
//         cities={data.cities}
//         onChange={(cities) => onChange({ cities })}
//       />

//       {/* Status + Until */}
//       <div className="space-y-[5px]">
//         <label className={FIELD_LABEL}>Status</label>

//         <div className="flex items-start gap-3">
//           <div className="w-[245px] shrink-0">
//          <StatusSelect
//   value={pendingStatus ?? data.status}   
//   onChange={(v) => {
//     if (!isEditMode) return;
//     onStatusChangeRequest(v);
//   }}
// />
//           </div>
// {/* 
//           {isMaintenance && (
//             <>
//               <span className="mt-[10px] shrink-0 text-[14px] font-medium text-[#1C1C1C]">
//                 Until
//               </span>
//               <div className="w-[245px] shrink-0">
//                 <DateTimePickerField
//                   label=""
//                   value={data.maintenance_until}
//                   onChange={(v) => onChange({ maintenance_until: v })}
//                   open={untilPickerOpen}
//                   onOpenChange={setUntilPickerOpen}
//                 />
//               </div>
//             </>
//           )} */}
//         </div>
//       </div>
//     </div>
//   );
// }

// src/components/operation/service-areas/corridor-form/corridor-details-form.tsx
import { useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { DateTimePickerField } from '@/components/common/ui/date-time-picker-field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/common/ui/select';
import { cn } from '@/utils/cn';
import type {
  CorridorDirection,
  CorridorFormData,
  CorridorStatus,
} from '@/types/service-areas.types';

import { CorridorCitiesList } from './corridor-cities-list';
import { DIRECTION_OPTIONS, RIDE_FREQUENCY_OPTIONS } from './corridor-form.config';
import { StatusSelect } from './status-select';
import { pricingModelsQuery } from '../hooks/use-service-areas';

interface Props {
  data: CorridorFormData;
  onChange: (patch: Partial<CorridorFormData>) => void;
  isEditMode: boolean;
  /** Edit mode me jab status change ho (Active turant, Maintenance Done ke baad). */
  onFireStatusApi: (status: CorridorStatus, maintenanceUntil: string | null) => void;
}

const FIELD_LABEL = 'text-[12px] font-semibold text-[#1C1C1C]';
const FIELD_BOX =
  'h-[40px] w-full rounded-[10px] border border-[0.5px] border-[#c1c1c1] bg-white text-[14px] outline-none';

export function CorridorDetailsForm({
  data,
  onChange,
  isEditMode,
  onFireStatusApi,
}: Props) {
  const modelsQuery = useQuery(pricingModelsQuery());
  const isMaintenance = data.status === 'maintenance';
  const [untilPickerOpen, setUntilPickerOpen] = useState(false);

  const untilSectionRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
    if (!isMaintenance) return;
    const timer = window.setTimeout(() => {
      untilSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center', 
      });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [isMaintenance]);

    // for auto scroll
    useEffect(() => {
    if (!untilPickerOpen) return;
    const timer = window.setTimeout(() => {
      untilSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [untilPickerOpen]);

  const handleStatusChange = (newStatus: CorridorStatus) => {

      onChange({ status: newStatus });

    if (!isEditMode) {
      if (newStatus !== 'maintenance') onChange({ maintenance_until: '' });
      return;
    }

    if (newStatus === 'active') {
      onChange({ maintenance_until: '' });
      onFireStatusApi('active', null);
    }

  };

   const handleUntilDone = (value: string) => {
    onChange({ maintenance_until: value });
    if (isEditMode) onFireStatusApi('maintenance', value);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-[20px] font-bold text-[#000000]">Corridor Details</h2>
        <p className="text-[14px] font-medium text-[#000000]">
          Enter and configure the corridor information.
        </p>
      </div>

      {/* Corridor Name */}
      <div className="space-y-[5px]">
        <label className={FIELD_LABEL}>Corridor Name</label>
        <input
          type="text"
          value={data.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="Enter a corridor name"
          className={cn(
            FIELD_BOX,
            'px-3.5 text-[#1C1C1C] placeholder:text-[#9B9B9B] focus:border-[#1C1C1C]',
          )}
        />
      </div>

      {/* Pricing Model + Ride Frequency */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-[5px]">
          <label className={FIELD_LABEL}>Pricing Model</label>
          <Select
            value={data.pricing_model_id?.toString() ?? ''}
            onValueChange={(v) => onChange({ pricing_model_id: Number(v) })}
          >
            <SelectTrigger
              className={cn(
                FIELD_BOX,
                'px-3.5 text-[#6B6B6B] data-[state=open]:text-[#1C1C1C]',
              )}
            >
              <SelectValue placeholder="Select a pricing model" />
            </SelectTrigger>
            <SelectContent>
              {(modelsQuery.data ?? []).map((opt) => (
                <SelectItem key={opt.id} value={opt.id.toString()}>
                  {opt.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-[5px]">
          <label className={FIELD_LABEL}>Ride Frequency</label>
          <Select
            value={data.ride_frequency_minutes?.toString() ?? ''}
            onValueChange={(v) => onChange({ ride_frequency_minutes: Number(v) })}
          >
            <SelectTrigger
              className={cn(
                FIELD_BOX,
                'px-3.5 text-[#6B6B6B] data-[state=open]:text-[#1C1C1C]',
              )}
            >
              <SelectValue placeholder="Select ride frequency" />
            </SelectTrigger>
            <SelectContent>
              {RIDE_FREQUENCY_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value.toString()}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Direction */}
      <div className="flex items-center gap-5">
        <span className="text-[16px] font-semibold text-[#1C1C1C]">Direction</span>
        <div className="flex gap-3">
          {DIRECTION_OPTIONS.map((opt) => {
            const isActive = data.direction === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  onChange({ direction: opt.value as CorridorDirection })
                }
                className={cn(
                  'flex h-[30px] w-[120px] items-center gap-2 rounded-[7px] px-4 text-[14px] font-semibold transition-colors',
                  isActive
                    ? 'bg-[#1C1C1C] text-white'
                    : 'border-[0.5px] border-[#E5E5E5] bg-white text-[#1C1C1C] hover:bg-[#FAFAFA]',
                )}
              >
                <span
                  className={cn(
                    'flex size-[14px] items-center justify-center rounded-full border transition-colors',
                    isActive
                      ? 'border-[#D0FF13] bg-[#1C1C1C]'
                      : 'border-[#1C1C1C] bg-transparent',
                  )}
                >
                  {isActive && <span className="size-2.5 rounded-full bg-[#D0FF13]" />}
                </span>
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cities list */}
      <CorridorCitiesList
        cities={data.cities}
        onChange={(cities) => onChange({ cities })}
      />

      {/* Status + Until */}
      <div className="space-y-[5px]">
        <label className={FIELD_LABEL}>Status</label>

        <div ref={untilSectionRef} className="flex items-start gap-3">
          <div className="w-[245px] shrink-0">
            <StatusSelect value={data.status} onChange={handleStatusChange} />
          </div>

          {isMaintenance && (
            <>
              <span className="mt-[10px] shrink-0 text-[14px] font-medium text-[#1C1C1C]">
                Until
              </span>
              <div className="w-[245px] shrink-0">
                <DateTimePickerField
                  label=""
                  value={data.maintenance_until}
                  onChange={handleUntilDone}
                  open={untilPickerOpen}
                  onOpenChange={setUntilPickerOpen}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}