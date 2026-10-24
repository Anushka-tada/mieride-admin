// import { ChevronDown } from 'lucide-react';
// import { Select as SelectPrimitive, Switch as SwitchPrimitive } from 'radix-ui';

// import { cn } from '@/utils/cn';
// import type {
//   AssignmentRules,
//   FailedAttemptAction,
//   InstantMethod,
//   ScheduledMethod,
// } from '@/types/driver-settings.types';

// import {
//   AFTER_BOARD_EXPIRY_OPTIONS,
//   CONFIRMATION_LIMIT_OPTIONS,
//   FAILED_ATTEMPT_OPTIONS,
//   INSTANT_METHOD_OPTIONS,
//   KEEP_ON_BOARD_OPTIONS,
//   RECONFIRMATION_OPTIONS,
//   REPOST_INTERVAL_OPTIONS,
//   RESPONSE_TIME_OPTIONS,
//   RETRY_DELAY_OPTIONS,
//   SCHEDULED_METHOD_OPTIONS,
// } from './config/driver-settings.config';

// interface Props {
//   data: AssignmentRules;
//   onChange: (patch: Partial<AssignmentRules>) => void;
//   isEditing: boolean;
// }

// const fieldClass = (isEditing: boolean) =>
//   cn(
//     'flex h-[30px] w-full items-center justify-between gap-2 rounded-[7px] px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-100',
//     isEditing ? 'border border-[#ababab] bg-white' : 'bg-[#E5E5E5]',
//   );

// // Small Reusable Label
// function FieldLabel({ children }: { children: React.ReactNode }) {
//   return (
//     <label className="block text-[14px] font-semibold text-[#1C1C1C]">{children}</label>
//   );
// }

// // Reusable Select for this section
// function CustomSelect({
//   value, onChange, options, disabled, isEditing, placeholder = "Select"
// }: {
//   value: string | number | null;
//   onChange: (v: string) => void;
//   options: readonly { value: string | number; label: string }[];
//   disabled: boolean;
//   isEditing: boolean;
//   placeholder?: string;
// }) {
//   return (
//     <SelectPrimitive.Root value={value?.toString() || ''} onValueChange={onChange} disabled={disabled}>
//       <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
//         <SelectPrimitive.Value placeholder={placeholder} />
//         <SelectPrimitive.Icon asChild>
//           <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
//         </SelectPrimitive.Icon>
//       </SelectPrimitive.Trigger>
//       <SelectPrimitive.Portal>
//         <SelectPrimitive.Content
//           position="popper"
//           sideOffset={4}
//           className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]"
//         >
//           <SelectPrimitive.Viewport className="p-0">
//             {options.map((opt) => (
//               <SelectPrimitive.Item
//                 key={opt.value}
//                 value={opt.value.toString()}
//                 className="flex cursor-pointer items-center px-4 py-2 text-[12px] outline-none data-[highlighted]:bg-[#F0F0F0]"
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

// // Description Select for the top Assignment Method
// function DescriptionSelect({
//   value, onChange, options, disabled, isEditing
// }: {
//   value: string;
//   onChange: (v: string) => void;
//   options: readonly { value: string; label: string; description: string }[];
//   disabled: boolean;
//   isEditing: boolean;
// }) {
//   const selected = options.find((o) => o.value === value);
//   return (
//     <SelectPrimitive.Root value={value || ''} onValueChange={onChange} disabled={disabled}>
//       <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
//         <span className="truncate">
//           {selected ? `${selected.label} — ${selected.description}` : 'Select assignment method'}
//         </span>
//         <SelectPrimitive.Icon asChild>
//           <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
//         </SelectPrimitive.Icon>
//       </SelectPrimitive.Trigger>
//       <SelectPrimitive.Portal>
//         <SelectPrimitive.Content
//           position="popper"
//           sideOffset={4}
//           className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_6px_20px_0px_rgba(0,0,0,0.08)]"
//         >
//           <SelectPrimitive.Viewport className="p-0">
//             {options.map((opt) => (
//               <SelectPrimitive.Item
//                 key={opt.value}
//                 value={opt.value}
//                 className="flex cursor-pointer flex-col gap-0.5 px-4 py-3 text-[12px] outline-none data-[highlighted]:bg-[#F0F0F0]"
//               >
//                 <SelectPrimitive.ItemText>
//                   <span className="font-semibold text-[#1C1C1C]">{opt.label}</span>
//                   <span className="text-[#6B6B6B]"> — {opt.description}</span>
//                 </SelectPrimitive.ItemText>
//               </SelectPrimitive.Item>
//             ))}
//           </SelectPrimitive.Viewport>
//         </SelectPrimitive.Content>
//       </SelectPrimitive.Portal>
//     </SelectPrimitive.Root>
//   );
// }

