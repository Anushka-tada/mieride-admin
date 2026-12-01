// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { CalendarIcon, Info, ChevronDown } from 'lucide-react';
// import { Select as SelectPrimitive, Switch as SwitchPrimitive } from 'radix-ui';
// import { cn } from '@/utils/cn';
// import { PerformanceRequirementTable } from './performance-requirement-table';
// import {
//   REVIEW_FREQUENCY_OPTIONS,
//   PERFORMANCE_PERIOD_OPTIONS,
//   APPROVAL_METHOD_OPTIONS,
//   MIN_ELIGIBLE_RIDES_OPTIONS,
//   MIN_RATED_RIDES_OPTIONS,
//   NO_SHOW_TREATMENT_OPTIONS,
//   THIRD_PARTY_RIDES_OPTIONS,
//   INSUFFICIENT_ACTIVITY_OPTIONS,
//   LEVEL_CHANGE_EFFECT_OPTIONS,
// } from './config/driver-settings.config';
// import type { 
//   DriverLevelsData, 
//   DriverLevel,
//   NotificationSettings 
// } from '@/types/driver-settings.types';

// interface Props {
//   data: DriverLevelsData;
//   onChange: (patch: Partial<DriverLevelsData>) => void;
//   isEditing: boolean;
//   levels: DriverLevel[];
// }

// // Reusable Select matching Figma
// function FigmaSelect({ value, onChange, options, placeholder, className, isSmall, disabled }: any) {
//   return (
//     <SelectPrimitive.Root value={value?.toString() || ''} onValueChange={onChange} disabled={disabled}>
//       <SelectPrimitive.Trigger
//         className={cn(
//           'flex h-[30px] w-full items-center justify-between gap-2 rounded-[5px] bg-[#F4F4F5] px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:opacity-60 disabled:cursor-not-allowed',
//           isSmall ? 'h-[30px]' : 'h-[36px]',
//           className
//         )}
//       >
//         <SelectPrimitive.Value placeholder={placeholder} />
//         <SelectPrimitive.Icon asChild>
//           <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
//         </SelectPrimitive.Icon>
//       </SelectPrimitive.Trigger>
//       <SelectPrimitive.Portal>
//         <SelectPrimitive.Content
//           position="popper"
//           sideOffset={4}
//           className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[7px] border border-[#E5E5E5] bg-white shadow-[0px_8px_30px_rgba(0,0,0,0.12)]"
//         >
//           <SelectPrimitive.Viewport className="p-0">
//             {options.map((opt: any) => (
//               <SelectPrimitive.Item
//                 key={opt.value}
//                 value={opt.value}
//                 className="flex cursor-pointer items-center px-4 py-2 text-[12px] text-[#1C1C1C] outline-none data-[highlighted]:bg-[#F0F0F0]"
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

// // Reusable Switch
// function OnOffSwitch({ checked, onChange, disabled }: { checked: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
//   return (
//     <SwitchPrimitive.Root
//       checked={checked}
//       onCheckedChange={onChange}
//       disabled={disabled}
//       className="relative h-[20px] w-[36px] rounded-full transition-colors data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4] disabled:opacity-60 disabled:cursor-not-allowed"
//     >
//       <SwitchPrimitive.Thumb className="block size-[16px] rounded-full bg-white shadow-sm transition-transform translate-x-[2px] data-[state=checked]:translate-x-[18px]" />
//     </SwitchPrimitive.Root>
//   );
// }

// export function DriverLevelsSection({ data, onChange, isEditing, levels }: Props) {
  
//   // Calculation rules ke andar ke switches toggle karne ka helper
//   const handleCalcChange = (key: keyof typeof data.calculationRules, val: any) => {
//     onChange({ 
//       calculationRules: { ...data.calculationRules, [key]: val } 
//     });
//   };

//   // Upgrade/Downgrade rules ke andar ke switches toggle karne ka helper
//   const handleUpgradeChange = (key: keyof typeof data.upgradeDowngradeRules, val: any) => {
//     onChange({ 
//       upgradeDowngradeRules: { ...data.upgradeDowngradeRules, [key]: val } 
//     });
//   };

//   // Notifications toggle karne ka helper (FIXED TypeScript Error)
//   const handleNotificationToggle = (
//     index: number, 
//     field: keyof Omit<NotificationSettings, 'type'>, 
//     val: boolean
//   ) => {
//     const newNotifications = [...data.notifications];
//     const currentItem = newNotifications[index];
    
//     // TypeScript safety: agar item undefined ho toh return karo
//     if (!currentItem) return;

//     newNotifications[index] = { 
//       ...currentItem, 
//       [field]: val 
//     };
    
//     onChange({ notifications: newNotifications });
//   };

//   return (
//     <div className="flex flex-col gap-5 bg-[#F9F9F9] p-5">
//       {/* Top Row */}
//       <div className="grid grid-cols-2 gap-5">
//         {/* Left: Performance Requirement */}
//         <section className="rounded-[15px] bg-white p-[20px] shadow-sm">
//           <div className="mb-6">
//             <h2 className="text-[18px] font-bold text-[#1C1C1C]">Performance Requirement</h2>
//             <p className="text-[12px] font-medium text-[#6B6B6B]">Set the minimum requirement for each driver level</p>
//           </div>
          
//           <PerformanceRequirementTable levels={levels as any} />
          
