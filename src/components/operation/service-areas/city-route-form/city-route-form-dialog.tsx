/* eslint-disable react-hooks/set-state-in-effect */


// import { Check, X } from 'lucide-react';
// import { useEffect, useState } from 'react';

// import { useQuery } from '@tanstack/react-query';
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from '@/components/common/ui/dialog';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/common/ui/select';
// import { cn } from '@/utils/cn';
// import type { CityRoute, CityRouteFormData } from '@/types/service-areas.types';

// import { citiesSearchQuery, pricingModelsQuery } from '../hooks/use-service-areas';
// import { CITY_ROUTE_RIDE_FREQUENCY_OPTIONS } from './city-route-form.config';

// const EMPTY_FORM: CityRouteFormData = {
//   city_id: null,
//   city_name: '',
//   pricing_model_id: null,
//   ride_frequency_minutes: null,
//   pickup_at: false,
//   dropoff_by: false,
// };

// const FIELD_LABEL = 'text-[12px] font-semibold text-[#1C1C1C]';
// const FIELD_BOX =
//   'h-[40px] w-full rounded-[10px] border border-[0.5px] border-[#ababab] bg-white px-3.5 text-[14px] outline-none';

// interface Props {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   cityRoute?: CityRoute | null;
//   onSubmit: (payload: CityRouteFormData) => void;
//   isSubmitting?: boolean;
// }

// export function CityRouteFormDialog({
//   open,
//   onOpenChange,
//   cityRoute,
//   onSubmit,
//   isSubmitting = false,
// }: Props) {
//   const isEdit = !!cityRoute;
//   const [data, setData] = useState<CityRouteFormData>(EMPTY_FORM);
//   const [cityQuery, setCityQuery] = useState('');
//   const [cityOpen, setCityOpen] = useState(false);

//   const citiesQuery = useQuery(citiesSearchQuery(cityQuery));
//   const modelsQuery = useQuery(pricingModelsQuery());

//   useEffect(() => {
//     if (!open) return;
//     if (cityRoute) {
//       // eslint-disable-next-line react-hooks/set-state-in-effect
//       setData({
//        city_id: cityRoute.city_id ?? null,
//         city_name: cityRoute.city,
//         pricing_model_id: cityRoute.pricing_model_id,
//         ride_frequency_minutes: cityRoute.ride_frequency_minutes,
//         pickup_at: cityRoute.pickup_at,
//         dropoff_by: cityRoute.dropoff_by,
//       });
//       setCityQuery(cityRoute.city);
//     } else {
//       setData(EMPTY_FORM);
//       setCityQuery('');
//     }
//     setCityOpen(false);
//   }, [open, cityRoute]);

//   const handleChange = (patch: Partial<CityRouteFormData>) => {
//     setData((prev) => ({ ...prev, ...patch }));
//   };

//   const canSubmit =
//     data.city_id !== null &&
//     data.pricing_model_id !== null &&
//     data.ride_frequency_minutes !== null &&
//      (data.pickup_at || data.dropoff_by); 

//   const handleSubmit = () => {
//     if (!canSubmit) return;
//     onSubmit(data);
//   };

//   const headerTitle = isEdit ? 'Edit City Route' : 'Add City Route';
//   const buttonLabel = isEdit
//     ? isSubmitting
//       ? 'Saving...'
//       : 'Save Changes'
//     : isSubmitting
//       ? 'Adding...'
//       : 'Add City Route';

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
//         <DialogTitle className="sr-only">{headerTitle}</DialogTitle>
//         <DialogDescription className="sr-only">
//           Configure pricing and booking options for rides within this city.
//         </DialogDescription>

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

//         <div className="flex h-full w-full flex-col overflow-y-auto rounded-tl-[30px] bg-white shadow-[0px_-10px_20px_0px_rgba(0,0,0,0.25)]">
//           <div className="px-6 pt-6">
//             <h2 className="text-[20px] font-bold text-[#000000]">{headerTitle}</h2>
//             <p className="text-[14px] font-medium text-[#000000]">
//               Configure pricing and booking options for rides within this city
//             </p>
//           </div>

