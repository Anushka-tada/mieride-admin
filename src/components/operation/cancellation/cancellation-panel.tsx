// import { useQuery } from '@tanstack/react-query';
// import { useState } from 'react';
// import { cn } from '@/utils/cn';
// import { ChevronDown, Info } from 'lucide-react';
// import { Select as SelectPrimitive, Switch as SwitchPrimitive } from 'radix-ui';

// import { cancellationSettingsQuery, useUpdateCancellationSettings } from './hooks/use-cancellation';
// import {
//   RIDER_CHARGE_OPTIONS,
//   RIDER_REFUND_OPTIONS,
//   DRIVER_COMPENSATION_OPTIONS,
//   TREATMENT_OPTIONS,
// } from './config/cancellation.config';
// import type { RiderCancellationRule, PolicyExceptionRule } from '@/types/cancellation.types';
// import { DriverCancellationsTab } from './driver-cancellations-tab'; // 👈 Naya component import

// // --- Reusable UI Components ---

// const fieldClass = (isEditing: boolean) =>
//   cn(
//     'flex h-[30px] w-full items-center justify-between gap-2 rounded-[6px] px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-100',
//     isEditing ? 'border border-[#9c9c9c] bg-white' : 'bg-[#E5E5E5] border border-transparent',
//   );

// // Custom Select that handles the "Custom Amount" input inside the dropdown
// function AmountSelect({
//   value, onChange, options, disabled, isEditing, type = 'amount'
// }: {
//   value: string;
//   onChange: (v: string) => void;
//   options: readonly { value: string; label: string }[];
//   disabled: boolean;
//   isEditing: boolean;
//   type?: 'amount' | 'refund';
// }) {
//   const isCustom = value.startsWith('custom_');
//   const customVal = isCustom ? value.split(':')[1] || '' : '';
//   const customPrefix = type === 'amount' ? 'custom_amount' : 'custom_refund';

//   return (
//     <SelectPrimitive.Root
//       value={isCustom ? customPrefix : value || ''}
//       onValueChange={(v) => {
//         if (v === customPrefix) onChange(`${v}:0`);
//         else onChange(v);
//       }}
//       disabled={disabled}
//     >
//       <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
//         <SelectPrimitive.Value placeholder="Select">
//           {isCustom ? `Custom ${type === 'amount' ? 'Amount' : 'Refund'}` : value}
//         </SelectPrimitive.Value>
//         <SelectPrimitive.Icon asChild>
//           <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
//         </SelectPrimitive.Icon>
//       </SelectPrimitive.Trigger>
//       <SelectPrimitive.Portal>
//         <SelectPrimitive.Content
//           position="popper"
//           sideOffset={4}
//           className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_8px_30px_rgba(0,0,0,0.12)]"
//         >
//           <SelectPrimitive.Viewport className="p-0">
//             {options.map((opt) => (
//               <SelectPrimitive.Item
//                 key={opt.value}
//                 value={opt.value}
//                 className="flex cursor-pointer items-center justify-between px-4 py-2.5 text-[12px] outline-none data-[highlighted]:bg-[#F0F0F0]"
//               >
//                 <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
                
//                 {/* If it's the Custom option, show the input inside */}
//                 {opt.value.startsWith('custom_') && (
//                    <div className="flex items-center gap-1 rounded-[4px] bg-[#E5E5E5] px-2 py-1" onClick={(e) => e.stopPropagation()}>
//                      <span className="text-[10px] text-[#6B6B6B]">$</span>
//                      <input 
//                        type="number" 
//                        className="w-[40px] bg-transparent text-right outline-none" 
//                        value={customVal} 
//                        onChange={(e) => {
//                           onChange(`${customPrefix}:${e.target.value}`);
//                        }}
//                      />
//                    </div>
//                 )}
//               </SelectPrimitive.Item>
//             ))}
//           </SelectPrimitive.Viewport>
//         </SelectPrimitive.Content>
//       </SelectPrimitive.Portal>
//     </SelectPrimitive.Root>
//   );
// }