//           <div className="mt-4 flex items-center gap-2 rounded-[7px] bg-[#F0F7FF] px-3 py-2">
//             <Info className="size-4 text-[#007AFF]" />
//             <p className="text-[11px] font-medium text-[#007AFF]">
//               A Driver must meet every requirement for a level. Not enough data does not cause an automatic downgrade.
//             </p>
//           </div>
//         </section>

//         {/* Right: Review Schedule */}
//         <section className="rounded-[15px] bg-white p-[20px] shadow-sm">
//           <div className="mb-6">
//             <h2 className="text-[18px] font-bold text-[#1C1C1C]">Review Schedule</h2>
//           </div>
//           <div className="space-y-4">
//             <div className="grid grid-cols-[140px_1fr] items-center gap-4">
//               <p className="text-[12px] font-semibold text-[#1C1C1C]">Review Frequency</p>
//               <FigmaSelect 
//                 value={data.reviewSchedule.reviewFrequency} 
//                 onChange={(v: any) => onChange({ reviewSchedule: { ...data.reviewSchedule, reviewFrequency: v } })}
//                 options={REVIEW_FREQUENCY_OPTIONS} 
//                 disabled={!isEditing}
//               />
//             </div>
//             <div className="grid grid-cols-[140px_1fr] items-center gap-4">
//               <p className="text-[12px] font-semibold text-[#1C1C1C]">Performance Period</p>
//               <FigmaSelect 
//                 value={data.reviewSchedule.performancePeriod} 
//                 onChange={(v: any) => onChange({ reviewSchedule: { ...data.reviewSchedule, performancePeriod: v } })}
//                 options={PERFORMANCE_PERIOD_OPTIONS} 
//                 disabled={!isEditing}
//               />
//             </div>
//             <div className="grid grid-cols-[140px_1fr] items-center gap-4">
//               <p className="text-[12px] font-semibold text-[#1C1C1C]">Next Review Date</p>
//               <div className="relative">
//                 <input
//                   type="text"
//                   value={data.reviewSchedule.nextReviewDate}
//                   readOnly
//                   disabled={!isEditing}
//                   className="flex h-[36px] w-full items-center rounded-[5px] bg-[#F4F4F5] px-3 text-[12px] font-medium text-[#1C1C1C] outline-none disabled:opacity-60"
//                 />
//                 <CalendarIcon className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#6B6B6B]" />
//               </div>
//             </div>
//             <div className="grid grid-cols-[140px_1fr] items-center gap-4">
//               <p className="text-[12px] font-semibold text-[#1C1C1C]">Approval</p>
//               <FigmaSelect 
//                 value={data.reviewSchedule.approvalMethod} 
//                 onChange={(v: any) => onChange({ reviewSchedule: { ...data.reviewSchedule, approvalMethod: v } })}
//                 options={APPROVAL_METHOD_OPTIONS} 
//                 disabled={!isEditing}
//               />
//             </div>
//           </div>
//         </section>
//       </div>

//       {/* Middle Row */}
//       <div className="grid grid-cols-2 gap-5">
//         {/* Left: Calculation Rules */}
//         <section className="rounded-[15px] bg-white p-[20px] shadow-sm">
//           <div className="mb-6">
//             <h2 className="text-[18px] font-bold text-[#1C1C1C]">Calculation rules</h2>
//             <p className="text-[12px] font-medium text-[#6B6B6B]">Define what counts toward each performance metrics.</p>
//           </div>
          
//           <div className="grid grid-cols-2 gap-x-4 gap-y-4">
//             <div className="grid grid-cols-[120px_1fr] items-center gap-2">
//               <p className="text-[12px] font-semibold text-[#1C1C1C]">Minimum eligible rides</p>
//               <FigmaSelect 
//                 value={data.calculationRules.minimumEligibleRides} 
//                 onChange={(v: any) => handleCalcChange('minimumEligibleRides', v)}
//                 options={MIN_ELIGIBLE_RIDES_OPTIONS} 
//                 disabled={!isEditing}
//               />
//             </div>
//             <div className="grid grid-cols-[120px_1fr] items-center gap-2">
//               <p className="text-[12px] font-semibold text-[#1C1C1C]">Minimum rated Rides</p>
//               <FigmaSelect 
//                 value={data.calculationRules.minimumRatedRides} 
//                 onChange={(v: any) => handleCalcChange('minimumRatedRides', v)}
//                 options={MIN_RATED_RIDES_OPTIONS} 
//                 disabled={!isEditing}
//               />
//             </div>
//             <div className="grid grid-cols-[120px_1fr] items-center gap-2">
//               <p className="text-[12px] font-semibold text-[#1C1C1C]">On-time grace period</p>
//               <div className="flex h-[30px] items-center rounded-[5px] bg-[#F4F4F5] px-3 text-[12px] font-medium">
//                 <input 
//                   type="number" 
//                   value={data.calculationRules.onTimeGracePeriodMinutes}
//                   onChange={(e) => handleCalcChange('onTimeGracePeriodMinutes', Number(e.target.value))}
//                   disabled={!isEditing}
//                   className="flex-1 bg-transparent outline-none disabled:opacity-60"
//                 />
//                 <span className="text-[#6B6B6B]">Min</span>
//               </div>
//             </div>
//             <div className="grid grid-cols-[120px_1fr] items-center gap-2">
//               <p className="text-[12px] font-semibold text-[#1C1C1C]">No-show treatment</p>
//               <FigmaSelect 
//                 value={data.calculationRules.noShowTreatment} 
//                 onChange={(v: any) => handleCalcChange('noShowTreatment', v)}
//                 options={NO_SHOW_TREATMENT_OPTIONS} 
//                 disabled={!isEditing}
//               />
//             </div>
//             <div className="grid grid-cols-[120px_1fr] items-center gap-2">
//               <p className="text-[12px] font-semibold text-[#1C1C1C]">Third-party rides</p>
//               <FigmaSelect 
//                 value={data.calculationRules.thirdPartyRides} 
//                 onChange={(v: any) => handleCalcChange('thirdPartyRides', v)}
//                 options={THIRD_PARTY_RIDES_OPTIONS} 
//                 disabled={!isEditing}
//               />
//             </div>
//             <div className="grid grid-cols-[120px_1fr] items-center gap-2">
//               <p className="text-[12px] font-semibold text-[#1C1C1C]">Insufficient activity</p>
//               <FigmaSelect 
//                 value={data.calculationRules.insufficientActivity} 
//                 onChange={(v: any) => handleCalcChange('insufficientActivity', v)}
//                 options={INSUFFICIENT_ACTIVITY_OPTIONS} 
//                 disabled={!isEditing}
//               />
//             </div>
//           </div>

