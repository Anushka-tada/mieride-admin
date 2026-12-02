

// import { cn } from '@/utils/cn';
// import { ChevronDown, Info } from 'lucide-react';
// import { Select as SelectPrimitive, Switch as SwitchPrimitive } from 'radix-ui';
// import type { CancellationSettings, DriverCancellationRule, RideAccessHold } from '@/types/cancellation.types';

// import {
//   SYSTEM_ACTION_OPTIONS,
//   DRIVER_OUTCOME_OPTIONS,
//   DRIVER_FEE_OPTIONS,
//   DRIVER_RECORD_OPTIONS,
//   TRACKING_WINDOW_OPTIONS,
//   REPEAT_WITHIN_OPTIONS,
//   FUTURE_REPEAT_OPTIONS,
//   FIRST_HOLD_OPTIONS,
//   SECOND_HOLD_OPTIONS,
// } from './config/cancellation.config';

// interface Props {
//   data: CancellationSettings;
//   onChange: (data: CancellationSettings) => void;
//   isEditing: boolean;
// }

// const fieldClass = (isEditing: boolean) =>
//   cn(
//     'flex h-[30px] w-full items-center justify-between gap-2 rounded-[7px] px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-100',
//     isEditing ? 'border border-[#9c9c9c] bg-white' : 'bg-[#E5E5E5] border border-transparent',
//   );

// function TextSelect({
//   value, onChange, options, disabled, isEditing
// }: {
//   value: string | number;
//   onChange: (v: string) => void;
//   options: readonly { value: string | number; label: string }[];
//   disabled: boolean;
//   isEditing: boolean;
// }) {
//   return (
//     <SelectPrimitive.Root value={value?.toString() || ''} onValueChange={onChange} disabled={disabled}>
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
//                 value={opt.value.toString()}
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

// function Toggle({
//   checked, onChange, disabled, isEditing, title, subtitle
// }: {
//   checked: boolean; onChange: (v: boolean) => void; disabled: boolean; isEditing: boolean; title: string; subtitle: string;
// }) {
//   return (
//     <div className="flex items-start gap-2.5">
//       {isEditing ? (
//         <SwitchPrimitive.Root
//           checked={checked}
//           onCheckedChange={onChange}
//           disabled={disabled}
//           className="relative h-[25px] w-[50px] mt-0.5 shrink-0 rounded-full transition-colors data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4]"
//         >
//           <SwitchPrimitive.Thumb className="block size-[19px] rounded-full bg-white shadow-sm transition-transform translate-x-[2px] data-[state=checked]:translate-x-[24px]" />
//         </SwitchPrimitive.Root>
//       ) : (
//         <span className={cn('inline-flex h-[25px] min-w-[50px] items-center justify-center rounded-[15px] px-2 mt-0.5 shrink-0 text-[14px] font-medium text-white', checked ? 'bg-[#00A431]' : 'bg-[#D4D4D4]')}>
//           {checked ? 'ON' : 'OFF'}
//         </span>
//       )}
//       <div>
//         <p className="text-[14px] font-semibold text-[#1C1C1C] leading-tight">{title}</p>
//         <p className="text-[12px] font-normal text-[#6B6B6B] mt-0.5 leading-tight">{subtitle}</p>
//       </div>
//     </div>
//   );
// }

// export function DriverCancellationsTab({ data, onChange, isEditing }: Props) {
  
//   // 👇 FIX: Safe fallbacks taaki .map() par crash na ho
//   const driverRules = data?.driverRules || [];
//   const accessHold = data?.accessHold || {
//     trackingWindowDays: 7,
//     seriousBeforeHold: 3,
//     firstHoldHours: 168,
//     repeatWithinDays: 90,
//     secondHoldDays: 14,
//     futureRepeat: '30d_plus_review',
//     applyAutomatically: true,
//     notifyDriver: true,
//     cancellationReasonRequired: true,
//     driverNoteRequired: true,
//   };

