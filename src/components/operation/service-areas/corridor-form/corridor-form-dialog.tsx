// // src/components/operation/service-areas/corridor-form/corridor-form-dialog.tsx
// import { X } from 'lucide-react';
// import { useEffect, useState } from 'react';

// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';
// import { cn } from '@/utils/cn';
// import type {
//   Corridor,
//   CorridorFormData,
//   CorridorStatus,
// } from '@/types/service-areas.types';

// import { CorridorDetailsForm } from './corridor-details-form';
// import { CorridorPreview } from './corridor-preview';
// import { MIN_CITIES } from './corridor-form.config';
// import { useUpdateCorridorStatus } from '../hooks/use-service-areas';


// function parsePickerDate(dateStr: string): string {
//   if (!dateStr) return '';
//   const match = dateStr.match(/^(\w+)\s+(\d+),\s+(\d+):(\d+)\s+(AM|PM)$/);
//   if (!match) return '';
//   const [, monthStr, dayStr, hourStr, minuteStr, period] = match;
//   const monthMap: Record<string, number> = {
//     Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
//     Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
//   };
//   const monthIndex = monthMap[monthStr!];
//   if (monthIndex === undefined) return '';
//   let hour = Number(hourStr);
//   if (period === 'PM' && hour !== 12) hour += 12;
//   if (period === 'AM' && hour === 12) hour = 0;
//   const currentYear = new Date().getFullYear();
//   const date = new Date(currentYear, monthIndex, Number(dayStr), hour, Number(minuteStr));
//   return date.toISOString();
// }

// // ISO string → "Sep 28, 05:00 PM"
// function formatForPicker(isoStr: string | null | undefined): string {
//   if (!isoStr) return '';
//   const date = new Date(isoStr);
//   if (Number.isNaN(date.getTime())) return '';
//   const month = date.toLocaleString('en-US', { month: 'short' });
//   const day = String(date.getDate()).padStart(2, '0');
//   const time = date.toLocaleString('en-US', {
//     hour: '2-digit', minute: '2-digit', hour12: true,
//   });
//   return `${month} ${day}, ${time}`;
// }

// const EMPTY_FORM: CorridorFormData = {
//   name: '',
//   pricing_model_id: null,
//   ride_frequency_minutes: null,
//   direction: null,
//   cities: [
//     { id: null, name: '' },
//     { id: null, name: '' },
//   ],
//   status: '',
//   maintenance_until: '',
// };

// interface Props {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   corridor?: Corridor | null;
//   onSubmit: (payload: CorridorFormData) => void;
//   isSubmitting?: boolean;
// }

// export function CorridorFormDialog({
//   open,
//   onOpenChange,
//   corridor,
//   onSubmit,
//   isSubmitting = false,
// }: Props) {
//   const isEdit = !!corridor;
//   const [data, setData] = useState<CorridorFormData>(EMPTY_FORM);
//   const updateStatusMutation = useUpdateCorridorStatus();

//   useEffect(() => {
//     if (!open) return;
//     if (corridor) {
//       // eslint-disable-next-line react-hooks/set-state-in-effect
//       setData({
//         name: corridor.name,
//         pricing_model_id: corridor.pricing_model_id,
//         ride_frequency_minutes: corridor.ride_frequency_minutes,
//         direction: corridor.direction,
//         cities:
//           corridor.cities.length >= MIN_CITIES
//             ? corridor.cities
//                 .slice()
//                 .sort((a, b) => a.position - b.position)
//                 .map((c) => ({ id: c.id, name: c.name }))
//             : [
//                 { id: null, name: '' },
//                 { id: null, name: '' },
//               ],
//         status: corridor.status,
//         maintenance_until: corridor.maintenance?.end
//           ? formatForPicker(corridor.maintenance.end)
//           : '',
//       });
//     } else {
//       setData(EMPTY_FORM);
//     }
//   }, [open, corridor]);