// function TextSelect({
//   value, onChange, options, disabled, isEditing
// }: {
//   value: string;
//   onChange: (v: string) => void;
//   options: readonly { value: string; label: string }[];
//   disabled: boolean;
//   isEditing: boolean;
// }) {
//   return (
//     <SelectPrimitive.Root value={value || ''} onValueChange={onChange} disabled={disabled}>
//       <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
//         <SelectPrimitive.Value placeholder="Select" />
//         <SelectPrimitive.Icon asChild>
//           <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
//         </SelectPrimitive.Icon>
//       </SelectPrimitive.Trigger>
//       <SelectPrimitive.Portal>
//         <SelectPrimitive.Content
//           position="popper"
//           sideOffset={4}
//           className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_8px_30px_rgba(0,0,0,0.12)]"
//         >
//           <SelectPrimitive.Viewport className="p-0">
//             {options.map((opt) => (
//               <SelectPrimitive.Item
//                 key={opt.value}
//                 value={opt.value}
//                 className="flex cursor-pointer items-center px-4 py-2.5 text-[12px] outline-none data-[highlighted]:bg-[#F0F0F0]"
//               >
//                 <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
//               </SelectPrimitive.Item>
//             ))}
//           </SelectPrimitive.Viewport>
//         </SelectPrimitive.Content>
//       </SelectPrimitive.Portal>
//     </SelectPrimitive.Root>
//   );
// }

// // --- Main Component ---

// export function CancellationPanel() {
//   const { data, isLoading } = useQuery(cancellationSettingsQuery());
//   const [activeTab, setActiveTab] = useState<'rider' | 'driver'>('rider');
//   const [isEditing, setIsEditing] = useState(false);
//   const [draft, setDraft] = useState<typeof data | null>(null);
  
//   const updateMutation = useUpdateCancellationSettings();
//   const current = draft ?? data;

//   const handleEdit = () => {
//     if (data) setDraft(structuredClone(data));
//     setIsEditing(true);
//   };

//   const handleDiscard = () => {
//     setDraft(null);
//     setIsEditing(false);
//   };

//   const handleSave = () => {
//     if (!draft) return;
//     updateMutation.mutate(draft, {
//       onSuccess: () => {
//         setIsEditing(false);
//         setDraft(null);
//       },
//     });
//   };

//   if (isLoading || !current) return <div className="p-10 text-center">Loading...</div>;

//   // FIX: Added Generics to remove `any` type error
//   const updateRiderRule = <K extends keyof RiderCancellationRule>(
//     id: string,
//     field: K,
//     value: RiderCancellationRule[K]
//   ) => {
//     setDraft({
//       ...current,
//       riderRules: current.riderRules.map(r => r.id === id ? { ...r, [field]: value } : r)
//     });
//   };

//   // FIX: Added Generics to remove `any` type error
//   const updateExceptionRule = <K extends keyof PolicyExceptionRule>(
//     id: string,
//     field: K,
//     value: PolicyExceptionRule[K]
//   ) => {
//     setDraft({
//       ...current,
//       policyExceptions: current.policyExceptions.map(r => r.id === id ? { ...r, [field]: value } : r)
//     });
//   };

//   return (
//     <div className="flex flex-col  ">
      
//       {/* Top Tabs */}
//       <div className="flex w-full  p-[1px] border-b border-b-[#E5E5E5] mb-5">
//         <button
//           onClick={() => setActiveTab('rider')}
//           className={cn(
//             'flex-1 text-center py-[6px] rounded-[7px] text-[12px] font-medium transition-colors',
//             activeTab === 'rider' ? 'bg-[#353535] text-white' : 'text-[#6B6B6B] hover:bg-[#F7F7F7]'
//           )}
//         >
//           Rider Cancellations
//         </button>
//         <button
//           onClick={() => setActiveTab('driver')}
//           className={cn(
//             'flex-1 text-center py-[6px] rounded-[7px] text-[12px] font-medium transition-colors',
//             activeTab === 'driver' ? 'bg-[#353535] text-white' : 'text-[#6B6B6B] hover:bg-[#F7F7F7]'
//           )}
//         >
//           Driver Cancellations
//         </button>
//       </div>