// // Toggle Switch
// function OnOffSwitch({ checked, onChange, disabled, isEditing }: { checked: boolean; onChange: (v: boolean) => void; disabled?: boolean; isEditing: boolean; }) {
//   if (!isEditing) {
//     return (
//       <span className={cn('inline-flex h-[24px] min-w-[50px] items-center justify-center rounded-full px-3 text-[12px] font-medium text-white', checked ? 'bg-[#00A431]' : 'bg-[#D4D4D4]')}>
//         {checked ? 'ON' : 'OFF'}
//       </span>
//     );
//   }
//   return (
//     <SwitchPrimitive.Root checked={checked} onCheckedChange={onChange} disabled={disabled} className="relative h-[22px] w-[40px] rounded-full transition-colors data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4] disabled:cursor-not-allowed disabled:opacity-60">
//       <SwitchPrimitive.Thumb className="block size-[18px] rounded-full bg-white shadow-sm transition-transform translate-x-[2px] data-[state=checked]:translate-x-[20px]" />
//     </SwitchPrimitive.Root>
//   );
// }


// export function AssignmentRulesSection({ data, onChange, isEditing }: Props) {
//   // Dynamic Options for Reassignment Attempts
//   const reassignmentOptions = [
//     { value: '1', label: '1 attempts' },
//     { value: '2', label: '2 attempts' },
//     { value: '3', label: '3 attempts' },
//     { value: '5', label: '5 attempts' },
//     { value: '-1', label: 'Unlimited Until Expiry' },
//   ];

//   // Dynamic Options for Repost Attempts
//   const repostOptions = [
//     { value: '1', label: '1 attempt' },
//     { value: '2', label: '2 attempts' },
//     { value: '3', label: '3 attempts' },
//     { value: '5', label: '5 attempts' },
//     { value: '-1', label: 'Unlimited Until Expiry' },
//   ];

//   return (
//     <div className="grid grid-cols-2 gap-5">
      
//       {/* LEFT CARD: Instant Ride Rules */}
//       <section className="rounded-[15px] bg-white p-[20px] ">
//         <div className="mb-6">
//           <h2 className="text-[20px] font-bold text-[#1C1C1C]">Instant Ride Rules</h2>
//           <p className="text-[14px] font-medium text-[#000000]">For rides requested for immediate pickup</p>
//         </div>

//         <div className="space-y-4">
//           <div className="grid grid-cols-[140px_1fr] items-center gap-5">
//             <FieldLabel>Assignment Method</FieldLabel>
//             <div>
//               <DescriptionSelect
//                 value={data.instantMethod}
//                 onChange={(v) => onChange({ instantMethod: v as InstantMethod })}
//                 options={INSTANT_METHOD_OPTIONS}
//                 disabled={!isEditing}
//                 isEditing={isEditing}
//               />
//               <p className="mt-1 text-[10px] font-medium text-[#6B6B6B]">Send the ride to the best matches driver</p>
//             </div>
//           </div>
//         </div>

//         <hr className="my-5 border-[#E5E5E5]" />