//   const updateDriverRule = <K extends keyof DriverCancellationRule>(
//     id: string,
//     field: K,
//     value: DriverCancellationRule[K]
//   ) => {
//     onChange({
//       ...data,
//       driverRules: driverRules.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
//     });
//   };

//   const updateHold = <K extends keyof RideAccessHold>(
//     field: K,
//     value: RideAccessHold[K]
//   ) => {
//     onChange({
//       ...data,
//       accessHold: { ...accessHold, [field]: value },
//     });
//   };

//   return (
//     <>
//       {/* Header */}
//       <div className="mb-3">
//         <h1 className="text-[20px] font-bold text-[#1C1C1C]">Driver Cancellations</h1>
//         <p className="text-[14px] font-medium text-[#000000]">
//           Set reassignment action, driver fees, and serious-cancellation tracking.
//         </p>
//       </div>

//       {/* Table */}
//       <div>
//         <div className="grid grid-cols-[1.4fr_1.2fr_1.2fr_0.8fr_1fr_0.8fr] items-center gap-4 bg-[#E5E5E5] px-4 h-[35px] rounded-[10px] mb-2.5">
//           <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Cancellation Stage</span>
//           <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">System Action</span>
//           <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Rider Outcome</span>
//           <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Driver Fee</span>
//           <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Driver Record</span>
//           <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Status</span>
//         </div>

//         <div className="flex flex-col gap-[5px]">
//           {driverRules.map(rule => (
//             <div key={rule.id} className="grid grid-cols-[1.4fr_1.2fr_1.2fr_0.8fr_1fr_0.8fr] items-center gap-4">
//               <span className="text-[12px] font-semibold text-[#1C1C1C] pl-2 border-b border-b-[#E5E5E5] pb-2 mt-0">{rule.stage}</span>
              
//               {isEditing ? (
//                 <>
//                   <TextSelect value={rule.systemAction} onChange={(v) => updateDriverRule(rule.id, 'systemAction', v)} options={SYSTEM_ACTION_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//                   <TextSelect value={rule.riderOutcome} onChange={(v) => updateDriverRule(rule.id, 'riderOutcome', v)} options={DRIVER_OUTCOME_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//                   <TextSelect value={rule.driverFee} onChange={(v) => updateDriverRule(rule.id, 'driverFee', v)} options={DRIVER_FEE_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//                   <TextSelect value={rule.driverRecord} onChange={(v) => updateDriverRule(rule.id, 'driverRecord', v)} options={DRIVER_RECORD_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
                  
//                   <div className="flex items-center justify-center gap-2">
//                     <SwitchPrimitive.Root
//                       checked={rule.status}
//                       onCheckedChange={(v) => updateDriverRule(rule.id, 'status', v)}
//                       className="relative h-[24px] w-[48px] rounded-full transition-colors data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4]"
//                     >
//                       <SwitchPrimitive.Thumb className="block size-[19px] rounded-full bg-white shadow-sm transition-transform translate-x-[2px] data-[state=checked]:translate-x-[24px]" />
//                     </SwitchPrimitive.Root>
//                     <span className="text-[12px] w-[34px] font-medium text-[#1C1C1C]">{rule.status ? 'Active' : 'Off'}</span>
//                   </div>
//                 </>
//               ) : (
//                 <>
//                   <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
//                     {SYSTEM_ACTION_OPTIONS.find(o => o.value === rule.systemAction)?.label || rule.systemAction}
//                   </div>
//                   <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
//                     {DRIVER_OUTCOME_OPTIONS.find(o => o.value === rule.riderOutcome)?.label || rule.riderOutcome}
//                   </div>
//                   <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
//                     {DRIVER_FEE_OPTIONS.find(o => o.value === rule.driverFee)?.label || rule.driverFee}
//                   </div>
//                   <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
//                     {DRIVER_RECORD_OPTIONS.find(o => o.value === rule.driverRecord)?.label || rule.driverRecord}
//                   </div>
//                   <div className="flex justify-center">
//                     <span className={cn('inline-flex h-[25px] min-w-[75px] items-center justify-center rounded-[15px] px-2 text-[14px] font-medium text-white', rule.status ? 'bg-[#00A431]' : 'bg-[#D4D4D4]')}>
//                       {rule.status ? 'Active' : 'Off'}
//                     </span>
//                   </div>
//                 </>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Info Banner */}
//         <div className="mt-2.5 flex items-start gap-2.5 rounded-[10px] bg-[#FFF1CF] py-[11px] px-4 text-[#1C1C1C]">
//           <Info className="size-[18px] shrink-0 text-[#FFB500]" />
//           <p className="text-[12px] font-medium text-[#1C1C1C]">
//             Cancellation payouts compensate drivers for reserved time or travel already started. The amount is added to the driver's earnings after the case is confirmed.
//           </p>
//         </div>
//       </div>