//       {activeTab === 'rider' && (
//         <>
//           {/* Header */}
//           <div className='mb-3'>
//             <h1 className="text-[20px] font-bold text-[#1C1C1C]">Rider Cancellations</h1>
//             <p className="text-[14px] font-medium text-[#000000] ">
//               Set rider charges, refunds, and driver compensation based on cancellation timing and trip progress.
//             </p>
//           </div>

//           {/* Table 1: Cancellation Rules */}
//           <div className="">
//             <div className="grid grid-cols-[1.5fr_1.2fr_1.2fr_1.2fr_0.8fr] items-center gap-4 bg-[#E5E5E5] px-4 h-[35px] rounded-[10px] mb-2.5">
//               <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Cancellation Stage</span>
//               <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Rider Charge</span>
//               <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Rider Refund</span>
//               <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Driver Compensation</span>
//               <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Status</span>
//             </div>

//             <div className="flex flex-col gap-[5px]">
//               {current.riderRules.map(rule => (
//                 <div key={rule.id} className="grid grid-cols-[1.5fr_1.2fr_1.2fr_1.2fr_0.8fr] items-center gap-4 ">
//                   <span className="text-[12px] font-semibold text-[#1C1C1C] pl-2 border-b border-b-[#E5E5E5] pb-2 mt-0">{rule.stage}</span>
                  
//                   {isEditing ? (
//                     <>
//                       <AmountSelect value={rule.riderCharge} onChange={(v) => updateRiderRule(rule.id, 'riderCharge', v)} options={RIDER_CHARGE_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//                       <AmountSelect value={rule.riderRefund} onChange={(v) => updateRiderRule(rule.id, 'riderRefund', v)} options={RIDER_REFUND_OPTIONS} disabled={!isEditing} isEditing={isEditing} type="refund" />
//                       <AmountSelect value={rule.driverCompensation} onChange={(v) => updateRiderRule(rule.id, 'driverCompensation', v)} options={DRIVER_COMPENSATION_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//                       <div className="flex items-center justify-center gap-2">
//                         <SwitchPrimitive.Root
//                           checked={rule.status}
//                           onCheckedChange={(v) => updateRiderRule(rule.id, 'status', v)}
//                           className="relative h-[24px] w-[48px] rounded-full transition-colors data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4]"
//                         >
//                           <SwitchPrimitive.Thumb className="block size-[19px] rounded-full bg-white shadow-sm transition-transform translate-x-[2px] data-[state=checked]:translate-x-[24px]" />
//                         </SwitchPrimitive.Root>
//                         <span className="text-[12px] w-[34px] font-medium text-[#1C1C1C]">{rule.status ? 'Active' : 'Off'}</span>
//                       </div>
//                     </>
//                   ) : (
//                     <>
//                       <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{rule.riderCharge.replace('custom_amount:', '$')}</div>
//                       <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{rule.riderRefund.replace('custom_refund:', '$')}</div>
//                       <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{rule.driverCompensation.replace('custom_compensation:', '$')}</div>
//                       <div className="flex justify-center">
//                         <span className={cn('inline-flex h-[25px] min-w-[70px] items-center justify-center rounded-[15px] px-2 text-[14px] font-medium text-white', rule.status ? 'bg-[#00A431]' : 'bg-[#D4D4D4]')}>
//                           {rule.status ? 'Active' : 'Off'}
//                         </span>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               ))}
//             </div>

//             {/* Info Banner */}
//             <div className="mt-2.5 flex items-start gap-2.5 rounded-[10px] bg-[#E8F1FF] py-2.5 px-4 text-[#1C1C1C]">
//               <Info className="size-[18px] shrink-0 text-[#3B82F6]" />
//               <p className="text-[12px] font-medium  text-[#1C1C1C]">
//                 Time-based rules apply until the driver starts travelling to pickup. Driver-progress rules take priority after that point.
//               </p>
//             </div>
//           </div>

//           {/* Table 2: Policy Exceptions */}
//           <div className="mt-[15px]">
//             <h2 className="text-[16px] font-bold text-[#1C1C1C]">Policy Exceptions</h2>
//             <p className="text-[12px] font-medium text-[#000000] ">These rules override the standard cancellation stages.</p>
//           </div>