//         <div className="mb-4">
//           <h3 className="text-[14px] font-bold text-[#1C1C1C]">Direct Offer Rules</h3>
//         </div>

//         <div className="space-y-5">
//           <div className="grid grid-cols-2 gap-5">
            
//             {/* Left Column */}
//             <div className="space-y-4">
//               <div className="grid grid-cols-[140px_1fr] items-center gap-3">
//                 <p className='block text-[12px] font-semibold text-[#1C1C1C]'>Offer Response Time</p>
//                 <CustomSelect value={data.offerResponseSeconds} onChange={(v) => onChange({ offerResponseSeconds: Number(v) })} options={RESPONSE_TIME_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//               </div>
//               <div className="grid grid-cols-[140px_1fr] items-center gap-3">
//                 <p className='block text-[12px] font-semibold text-[#1C1C1C]'>Reassignment Attempts</p>
//                 <CustomSelect value={data.reassignmentAttempts} onChange={(v) => onChange({ reassignmentAttempts: Number(v) })} options={reassignmentOptions} disabled={!isEditing} isEditing={isEditing} />
//               </div>
//               <div className="grid grid-cols-[140px_1fr] items-center gap-3">
//                 <p className='block text-[12px] font-semibold text-[#1C1C1C]'>After Failed Attempts</p>
//                 <CustomSelect value={data.afterFailedAttempts} onChange={(v) => onChange({ afterFailedAttempts: v as FailedAttemptAction })} options={FAILED_ATTEMPT_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//               </div>
//             </div>

//             {/* Right Column */}
//             <div className="space-y-4">
//               <div className="grid grid-cols-[120px_1fr] items-center gap-3">
//                 <p className='block text-[12px] font-semibold text-[#1C1C1C]  h-[30px] flex items-center'>Auto-Reassign</p>
//                 <div className="flex items-center">
//                   <OnOffSwitch checked={data.autoReassign} onChange={(v) => onChange({ autoReassign: v })} disabled={!isEditing} isEditing={isEditing} />
//                 </div>
//               </div>
//               <div className="grid grid-cols-[120px_1fr] items-center gap-3">
//                 <p className='block text-[12px] font-semibold text-[#1C1C1C]  h-[30px] flex items-center'>Availability Required</p>
//                 <div className="flex items-center">
//                   <OnOffSwitch checked={data.availabilityRequired} onChange={(v) => onChange({ availabilityRequired: v })} disabled={!isEditing} isEditing={isEditing} />
//                 </div>
//               </div>
//               <div className="grid grid-cols-[120px_1fr] items-center gap-3">
//                 <p className='block text-[12px] font-semibold text-[#1C1C1C] h-[30px] flex items-center'>Retry Delay</p>
//                 <CustomSelect value={data.retryDelaySeconds} onChange={(v) => onChange({ retryDelaySeconds: Number(v) })} options={RETRY_DELAY_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>


//       {/* RIGHT CARD: Scheduled Ride Rules */}
//       <section className="rounded-[15px] bg-white p-[20px] ">
//         <div className="mb-6">
//           <h2 className="text-[20px] font-bold text-[#1C1C1C]">Scheduled Ride Rules</h2>
//           <p className="text-[14px] font-medium text-[#000000]">For rides booked in advance.</p>
//         </div>

//         <div className="space-y-4">
//           <div className="grid grid-cols-[140px_1fr] items-center gap-3">
//             <FieldLabel>Assignment Method</FieldLabel>
//             <div>
//               <DescriptionSelect
//                 value={data.scheduledMethod}
//                 onChange={(v) => onChange({ scheduledMethod: v as ScheduledMethod })}
//                 options={SCHEDULED_METHOD_OPTIONS}
//                 disabled={!isEditing}
//                 isEditing={isEditing}
//               />
//               <p className="mt-1 text-[10px] text-[#6B6B6B]">Let eligible drivers claim the ride</p>
//             </div>
//           </div>
//         </div>