//           <div className="space-y-4 px-6 pt-6">
//             {/* City Name */}
//             <div className="space-y-2">
//               <label className={FIELD_LABEL}>City Name</label>
//               <div className="relative">
//                 <input
//                   type="text"
//                   value={cityQuery}
//                   onChange={(e) => {
//                     setCityQuery(e.target.value);
//                     setCityOpen(true);
//                      handleChange({ city_id: null, city_name: e.target.value });
//                   }}
//                   onFocus={() => setCityOpen(true)}
//                   onBlur={() => {
//                     window.setTimeout(() => setCityOpen(false), 150);
//                   }}
//                   placeholder="Search city"
//                   className={cn(
//                     FIELD_BOX,
//                     'text-[#1C1C1C] placeholder:text-[#9B9B9B] focus:border-[#1C1C1C]',
//                   )}
//                 />

//                 {cityOpen && cityQuery.length >= 2 && citiesQuery.data && (
//                   <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-[240px] overflow-y-auto rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_6px_20px_0px_rgba(0,0,0,0.08)]">
//                     {citiesQuery.data.length === 0 ? (
//                       <p className="px-4 py-3 text-[12px] text-[#6B6B6B]">No cities found</p>
//                     ) : (
//                       citiesQuery.data.map((city) => (
//                         <button
//                           key={city.id}
//                           type="button"
//                           onMouseDown={(e) => e.preventDefault()}
//                           onClick={() => {
//                             handleChange({ city_id: city.id, city_name: city.name });
//                             setCityQuery(city.name);
//                             setCityOpen(false);
//                           }}
//                           className="flex w-full items-center px-4 py-2.5 text-left text-[13px] text-[#1C1C1C] hover:bg-[#F0F0F0]"
//                         >
//                           {city.name}
//                         </button>
//                       ))
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Pricing Model */}
//             <div className="space-y-2">
//               <label className={FIELD_LABEL}>Pricing Model</label>
//               <Select
//                 value={data.pricing_model_id?.toString() ?? ''}
//                 onValueChange={(v) => handleChange({ pricing_model_id: Number(v) })}
//               >
//                 <SelectTrigger
//                   className={cn(
//                     FIELD_BOX,
//                     'flex items-center justify-between text-[#1C1C1C] data-[state=open]:border-[#1C1C1C]',
//                   )}
//                 >
//                   <SelectValue placeholder="Select a pricing model" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {(modelsQuery.data ?? []).map((opt) => (
//                     <SelectItem key={opt.id} value={opt.id.toString()}>
//                       {opt.name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* Ride Frequency */}
//             <div className="space-y-2">
//               <label className={FIELD_LABEL}>Ride Frequency</label>
//               <Select
//                 value={data.ride_frequency_minutes?.toString() ?? ''}
//                 onValueChange={(v) =>
//                   handleChange({ ride_frequency_minutes: Number(v) })
//                 }
//               >
//                 <SelectTrigger
//                   className={cn(
//                     FIELD_BOX,
//                     'flex items-center justify-between text-[#1C1C1C] data-[state=open]:border-[#1C1C1C]',
//                   )}
//                 >
//                   <SelectValue placeholder="Select Ride Frequency" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {CITY_ROUTE_RIDE_FREQUENCY_OPTIONS.map((opt) => (
//                     <SelectItem key={opt.value} value={opt.value.toString()}>
//                       {opt.label}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* Time Option */}
//             <div>
//               <label className="mb-0 text-[14px] font-semibold text-[#1C1C1C]">
//                 Time Option
//               </label>
//               <p className="text-[12px] text-[#1C1C1C]">
//                 Choose how riders schedule their ride
//               </p>

//              <div className="grid grid-cols-2 gap-5 pt-1">
//   <TimeOptionButton
//     label="Pickup At"
//     selected={data.pickup_at}
//     onClick={() => handleChange({ pickup_at: !data.pickup_at })}
//   />
//   <TimeOptionButton
//     label="Drop-off By"
//     selected={data.dropoff_by}
//     onClick={() => handleChange({ dropoff_by: !data.dropoff_by })}
//   />
// </div>
//             </div>
//           </div>