//  const handleChange = (
//     patchOrUpdater: Partial<CorridorFormData> | ((prev: CorridorFormData) => Partial<CorridorFormData>)
//   ) => {
//     setData((prev) => {
//       const patch = typeof patchOrUpdater === 'function' ? patchOrUpdater(prev) : patchOrUpdater;
//       return { ...prev, ...patch };
//     });
//   };

//   // Edit mode: status change ki API call
//   const handleFireStatusApi = (
//     status: CorridorStatus,
//     maintenanceUntil: string | null,
//   ) => {
//     if (!corridor) return;

//     const payload =
//       status === 'active'
//         ? { status: 'active' as const }
//         : {
//             status: 'maintenance' as const,
//             maintenance: {
//               start: null,
//               end: parsePickerDate(maintenanceUntil || ''),
//             },
//           };

//     updateStatusMutation.mutate({ id: corridor.id, payload });
//   };

//    const filledCities = data.cities.filter((c) => c.name.trim().length > 0);

//   const canSubmit =
//     data.name.trim().length > 0 &&
//     data.pricing_model_id !== null &&
//     data.ride_frequency_minutes !== null &&
//     data.direction !== null &&
//     data.status !== '' &&
//     filledCities.length >= MIN_CITIES &&
//     (data.status !== 'maintenance' || data.maintenance_until !== '');

//   const handleSubmit = () => {
//     if (!canSubmit) return;
//     onSubmit({ ...data, name: data.name.trim() });
//   };

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent
//         overlayClassName={cn(
//           'fixed left-[240px] right-0 top-[62px] z-40 h-[74px]',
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
//         <DialogTitle className="sr-only">
//           {isEdit ? 'Edit Corridor' : 'Create Corridor'}
//         </DialogTitle>
//         <DialogDescription className="sr-only">
//           {isEdit
//             ? 'Update the corridor information and save your changes.'
//             : 'Enter and configure the corridor information.'}
//         </DialogDescription>

//         <DialogClose asChild>
//           <button
//             type="button"
//             aria-label="Close"
//             className={cn(
//               'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
//               'flex items-center justify-center gap-1.5 rounded-t-[10px]',
//               'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
//               'transition-colors',
//             )}
//           >
//             <X className="size-5" />
//             Close
//           </button>
//         </DialogClose>

//         <div className="grid h-full grid-cols-[45fr_55fr] overflow-hidden bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.15)]">
//           <div className="overflow-y-auto p-5">
//             <CorridorDetailsForm
//               data={data}
//               onChange={handleChange}
//               isEditMode={isEdit}
//               onFireStatusApi={handleFireStatusApi}
//             />
//           </div>

//           <aside className="flex flex-col overflow-y-auto border-l border-[#E5E5E5] bg-white px-8 py-8">
//               <CorridorPreview data={data} onChange={handleChange} />

//             <div className="mt-auto flex justify-end pt-8">
//               <button
//                 type="button"
//                 onClick={handleSubmit}
//                 disabled={!canSubmit || isSubmitting}
//                 className={cn(
//                   'h-[50px] w-[250px] rounded-[10px] text-[16px] font-semibold transition-colors',
//                   canSubmit && !isSubmitting
//                     ? 'bg-[#1C1C1C] text-white hover:bg-[#333333]'
//                     : 'cursor-not-allowed bg-[#E5E5E5] text-[#1C1C1C]',
//                 )}
//               >
//                 {isSubmitting
//                   ? isEdit
//                     ? 'Saving...'
//                     : 'Creating...'
//                   : isEdit
//                     ? 'Save Changes'
//                     : 'Create Corridor'}
//               </button>
//             </div>
//           </aside>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// src/components/operation/service-areas/corridor-form/corridor-form-dialog.tsx
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { cn } from '@/utils/cn';
import type {
  Corridor,
  CorridorFormData,
  CorridorStatus,
} from '@/types/service-areas.types';