//         <hr className="my-5 border-[#E5E5E5]" />

//         <div className="mb-4">
//           <h3 className="text-[14px] font-bold text-[#1C1C1C]">Ride Board Rules</h3>
//         </div>

//         <div className="space-y-5">
//           <div className="grid grid-cols-2 gap-6">
            
//             {/* Left Column */}
//             <div className="space-y-4">
//               <div className="grid grid-cols-[130px_1fr] items-center gap-3">
//                 <p className='block text-[12px] font-semibold text-[#1C1C1C]'>Keep on Ride Board</p>
//                 <CustomSelect value={data.keepOnRideBoardMinutes} onChange={(v) => onChange({ keepOnRideBoardMinutes: v === 'claimed' || v === 'custom' ? null : Number(v) })} options={KEEP_ON_BOARD_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//               </div>
//               <div className="grid grid-cols-[130px_1fr] items-center gap-3">
//                 <p className='block text-[12px] font-semibold text-[#1C1C1C]'>Repost Attempts</p>
//                 <CustomSelect value={data.repostAttempts} onChange={(v) => onChange({ repostAttempts: Number(v) })} options={repostOptions} disabled={!isEditing} isEditing={isEditing} />
//               </div>
//               <div className="grid grid-cols-[130px_1fr] items-center gap-3">
//                 <p className='block text-[12px] font-semibold text-[#1C1C1C]'>After Board Expiry</p>
//                 <CustomSelect value={data.afterBoardExpiry} onChange={(v) => onChange({ afterBoardExpiry: v })} options={AFTER_BOARD_EXPIRY_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//               </div>
//             </div>

//             {/* Right Column */}
//             <div className="space-y-4">
//               <div className="grid grid-cols-[130px_1fr] items-center gap-3">
//                 <p className='block text-[12px] font-semibold text-[#1C1C1C] h-[30px] flex items-center'>Auto-Repost</p>
//                 <div className="flex items-center">
//                   <OnOffSwitch checked={data.autoRepost} onChange={(v) => onChange({ autoRepost: v })} disabled={!isEditing} isEditing={isEditing} />
//                 </div>
//               </div>
//               <div className="grid grid-cols-[130px_1fr] items-center gap-3">
//                 <p className='block text-[12px] font-semibold text-[#1C1C1C] h-[30px] flex items-center'>Availability Required</p>
//                 <div className="flex items-center">
//                   <OnOffSwitch checked={data.availabilityRequired} onChange={(v) => onChange({ availabilityRequired: v })} disabled={!isEditing} isEditing={isEditing} />
//                 </div>
//               </div>
//               <div className="grid grid-cols-[130px_1fr] items-center gap-3">
//                 <p className='block text-[12px] font-semibold text-[#1C1C1C] h-[30px] flex items-center'>Repost Interval</p>
//                 <CustomSelect value={data.repostIntervalMinutes} onChange={(v) => onChange({ repostIntervalMinutes: Number(v) })} options={REPOST_INTERVAL_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//               </div>
//             </div>

//           </div>
//         </div>

//         <hr className="my-6 border-[#E5E5E5]" />

//         <div className="mb-4">
//           <h3 className="text-[14px] font-bold text-[#1C1C1C]">Pre-Pickup Reconfirmation</h3>
//         </div>

//         <div className="grid grid-cols-2 gap-6">
//           <div className="grid grid-cols-[130px_1fr] items-center gap-3">
//             <p className='block text-[12px] font-semibold text-[#1C1C1C]'>Ride Reconfirmation</p>
//             <CustomSelect value={data.reconfirmationMinutes === null ? 'not_required' : data.reconfirmationMinutes} onChange={(v) => onChange({ reconfirmationMinutes: v === 'not_required' ? null : Number(v) })} options={RECONFIRMATION_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//           </div>
//           <div className="grid grid-cols-[150px_1fr] items-center gap-3">
//             <p className='block text-[12px] font-semibold text-[#1C1C1C]'>Reconfirmation Time Limit</p>
//             <CustomSelect value={data.confirmationLimitMinutes} onChange={(v) => onChange({ confirmationLimitMinutes: Number(v) })} options={CONFIRMATION_LIMIT_OPTIONS} disabled={!isEditing} isEditing={isEditing} />
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// }
import { ChevronDown } from 'lucide-react';
import { Select as SelectPrimitive, Switch as SwitchPrimitive } from 'radix-ui';