//           <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4">
//             <div className="flex items-center gap-3">
//               <OnOffSwitch checked={data.calculationRules.complainAssignedRides} onChange={(v) => handleCalcChange('complainAssignedRides', v)} disabled={!isEditing} />
//               <span className="text-[11px] font-semibold">Complain Assigned rides</span>
//             </div>
//             <div className="flex items-center gap-3">
//               <OnOffSwitch checked={data.calculationRules.excludeSystemError} onChange={(v) => handleCalcChange('excludeSystemError', v)} disabled={!isEditing} />
//               <span className="text-[11px] font-semibold">Exclude System Error</span>
//             </div>
//             <div className="flex items-center gap-3">
//               <OnOffSwitch checked={data.calculationRules.excludeRiderCancellations} onChange={(v) => handleCalcChange('excludeRiderCancellations', v)} disabled={!isEditing} />
//               <span className="text-[11px] font-semibold">Exclude Rider Cancellations</span>
//             </div>
//             <div className="flex items-center gap-3">
//               <OnOffSwitch checked={data.calculationRules.excludeInvalidRequest} onChange={(v) => handleCalcChange('excludeInvalidRequest', v)} disabled={!isEditing} />
//               <span className="text-[11px] font-semibold">Exclude Invalid request</span>
//             </div>
//             <div className="flex items-center gap-3">
//               <OnOffSwitch checked={data.calculationRules.excludeAdminCancellations} onChange={(v) => handleCalcChange('excludeAdminCancellations', v)} disabled={!isEditing} />
//               <span className="text-[11px] font-semibold">Exclude Admin Cancellations</span>
//             </div>
//             <div className="flex items-center gap-3">
//               <OnOffSwitch checked={data.calculationRules.excludeVerifyExternalDelays} onChange={(v) => handleCalcChange('excludeVerifyExternalDelays', v)} disabled={!isEditing} />
//               <span className="text-[11px] font-semibold">Exclude Verify External Delays</span>
//             </div>
//           </div>

//           <div className="mt-4 flex items-center gap-2 rounded-[7px] bg-[#F0F7FF] px-3 py-2">
//             <Info className="size-4 text-[#007AFF]" />
//             <p className="text-[11px] font-medium text-[#007AFF]">
//               Minimum activity support a fair review. It is not a level-unlock target.
//             </p>
//           </div>
//         </section>

//         {/* Right: Upgrade & Downgrade + Notifications */}
//         <div className="flex flex-col gap-5">
//           <section className="rounded-[15px] bg-white p-[20px] shadow-sm">
//             <div className="mb-6">
//               <h2 className="text-[18px] font-bold text-[#1C1C1C]">Upgrade & Downgrade</h2>
//             </div>
//             <div className="space-y-4">
//               <div className="grid grid-cols-[140px_1fr] items-center gap-4">
//                 <p className="text-[12px] font-semibold text-[#1C1C1C]">Level change take effect</p>
//                 <FigmaSelect 
//                   value={data.upgradeDowngradeRules.levelChangeEffect} 
//                   onChange={(v: any) => handleUpgradeChange('levelChangeEffect', v)}
//                   options={LEVEL_CHANGE_EFFECT_OPTIONS} 
//                   disabled={!isEditing}
//                 />
//               </div>
//               <div className="grid grid-cols-[140px_1fr] items-center gap-4">
//                 <p className="text-[12px] font-semibold text-[#1C1C1C]">Downgrade Warning</p>
//                 <div className="flex h-[30px] items-center rounded-[5px] bg-[#F4F4F5] px-3 text-[12px] font-medium">
//                   <input 
//                     type="number" 
//                     value={data.upgradeDowngradeRules.downgradeWarningDays}
//                     onChange={(e) => handleUpgradeChange('downgradeWarningDays', Number(e.target.value))}
//                     disabled={!isEditing}
//                     className="flex-1 bg-transparent outline-none disabled:opacity-60"
//                   />
//                   <span className="text-[#6B6B6B]">Days</span>
//                 </div>
//               </div>
//               <div className="grid grid-cols-[140px_1fr] items-center gap-4">
//                 <p className="text-[12px] font-semibold text-[#1C1C1C]">Insufficient Activity</p>
//                 <FigmaSelect 
//                   value={data.upgradeDowngradeRules.insufficientActivityAction} 
//                   onChange={(v: any) => handleUpgradeChange('insufficientActivityAction', v)}
//                   options={INSUFFICIENT_ACTIVITY_OPTIONS} 
//                   disabled={!isEditing}
//                 />
//               </div>

