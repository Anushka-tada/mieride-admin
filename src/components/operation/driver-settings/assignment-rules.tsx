// // src/components/operation/driver-settings/assignment-rules.tsx
// import { ChevronDown } from 'lucide-react';
// import { Select as SelectPrimitive, Switch as SwitchPrimitive } from 'radix-ui';

// import { cn } from '@/utils/cn';
// import type {
//   AssignmentMethod,
//   AssignmentRules,
//   ConfirmationLimit,
//   FailedAttemptAction,
//   ReconfirmationTime,
//   ResponseTime,
// } from '@/types/driver-settings.types';

// import {
//   CONFIRMATION_LIMIT_OPTIONS,
//   FAILED_ATTEMPT_OPTIONS,
//   INSTANT_RIDE_OPTIONS,
//   RECONFIRMATION_OPTIONS,
//   RESPONSE_TIME_OPTIONS,
//   SCHEDULED_RIDE_OPTIONS,
// } from './config/driver-settings.config';

// interface Props {
//   data: AssignmentRules;
//   onChange: (patch: Partial<AssignmentRules>) => void;
//   isEditing: boolean;
// }

// const fieldClass = (isEditing: boolean) =>
//   cn(
//     'flex h-[40px] w-full items-center justify-between gap-2 rounded-[7px] px-3 text-left text-[14px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-100',
//     isEditing ? 'border border-[#ababab] bg-white' : 'bg-[#E5E5E5]',
//   );

// const inputClass = (isEditing: boolean) =>
//   cn(
//     'h-[40px] w-full rounded-[7px] px-3 text-[14px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:opacity-100',
//     isEditing ? 'border border-[#ababab] bg-white' : 'bg-[#E5E5E5]',
//   );

// function FieldLabel({ children }: { children: React.ReactNode }) {
//   return (
//     <label className="block text-[14px] font-semibold text-[#1C1C1C]">{children}</label>
//   );
// }

// function DescriptionSelect({
//   value,
//   onChange,
//   options,
//   placeholder,
//   disabled,
//   isEditing,
// }: {
//   value: string;
//   onChange: (v: string) => void;
//   options: readonly { value: string; label: string; description: string }[];
//   placeholder: string;
//   disabled: boolean;
//   isEditing: boolean;
// }) {
//   const selected = options.find((o) => o.value === value);

//   return (
//     <SelectPrimitive.Root value={value} onValueChange={onChange} disabled={disabled}>
//       <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
//         <span className="truncate">
//           {selected ? (
//             <>
//               <span className="text-[14px] font-medium text-[#1C1C1C]">{selected.label}</span>
//               <span className="text-[14px] font-medium text-[#1C1C1C]">
//                 {' '}
//                 — {selected.description}
//               </span>
//             </>
//           ) : (
//             <span className="text-[#6B6B6B]">{placeholder}</span>
//           )}
//         </span>
//         <SelectPrimitive.Icon asChild>
//           <ChevronDown className="size-3.5 shrink-0 text-[#1C1C1C]" />
//         </SelectPrimitive.Icon>
//       </SelectPrimitive.Trigger>

//       <SelectPrimitive.Portal>
//         <SelectPrimitive.Content
//           position="popper"
//           sideOffset={4}
//           className={cn(
//             'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px]',
//             'border border-[#E5E5E5] bg-white shadow-[0px_6px_20px_0px_rgba(0,0,0,0.08)]',
//           )}
//         >
//           <SelectPrimitive.Viewport className="p-0">
//             {options.map((opt) => (
//               <SelectPrimitive.Item
//                 key={opt.value}
//                 value={opt.value}
//                 className={cn(
//                   'flex cursor-pointer flex-col gap-0.5 px-4 py-3 text-[12px] outline-none',
//                   'data-[highlighted]:bg-[#F0F0F0]',
//                 )}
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

// function OnOffSwitch({
//   checked,
//   onChange,
//   disabled,
//   isEditing,
// }: {
//   checked: boolean;
//   onChange: (v: boolean) => void;
//   disabled?: boolean;
//   isEditing: boolean;
// }) {
//   if (!isEditing) {
//     return (
//       <span
//         className={cn(
//           'inline-flex h-[24px] min-w-[50px] items-center justify-center rounded-full px-3 text-[12px] font-medium text-white',
//           checked ? 'bg-[#00A431]' : 'bg-[#D4D4D4]',
//         )}
//       >
//         {checked ? 'ON' : 'OFF'}
//       </span>
//     );
//   }