//       {/* Ride Access Hold Section */}
//       <div className="mt-[15px]">
       
//         {/* Main Grid: Left Inputs (3 cols) + Right Summary */}
//         <div className="grid grid-cols-[2.5fr_1fr] gap-6 mt-2 items-end">
          
//           {/* Left Side Inputs (3 Columns) */}
//           <div className="">
          
//            <div className="mb-3">
//           <h2 className="text-[16px] font-bold text-[#1C1C1C]">Ride Access Hold</h2>
//           <p className="text-[12px] font-medium text-[#000000]">Temporarily pause new ride access after repeated serious cancellations.</p>
//         </div>
        
//             <div className="grid grid-cols-3 gap-x-5 gap-y-[15px]">
//             {/* Row 1 */}
//             <div className="flex items-center gap-3">
//               <span className="w-[100px] shrink-0 text-[12px] font-semibold text-[#1C1C1C]">Tracking Window</span>
//               {isEditing ? (
//                 <TextSelect value={accessHold.trackingWindowDays} onChange={(v) => updateHold('trackingWindowDays', Number(v))} options={TRACKING_WINDOW_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//               ) : (
//                 <div className="flex h-[30px] flex-1 items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{accessHold.trackingWindowDays} Days</div>
//               )}
//             </div>

//             <div className="flex items-center gap-3">
//               <span className="w-[120px] shrink-0 text-[12px] font-semibold text-[#1C1C1C] leading-tight">Serious cancellation before hold</span>
//               {isEditing ? (
//                 <input type="number" value={accessHold.seriousBeforeHold} onChange={(e) => updateHold('seriousBeforeHold', Number(e.target.value))} className={fieldClass(isEditing)} />
//               ) : (
//                 <div className="flex h-[30px] flex-1 items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{accessHold.seriousBeforeHold}</div>
//               )}
//             </div>

//             <div className="flex items-center gap-3">
//               <span className="w-[70px] shrink-0 text-[12px] font-semibold text-[#1C1C1C]">First Hold</span>
//               {isEditing ? (
//                 <TextSelect value={accessHold.firstHoldHours} onChange={(v) => updateHold('firstHoldHours', Number(v))} options={FIRST_HOLD_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//               ) : (
//                 <div className="flex h-[30px] flex-1 items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{FIRST_HOLD_OPTIONS.find(o => o.value === accessHold.firstHoldHours.toString())?.label}</div>
//               )}
//             </div>

//             {/* Row 2 */}
//             <div className="flex items-center gap-3">
//               <span className="w-[100px] shrink-0 text-[12px] font-semibold text-[#1C1C1C]">Repeat Within</span>
//               {isEditing ? (
//                 <TextSelect value={accessHold.repeatWithinDays} onChange={(v) => updateHold('repeatWithinDays', Number(v))} options={REPEAT_WITHIN_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//               ) : (
//                 <div className="flex h-[30px] flex-1 items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{accessHold.repeatWithinDays} Days</div>
//               )}
//             </div>