//               <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4">
//                 <div className="flex items-center gap-3">
//                   <OnOffSwitch checked={data.upgradeDowngradeRules.manualOverride} onChange={(v) => handleUpgradeChange('manualOverride', v)} disabled={!isEditing} />
//                   <span className="text-[11px] font-semibold">Manual Override</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <OnOffSwitch checked={data.upgradeDowngradeRules.overrideExpiryRequired} onChange={(v) => handleUpgradeChange('overrideExpiryRequired', v)} disabled={!isEditing} />
//                   <span className="text-[11px] font-semibold">Override expiry required</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <OnOffSwitch checked={data.upgradeDowngradeRules.overrideReasonRequired} onChange={(v) => handleUpgradeChange('overrideReasonRequired', v)} disabled={!isEditing} />
//                   <span className="text-[11px] font-semibold">Override reason required</span>
//                 </div>
//               </div>
//             </div>
//           </section>

//           <section className="rounded-[15px] bg-white p-[20px] shadow-sm">
//             <div className="mb-4 flex items-center justify-between">
//               <h2 className="text-[18px] font-bold text-[#1C1C1C]">Notifications</h2>
//               <button className="rounded-[5px] border border-[#E5E5E5] px-3 py-1 text-[11px] font-semibold text-[#1C1C1C] shadow-sm">
//                 Edit Messages
//               </button>
//             </div>
//             <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] gap-2 text-center text-[11px] font-semibold">
//               <div className="text-left">Type</div>
//               <div>Push</div>
//               <div>In-App</div>
//               <div>Email</div>
//               <div>Whatsapp</div>
//             </div>
//             {(data.notifications ?? []).map((row, i) => (
//               <div key={i} className="mt-3 grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] items-center gap-2 text-center">
//                 <div className="text-left text-[11px] font-semibold text-[#1C1C1C] capitalize">
//                   {row.type.replace('_', ' ')}
//                 </div>
//                 <div className="flex justify-center">
//                   <OnOffSwitch checked={row.push} onChange={(v) => handleNotificationToggle(i, 'push', v)} disabled={!isEditing} />
//                 </div>
//                 <div className="flex justify-center">
//                   <OnOffSwitch checked={row.inApp} onChange={(v) => handleNotificationToggle(i, 'inApp', v)} disabled={!isEditing} />
//                 </div>
//                 <div className="flex justify-center">
//                   <OnOffSwitch checked={row.email} onChange={(v) => handleNotificationToggle(i, 'email', v)} disabled={!isEditing} />
//                 </div>
//                 <div className="flex justify-center">
//                   <OnOffSwitch checked={row.whatsapp} onChange={(v) => handleNotificationToggle(i, 'whatsapp', v)} disabled={!isEditing} />
//                 </div>
//               </div>
//             ))}
//           </section>
//         </div>
//       </div>

//       {/* Bottom Actions */}
//       <div className="flex items-center justify-between mt-2">
//         <label className="flex items-center gap-2 cursor-pointer">
//           <input 
//             type="checkbox" 
//             className="size-4 rounded-[3px] border-[#1C1C1C]" 
//             checked={data.notifyDriverAboutRouteChanges}
//             onChange={(e) => onChange({ notifyDriverAboutRouteChanges: e.target.checked })}
//             disabled={!isEditing}
//           />
//           <span className="text-[12px] font-semibold text-[#1C1C1C]">Notify driver about route changes</span>
//         </label>
        
//         {isEditing && (
//           <div className="flex gap-3">
//             <button className="flex h-[40px] w-[150px] items-center justify-center rounded-[7px] border border-[#E5E5E5] bg-white text-[13px] font-semibold text-[#1C1C1C] hover:bg-[#F9F9F9]">
//               Discard
//             </button>
//             <button className="flex h-[40px] w-[150px] items-center justify-center rounded-[7px] bg-[#1C1C1C] text-[13px] font-semibold text-white hover:bg-[#333333]">
//               Publish Changes
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import { CalendarIcon, Info, ChevronDown } from 'lucide-react';
import { Select as SelectPrimitive, Switch as SwitchPrimitive } from 'radix-ui';
import { cn } from '@/utils/cn';
import { PerformanceRequirementTable, type RequirementData } from './performance-requirement-table';

import {
  REVIEW_FREQUENCY_OPTIONS,
  PERFORMANCE_PERIOD_OPTIONS,
  APPROVAL_METHOD_OPTIONS,
  MIN_ELIGIBLE_RIDES_OPTIONS,
  MIN_RATED_RIDES_OPTIONS,
  NO_SHOW_TREATMENT_OPTIONS,
  THIRD_PARTY_RIDES_OPTIONS,
  INSUFFICIENT_ACTIVITY_OPTIONS,
  LEVEL_CHANGE_EFFECT_OPTIONS,
} from './config/driver-settings.config';
import type {
  DriverLevelsData,
  DriverLevel,
  NotificationSettings,
} from '@/types/driver-settings.types';
import type { LevelMetric } from '@/types/driver-settings.types';


interface Props {
  data: DriverLevelsData;
  onChange: (patch: Partial<DriverLevelsData>) => void;
  isEditing: boolean;
  levels: DriverLevel[];
}

interface SelectOption {
  value: string;
  label: string;
}

interface FigmaSelectProps {
  value: string | number | null | undefined;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  isSmall?: boolean;
  disabled?: boolean;
}