import { cn } from '@/utils/cn';
import type {
  AssignmentRules,
  FailedAttemptAction,
  InstantMethod,
  ScheduledMethod,
} from '@/types/driver-settings.types';

import {
  AFTER_BOARD_EXPIRY_OPTIONS,
  CONFIRMATION_LIMIT_OPTIONS,
  FAILED_ATTEMPT_OPTIONS,
  INSTANT_METHOD_OPTIONS,
  KEEP_ON_BOARD_OPTIONS,
  RECONFIRMATION_OPTIONS,
  REPOST_INTERVAL_OPTIONS,
  RESPONSE_TIME_OPTIONS,
  RETRY_DELAY_OPTIONS,
  SCHEDULED_METHOD_OPTIONS,
} from './config/driver-settings.config';

interface Props {
  data: AssignmentRules;
  onChange: (patch: Partial<AssignmentRules>) => void;
  isEditing: boolean;
}

const fieldClass = (isEditing: boolean) =>
  cn(
    'flex h-[30px] w-full items-center justify-between gap-2 rounded-[7px] px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-100',
    isEditing ? 'border border-[#ababab] bg-white' : 'bg-[#E5E5E5]',
  );

// Small Reusable Label
function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-[14px] font-semibold text-[#1C1C1C]">{children}</label>
  );
}