//           <div className="mt-2">
//             <div className="grid grid-cols-[1fr_1fr_1fr_1fr] items-center gap-4 bg-[#E5E5E5] px-4 h-[35px] rounded-[10px] mb-2.5">
//               <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Condition</span>
//               <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Rider Charge</span>
//               <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Rider Refund</span>
//               <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Treatment</span>
//             </div>

//             <div className="flex flex-col gap-[5px]">
//               {current.policyExceptions.map(rule => (
//                 <div key={rule.id} className="grid grid-cols-[1fr_1fr_1fr_1fr] items-center gap-4 ">
//                   <span className="text-[12px] font-semibold text-[#1C1C1C] pl-2 border-b border-b-[#E5E5E5] pb-2 mt-0">{rule.condition}</span>
                  
//                   {isEditing ? (
//                     <>
//                       <TextSelect value={rule.riderCharge} onChange={(v) => updateExceptionRule(rule.id, 'riderCharge', v)} options={RIDER_CHARGE_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//                       <TextSelect value={rule.riderRefund} onChange={(v) => updateExceptionRule(rule.id, 'riderRefund', v)} options={RIDER_REFUND_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//                       <TextSelect value={rule.treatment} onChange={(v) => updateExceptionRule(rule.id, 'treatment', v)} options={TREATMENT_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//                     </>
//                   ) : (
//                     <>
//                       <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{rule.riderCharge}</div>
//                       <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{rule.riderRefund}</div>
//                       <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{rule.treatment}</div>
//                     </>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </>
//       )}

//       {activeTab === 'driver' && (
//         // 👇 FIX: Replaced placeholder with the new component
//         <DriverCancellationsTab 
//           data={current} 
//           onChange={(newData) => setDraft(newData)} 
//           isEditing={isEditing} 
//         />
//       )}

//       {/* Bottom Action Bar */}
//       <div className="flex items-center justify-end mt-10">
//         {isEditing ? (
//           <div className="flex gap-4">
//             <button
//               onClick={handleDiscard}
//               className="h-[50px] w-[200px] rounded-[10px] bg-[#FFFFFF] border border-[#1C1C1C] text-[#1C1C1C] font-semibold text-[16px] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#F7F7F7] transition-colors"
//             >
//               Discard
//             </button>
//             <button
//               onClick={handleSave}
//               disabled={updateMutation.isPending}
//               className="h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-white font-semibold text-[16px] hover:bg-[#333333] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] disabled:opacity-50 transition-colors"
//             >
//               {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
//             </button>
//           </div>
//         ) : (
//           <button
//             onClick={handleEdit}
//             className="h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white transition-colors hover:bg-[#333333] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
//           >
//             Edit
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }

import { useQuery } from '@tanstack/react-query';
import { useState, useRef } from 'react'; // 👈 useRef import kiya
import { cn } from '@/utils/cn';
import { ChevronDown, Info } from 'lucide-react';
import { Select as SelectPrimitive, Switch as SwitchPrimitive } from 'radix-ui';

import { cancellationSettingsQuery, useUpdateCancellationSettings } from './hooks/use-cancellation';
import {
  RIDER_CHARGE_OPTIONS,
  RIDER_REFUND_OPTIONS,
  DRIVER_COMPENSATION_OPTIONS,
  TREATMENT_OPTIONS,
} from './config/cancellation.config';
import type { RiderCancellationRule, PolicyExceptionRule } from '@/types/cancellation.types';
import { DriverCancellationsTab } from './driver-cancellations-tab';

// --- Reusable UI Components ---

const fieldClass = (isEditing: boolean) =>
  cn(
    'flex h-[30px] w-full items-center justify-between gap-2 rounded-[6px] px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-100',
    isEditing ? 'border border-[#9c9c9c] bg-white' : 'bg-[#E5E5E5] border border-transparent',
  );