// function FigmaSelect({
//   value,
//   onChange,
//   options,
//   placeholder,
//   className,
//   isSmall,
//   disabled,
// }: FigmaSelectProps) {
//   return (
//     <SelectPrimitive.Root
//       value={value?.toString() || ''}
//       onValueChange={onChange}
//       disabled={disabled}
//     >
//       <SelectPrimitive.Trigger
//         className={cn(
//           'flex h-[30px] w-full items-center justify-between gap-2 rounded-[10px] px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:opacity-100 disabled:cursor-default',
     
//           disabled 
//             ? 'bg-[#E5E5E5] border border-transparent' 
//             : 'bg-white border border-[#1C1C1C]',
//           isSmall ? 'h-[30px]' : 'h-[40px]',
//           className
//         )}
//       >
//         <SelectPrimitive.Value placeholder={placeholder} />
//         {!disabled && (
//           <SelectPrimitive.Icon asChild>
//             <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
//           </SelectPrimitive.Icon>
//         )}
//       </SelectPrimitive.Trigger>
//       <SelectPrimitive.Portal>
//         <SelectPrimitive.Content
//           position="popper"
//           sideOffset={4}
//           className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[7px] border border-[#E5E5E5] bg-white shadow-[0px_8px_30px_rgba(0,0,0,0.12)]"
//         >
//           <SelectPrimitive.Viewport className="p-0">
//             {options.map((opt) => (
//               <SelectPrimitive.Item
//                 key={opt.value}
//                 value={opt.value}
//                 className="flex cursor-pointer items-center px-4 py-2 text-[12px] text-[#1C1C1C] outline-none data-[highlighted]:bg-[#F0F0F0]"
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

// FigmaSelectProps mein ek naya prop add karein:
interface FigmaSelectProps {
  value: string | number | null | undefined;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  isSmall?: boolean;
  disabled?: boolean;
  showCustomInput?: boolean; // 👈 Naya prop
}