//   return (
//     <SwitchPrimitive.Root
//       checked={checked}
//       onCheckedChange={onChange}
//       disabled={disabled}
//       className={cn(
//         'relative h-[20px] w-[36px] rounded-full transition-colors',
//         'data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4]',
//         'disabled:cursor-not-allowed disabled:opacity-60',
//       )}
//     >
//       <SwitchPrimitive.Thumb
//         className={cn(
//           'block size-[16px] rounded-full bg-white shadow-sm transition-transform',
//           'translate-x-[2px] data-[state=checked]:translate-x-[18px]',
//         )}
//       />
//     </SwitchPrimitive.Root>
//   );
// }

// export function AssignmentRulesSection({ data, onChange, isEditing }: Props) {
//   return (
//     <section className="mt-[30px]">
//       <div>
//         <h2 className="text-[20px] font-bold text-[#1C1C1C]">Assignment Rules</h2>
//         <p className="text-[14px] font-medium text-[#000000]">
//           Manage ride offers, confirmations, and reassignments.
//         </p>
//       </div>

//       <div className="mt-5 grid grid-cols-[1.6fr_1fr_1fr] items-end gap-5">
//         <div className="space-y-4">
//           <div className="grid grid-cols-[130px_1fr] items-center gap-4">
//             <span className="text-[14px] font-semibold text-[#1C1C1C]">Instant Rides</span>
//             <DescriptionSelect
//               value={data.instantRides}
//               onChange={(v) => onChange({ instantRides: v as AssignmentMethod })}
//               options={INSTANT_RIDE_OPTIONS}
//               placeholder="Select assignment method"
//               disabled={!isEditing}
//               isEditing={isEditing}
//             />
//           </div>

//           <div className="grid grid-cols-[130px_1fr] items-center gap-4">
//             <span className="text-[14px] font-semibold text-[#1C1C1C]">Scheduled Rides</span>
//             <DescriptionSelect
//               value={data.scheduledRides}
//               onChange={(v) => onChange({ scheduledRides: v as AssignmentMethod })}
//               options={SCHEDULED_RIDE_OPTIONS}
//               placeholder="Select assignment method"
//               disabled={!isEditing}
//               isEditing={isEditing}
//             />
//           </div>
//         </div>

//         <div className="space-y-1.5">
//           <FieldLabel>Ride Reconfirmation</FieldLabel>
//           <SelectPrimitive.Root
//             value={data.rideReconfirmation}
//             onValueChange={(v) => onChange({ rideReconfirmation: v as ReconfirmationTime })}
//             disabled={!isEditing}
//           >
//             <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
//               <SelectPrimitive.Value placeholder="Select" />
//               <SelectPrimitive.Icon asChild>
//                 <ChevronDown className="size-3.5 shrink-0 text-[#1C1C1C]" />
//               </SelectPrimitive.Icon>
//             </SelectPrimitive.Trigger>
//             <SelectPrimitive.Portal>
//               <SelectPrimitive.Content
//                 position="popper"
//                 sideOffset={4}
//                 className={cn(
//                   'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px]',
//                   'border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]',
//                 )}
//               >
//                 <SelectPrimitive.Viewport className="p-0">
//                   {RECONFIRMATION_OPTIONS.map((opt) => (
//                     <SelectPrimitive.Item
//                       key={opt.value}
//                       value={opt.value}
//                       className={cn(
//                         'flex cursor-pointer items-center px-4 py-2.5 text-[12px] outline-none',
//                         'data-[highlighted]:bg-[#F0F0F0]',
//                       )}
//                     >
//                       <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
//                     </SelectPrimitive.Item>
//                   ))}
//                 </SelectPrimitive.Viewport>
//               </SelectPrimitive.Content>
//             </SelectPrimitive.Portal>
//           </SelectPrimitive.Root>
//         </div>