import { CorridorDetailsForm } from './corridor-details-form';
import { CorridorPreview } from './corridor-preview';
import { DEFAULT_ROUTE_TIMINGS, MIN_CITIES } from './corridor-form.config';
import { useUpdateCorridorStatus } from '../hooks/use-service-areas';
import { Can } from '@/auth';

function parsePickerDate(dateStr: string): string {
  if (!dateStr) return '';
  const match = dateStr.match(/^(\w+)\s+(\d+),\s+(\d+):(\d+)\s+(AM|PM)$/);
  if (!match) return '';
  const [, monthStr, dayStr, hourStr, minuteStr, period] = match;
  const monthMap: Record<string, number> = {
    Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
    Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
  };
  const monthIndex = monthMap[monthStr!];
  if (monthIndex === undefined) return '';
  let hour = Number(hourStr);
  if (period === 'PM' && hour !== 12) hour += 12;
  if (period === 'AM' && hour === 12) hour = 0;
  const currentYear = new Date().getFullYear();
  const date = new Date(currentYear, monthIndex, Number(dayStr), hour, Number(minuteStr));
  return date.toISOString();
}

function formatForPicker(isoStr: string | null | undefined): string {
  if (!isoStr) return '';
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return '';
  const month = date.toLocaleString('en-US', { month: 'short' });
  const day = String(date.getDate()).padStart(2, '0');
  const time = date.toLocaleString('en-US', {
    hour: '2-digit', minute: '2-digit', hour12: true,
  });
  return `${month} ${day}, ${time}`;
}

const EMPTY_FORM: CorridorFormData = {
  name: '',
  pricing_model_id: null,
  ride_frequency_minutes: null,
  direction: null,
  cities: [
    { id: null, name: '' },
    { id: null, name: '' },
  ],
  status: '',
  maintenance_until: '',
  routeTimings: {}, // 👈 Empty init kiya
};

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  corridor?: Corridor | null;
  onSubmit: (payload: CorridorFormData) => void;
  isSubmitting?: boolean;
}