function FigmaSelect({
  value,
  onChange,
  options,
  placeholder,
  className,
  isSmall,
  disabled,
  showCustomInput = false, // Default false
}: FigmaSelectProps) {
  // Check karein ki kya selected value "custom" hai
//   const isCustomSelected = value === 'custom' || value === '-1'; // Aapke data ke hisaab se

  return (
    <SelectPrimitive.Root
      value={value?.toString() || ''}
      onValueChange={onChange}
      disabled={disabled}
    >
      <SelectPrimitive.Trigger
        className={cn(
          'flex h-[30px] w-full items-center justify-between gap-2 rounded-[10px] px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:opacity-100 disabled:cursor-default',
          disabled 
            ? 'bg-[#E5E5E5] border border-transparent' 
            : 'bg-white border border-[#1C1C1C]',
          isSmall ? 'h-[30px]' : 'h-[40px]',
          className
        )}
      >
        <SelectPrimitive.Value placeholder={placeholder} />
        {!disabled && (
          <SelectPrimitive.Icon asChild>
            <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
          </SelectPrimitive.Icon>
        )}
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={4}
          className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[7px] border border-[#E5E5E5] bg-white shadow-[0px_8px_30px_rgba(0,0,0,0.12)]"
        >
          <SelectPrimitive.Viewport className="p-0">
            {options.map((opt) => (
              <SelectPrimitive.Item
                key={opt.value}
                value={opt.value}
                className="flex cursor-pointer items-center px-4 py-2 text-[12px] text-[#1C1C1C] outline-none data-[highlighted]:bg-[#F0F0F0]"
              >
                {/* Agar option "Custom" ya "Custom Date" hai, toh input box dikhayein */}
          
{showCustomInput && opt.value === 'custom' ? (
  <div className="flex w-full items-center gap-2">
    <span className="font-medium text-[12px]">{opt.label}</span>
    <input
      type="number"
      placeholder="00"
      className="h-[24px] w-[50px] rounded-[5px] border border-[#E5E5E5] bg-white px-2 text-center text-[12px] outline-none focus:border-[#1C1C1C]"
      
      // 👇 FIX: Radix UI ko input field ke interactions se rokein
      onPointerDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      
      onChange={(e) => {
        onChange(e.target.value); 
      }}
    />
  </div>
) : (
  <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
)}
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}


function OnOffSwitch({ 
  checked, 
  onChange, 
  disabled, 
  isEditing 
}: { 
  checked: boolean; 
  onChange: (v: boolean) => void; 
  disabled?: boolean; 
  isEditing: boolean; 
}) {
  if (!isEditing) {
    return (
      <span className={cn(
        'inline-flex h-[20px] min-w-[40px] items-center justify-center rounded-full px-3 text-[12px] font-medium text-white', 
        checked ? 'bg-[#00A431]' : 'bg-[#D4D4D4]'
      )}>
        {checked ? 'ON' : 'OFF'}
      </span>
    );
  }


  return (
    <SwitchPrimitive.Root 
      checked={checked} 
      onCheckedChange={onChange} 
      disabled={disabled} 
      className="relative h-[22px] w-[40px] rounded-full transition-colors data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4] disabled:cursor-not-allowed disabled:opacity-60"
    >
      <SwitchPrimitive.Thumb className="block size-[18px] rounded-full bg-white shadow-sm transition-transform translate-x-[2px] data-[state=checked]:translate-x-[20px]" />
    </SwitchPrimitive.Root>
  );
}

export function DriverLevelsSection({ data, onChange, isEditing, levels }: Props) {
  const handleCalcChange = <K extends keyof DriverLevelsData['calculationRules']>(
    key: K,
    val: DriverLevelsData['calculationRules'][K]
  ) => {
    const next = { ...data.calculationRules };
    next[key] = val;
    onChange({ calculationRules: next });
  };

  const handleUpgradeChange = <K extends keyof DriverLevelsData['upgradeDowngradeRules']>(
    key: K,
    val: DriverLevelsData['upgradeDowngradeRules'][K]
  ) => {
    const next = { ...data.upgradeDowngradeRules };
    next[key] = val;
    onChange({ upgradeDowngradeRules: next });
  };

  const handleNotificationToggle = (
    index: number,
    field: keyof Omit<NotificationSettings, 'type'>,
    val: boolean
  ) => {
    const newNotifications = [...data.notifications];
    const currentItem = newNotifications[index];

    if (!currentItem) return;

    const updated: NotificationSettings = { ...currentItem };
    updated[field] = val;
    newNotifications[index] = updated;

    onChange({ notifications: newNotifications });
  };

    const handleRequirementsChange = (
    updatedReqs: Array<{ driverLevelId: number; metric: LevelMetric; threshold: number | null }>
  ) => {
    onChange({ requirements: updatedReqs });
  };

  return (
    <div className="flex flex-col gap-5 bg-[#F9F9F9] ">
      <div className="grid grid-cols-[60%_40%] gap-5">
        <section className="rounded-[15px] bg-white p-[20px]">
          <div className="mb-6">
            <h2 className="text-[20px] font-bold text-[#1C1C1C]">Performance Requirement</h2>
            <p className="text-[14px] font-medium text-[#000000]">
              Set the minimum requirement for each driver level
            </p>
          </div>

         <PerformanceRequirementTable 
  levels={levels} 
  requirements={(data.requirements || []) as RequirementData[]} 
  onChange={handleRequirementsChange}
  isEditing={isEditing}
/>

          <div className="mt-4 flex items-center gap-2 rounded-[7px] bg-[#E8F1FF] px-3 py-2">
            <Info className="size-4 text-[#3B82F6]" />
            <p className="text-[12px]  text-[#3B82F6]">
              A Driver must meet every requirement for a level. Not enough data does not cause an automatic downgrade.
            </p>
          </div>
        </section>

        <section className="rounded-[15px] bg-white p-[20px] ">
          <div className="mb-6">
            <h2 className="text-[20px] font-bold text-[#1C1C1C]">Review Schedule</h2>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-[140px_1fr] items-center gap-4">
              <p className="text-[12px] font-semibold text-[#1C1C1C]">Review Frequency</p>
              <FigmaSelect
                value={data.reviewSchedule.reviewFrequency}
                onChange={(v) =>
                  onChange({ reviewSchedule: { ...data.reviewSchedule, reviewFrequency: v } })
                }
                options={REVIEW_FREQUENCY_OPTIONS}
                disabled={!isEditing}
              />
            </div>
            <div className="grid grid-cols-[140px_1fr] items-center gap-4">
              <p className="text-[12px] font-semibold text-[#1C1C1C]">Performance Period</p>
              <FigmaSelect
                value={data.reviewSchedule.performancePeriod}
                onChange={(v) =>
                  onChange({ reviewSchedule: { ...data.reviewSchedule, performancePeriod: v } })
                }
                options={PERFORMANCE_PERIOD_OPTIONS}
                disabled={!isEditing}
              />
            </div>
            <div className="grid grid-cols-[140px_1fr] items-center gap-4">
              <p className="text-[12px] font-semibold text-[#1C1C1C]">Next Review Date</p>
              <div className="relative">
               <input
  type="text"
  value={data.reviewSchedule.nextReviewDate ?? ''}
  readOnly
  disabled={!isEditing}
  className={cn(
    "flex h-[40px] w-full items-center rounded-[10px] px-3 text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:opacity-100",
    !isEditing ? "bg-[#E5E5E5]" : "bg-white border border-[#1C1C1C]"
  )}
/>
                <CalendarIcon className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#6B6B6B]" />
              </div>
            </div>
            <div className="grid grid-cols-[140px_1fr] items-center gap-4">
              <p className="text-[12px] font-semibold text-[#1C1C1C]">Approval</p>
              <FigmaSelect
                value={data.reviewSchedule.approvalMethod}
                onChange={(v) =>
                  onChange({ reviewSchedule: { ...data.reviewSchedule, approvalMethod: v } })
                }
                options={APPROVAL_METHOD_OPTIONS}
                disabled={!isEditing}
              />
            </div>
          </div>
        </section>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <section className="rounded-[15px] bg-white p-[20px] ">
          <div className="mb-6">
            <h2 className="text-[20px] font-bold text-[#1C1C1C]">Calculation rules</h2>
            <p className="text-[14px] font-medium text-[#000000]">
              Define what counts toward each performance metrics.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-5">
            <div className="grid grid-cols-[120px_1fr] items-center gap-2">
              <p className="text-[12px] font-semibold text-[#1C1C1C]">Minimum eligible rides</p>
              <FigmaSelect
                value={data.calculationRules.minimumEligibleRides}
                onChange={(v) => handleCalcChange('minimumEligibleRides', Number(v))}
                options={MIN_ELIGIBLE_RIDES_OPTIONS}
                disabled={!isEditing}
                isSmall={true}
                 showCustomInput={true}
              />
            </div>
            <div className="grid grid-cols-[120px_1fr] items-center gap-2">
              <p className="text-[12px] font-semibold text-[#1C1C1C]">Minimum rated Rides</p>
              <FigmaSelect
                value={data.calculationRules.minimumRatedRides}
                onChange={(v) => handleCalcChange('minimumRatedRides', Number(v))}
                options={MIN_RATED_RIDES_OPTIONS}
                disabled={!isEditing}
                 isSmall={true}
                  showCustomInput={true}
              />
            </div>
            <div className="grid grid-cols-[120px_1fr] items-center gap-2">
              <p className="text-[12px] font-semibold text-[#1C1C1C]">On-time grace period</p>
           <div className={cn(
  "flex h-[30px] items-center rounded-[10px] overflow-hidden transition-colors", 
  !isEditing ? "bg-[#E5E5E5]" : "bg-white border border-[#1C1C1C]"
)}>
  <input
    type="number"
    value={data.calculationRules.onTimeGracePeriodMinutes}
    onChange={(e) => handleCalcChange('onTimeGracePeriodMinutes', Number(e.target.value))}
    disabled={!isEditing}
    className="flex-1 w-full bg-transparent px-3 outline-none disabled:opacity-100"
  />
  <span className={cn(
    "flex h-full items-center justify-center px-3 text-[12px] font-medium text-[#6B6B6B]", 
    !isEditing ? "bg-[#6B6B6B] text-white" : "bg-[#E5E5E5] " // Edit mode mein light gray box aur border
  )}>
    Min
  </span>
</div>
            </div>
            <div className="grid grid-cols-[120px_1fr] items-center gap-2">
              <p className="text-[12px] font-semibold text-[#1C1C1C]">No-show treatment</p>
              <FigmaSelect
                value={data.calculationRules.noShowTreatment}
                onChange={(v) => handleCalcChange('noShowTreatment', v)}
                options={NO_SHOW_TREATMENT_OPTIONS}
                disabled={!isEditing}
                 isSmall={true}
              />
            </div>
            <div className="grid grid-cols-[120px_1fr] items-center gap-2">
              <p className="text-[12px] font-semibold text-[#1C1C1C]">Third-party rides</p>
              <FigmaSelect
                value={data.calculationRules.thirdPartyRides}
                onChange={(v) => handleCalcChange('thirdPartyRides', v)}
                options={THIRD_PARTY_RIDES_OPTIONS}
                disabled={!isEditing}
                 isSmall={true}
              />
            </div>
            <div className="grid grid-cols-[120px_1fr] items-center gap-2">
              <p className="text-[12px] font-semibold text-[#1C1C1C]">Insufficient activity</p>
              <FigmaSelect
                value={data.calculationRules.insufficientActivity}
                onChange={(v) => handleCalcChange('insufficientActivity', v)}
                options={INSUFFICIENT_ACTIVITY_OPTIONS}
                disabled={!isEditing}
                 isSmall={true}
              />
            </div>
          </div>

          <div className="mt-6.5 grid grid-cols-2 gap-x-4 gap-y-5">
            <div className="flex items-center gap-3 py-[3px]">
              <OnOffSwitch
                checked={data.calculationRules.complainAssignedRides}
                onChange={(v) => handleCalcChange('complainAssignedRides', v)}
                disabled={!isEditing}
                  isEditing={isEditing}
              />
              <span className="text-[12px] font-semibold">Complain Assigned rides</span>
            </div>
            <div className="flex items-center gap-3 py-[3px]">
              <OnOffSwitch
                checked={data.calculationRules.excludeSystemError}
                onChange={(v) => handleCalcChange('excludeSystemError', v)}
                disabled={!isEditing}
                  isEditing={isEditing}
              />
              <span className="text-[12px] font-semibold">Exclude System Error</span>
            </div>
            <div className="flex items-center gap-3 py-[3px]">
              <OnOffSwitch
                checked={data.calculationRules.excludeRiderCancellations}
                onChange={(v) => handleCalcChange('excludeRiderCancellations', v)}
                disabled={!isEditing}
                  isEditing={isEditing}
              />
              <span className="text-[12px] font-semibold">Exclude Rider Cancellations</span>
            </div>
            <div className="flex items-center gap-3 py-[3px]">
              <OnOffSwitch
                checked={data.calculationRules.excludeInvalidRequest}
                onChange={(v) => handleCalcChange('excludeInvalidRequest', v)}
                disabled={!isEditing}
                  isEditing={isEditing}
              />
              <span className="text-[12px] font-semibold">Exclude Invalid request</span>
            </div>
            <div className="flex items-center gap-3 py-[3px]">
              <OnOffSwitch
                checked={data.calculationRules.excludeAdminCancellations}
                onChange={(v) => handleCalcChange('excludeAdminCancellations', v)}
                disabled={!isEditing}
                  isEditing={isEditing}
              />
              <span className="text-[12px] font-semibold">Exclude Admin Cancellations</span>
            </div>
            <div className="flex items-center gap-3 py-[3px]">
              <OnOffSwitch
                checked={data.calculationRules.excludeVerifyExternalDelays}
                onChange={(v) => handleCalcChange('excludeVerifyExternalDelays', v)}
                disabled={!isEditing}
                  isEditing={isEditing}
              />
              <span className="text-[12px] font-semibold">Exclude Verify External Delays</span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-[7px] bg-[#E8F1FF] px-3 py-2">
            <Info className="size-4 text-[#3B82F6]" />
            <p className="text-[12px]  text-[#3B82F6]">
              Minimum activity support a fair review. It is not a level-unlock target.
            </p>
          </div>
        </section>

        <div className="flex flex-col gap-5">
          <section className="rounded-[15px] bg-white p-[20px] ">
            <div className="mb-6">
              <h2 className="text-[20px] font-bold text-[#1C1C1C]">Upgrade & Downgrade</h2>
            </div>
            <div className="space-y-[5px]">
              <div className="grid grid-cols-[140px_1fr] items-center gap-4">
                <p className="text-[12px] font-semibold text-[#1C1C1C]">Level change take effect</p>
                <FigmaSelect
                  value={data.upgradeDowngradeRules.levelChangeEffect}
                  onChange={(v) => handleUpgradeChange('levelChangeEffect', v)}
                  options={LEVEL_CHANGE_EFFECT_OPTIONS}
                  disabled={!isEditing}
                 isSmall={true}
                />
              </div>
              <div className="grid grid-cols-[140px_1fr] items-center gap-4">
                <p className="text-[12px] font-semibold text-[#1C1C1C]">Downgrade Warning</p>
             <div className={cn(
  "flex h-[30px] items-center rounded-[10px] overflow-hidden transition-colors", // overflow-hidden add kiya
  !isEditing ? "bg-[#E5E5E5]" : "bg-white border border-[#1C1C1C]"
)}>
  <input
    type="number"
    value={data.upgradeDowngradeRules.downgradeWarningDays ?? ''}
    onChange={(e) =>
      handleUpgradeChange(
        'downgradeWarningDays',
        e.target.value === '' ? null : Number(e.target.value)
      )
    }
    disabled={!isEditing}
    className="flex-1 w-full bg-transparent px-3 outline-none disabled:opacity-100"
  />
  <span className={cn(
    "flex h-full items-center justify-center px-3 text-[12px] font-medium text-[#6B6B6B]", 
   !isEditing ? "bg-[#6B6B6B] text-white" : "bg-[#E5E5E5] "
  )}>
    Days
  </span>
</div>
              </div>
              <div className="grid grid-cols-[140px_1fr] items-center gap-4">
                <p className="text-[12px] font-semibold text-[#1C1C1C]">Insufficient Activity</p>
                <FigmaSelect
                  value={data.upgradeDowngradeRules.insufficientActivityAction}
                  onChange={(v) => handleUpgradeChange('insufficientActivityAction', v)}
                  options={INSUFFICIENT_ACTIVITY_OPTIONS}
                  disabled={!isEditing}
                   isSmall={true}
                />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4">
                <div className="flex items-center gap-3">
                  <OnOffSwitch
                    checked={data.upgradeDowngradeRules.manualOverride}
                    onChange={(v) => handleUpgradeChange('manualOverride', v)}
                    disabled={!isEditing}
                      isEditing={isEditing}
                  />
                  <span className="text-[12px] font-semibold">Manual Override</span>
                </div>
                <div className="flex items-center gap-3">
                  <OnOffSwitch
                    checked={data.upgradeDowngradeRules.overrideExpiryRequired}
                    onChange={(v) => handleUpgradeChange('overrideExpiryRequired', v)}
                    disabled={!isEditing}
                      isEditing={isEditing}
                  />
                  <span className="text-[12px] font-semibold">Override expiry required</span>
                </div>
                <div className="flex items-center gap-3">
                  <OnOffSwitch
                    checked={data.upgradeDowngradeRules.overrideReasonRequired}
                    onChange={(v) => handleUpgradeChange('overrideReasonRequired', v)}
                    disabled={!isEditing}
                      isEditing={isEditing}
                  />
                  <span className="text-[12px] font-semibold">Override reason required</span>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-[15px] bg-white p-[20px] ">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[20px] font-bold text-[#1C1C1C]">Notifications</h2>
              <button className="rounded-[7px] border border-[#6B6B6B] bg-white px-5 py-[5.5px] text-[12px] font-medium text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)]">
                Edit Messages
              </button>
            </div>
            <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] gap-2 text-center text-[14px] font-bold">
              <div className="text-left">Type</div>
              <div>Push</div>
              <div>In-App</div>
              <div>Email</div>
              <div>Whatsapp</div>
            </div>
            {(data.notifications ?? []).map((row, i) => (
              <div
                key={row.type}
                className="mt-3 grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] items-center gap-2 text-center"
              >
                <div className="text-left text-[12px] font-semibold text-[#1C1C1C] capitalize">
                  {row.type.replace('_', ' ')}
                </div>
                <div className="flex justify-center">
                  <OnOffSwitch
                    checked={row.push}
                    onChange={(v) => handleNotificationToggle(i, 'push', v)}
                    disabled={!isEditing}
                      isEditing={isEditing}
                  />
                </div>
                <div className="flex justify-center">
                  <OnOffSwitch
                    checked={row.inApp}
                    onChange={(v) => handleNotificationToggle(i, 'inApp', v)}
                    disabled={!isEditing}
                      isEditing={isEditing}
                  />
                </div>
                <div className="flex justify-center">
                  <OnOffSwitch
                    checked={row.email}
                    onChange={(v) => handleNotificationToggle(i, 'email', v)}
                    disabled={!isEditing}
                      isEditing={isEditing}
                  />
                </div>
                <div className="flex justify-center">
                  <OnOffSwitch
                    checked={row.whatsapp}
                    onChange={(v) => handleNotificationToggle(i, 'whatsapp', v)}
                    disabled={!isEditing}
                      isEditing={isEditing}
                  />
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}