//           <div className="mt-auto px-6 pb-6 pt-8">
//             <button
//               type="button"
//               onClick={handleSubmit}
//               disabled={!canSubmit || isSubmitting}
//               className={cn(
//                 'h-[50px] w-full rounded-[10px] text-[16px] font-semibold transition-colors',
//                 canSubmit && !isSubmitting
//                   ? 'bg-[#1C1C1C] text-white hover:bg-[#333333]'
//                   : 'cursor-not-allowed bg-[#E5E5E5] text-[#9B9B9B]',
//               )}
//             >
//               {buttonLabel}
//             </button>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// // function TimeOptionButton({
// //   label,
// //   selected,
// //   onClick,
// // }: {
// //   label: string;
// //   selected: boolean;
// //   onClick: () => void;
// // }) {
// //   return (
// //     <button
// //       type="button"
// //       onClick={onClick}
// //       className={cn(
// //         'flex h-[40px] items-center justify-center gap-2.5 rounded-[10px] text-[14px] font-semibold transition-colors',
// //         selected
// //           ? 'bg-[#1C1C1C] text-[#D0FF13]'
// //           : 'border-[0.5px] border-[#E5E5E5] bg-white text-[#1C1C1C] hover:bg-[#F7F7F7]',
// //       )}
// //     >
// //       <span
// //         className={cn(
// //           'flex size-3.5 items-center justify-center rounded-full border transition-colors',
// //           selected ? 'border-[#D0FF13]' : 'border-[#1C1C1C] bg-transparent',
// //         )}
// //       >
// //         {selected && <span className="size-2.5 rounded-full bg-[#D0FF13]" />}
// //       </span>
// //       {label}
// //     </button>
// //   );
// // }

// function TimeOptionButton({
//   label,
//   selected,
//   onClick,
// }: {
//   label: string;
//   selected: boolean;
//   onClick: () => void;
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       role="checkbox"
//       aria-checked={selected}
//       className={cn(
//         'flex h-[40px] items-center justify-center gap-2.5 rounded-[10px] text-[14px] font-semibold transition-colors',
//         selected
//           ? 'bg-[#1C1C1C] text-[#D0FF13]'
//           : 'border-[0.5px] border-[#E5E5E5] bg-white text-[#1C1C1C] hover:bg-[#F7F7F7]',
//       )}
//     >
//       {/* Checkbox */}
//       <span
//         className={cn(
//           'flex size-3.5 items-center justify-center rounded-[3px] border transition-colors',
//           selected
//             ? 'border-[#D0FF13] bg-[#D0FF13]'
//             : 'border-[#1C1C1C] bg-transparent',
//         )}
//       >
//         {selected && (
//           <Check className="size-3 text-[#1C1C1C]" strokeWidth={3} />
//         )}
//       </span>
//       {label}
//     </button>
//   );
// }

import { Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { useQuery } from '@tanstack/react-query';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/common/ui/select';
import { cn } from '@/utils/cn';
import type { CityRoute, CityRouteFormData } from '@/types/service-areas.types';

import { citiesSearchQuery, pricingModelsQuery } from '../hooks/use-service-areas';
import { 
  CITY_ROUTE_RIDE_FREQUENCY_OPTIONS, 
  CITY_ROUTE_STATUS_OPTIONS // 👈 Import kiya
} from './city-route-form.config';

const EMPTY_FORM: CityRouteFormData = {
  city_id: null,
  city_name: '',
  pricing_model_id: null,
  ride_frequency_minutes: null,
  pickup_at: false,
  dropoff_by: false,
  status: 'active', // Default status active rahega
};

const FIELD_LABEL = 'text-[12px] font-semibold text-[#1C1C1C]';
const FIELD_BOX =
  'h-[40px] w-full rounded-[10px] border border-[0.5px] border-[#ababab] bg-white px-3.5 text-[14px] outline-none';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cityRoute?: CityRoute | null;
  onSubmit: (payload: CityRouteFormData) => void;
  isSubmitting?: boolean;
}