//             <div className="flex items-center gap-3">
//               <span className="w-[120px] shrink-0 text-[12px] font-semibold text-[#1C1C1C]">Second hold</span>
//               {isEditing ? (
//                 <TextSelect value={accessHold.secondHoldDays} onChange={(v) => updateHold('secondHoldDays', Number(v))} options={SECOND_HOLD_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//               ) : (
//                 <div className="flex h-[30px] flex-1 items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{accessHold.secondHoldDays} Days</div>
//               )}
//             </div>

//             <div className="flex items-center gap-3">
//               <span className="w-[70px] shrink-0 text-[12px] font-semibold text-[#1C1C1C]">Future Repeat</span>
//               {isEditing ? (
//                 <TextSelect value={accessHold.futureRepeat} onChange={(v) => updateHold('futureRepeat', v)} options={FUTURE_REPEAT_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//               ) : (
//                 <div className="flex h-[30px] flex-1 items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{FUTURE_REPEAT_OPTIONS.find(o => o.value === accessHold.futureRepeat)?.label}</div>
//               )}
//             </div>
//             </div>

//              <div className="grid grid-cols-[55%_45%] gap-x-2 mt-5">
//               <Toggle checked={accessHold.applyAutomatically} onChange={(v) => updateHold('applyAutomatically', v)} disabled={!isEditing} isEditing={isEditing} title="Apply Automatically" subtitle="Automatically apply ride access hold when threshold is met" />
//           <Toggle checked={accessHold.notifyDriver} onChange={(v) => updateHold('notifyDriver', v)} disabled={!isEditing} isEditing={isEditing} title="Notify Driver" subtitle="Send an in-app notification when a hold is applied." />
//          </div>
//           </div>

//           {/* Right Side Escalation Summary */}
//           <div className="rounded-[10px] border border-[#E5E5E5] bg-white p-[15px] h-fit">
//             <h3 className="text-[16px] font-bold text-[#1C1C1C] mb-2.5">Escalation Summary</h3>
//             <div className="flex flex-col gap-3">
//               <div className="flex items-start gap-2.5">
//                 <span className="flex  size-5 shrink-0 items-center justify-center rounded-full bg-[#E5E5E5] text-[12px]  text-[#1C1C1C]">1</span>
//                 <p className="text-[12px] font-medium text-[#1C1C1C]"><span className="font-semibold">{accessHold.seriousBeforeHold} serious cancellations</span> in {accessHold.trackingWindowDays} days → {FIRST_HOLD_OPTIONS.find(o => o.value === accessHold.firstHoldHours.toString())?.label.toLowerCase()} hold</p>
//               </div>
//               <div className="flex items-start gap-2.5">
//                 <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#E5E5E5] text-[12px]  text-[#1C1C1C]">2</span>
//                 <p className="text-[12px] font-medium text-[#1C1C1C]">Repeat within {accessHold.repeatWithinDays} days → {accessHold.secondHoldDays}-day hold</p>
//               </div>
//               <div className="flex items-start gap-2.5">
//                 <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#E5E5E5] text-[12px]  text-[#1C1C1C]">3</span>
//                 <p className="text-[12px] font-medium text-[#1C1C1C]">Future repeat within {accessHold.repeatWithinDays} days → {FUTURE_REPEAT_OPTIONS.find(o => o.value === accessHold.futureRepeat)?.label.toLowerCase()}</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Warning Note */}
//         <div className="mt-2.5 flex items-start gap-2.5 rounded-[10px] bg-[#FFECEB] py-2.5 px-4 text-[#1C1C1C]">
//           <Info className="size-[18px] shrink-0 text-[#DD4132]" />
//           <p className="text-[12px] font-medium  text-[#1C1C1C]">
//             During a Ride Access Hold, the driver cannot receive Instant Ride offers, Direct Offers, or claim Ride Board rides. Earnings, payout, trip history, and account access remain available.
//           </p>
//         </div>