// Custom Select that handles the "Custom Amount" input inside the dropdown
function AmountSelect({
  value, onChange, options, disabled, isEditing, type = 'amount'
}: {
  value: string;
  onChange: (v: string) => void;
  options: readonly { value: string; label: string }[];
  disabled: boolean;
  isEditing: boolean;
  type?: 'amount' | 'refund';
}) {
  const isCustom = value.startsWith('custom_');
  const customVal = isCustom ? value.split(':')[1] || '' : '';
  const customPrefix = type === 'amount' ? 'custom_amount' : 'custom_refund';
  
  // 👈 Input ko focus karne ke liye ref banaya
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <SelectPrimitive.Root
      value={isCustom ? customPrefix : value || ''}
      onValueChange={(v) => {
        if (v.startsWith('custom_')) {
          if (!isCustom) onChange(`${v}:0`); 
        } else {
          onChange(v);
        }
      }}
      disabled={disabled}
    >
      <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
        <SelectPrimitive.Value placeholder="Select">
          {isCustom ? `Custom ${type === 'amount' ? 'Amount' : 'Refund'}` : value}
        </SelectPrimitive.Value>
        <SelectPrimitive.Icon asChild>
          <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={4}
          className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_8px_30px_rgba(0,0,0,0.12)]"
        >
          <SelectPrimitive.Viewport className="p-0">
            {options.map((opt) => {
              const isCustomOpt = opt.value.startsWith('custom_');
              return (
                <SelectPrimitive.Item
                  key={opt.value}
                  value={opt.value}
                  // 👇 FIX: onPointerDown par default ko roka aur input ko focus kiya
                  onPointerDown={(e) => {
                    if (isCustomOpt) {
                      e.preventDefault();
                      inputRef.current?.focus();
                    }
                  }}
                  onSelect={(e) => {
                    if (isCustomOpt) e.preventDefault();
                  }}
                  className="flex cursor-pointer items-center justify-between px-4 py-2.5 text-[12px] outline-none data-[highlighted]:bg-[#F0F0F0]"
                >
                  <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
                  
                  {/* If it's the Custom option, show the input inside */}
                  {isCustomOpt && (
                     <div 
                       // 👇 AAPKI EXACT CLASSES (Bilkul waisi hi hain)
                       className="flex items-center gap-1 rounded-[7px] bg-[#6B6B6B] pl-2 border border-[#6B6B6B] " 
                       onClick={(e) => e.stopPropagation()}
                       onPointerDown={(e) => e.stopPropagation()}
                     >
                       <span className="text-[10px] text-[#D0FF13] py-1">$</span>
                       <input 
                         ref={inputRef} // 👈 Ref attach kiya
                         type="number" 
                         className="w-[40px] bg-white text-right outline-none py-1 text-[#000000] rounded-tr-[7px] rounded-br-[7px] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" 
                         value={customVal} 
                         onChange={(e) => {
                            onChange(`${customPrefix}:${e.target.value}`);
                         }}
                         onPointerDown={(e) => e.stopPropagation()}
                         onKeyDown={(e) => {
                           if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                             e.stopPropagation();
                           }
                         }}
                       />
                     </div>
                  )}
                </SelectPrimitive.Item>
              );
            })}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}