//         <div className="space-y-1.5">
//           <FieldLabel>Confirmation Time Limit</FieldLabel>
//           <SelectPrimitive.Root
//             value={data.confirmationTimeLimit}
//             onValueChange={(v) => onChange({ confirmationTimeLimit: v as ConfirmationLimit })}
//             disabled={!isEditing}
//           >
//             <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
//               <SelectPrimitive.Value placeholder="Select" />
//               <SelectPrimitive.Icon asChild>
//                 <ChevronDown className="size-3.5 shrink-0 text-[#1C1C1C]" />
//               </SelectPrimitive.Icon>
//             </SelectPrimitive.Trigger>
//             <SelectPrimitive.Portal>
//               <SelectPrimitive.Content
//                 position="popper"
//                 sideOffset={4}
//                 className={cn(
//                   'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px]',
//                   'border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]',
//                 )}
//               >
//                 <SelectPrimitive.Viewport className="p-0">
//                   {CONFIRMATION_LIMIT_OPTIONS.map((opt) => (
//                     <SelectPrimitive.Item
//                       key={opt.value}
//                       value={opt.value}
//                       className={cn(
//                         'flex cursor-pointer items-center px-4 py-2.5 text-[12px] outline-none',
//                         'data-[highlighted]:bg-[#F0F0F0]',
//                       )}
//                     >
//                       <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
//                     </SelectPrimitive.Item>
//                   ))}
//                 </SelectPrimitive.Viewport>
//               </SelectPrimitive.Content>
//             </SelectPrimitive.Portal>
//           </SelectPrimitive.Root>
//         </div>
//       </div>

//       <div className="mt-6 grid grid-cols-5 gap-5">
//         <div className="min-w-0 space-y-1.5">
//           <FieldLabel>Offer Response Time</FieldLabel>
//           <SelectPrimitive.Root
//             value={data.offerResponseTime}
//             onValueChange={(v) => onChange({ offerResponseTime: v as ResponseTime })}
//             disabled={!isEditing}
//           >
//             <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
//               <SelectPrimitive.Value placeholder="Select" />
//               <SelectPrimitive.Icon asChild>
//                 <ChevronDown className="size-3.5 shrink-0 text-[#1C1C1C]" />
//               </SelectPrimitive.Icon>
//             </SelectPrimitive.Trigger>
//             <SelectPrimitive.Portal>
//               <SelectPrimitive.Content
//                 position="popper"
//                 sideOffset={4}
//                 className={cn(
//                   'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px]',
//                   'border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]',
//                 )}
//               >
//                 <SelectPrimitive.Viewport className="p-0">
//                   {RESPONSE_TIME_OPTIONS.map((opt) => (
//                     <SelectPrimitive.Item
//                       key={opt.value}
//                       value={opt.value}
//                       className={cn(
//                         'flex cursor-pointer items-center px-4 py-2.5 text-[12px] outline-none',
//                         'data-[highlighted]:bg-[#F0F0F0]',
//                       )}
//                     >
//                       <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
//                     </SelectPrimitive.Item>
//                   ))}
//                 </SelectPrimitive.Viewport>
//               </SelectPrimitive.Content>
//             </SelectPrimitive.Portal>
//           </SelectPrimitive.Root>
//         </div>

//         <div className="min-w-0 space-y-1.5">
//           <FieldLabel>Availability Required</FieldLabel>
//           <div className="flex h-[40px] items-center">
//             <OnOffSwitch
//               checked={data.availabilityRequired}
//               onChange={(v) => onChange({ availabilityRequired: v })}
//               disabled={!isEditing}
//               isEditing={isEditing}
//             />
//           </div>
//         </div>

//         <div className="min-w-0 space-y-1.5">
//           <FieldLabel>Auto-Reassign</FieldLabel>
//           <div className="flex h-[40px] items-center">
//             <OnOffSwitch
//               checked={data.autoReassign}
//               onChange={(v) => onChange({ autoReassign: v })}
//               disabled={!isEditing}
//               isEditing={isEditing}
//             />
//           </div>
//         </div>

//         <div className="min-w-0 space-y-1.5">
//           <FieldLabel>Reassignment Attempts</FieldLabel>
//           <input
//             type="number"
//             value={data.reassignmentAttempts}
//             onChange={(e) =>
//               onChange({ reassignmentAttempts: Number(e.target.value) || 0 })
//             }
//             disabled={!isEditing}
//             className={inputClass(isEditing)}
//           />
//         </div>