//         {/* Toggles */}
//         <div className="mt-4 grid grid-cols-3 gap-x-6 gap-y-4">
//           <Toggle checked={accessHold.cancellationReasonRequired} onChange={(v) => updateHold('cancellationReasonRequired', v)} disabled={!isEditing} isEditing={isEditing} title="Cancellation Reason Required" subtitle="Drivers must select a reason when canceling." />
//           <Toggle checked={accessHold.driverNoteRequired} onChange={(v) => updateHold('driverNoteRequired', v)} disabled={!isEditing} isEditing={isEditing} title="Driver Note Required" subtitle="Drivers must add a note when canceling." />
//         </div>
//       </div>
//     </>
//   );
// }

import { cn } from '@/utils/cn';
import { ChevronDown, Info } from 'lucide-react';
import { Select as SelectPrimitive, Switch as SwitchPrimitive } from 'radix-ui';
import type { CancellationSettings, DriverCancellationRule, RideAccessHold } from '@/types/cancellation.types';

import {
  SYSTEM_ACTION_OPTIONS,
  DRIVER_OUTCOME_OPTIONS,
  DRIVER_FEE_OPTIONS,
  DRIVER_RECORD_OPTIONS,
  TRACKING_WINDOW_OPTIONS,
  REPEAT_WITHIN_OPTIONS,
  FUTURE_REPEAT_OPTIONS,
  FIRST_HOLD_OPTIONS,
  SECOND_HOLD_OPTIONS,
} from './config/cancellation.config';

interface Props {
  data: CancellationSettings;
  onChange: (data: CancellationSettings) => void;
  isEditing: boolean;
}

const fieldClass = (isEditing: boolean) =>
  cn(
    'flex h-[30px] w-full items-center justify-between gap-2 rounded-[7px] px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-100',
    isEditing ? 'border border-[#9c9c9c] bg-white' : 'bg-[#E5E5E5] border border-transparent',
  );