function TextSelect({
  value, onChange, options, disabled, isEditing
}: {
  value: string;
  onChange: (v: string) => void;
  options: readonly { value: string; label: string }[];
  disabled: boolean;
  isEditing: boolean;
}) {
  return (
    <SelectPrimitive.Root value={value || ''} onValueChange={onChange} disabled={disabled}>
      <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
        <SelectPrimitive.Value placeholder="Select" />
        <SelectPrimitive.Icon asChild>
          <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={4}
          className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_8px_30px_rgba(0,0,0,0.12)]"
        >
          <SelectPrimitive.Viewport className="p-0">
            {options.map((opt) => (
              <SelectPrimitive.Item
                key={opt.value}
                value={opt.value}
                className="flex cursor-pointer items-center px-4 py-2.5 text-[12px] outline-none data-[highlighted]:bg-[#F0F0F0]"
              >
                <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}

// --- Main Component ---

export function CancellationPanel() {
  const { data, isLoading } = useQuery(cancellationSettingsQuery());
  const [activeTab, setActiveTab] = useState<'rider' | 'driver'>('rider');
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<typeof data | null>(null);
  
  const updateMutation = useUpdateCancellationSettings();
  const current = draft ?? data;

  const handleEdit = () => {
    if (data) setDraft(structuredClone(data));
    setIsEditing(true);
  };

  const handleDiscard = () => {
    setDraft(null);
    setIsEditing(false);
  };

  const handleSave = () => {
    if (!draft) return;
    updateMutation.mutate(draft, {
      onSuccess: () => {
        setIsEditing(false);
        setDraft(null);
      },
    });
  };

  if (isLoading || !current) return <div className="p-10 text-center">Loading...</div>;

  // 👇 FIX: Safe fallbacks add kiye hain taaki 'map' undefined par crash na ho
  const riderRules = current.riderRules || [];
  const policyExceptions = current.policyExceptions || [];

  const updateRiderRule = <K extends keyof RiderCancellationRule>(
    id: string,
    field: K,
    value: RiderCancellationRule[K]
  ) => {
    setDraft({
      ...current,
      riderRules: riderRules.map(r => r.id === id ? { ...r, [field]: value } : r)
    });
  };

  const updateExceptionRule = <K extends keyof PolicyExceptionRule>(
    id: string,
    field: K,
    value: PolicyExceptionRule[K]
  ) => {
    setDraft({
      ...current,
      policyExceptions: policyExceptions.map(r => r.id === id ? { ...r, [field]: value } : r)
    });
  };

  return (
    <div className="flex flex-col  ">
      
      {/* Top Tabs */}
      <div className="flex w-full  p-[1px] border-b border-b-[#E5E5E5] mb-5">
        <button
          onClick={() => setActiveTab('rider')}
          className={cn(
            'flex-1 text-center py-[6px] rounded-[7px] text-[12px] font-medium transition-colors',
            activeTab === 'rider' ? 'bg-[#353535] text-white' : 'text-[#6B6B6B] hover:bg-[#F7F7F7]'
          )}
        >
          Rider Cancellations
        </button>
        <button
          onClick={() => setActiveTab('driver')}
          className={cn(
            'flex-1 text-center py-[6px] rounded-[7px] text-[12px] font-medium transition-colors',
            activeTab === 'driver' ? 'bg-[#353535] text-white' : 'text-[#6B6B6B] hover:bg-[#F7F7F7]'
          )}
        >
          Driver Cancellations
        </button>
      </div>

      {activeTab === 'rider' && (
        <>
          {/* Header */}
          <div className='mb-3'>
            <h1 className="text-[20px] font-bold text-[#1C1C1C]">Rider Cancellations</h1>
            <p className="text-[14px] font-medium text-[#000000] ">
              Set rider charges, refunds, and driver compensation based on cancellation timing and trip progress.
            </p>
          </div>

          {/* Table 1: Cancellation Rules */}
          <div className="">
            <div className="grid grid-cols-[1.5fr_1.2fr_1.2fr_1.2fr_0.8fr] items-center gap-4 bg-[#E5E5E5] px-4 h-[35px] rounded-[10px] mb-2.5">
              <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Cancellation Stage</span>
              <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Rider Charge</span>
              <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Rider Refund</span>
              <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Driver Compensation</span>
              <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Status</span>
            </div>

            <div className="flex flex-col gap-[5px]">
              {riderRules.map(rule => (
                <div key={rule.id} className="grid grid-cols-[1.5fr_1.2fr_1.2fr_1.2fr_0.8fr] items-center gap-4 ">
                  <span className="text-[12px] font-semibold text-[#1C1C1C] pl-2 border-b border-b-[#E5E5E5] pb-2 mt-0">{rule.stage}</span>
                  
                  {isEditing ? (
                    <>
                      <AmountSelect value={rule.riderCharge} onChange={(v) => updateRiderRule(rule.id, 'riderCharge', v)} options={RIDER_CHARGE_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
                      <AmountSelect value={rule.riderRefund} onChange={(v) => updateRiderRule(rule.id, 'riderRefund', v)} options={RIDER_REFUND_OPTIONS} disabled={!isEditing} isEditing={isEditing} type="refund" />
                      <AmountSelect value={rule.driverCompensation} onChange={(v) => updateRiderRule(rule.id, 'driverCompensation', v)} options={DRIVER_COMPENSATION_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
                      <div className="flex items-center justify-center gap-2">
                        <SwitchPrimitive.Root
                          checked={rule.status}
                          onCheckedChange={(v) => updateRiderRule(rule.id, 'status', v)}
                          className="relative h-[24px] w-[48px] rounded-full transition-colors data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4]"
                        >
                          <SwitchPrimitive.Thumb className="block size-[19px] rounded-full bg-white shadow-sm transition-transform translate-x-[2px] data-[state=checked]:translate-x-[24px]" />
                        </SwitchPrimitive.Root>
                        <span className="text-[12px] w-[34px] font-medium text-[#1C1C1C]">{rule.status ? 'Active' : 'Off'}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{rule.riderCharge.replace('custom_amount:', '$')}</div>
                      <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{rule.riderRefund.replace('custom_refund:', '$')}</div>
                      <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{rule.driverCompensation.replace('custom_compensation:', '$')}</div>
                      <div className="flex justify-center">
                        <span className={cn('inline-flex h-[25px] min-w-[70px] items-center justify-center rounded-[15px] px-2 text-[14px] font-medium text-white', rule.status ? 'bg-[#00A431]' : 'bg-[#D4D4D4]')}>
                          {rule.status ? 'Active' : 'Off'}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Info Banner */}
            <div className="mt-2.5 flex items-start gap-2.5 rounded-[10px] bg-[#E8F1FF] py-2.5 px-4 text-[#1C1C1C]">
              <Info className="size-[18px] shrink-0 text-[#3B82F6]" />
              <p className="text-[12px] font-medium  text-[#1C1C1C]">
                Time-based rules apply until the driver starts travelling to pickup. Driver-progress rules take priority after that point.
              </p>
            </div>
          </div>

          {/* Table 2: Policy Exceptions */}
          <div className="mt-[15px]">
            <h2 className="text-[16px] font-bold text-[#1C1C1C]">Policy Exceptions</h2>
            <p className="text-[12px] font-medium text-[#000000] ">These rules override the standard cancellation stages.</p>
          </div>

          <div className="mt-2">
            <div className="grid grid-cols-[1fr_1fr_1fr_1fr] items-center gap-4 bg-[#E5E5E5] px-4 h-[35px] rounded-[10px] mb-2.5">
              <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Condition</span>
              <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Rider Charge</span>
              <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Rider Refund</span>
              <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Treatment</span>
            </div>

            <div className="flex flex-col gap-[5px]">
              {policyExceptions.map(rule => (
                <div key={rule.id} className="grid grid-cols-[1fr_1fr_1fr_1fr] items-center gap-4 ">
                  <span className="text-[12px] font-semibold text-[#1C1C1C] pl-2 border-b border-b-[#E5E5E5] pb-2 mt-0">{rule.condition}</span>
                  
                  {isEditing ? (
                    <>
                      <TextSelect value={rule.riderCharge} onChange={(v) => updateExceptionRule(rule.id, 'riderCharge', v)} options={RIDER_CHARGE_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
                      <TextSelect value={rule.riderRefund} onChange={(v) => updateExceptionRule(rule.id, 'riderRefund', v)} options={RIDER_REFUND_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
                      <TextSelect value={rule.treatment} onChange={(v) => updateExceptionRule(rule.id, 'treatment', v)} options={TREATMENT_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
                    </>
                  ) : (
                    <>
                      <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{rule.riderCharge}</div>
                      <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{rule.riderRefund}</div>
                      <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{rule.treatment}</div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'driver' && (
        <DriverCancellationsTab 
          data={current} 
          onChange={(newData) => setDraft(newData)} 
          isEditing={isEditing} 
        />
      )}

      {/* Bottom Action Bar */}
      <div className="flex items-center justify-end mt-10">
        {isEditing ? (
          <div className="flex gap-4">
            <button
              onClick={handleDiscard}
              className="h-[50px] w-[200px] rounded-[10px] bg-[#FFFFFF] border border-[#1C1C1C] text-[#1C1C1C] font-semibold text-[16px] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#F7F7F7] transition-colors"
            >
              Discard
            </button>
            <button
              onClick={handleSave}
              disabled={updateMutation.isPending}
              className="h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-white font-semibold text-[16px] hover:bg-[#333333] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] disabled:opacity-50 transition-colors"
            >
              {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        ) : (
          <button
            onClick={handleEdit}
            className="h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white transition-colors hover:bg-[#333333] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
}