//         <div className="min-w-0 space-y-1.5">
//           <FieldLabel>After Failed Attempts</FieldLabel>
//           <SelectPrimitive.Root
//             value={data.afterFailedAttempts}
//             onValueChange={(v) =>
//               onChange({ afterFailedAttempts: v as FailedAttemptAction })
//             }
//             disabled={!isEditing}
//           >
//             <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
//               <SelectPrimitive.Value placeholder="Select" />
//               <SelectPrimitive.Icon asChild>
//                 <ChevronDown className="size-3.5 shrink-0 text-[#1C1C1C]" />
//               </SelectPrimitive.Icon>
//             </SelectPrimitive.Trigger>
//             <SelectPrimitive.Portal>
//               <SelectPrimitive.Content
//                 position="popper"
//                 sideOffset={4}
//                 className={cn(
//                   'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px]',
//                   'border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]',
//                 )}
//               >
//                 <SelectPrimitive.Viewport className="p-0">
//                   {FAILED_ATTEMPT_OPTIONS.map((opt) => (
//                     <SelectPrimitive.Item
//                       key={opt.value}
//                       value={opt.value}
//                       className={cn(
//                         'flex cursor-pointer items-center px-4 py-2.5 text-[12px] outline-none',
//                         'data-[highlighted]:bg-[#F0F0F0]',
//                       )}
//                     >
//                       <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
//                     </SelectPrimitive.Item>
//                   ))}
//                 </SelectPrimitive.Viewport>
//               </SelectPrimitive.Content>
//             </SelectPrimitive.Portal>
//           </SelectPrimitive.Root>
//         </div>
//       </div>
//     </section>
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
  CONFIRMATION_LIMIT_OPTIONS,
  FAILED_ATTEMPT_OPTIONS,
  INSTANT_METHOD_OPTIONS,
  RECONFIRMATION_OPTIONS,
  RESPONSE_TIME_OPTIONS,
  SCHEDULED_METHOD_OPTIONS,
} from './config/driver-settings.config';

interface Props {
  data: AssignmentRules;
  onChange: (patch: Partial<AssignmentRules>) => void;
  isEditing: boolean;
}

const fieldClass = (isEditing: boolean) =>
  cn(
    'flex h-[40px] w-full items-center justify-between gap-2 rounded-[7px] px-3 text-left text-[14px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-100',
    isEditing ? 'border border-[#ababab] bg-white' : 'bg-[#E5E5E5]',
  );

const inputClass = (isEditing: boolean) =>
  cn(
    'h-[40px] w-full rounded-[7px] px-3 text-[14px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:opacity-100',
    isEditing ? 'border border-[#ababab] bg-white' : 'bg-[#E5E5E5]',
  );

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-[14px] font-semibold text-[#1C1C1C]">{children}</label>
  );
}