export function CorridorFormDialog({
  open,
  onOpenChange,
  corridor,
  onSubmit,
  isSubmitting = false,
}: Props) {
  const isEdit = !!corridor;
  const [data, setData] = useState<CorridorFormData>(EMPTY_FORM);
  const updateStatusMutation = useUpdateCorridorStatus();

  useEffect(() => {
    if (!open) return;
    if (corridor) {
      // The stored routes, back into the shape the preview edits.
      //
      // EVERY FIELD IS CARRIED, AND `is_preferred` IS WHY THAT MATTERS NOW. A field left out here
      // reads as `undefined`, the preview shows the control off, and the next Save writes that
      // back — so opening a corridor and saving it unchanged would quietly drop the star and hand
      // the journey to whichever other corridor still claims it.
      const initialRouteTimings: NonNullable<CorridorFormData['routeTimings']> = {};

      if (corridor.routes) {
        corridor.routes.forEach((route) => {
          const from = route.from_city?.trim() || '';
          const to = route.to_city?.trim() || '';
          const pairId = `${from}-${to}`;
          initialRouteTimings[pairId] = {
            outbound_pickup_at: route.outbound_pickup_at,
            outbound_dropoff_by: route.outbound_dropoff_by,
            return_pickup_at: route.return_pickup_at,
            return_dropoff_by: route.return_dropoff_by,
            // `??` and not a bare read: a corridor stored before the column existed comes back
            // without the field, and `undefined` in a boolean prop is not the same as off.
            is_preferred: route.is_preferred ?? DEFAULT_ROUTE_TIMINGS.is_preferred,
          };
        });
      }

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setData({
        name: corridor.name,
        pricing_model_id: corridor.pricing_model_id,
        ride_frequency_minutes: corridor.ride_frequency_minutes,
        direction: corridor.direction,
        cities:
          corridor.cities.length >= MIN_CITIES
            ? corridor.cities
                .slice()
                .sort((a, b) => a.position - b.position)
                .map((c) => ({ id: c.id, name: c.name }))
            : [
                { id: null, name: '' },
                { id: null, name: '' },
              ],
        status: corridor.status,
        maintenance_until: corridor.maintenance?.end
          ? formatForPicker(corridor.maintenance.end)
          : '',
        routeTimings: initialRouteTimings, // 👈 Yahan state update ho rahi hai
      });
    } else {
      setData(EMPTY_FORM);
    }
  }, [open, corridor]);

  // 👇 Naya handleChange (Functional Updater)
  const handleChange = (
    patchOrUpdater: Partial<CorridorFormData> | ((prev: CorridorFormData) => Partial<CorridorFormData>)
  ) => {
    setData((prev) => {
      const patch = typeof patchOrUpdater === 'function' ? patchOrUpdater(prev) : patchOrUpdater;
      return { ...prev, ...patch };
    });
  };

  const handleFireStatusApi = (
    status: CorridorStatus,
    maintenanceUntil: string | null,
  ) => {
    if (!corridor) return;
    const payload =
      status === 'active'
        ? { status: 'active' as const }
        : {
            status: 'maintenance' as const,
            maintenance: {
              start: null,
              end: parsePickerDate(maintenanceUntil || ''),
            },
          };
    updateStatusMutation.mutate({ id: corridor.id, payload });
  };

  const filledCities = data.cities.filter((c) => c.name.trim().length > 0);

  const canSubmit =
    data.name.trim().length > 0 &&
    data.pricing_model_id !== null &&
    data.ride_frequency_minutes !== null &&
    data.direction !== null &&
    data.status !== '' &&
    filledCities.length >= MIN_CITIES &&
    (data.status !== 'maintenance' || data.maintenance_until !== '');

  const handleSubmit = () => {
    if (!canSubmit) return;
    onSubmit({ ...data, name: data.name.trim() });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn(
          'fixed left-[240px] right-0 top-[62px] z-40 h-[74px]',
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
        <DialogTitle className="sr-only">
          {isEdit ? 'Edit Corridor' : 'Create Corridor'}
        </DialogTitle>
        <DialogDescription className="sr-only">
          {isEdit
            ? 'Update the corridor information and save your changes.'
            : 'Enter and configure the corridor information.'}
        </DialogDescription>

        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
              'flex items-center justify-center gap-1.5 rounded-t-[10px]',
              'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
              'transition-colors',
            )}
          >
            <X className="size-5" />
            Close
          </button>
        </DialogClose>

        <div className="grid h-full grid-cols-[45fr_55fr] overflow-hidden bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.15)]">
          <div className="overflow-y-auto p-5">
            <CorridorDetailsForm
              data={data}
              onChange={handleChange}
              isEditMode={isEdit}
              onFireStatusApi={handleFireStatusApi}
            />
          </div>

          <aside className="flex flex-col overflow-y-auto border-l border-[#E5E5E5] bg-white px-8 py-8">
            <CorridorPreview data={data} onChange={handleChange} />

            <div className="mt-auto flex justify-end pt-8">
                  <Can permission={isEdit ? 'pricing.corridors.update' : 'pricing.corridors.create'}>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canSubmit || isSubmitting}
                className={cn(
                  'h-[50px] w-[250px] rounded-[10px] text-[16px] font-semibold transition-colors',
                  canSubmit && !isSubmitting
                    ? 'bg-[#1C1C1C] text-white hover:bg-[#333333]'
                    : 'cursor-not-allowed bg-[#E5E5E5] text-[#1C1C1C]',
                )}
              >
                {isSubmitting
                  ? isEdit
                    ? 'Saving...'
                    : 'Creating...'
                  : isEdit
                    ? 'Save Changes'
                    : 'Create Corridor'}
              </button>
              </Can>
            </div>
          </aside>
        </div>
      </DialogContent>
    </Dialog>
  );
}