// 👇 Yahan FIX kiya gaya hai
function TextSelect({
  value, onChange, options, disabled, isEditing
}: {
  value: string | number;
  onChange: (v: string) => void;
  options: readonly { value: string | number; label: string }[];
  disabled: boolean;
  isEditing: boolean;
}) {
  // Value jo state me hai (label) usko option ki value (API key) me convert karo
  const currentOption = options.find(
    (o) => o.label === value || o.value.toString() === value.toString()
  );
  
  const selectValue = currentOption ? currentOption.value.toString() : value?.toString() || '';

  return (
    <SelectPrimitive.Root value={selectValue} onValueChange={onChange} disabled={disabled}>
      <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
        <SelectPrimitive.Value placeholder="Select">
          {currentOption ? currentOption.label : value}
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
            {options.map((opt) => (
              <SelectPrimitive.Item
                key={opt.value}
                value={opt.value.toString()}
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

function Toggle({
  checked, onChange, disabled, isEditing, title, subtitle
}: {
  checked: boolean; onChange: (v: boolean) => void; disabled: boolean; isEditing: boolean; title: string; subtitle: string;
}) {
  return (
    <div className="flex items-start gap-2.5">
      {isEditing ? (
        <SwitchPrimitive.Root
          checked={checked}
          onCheckedChange={onChange}
          disabled={disabled}
          className="relative h-[25px] w-[50px] mt-0.5 shrink-0 rounded-full transition-colors data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4]"
        >
          <SwitchPrimitive.Thumb className="block size-[19px] rounded-full bg-white shadow-sm transition-transform translate-x-[2px] data-[state=checked]:translate-x-[28px]" />
        </SwitchPrimitive.Root>
      ) : (
        <span className={cn('inline-flex h-[25px] min-w-[50px] items-center justify-center rounded-[15px] px-2 mt-0.5 shrink-0 text-[14px] font-medium text-white', checked ? 'bg-[#00A431]' : 'bg-[#D4D4D4]')}>
          {checked ? 'ON' : 'OFF'}
        </span>
      )}
      <div>
        <p className="text-[14px] font-semibold text-[#1C1C1C] leading-tight">{title}</p>
        <p className="text-[12px] font-normal text-[#6B6B6B] mt-0.5 leading-tight">{subtitle}</p>
      </div>
    </div>
  );
}

export function DriverCancellationsTab({ data, onChange, isEditing }: Props) {
  
  const driverRules = data?.driverRules || [];
  const accessHold = data?.accessHold || {
    trackingWindowDays: 7,
    seriousBeforeHold: 3,
    firstHoldHours: 168,
    repeatWithinDays: 90,
    secondHoldDays: 14,
    futureRepeat: '30d_plus_review',
    applyAutomatically: true,
    notifyDriver: true,
    cancellationReasonRequired: true,
    driverNoteRequired: true,
  };

  const updateDriverRule = <K extends keyof DriverCancellationRule>(
    id: string,
    field: K,
    value: DriverCancellationRule[K]
  ) => {
    onChange({
      ...data,
      driverRules: driverRules.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
    });
  };

  const updateHold = <K extends keyof RideAccessHold>(
    field: K,
    value: RideAccessHold[K]
  ) => {
    onChange({
      ...data,
      accessHold: { ...accessHold, [field]: value },
    });
  };

  return (
    <>
      {/* Header */}
      <div className="mb-3">
        <h1 className="text-[20px] font-bold text-[#1C1C1C]">Driver Cancellations</h1>
        <p className="text-[14px] font-medium text-[#000000]">
          Set reassignment action, driver fees, and serious-cancellation tracking.
        </p>
      </div>

      {/* Table */}
      <div>
        <div className="grid grid-cols-[1.4fr_1.2fr_1.2fr_0.8fr_1fr_0.8fr] items-center gap-4 bg-[#E5E5E5] px-4 h-[35px] rounded-[10px] mb-2.5">
          <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Cancellation Stage</span>
          <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">System Action</span>
          <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Rider Outcome</span>
          <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Driver Fee</span>
          <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Driver Record</span>
          <span className="text-[14px] font-semibold text-[#1C1C1C] text-center">Status</span>
        </div>

        <div className="flex flex-col gap-[5px]">
          {driverRules.map(rule => (
            <div key={rule.id} className="grid grid-cols-[1.4fr_1.2fr_1.2fr_0.8fr_1fr_0.8fr] items-center gap-4">
              <span className="text-[12px] font-semibold text-[#1C1C1C] pl-2 border-b border-b-[#E5E5E5] pb-2 mt-0">{rule.stage}</span>
              
              {isEditing ? (
                <>
                  <TextSelect value={rule.systemAction} onChange={(v) => updateDriverRule(rule.id, 'systemAction', v)} options={SYSTEM_ACTION_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
                  <TextSelect value={rule.riderOutcome} onChange={(v) => updateDriverRule(rule.id, 'riderOutcome', v)} options={DRIVER_OUTCOME_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
                  <TextSelect value={rule.driverFee} onChange={(v) => updateDriverRule(rule.id, 'driverFee', v)} options={DRIVER_FEE_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
                  <TextSelect value={rule.driverRecord} onChange={(v) => updateDriverRule(rule.id, 'driverRecord', v)} options={DRIVER_RECORD_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
                  
                  <div className="flex items-center justify-center gap-2">
                    <SwitchPrimitive.Root
                      checked={rule.status}
                      onCheckedChange={(v) => updateDriverRule(rule.id, 'status', v)}
                      className="relative h-[24px] w-[48px] rounded-full transition-colors data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4]"
                    >
                      <SwitchPrimitive.Thumb className="block size-[19px] rounded-full bg-white shadow-sm transition-transform translate-x-[2px] data-[state=checked]:translate-x-[24px]" />
                    </SwitchPrimitive.Root>
                    <span className="text-[12px] w-[34px] font-medium text-[#1C1C1C]">{rule.status ? 'Active' : 'Off'}</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
                    {rule.systemAction}
                  </div>
                  <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
                    {rule.riderOutcome}
                  </div>
                  <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
                    {rule.driverFee}
                  </div>
                  <div className="flex h-[30px] items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">
                    {rule.driverRecord}
                  </div>
                  <div className="flex justify-center">
                    <span className={cn('inline-flex h-[25px] min-w-[75px] items-center justify-center rounded-[15px] px-2 text-[14px] font-medium text-white', rule.status ? 'bg-[#00A431]' : 'bg-[#D4D4D4]')}>
                      {rule.status ? 'Active' : 'Off'}
                    </span>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Info Banner */}
        <div className="mt-2.5 flex items-start gap-2.5 rounded-[10px] bg-[#FFF1CF] py-[11px] px-4 text-[#1C1C1C]">
          <Info className="size-[18px] shrink-0 text-[#FFB500]" />
          <p className="text-[12px] font-medium text-[#1C1C1C]">
            Cancellation payouts compensate drivers for reserved time or travel already started. The amount is added to the driver's earnings after the case is confirmed.
          </p>
        </div>
      </div>

      {/* Ride Access Hold Section */}
      <div className="mt-[15px]">
        <div className="grid grid-cols-[2.5fr_1fr] gap-6 mt-2 items-end">
          
          <div className="">
            <div className="mb-3">
              <h2 className="text-[16px] font-bold text-[#1C1C1C]">Ride Access Hold</h2>
              <p className="text-[12px] font-medium text-[#000000]">Temporarily pause new ride access after repeated serious cancellations.</p>
            </div>
        
            <div className="grid grid-cols-3 gap-x-5 gap-y-[15px]">
            {/* Row 1 */}
            <div className="flex items-center gap-3">
              <span className="w-[100px] shrink-0 text-[12px] font-semibold text-[#1C1C1C]">Tracking Window</span>
              {isEditing ? (
                <TextSelect value={accessHold.trackingWindowDays} onChange={(v) => updateHold('trackingWindowDays', Number(v))} options={TRACKING_WINDOW_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
              ) : (
                <div className="flex h-[30px] flex-1 items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{accessHold.trackingWindowDays} Days</div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="w-[120px] shrink-0 text-[12px] font-semibold text-[#1C1C1C] leading-tight">Serious cancellation before hold</span>
              {isEditing ? (
                <input type="number" value={accessHold.seriousBeforeHold} onChange={(e) => updateHold('seriousBeforeHold', Number(e.target.value))} className={fieldClass(isEditing)} />
              ) : (
                <div className="flex h-[30px] flex-1 items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{accessHold.seriousBeforeHold}</div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="w-[70px] shrink-0 text-[12px] font-semibold text-[#1C1C1C]">First Hold</span>
              {isEditing ? (
                <TextSelect value={accessHold.firstHoldHours} onChange={(v) => updateHold('firstHoldHours', Number(v))} options={FIRST_HOLD_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
              ) : (
                <div className="flex h-[30px] flex-1 items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{FIRST_HOLD_OPTIONS.find(o => o.value === accessHold.firstHoldHours.toString())?.label}</div>
              )}
            </div>

            {/* Row 2 */}
            <div className="flex items-center gap-3">
              <span className="w-[100px] shrink-0 text-[12px] font-semibold text-[#1C1C1C]">Repeat Within</span>
              {isEditing ? (
                <TextSelect value={accessHold.repeatWithinDays} onChange={(v) => updateHold('repeatWithinDays', Number(v))} options={REPEAT_WITHIN_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
              ) : (
                <div className="flex h-[30px] flex-1 items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{accessHold.repeatWithinDays} Days</div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="w-[120px] shrink-0 text-[12px] font-semibold text-[#1C1C1C]">Second hold</span>
              {isEditing ? (
                <TextSelect value={accessHold.secondHoldDays} onChange={(v) => updateHold('secondHoldDays', Number(v))} options={SECOND_HOLD_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
              ) : (
                <div className="flex h-[30px] flex-1 items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{accessHold.secondHoldDays} Days</div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="w-[70px] shrink-0 text-[12px] font-semibold text-[#1C1C1C]">Future Repeat</span>
              {isEditing ? (
                <TextSelect value={accessHold.futureRepeat} onChange={(v) => updateHold('futureRepeat', v)} options={FUTURE_REPEAT_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
              ) : (
                <div className="flex h-[30px] flex-1 items-center rounded-[7px] bg-[#E5E5E5] px-3 text-[12px] font-medium text-[#1C1C1C]">{FUTURE_REPEAT_OPTIONS.find(o => o.value === accessHold.futureRepeat)?.label}</div>
              )}
            </div>
            </div>

             <div className="grid grid-cols-[55%_45%] gap-x-2 mt-5">
              <Toggle checked={accessHold.applyAutomatically} onChange={(v) => updateHold('applyAutomatically', v)} disabled={!isEditing} isEditing={isEditing} title="Apply Automatically" subtitle="Automatically apply ride access hold when threshold is met" />
          <Toggle checked={accessHold.notifyDriver} onChange={(v) => updateHold('notifyDriver', v)} disabled={!isEditing} isEditing={isEditing} title="Notify Driver" subtitle="Send an in-app notification when a hold is applied." />
         </div>
          </div>

          {/* Right Side Escalation Summary */}
          <div className="rounded-[10px] border border-[#E5E5E5] bg-white p-[15px] h-fit">
            <h3 className="text-[16px] font-bold text-[#1C1C1C] mb-2.5">Escalation Summary</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2.5">
                <span className="flex  size-5 shrink-0 items-center justify-center rounded-full bg-[#E5E5E5] text-[12px]  text-[#1C1C1C]">1</span>
                <p className="text-[12px] font-medium text-[#1C1C1C]"><span className="font-semibold">{accessHold.seriousBeforeHold} serious cancellations</span> in {accessHold.trackingWindowDays} days → {FIRST_HOLD_OPTIONS.find(o => o.value === accessHold.firstHoldHours.toString())?.label.toLowerCase()} hold</p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#E5E5E5] text-[12px]  text-[#1C1C1C]">2</span>
                <p className="text-[12px] font-medium text-[#1C1C1C]">Repeat within {accessHold.repeatWithinDays} days → {accessHold.secondHoldDays}-day hold</p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#E5E5E5] text-[12px]  text-[#1C1C1C]">3</span>
                <p className="text-[12px] font-medium text-[#1C1C1C]">Future repeat within {accessHold.repeatWithinDays} days → {FUTURE_REPEAT_OPTIONS.find(o => o.value === accessHold.futureRepeat)?.label.toLowerCase()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Warning Note */}
        <div className="mt-2.5 flex items-start gap-2.5 rounded-[10px] bg-[#FFECEB] py-2.5 px-4 text-[#1C1C1C]">
          <Info className="size-[18px] shrink-0 text-[#DD4132]" />
          <p className="text-[12px] font-medium  text-[#1C1C1C]">
            During a Ride Access Hold, the driver cannot receive Instant Ride offers, Direct Offers, or claim Ride Board rides. Earnings, payout, trip history, and account access remain available.
          </p>
        </div>

        {/* Toggles */}
        <div className="mt-4 grid grid-cols-3 gap-x-6 gap-y-4">
          <Toggle checked={accessHold.cancellationReasonRequired} onChange={(v) => updateHold('cancellationReasonRequired', v)} disabled={!isEditing} isEditing={isEditing} title="Cancellation Reason Required" subtitle="Drivers must select a reason when canceling." />
          <Toggle checked={accessHold.driverNoteRequired} onChange={(v) => updateHold('driverNoteRequired', v)} disabled={!isEditing} isEditing={isEditing} title="Driver Note Required" subtitle="Drivers must add a note when canceling." />
        </div>
      </div>
    </>
  );
}