function DescriptionSelect({
  value,
  onChange,
  options,
  placeholder,
  disabled,
  isEditing,
}: {
  value: string;
  onChange: (v: string) => void;
  options: readonly { value: string; label: string; description: string }[];
  placeholder: string;
  disabled: boolean;
  isEditing: boolean;
}) {
  const selected = options.find((o) => o.value === value);

  return (
    <SelectPrimitive.Root value={value} onValueChange={onChange} disabled={disabled}>
      <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
        <span className="truncate">
          {selected ? (
            <>
              <span className="text-[14px] font-medium text-[#1C1C1C]">{selected.label}</span>
              <span className="text-[14px] font-medium text-[#1C1C1C]">
                {' '}
                — {selected.description}
              </span>
            </>
          ) : (
            <span className="text-[#6B6B6B]">{placeholder}</span>
          )}
        </span>
        <SelectPrimitive.Icon asChild>
          <ChevronDown className="size-3.5 shrink-0 text-[#1C1C1C]" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>

      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={4}
          className={cn(
            'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px]',
            'border border-[#E5E5E5] bg-white shadow-[0px_6px_20px_0px_rgba(0,0,0,0.08)]',
          )}
        >
          <SelectPrimitive.Viewport className="p-0">
            {options.map((opt) => (
              <SelectPrimitive.Item
                key={opt.value}
                value={opt.value}
                className={cn(
                  'flex cursor-pointer flex-col gap-0.5 px-4 py-3 text-[12px] outline-none',
                  'data-[highlighted]:bg-[#F0F0F0]',
                )}
              >
                <SelectPrimitive.ItemText>
                  <span className="font-semibold text-[#1C1C1C]">{opt.label}</span>
                  <span className="text-[#6B6B6B]"> — {opt.description}</span>
                </SelectPrimitive.ItemText>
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
  isEditing,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
  isEditing: boolean;
}) {
  if (!isEditing) {
    return (
      <span
        className={cn(
          'inline-flex h-[24px] min-w-[50px] items-center justify-center rounded-full px-3 text-[12px] font-medium text-white',
          checked ? 'bg-[#00A431]' : 'bg-[#D4D4D4]',
        )}
      >
        {checked ? 'ON' : 'OFF'}
      </span>
    );
  }

  return (
    <SwitchPrimitive.Root
      checked={checked}
      onCheckedChange={onChange}
      disabled={disabled}
      className={cn(
        'relative h-[20px] w-[36px] rounded-full transition-colors',
        'data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4]',
        'disabled:cursor-not-allowed disabled:opacity-60',
      )}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          'block size-[16px] rounded-full bg-white shadow-sm transition-transform',
          'translate-x-[2px] data-[state=checked]:translate-x-[18px]',
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export function AssignmentRulesSection({ data, onChange, isEditing }: Props) {
  return (
    <section className="mt-[30px]">
      <div>
        <h2 className="text-[20px] font-bold text-[#1C1C1C]">Assignment Rules</h2>
        <p className="text-[14px] font-medium text-[#000000]">
          Manage ride offers, confirmations, and reassignments.
        </p>
      </div>

      <div className="mt-5 grid grid-cols-[1.6fr_1fr_1fr] items-end gap-5">
        <div className="space-y-4">
          <div className="grid grid-cols-[130px_1fr] items-center gap-4">
            <span className="text-[14px] font-semibold text-[#1C1C1C]">Instant Rides</span>
            <DescriptionSelect
              value={data.instantMethod}
              onChange={(v) => onChange({ instantMethod: v as InstantMethod })}
              options={INSTANT_METHOD_OPTIONS}
              placeholder="Select assignment method"
              disabled={!isEditing}
              isEditing={isEditing}
            />
          </div>

          <div className="grid grid-cols-[130px_1fr] items-center gap-4">
            <span className="text-[14px] font-semibold text-[#1C1C1C]">Scheduled Rides</span>
            <DescriptionSelect
              value={data.scheduledMethod}
              onChange={(v) => onChange({ scheduledMethod: v as ScheduledMethod })}
              options={SCHEDULED_METHOD_OPTIONS}
              placeholder="Select assignment method"
              disabled={!isEditing}
              isEditing={isEditing}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <FieldLabel>Ride Reconfirmation</FieldLabel>
          <SelectPrimitive.Root
            value={
              data.reconfirmationMinutes === null
                ? 'not_required'
                : String(data.reconfirmationMinutes)
            }
            onValueChange={(v) =>
              onChange({
                reconfirmationMinutes: v === 'not_required' ? null : Number(v),
              })
            }
            disabled={!isEditing}
          >
            <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
              <SelectPrimitive.Value placeholder="Select" />
              <SelectPrimitive.Icon asChild>
                <ChevronDown className="size-3.5 shrink-0 text-[#1C1C1C]" />
              </SelectPrimitive.Icon>
            </SelectPrimitive.Trigger>
            <SelectPrimitive.Portal>
              <SelectPrimitive.Content
                position="popper"
                sideOffset={4}
                className={cn(
                  'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px]',
                  'border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]',
                )}
              >
                <SelectPrimitive.Viewport className="p-0">
                  {RECONFIRMATION_OPTIONS.map((opt) => (
                    <SelectPrimitive.Item
                      key={opt.value}
                      value={opt.value}
                      className={cn(
                        'flex cursor-pointer items-center px-4 py-2.5 text-[12px] outline-none',
                        'data-[highlighted]:bg-[#F0F0F0]',
                      )}
                    >
                      <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
                    </SelectPrimitive.Item>
                  ))}
                </SelectPrimitive.Viewport>
              </SelectPrimitive.Content>
            </SelectPrimitive.Portal>
          </SelectPrimitive.Root>
        </div>

        <div className="space-y-1.5">
          <FieldLabel>Confirmation Time Limit</FieldLabel>
          <SelectPrimitive.Root
            value={data.confirmationLimitMinutes?.toString() ?? ''}
            onValueChange={(v) => onChange({ confirmationLimitMinutes: Number(v) })}
            disabled={!isEditing}
          >
            <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
              <SelectPrimitive.Value placeholder="Select" />
              <SelectPrimitive.Icon asChild>
                <ChevronDown className="size-3.5 shrink-0 text-[#1C1C1C]" />
              </SelectPrimitive.Icon>
            </SelectPrimitive.Trigger>
            <SelectPrimitive.Portal>
              <SelectPrimitive.Content
                position="popper"
                sideOffset={4}
                className={cn(
                  'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px]',
                  'border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]',
                )}
              >
                <SelectPrimitive.Viewport className="p-0">
                  {CONFIRMATION_LIMIT_OPTIONS.map((opt) => (
                    <SelectPrimitive.Item
                      key={opt.value}
                      value={opt.value}
                      className={cn(
                        'flex cursor-pointer items-center px-4 py-2.5 text-[12px] outline-none',
                        'data-[highlighted]:bg-[#F0F0F0]',
                      )}
                    >
                      <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
                    </SelectPrimitive.Item>
                  ))}
                </SelectPrimitive.Viewport>
              </SelectPrimitive.Content>
            </SelectPrimitive.Portal>
          </SelectPrimitive.Root>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-5 gap-5">
        <div className="min-w-0 space-y-1.5">
          <FieldLabel>Offer Response Time</FieldLabel>
          <SelectPrimitive.Root
            value={data.offerResponseSeconds?.toString() ?? ''}
            onValueChange={(v) => onChange({ offerResponseSeconds: Number(v) })}
            disabled={!isEditing}
          >
            <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
              <SelectPrimitive.Value placeholder="Select" />
              <SelectPrimitive.Icon asChild>
                <ChevronDown className="size-3.5 shrink-0 text-[#1C1C1C]" />
              </SelectPrimitive.Icon>
            </SelectPrimitive.Trigger>
            <SelectPrimitive.Portal>
              <SelectPrimitive.Content
                position="popper"
                sideOffset={4}
                className={cn(
                  'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px]',
                  'border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]',
                )}
              >
                <SelectPrimitive.Viewport className="p-0">
                  {RESPONSE_TIME_OPTIONS.map((opt) => (
                    <SelectPrimitive.Item
                      key={opt.value}
                      value={opt.value}
                      className={cn(
                        'flex cursor-pointer items-center px-4 py-2.5 text-[12px] outline-none',
                        'data-[highlighted]:bg-[#F0F0F0]',
                      )}
                    >
                      <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
                    </SelectPrimitive.Item>
                  ))}
                </SelectPrimitive.Viewport>
              </SelectPrimitive.Content>
            </SelectPrimitive.Portal>
          </SelectPrimitive.Root>
        </div>

        <div className="min-w-0 space-y-1.5">
          <FieldLabel>Availability Required</FieldLabel>
          <div className="flex h-[40px] items-center">
            <OnOffSwitch
              checked={data.availabilityRequired}
              onChange={(v) => onChange({ availabilityRequired: v })}
              disabled={!isEditing}
              isEditing={isEditing}
            />
          </div>
        </div>

        <div className="min-w-0 space-y-1.5">
          <FieldLabel>Auto-Reassign</FieldLabel>
          <div className="flex h-[40px] items-center">
            <OnOffSwitch
              checked={data.autoReassign}
              onChange={(v) => onChange({ autoReassign: v })}
              disabled={!isEditing}
              isEditing={isEditing}
            />
          </div>
        </div>

        <div className="min-w-0 space-y-1.5">
          <FieldLabel>Reassignment Attempts</FieldLabel>
          <input
            type="number"
            min={1}
            value={data.reassignmentAttempts}
            onChange={(e) =>
              onChange({ reassignmentAttempts: Number(e.target.value) || 1 })
            }
            disabled={!isEditing}
            className={inputClass(isEditing)}
          />
        </div>

        <div className="min-w-0 space-y-1.5">
          <FieldLabel>After Failed Attempts</FieldLabel>
          <SelectPrimitive.Root
            value={data.afterFailedAttempts}
            onValueChange={(v) =>
              onChange({ afterFailedAttempts: v as FailedAttemptAction })
            }
            disabled={!isEditing}
          >
            <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
              <SelectPrimitive.Value placeholder="Select" />
              <SelectPrimitive.Icon asChild>
                <ChevronDown className="size-3.5 shrink-0 text-[#1C1C1C]" />
              </SelectPrimitive.Icon>
            </SelectPrimitive.Trigger>
            <SelectPrimitive.Portal>
              <SelectPrimitive.Content
                position="popper"
                sideOffset={4}
                className={cn(
                  'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px]',
                  'border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]',
                )}
              >
                <SelectPrimitive.Viewport className="p-0">
                  {FAILED_ATTEMPT_OPTIONS.map((opt) => (
                    <SelectPrimitive.Item
                      key={opt.value}
                      value={opt.value}
                      className={cn(
                        'flex cursor-pointer items-center px-4 py-2.5 text-[12px] outline-none',
                        'data-[highlighted]:bg-[#F0F0F0]',
                      )}
                    >
                      <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
                    </SelectPrimitive.Item>
                  ))}
                </SelectPrimitive.Viewport>
              </SelectPrimitive.Content>
            </SelectPrimitive.Portal>
          </SelectPrimitive.Root>
        </div>
      </div>
    </section>
  );
}