// Reusable Select for this section
function CustomSelect({
  value, onChange, options, disabled, isEditing, placeholder = "Select"
}: {
  value: string | number | null;
  onChange: (v: string) => void;
  options: readonly { value: string | number; label: string }[];
  disabled: boolean;
  isEditing: boolean;
  placeholder?: string;
}) {
  return (
    <SelectPrimitive.Root value={value?.toString() || ''} onValueChange={onChange} disabled={disabled}>
      <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
        <SelectPrimitive.Value placeholder={placeholder} />
        <SelectPrimitive.Icon asChild>
          <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={4}
          // Figma ke according rounded, white bg, shadow
          className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[7px] border border-[#E5E5E5] bg-white shadow-[0px_8px_30px_rgba(0,0,0,0.12)]"
        >
          <SelectPrimitive.Viewport className="p-0">
            {options.map((opt) => (
              <SelectPrimitive.Item
                key={opt.value}
                value={opt.value.toString()}
                className="flex cursor-pointer items-center px-4 py-2 text-[12px] text-[#1C1C1C] outline-none data-[highlighted]:bg-[#F0F0F0]"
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

// Description Select for the top Assignment Method
function DescriptionSelect({
  value, onChange, options, disabled, isEditing
}: {
  value: string;
  onChange: (v: string) => void;
  options: readonly { value: string; label: string; description: string }[];
  disabled: boolean;
  isEditing: boolean;
}) {
  const selected = options.find((o) => o.value === value);
  return (
    <SelectPrimitive.Root value={value || ''} onValueChange={onChange} disabled={disabled}>
      <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
        <span className="truncate">
          {selected ? `${selected.label} — ${selected.description}` : 'Select assignment method'}
        </span>
        <SelectPrimitive.Icon asChild>
          <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={4}
          // Figma ke according rounded, white bg, shadow
          className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_8px_30px_rgba(0,0,0,0.12)]"
        >
          <SelectPrimitive.Viewport className="p-0">
            {options.map((opt) => (
              <SelectPrimitive.Item
                key={opt.value}
                value={opt.value}
                className="flex cursor-pointer flex-col gap-0.5 px-4 py-2 text-[12px] text-[#1C1C1C] outline-none data-[highlighted]:bg-[#F0F0F0]"
              >
                <SelectPrimitive.ItemText>
                  {/* Figma jaisa inline label aur description */}
                  <span className="font-medium text-[12px] text-[#1C1C1C]">{opt.label}</span>
                  <span className="text-[#1C1C1C] font-medium text-[12px]"> — {opt.description}</span>
                </SelectPrimitive.ItemText>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}

// Toggle Switch
function OnOffSwitch({ checked, onChange, disabled, isEditing }: { checked: boolean; onChange: (v: boolean) => void; disabled?: boolean; isEditing: boolean; }) {
  if (!isEditing) {
    return (
      <span className={cn('inline-flex h-[24px] min-w-[50px] items-center justify-center rounded-full px-3 text-[12px] font-medium text-white', checked ? 'bg-[#00A431]' : 'bg-[#D4D4D4]')}>
        {checked ? 'ON' : 'OFF'}
      </span>
    );
  }
  return (
    <SwitchPrimitive.Root checked={checked} onCheckedChange={onChange} disabled={disabled} className="relative h-[22px] w-[40px] rounded-full transition-colors data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4] disabled:cursor-not-allowed disabled:opacity-60">
      <SwitchPrimitive.Thumb className="block size-[18px] rounded-full bg-white shadow-sm transition-transform translate-x-[2px] data-[state=checked]:translate-x-[20px]" />
    </SwitchPrimitive.Root>
  );
}

export function AssignmentRulesSection({ data, onChange, isEditing }: Props) {
  // Dynamic Options for Reassignment Attempts
  const reassignmentOptions = [
    { value: '1', label: '1 attempts' },
    { value: '2', label: '2 attempts' },
    { value: '3', label: '3 attempts' },
    { value: '5', label: '5 attempts' },
    { value: '-1', label: 'Unlimited Until Expiry' },
  ];

  // Dynamic Options for Repost Attempts
  const repostOptions = [
    { value: '1', label: '1 attempt' },
    { value: '2', label: '2 attempts' },
    { value: '3', label: '3 attempts' },
    { value: '5', label: '5 attempts' },
    { value: '-1', label: 'Unlimited Until Expiry' },
  ];

  return (
    <div className="grid grid-cols-2 gap-5">
      
      {/* LEFT CARD: Instant Ride Rules */}
      <section className="rounded-[15px] bg-white p-[20px] ">
        <div className="mb-6">
          <h2 className="text-[20px] font-bold text-[#1C1C1C]">Instant Ride Rules</h2>
          <p className="text-[14px] font-medium text-[#000000]">For rides requested for immediate pickup</p>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-[140px_1fr] items-center gap-5">
            <FieldLabel>Assignment Method</FieldLabel>
            <div>
              <DescriptionSelect
                value={data.instantMethod}
                onChange={(v) => onChange({ instantMethod: v as InstantMethod })}
                options={INSTANT_METHOD_OPTIONS}
                disabled={!isEditing}
                isEditing={isEditing}
              />
              <p className="mt-1 text-[10px] font-medium text-[#6B6B6B]">Send the ride to the best matches driver</p>
            </div>
          </div>
        </div>

        <hr className="my-5 border-[#E5E5E5]" />

        <div className="mb-4">
          <h3 className="text-[16px] font-bold text-[#1C1C1C]">Direct Offer Rules</h3>
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-[55%_45%] gap-5">
            
            {/* Left Column */}
            <div className="space-y-4">
              <div className="grid grid-cols-[140px_1fr] items-center gap-3">
                <p className='block text-[12px] font-semibold text-[#1C1C1C]'>Offer Response Time</p>
                <CustomSelect value={data.offerResponseSeconds} onChange={(v) => onChange({ offerResponseSeconds: Number(v) })} options={RESPONSE_TIME_OPTIONS} disabled={!isEditing} isEditing={isEditing} placeholder="Select time" />
              </div>
              <div className="grid grid-cols-[140px_1fr] items-center gap-3">
                <p className='block text-[12px] font-semibold text-[#1C1C1C]'>Reassignment Attempts</p>
                <CustomSelect value={data.reassignmentAttempts} onChange={(v) => onChange({ reassignmentAttempts: Number(v) })} options={reassignmentOptions} disabled={!isEditing} isEditing={isEditing} placeholder="Select attempts" />
              </div>
              <div className="grid grid-cols-[140px_1fr] items-center gap-3">
                <p className='block text-[12px] font-semibold text-[#1C1C1C]'>After Failed Attempts</p>
                <CustomSelect value={data.afterFailedAttempts} onChange={(v) => onChange({ afterFailedAttempts: v as FailedAttemptAction })} options={FAILED_ATTEMPT_OPTIONS} disabled={!isEditing} isEditing={isEditing} placeholder="Select next action" />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div className="grid grid-cols-[120px_1fr] items-center gap-2">
                <p className='block text-[12px] font-semibold text-[#1C1C1C]  h-[30px] flex items-center'>Auto-Reassign</p>
                <div className="flex items-center">
                  <OnOffSwitch checked={data.autoReassign} onChange={(v) => onChange({ autoReassign: v })} disabled={!isEditing} isEditing={isEditing} />
                </div>
              </div>
              <div className="grid grid-cols-[120px_1fr] items-center gap-2">
                <p className='block text-[12px] font-semibold text-[#1C1C1C]  h-[30px] flex items-center'>Availability Required</p>
                <div className="flex items-center">
             <OnOffSwitch 
  checked={data.instantAvailabilityRequired} 
  onChange={(v) => onChange({ instantAvailabilityRequired: v })}
  disabled={!isEditing} 
  isEditing={isEditing} 
/>
</div>
              </div>
              <div className="grid grid-cols-[100px_130px] items-center gap-0">
                <p className='block text-[12px] font-semibold text-[#1C1C1C] h-[30px] flex items-center'>Retry Delay</p>
                <CustomSelect value={data.retryDelaySeconds} onChange={(v) => onChange({ retryDelaySeconds: Number(v) })} options={RETRY_DELAY_OPTIONS} disabled={!isEditing} isEditing={isEditing} placeholder="Select time" />
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* RIGHT CARD: Scheduled Ride Rules */}
      <section className="rounded-[15px] bg-white p-[20px] ">
        <div className="mb-6">
          <h2 className="text-[20px] font-bold text-[#1C1C1C]">Scheduled Ride Rules</h2>
          <p className="text-[14px] font-medium text-[#000000]">For rides booked in advance.</p>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-[140px_1fr] items-center gap-3">
            <FieldLabel>Assignment Method</FieldLabel>
            <div>
              <DescriptionSelect
                value={data.scheduledMethod}
                onChange={(v) => onChange({ scheduledMethod: v as ScheduledMethod })}
                options={SCHEDULED_METHOD_OPTIONS}
                disabled={!isEditing}
                isEditing={isEditing}
              />
              <p className="mt-1 text-[10px] text-[#6B6B6B]">Let eligible drivers claim the ride</p>
            </div>
          </div>
        </div>

        <hr className="my-5 border-[#E5E5E5]" />

        <div className="mb-4">
          <h3 className="text-[14px] font-bold text-[#1C1C1C]">Ride Board Rules</h3>
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-[55%_45%] gap-5">
            
            {/* Left Column */}
            <div className="space-y-4">
              <div className="grid grid-cols-[130px_1fr] items-center gap-2">
                <p className='block text-[12px] font-semibold text-[#1C1C1C]'>Keep on Ride Board</p>
                <CustomSelect value={data.keepOnRideBoardMinutes} onChange={(v) => onChange({ keepOnRideBoardMinutes: v === 'claimed' || v === 'custom' ? null : Number(v) })} options={KEEP_ON_BOARD_OPTIONS} disabled={!isEditing} isEditing={isEditing} placeholder="Select Ride Board" />
              </div>
              <div className="grid grid-cols-[130px_1fr] items-center gap-2">
                <p className='block text-[12px] font-semibold text-[#1C1C1C]'>Repost Attempts</p>
                <CustomSelect value={data.repostAttempts} onChange={(v) => onChange({ repostAttempts: Number(v) })} options={repostOptions} disabled={!isEditing} isEditing={isEditing} placeholder="Select Attempts" />
              </div>
              <div className="grid grid-cols-[130px_1fr] items-center gap-2">
                <p className='block text-[12px] font-semibold text-[#1C1C1C]'>After Board Expiry</p>
                <CustomSelect value={data.afterBoardExpiry} onChange={(v) => onChange({ afterBoardExpiry: v })} options={AFTER_BOARD_EXPIRY_OPTIONS} disabled={!isEditing} isEditing={isEditing} placeholder="Select Board Expiry" />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div className="grid grid-cols-[130px_1fr] items-center gap-3">
                <p className='block text-[12px] font-semibold text-[#1C1C1C] h-[30px] flex items-center'>Auto-Repost</p>
                <div className="flex items-center">
                  <OnOffSwitch checked={data.autoRepost} onChange={(v) => onChange({ autoRepost: v })} disabled={!isEditing} isEditing={isEditing} />
                </div>
              </div>
              <div className="grid grid-cols-[130px_1fr] items-center gap-3">
                <p className='block text-[12px] font-semibold text-[#1C1C1C] h-[30px] flex items-center'>Availability Required</p>
                <div className="flex items-center">
                 <OnOffSwitch 
  checked={data.scheduledAvailabilityRequired} 
  onChange={(v) => onChange({ scheduledAvailabilityRequired: v })} 
  disabled={!isEditing} 
  isEditing={isEditing} 
/>  </div>
              </div>
              <div className="grid grid-cols-[130px_1fr] items-center gap-3">
                <p className='block text-[12px] font-semibold text-[#1C1C1C] h-[30px] flex items-center'>Repost Interval</p>
                <CustomSelect value={data.repostIntervalMinutes} onChange={(v) => onChange({ repostIntervalMinutes: Number(v) })} options={REPOST_INTERVAL_OPTIONS} disabled={!isEditing} isEditing={isEditing} placeholder="Select time" />
              </div>
            </div>

          </div>
        </div>

        <hr className="my-6 border-[#E5E5E5]" />

        <div className="mb-4">
          <h3 className="text-[14px] font-bold text-[#1C1C1C]">Pre-Pickup Reconfirmation</h3>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <div className="grid grid-cols-[120px_1fr] items-center gap-2">
            <p className='block text-[12px] font-semibold text-[#1C1C1C]'>Ride Reconfirmation</p>
            <CustomSelect value={data.reconfirmationMinutes === null ? 'not_required' : data.reconfirmationMinutes} onChange={(v) => onChange({ reconfirmationMinutes: v === 'not_required' ? null : Number(v) })} options={RECONFIRMATION_OPTIONS} disabled={!isEditing} isEditing={isEditing} placeholder="Select reconfirmation time" />
          </div>
          <div className="grid grid-cols-[150px_1fr] items-center gap-3">
            <p className='block text-[12px] font-semibold text-[#1C1C1C]'>Reconfirmation Time Limit</p>
            <CustomSelect value={data.confirmationLimitMinutes} onChange={(v) => onChange({ confirmationLimitMinutes: Number(v) })} options={CONFIRMATION_LIMIT_OPTIONS} disabled={!isEditing} isEditing={isEditing} placeholder="Select time limit" />
          </div>
        </div>
      </section>

    </div>
  );
}