export function CityRouteFormDialog({
  open,
  onOpenChange,
  cityRoute,
  onSubmit,
  isSubmitting = false,
}: Props) {
  const isEdit = !!cityRoute;
  const [data, setData] = useState<CityRouteFormData>(EMPTY_FORM);
  const [cityQuery, setCityQuery] = useState('');
  const [cityOpen, setCityOpen] = useState(false);

  const citiesQuery = useQuery(citiesSearchQuery(cityQuery));
  const modelsQuery = useQuery(pricingModelsQuery());

  useEffect(() => {
    if (!open) return;
    if (cityRoute) {
      setData({
        city_id: cityRoute.city_id ?? null,
        city_name: cityRoute.city,
        pricing_model_id: cityRoute.pricing_model_id,
        ride_frequency_minutes: cityRoute.ride_frequency_minutes,
        pickup_at: cityRoute.pickup_at,
        dropoff_by: cityRoute.dropoff_by,
        status: cityRoute.status, 
      });
      setCityQuery(cityRoute.city);
    } else {
      setData(EMPTY_FORM);
      setCityQuery('');
    }
    setCityOpen(false);
  }, [open, cityRoute]);

  const handleChange = (patch: Partial<CityRouteFormData>) => {
    setData((prev) => ({ ...prev, ...patch }));
  };

  const canSubmit =
    data.city_id !== null &&
    data.pricing_model_id !== null &&
    data.ride_frequency_minutes !== null &&
    (data.pickup_at || data.dropoff_by);

  const handleSubmit = () => {
    if (!canSubmit) return;
    onSubmit(data);
  };

  const headerTitle = isEdit ? 'Edit City Route' : 'Add City Route';
  const buttonLabel = isEdit
    ? isSubmitting ? 'Saving...' : 'Save Changes'
    : isSubmitting ? 'Adding...' : 'Add City Route';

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
        <DialogTitle className="sr-only">{headerTitle}</DialogTitle>
        <DialogDescription className="sr-only">
          Configure pricing and booking options for rides within this city.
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

        <div className="flex h-full w-full flex-col overflow-y-auto rounded-tl-[30px] bg-white shadow-[0px_-10px_20px_0px_rgba(0,0,0,0.25)]">
          <div className="px-6 pt-6">
            <h2 className="text-[20px] font-bold text-[#000000]">{headerTitle}</h2>
            <p className="text-[14px] font-medium text-[#000000]">
              Configure pricing and booking options for rides within this city
            </p>
          </div>

          <div className="space-y-4 px-6 pt-6">
            {/* City Name */}
            <div className="space-y-2">
              <label className={FIELD_LABEL}>City Name</label>
              <div className="relative">
                <input
                  type="text"
                  value={cityQuery}
                  onChange={(e) => {
                    setCityQuery(e.target.value);
                    setCityOpen(true);
                    handleChange({ city_id: null, city_name: e.target.value });
                  }}
                  onFocus={() => setCityOpen(true)}
                  onBlur={() => {
                    window.setTimeout(() => setCityOpen(false), 150);
                  }}
                  placeholder="Search city"
                  className={cn(
                    FIELD_BOX,
                    'text-[#1C1C1C] placeholder:text-[#9B9B9B] focus:border-[#1C1C1C]',
                  )}
                />

                {cityOpen && cityQuery.length >= 2 && citiesQuery.data && (
                  <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-[240px] overflow-y-auto rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_6px_20px_0px_rgba(0,0,0,0.08)]">
                    {citiesQuery.data.length === 0 ? (
                      <p className="px-4 py-3 text-[12px] text-[#6B6B6B]">No cities found</p>
                    ) : (
                      citiesQuery.data.map((city) => (
                        <button
                          key={city.id}
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            handleChange({ city_id: city.id, city_name: city.name });
                            setCityQuery(city.name);
                            setCityOpen(false);
                          }}
                          className="flex w-full items-center px-4 py-2.5 text-left text-[13px] text-[#1C1C1C] hover:bg-[#F0F0F0]"
                        >
                          {city.name}
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Pricing Model */}
            <div className="space-y-2">
              <label className={FIELD_LABEL}>Pricing Model</label>
              <Select
                value={data.pricing_model_id?.toString() ?? ''}
                onValueChange={(v) => handleChange({ pricing_model_id: Number(v) })}
              >
                <SelectTrigger
                  className={cn(
                    FIELD_BOX,
                    'flex items-center justify-between text-[#1C1C1C] data-[state=open]:border-[#1C1C1C]',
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

            {/* Ride Frequency */}
            <div className="space-y-2">
              <label className={FIELD_LABEL}>Ride Frequency</label>
              <Select
                value={data.ride_frequency_minutes?.toString() ?? ''}
                onValueChange={(v) =>
                  handleChange({ ride_frequency_minutes: Number(v) })
                }
              >
                <SelectTrigger
                  className={cn(
                    FIELD_BOX,
                    'flex items-center justify-between text-[#1C1C1C] data-[state=open]:border-[#1C1C1C]',
                  )}
                >
                  <SelectValue placeholder="Select Ride Frequency" />
                </SelectTrigger>
                <SelectContent>
                  {CITY_ROUTE_RIDE_FREQUENCY_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value.toString()}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* 👇 STATUS FIELD: Sirf Edit mode me dikhega */}
            {isEdit && (
              <div className="space-y-2">
                <label className={FIELD_LABEL}>Status</label>
                <Select
                  value={data.status}
                  onValueChange={(v) => handleChange({ status: v as 'active' | 'maintenance' })}
                >
                  <SelectTrigger
                    className={cn(
                      FIELD_BOX,
                      'flex items-center justify-between text-[#1C1C1C] data-[state=open]:border-[#1C1C1C]',
                    )}
                  >
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {CITY_ROUTE_STATUS_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Time Option */}
            <div>
              <label className="mb-0 text-[14px] font-semibold text-[#1C1C1C]">
                Time Option
              </label>
              <p className="text-[12px] text-[#1C1C1C]">
                Choose how riders schedule their ride
              </p>

              <div className="grid grid-cols-2 gap-5 pt-1">
                <TimeOptionButton
                  label="Pickup At"
                  selected={data.pickup_at}
                  onClick={() => handleChange({ pickup_at: !data.pickup_at })}
                />
                <TimeOptionButton
                  label="Drop-off By"
                  selected={data.dropoff_by}
                  onClick={() => handleChange({ dropoff_by: !data.dropoff_by })}
                />
              </div>
            </div>
          </div>

          <div className="mt-auto px-6 pb-6 pt-8">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!canSubmit || isSubmitting}
              className={cn(
                'h-[50px] w-full rounded-[10px] text-[16px] font-semibold transition-colors',
                canSubmit && !isSubmitting
                  ? 'bg-[#1C1C1C] text-white hover:bg-[#333333]'
                  : 'cursor-not-allowed bg-[#E5E5E5] text-[#9B9B9B]',
              )}
            >
              {buttonLabel}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function TimeOptionButton({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      role="checkbox"
      aria-checked={selected}
      className={cn(
        'flex h-[40px] items-center justify-center gap-2.5 rounded-[10px] text-[14px] font-semibold transition-colors',
        selected
          ? 'bg-[#1C1C1C] text-[#D0FF13]'
          : 'border-[0.5px] border-[#E5E5E5] bg-white text-[#1C1C1C] hover:bg-[#F7F7F7]',
      )}
    >
      <span
        className={cn(
          'flex size-3.5 items-center justify-center rounded-[3px] border transition-colors',
          selected
            ? 'border-[#D0FF13] bg-[#D0FF13]'
            : 'border-[#1C1C1C] bg-transparent',
        )}
      >
        {selected && (
          <Check className="size-3 text-[#1C1C1C]" strokeWidth={3} />
        )}
      </span>
      {label}
    </button>
  );
}