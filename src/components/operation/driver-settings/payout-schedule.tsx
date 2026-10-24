
// //C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\components\operation\driver-settings\payout-schedule.tsx

// import { ChevronDown } from 'lucide-react';
// import { Select as SelectPrimitive, Switch as SwitchPrimitive } from 'radix-ui';

// import { cn } from '@/utils/cn';
// import type { PayoutCycle, PayoutDay, PayoutSchedule } from '@/types/driver-settings.types';

// import {
//   PAYOUT_CYCLE_OPTIONS,
//   PAYOUT_DAY_OPTIONS,
// } from './config/driver-settings.config';

// interface Props {
//   data: PayoutSchedule;
//   onChange: (patch: Partial<PayoutSchedule>) => void;
//   isEditing: boolean;
// }

// const fieldClass = (isEditing: boolean) =>
//   cn(
//     'flex h-[30px] w-full items-center justify-between rounded-[7px] px-3 text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-100',
//     isEditing ? 'border border-[#D4D4D4] bg-white' : 'border border-transparent bg-[#E5E5E5]',
//   );

// const inputClass = (isEditing: boolean) =>
//   cn(
//     'h-[30px] w-full rounded-[7px] px-3 text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:opacity-100',
//     isEditing ? 'border border-[#D4D4D4] bg-white' : 'border border-transparent bg-[#E5E5E5]',
//   );

// function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
//   return (
//     <div className="grid grid-cols-[140px_1fr] items-center gap-4">
//       <span className="text-[14px] font-semibold text-[#1C1C1C]">{label}</span>
//       {children}
//     </div>
//   );
// }

// export function PayoutScheduleSection({ data, onChange, isEditing }: Props) {
//   return (
//     <section className="rounded-[15px] bg-white p-[22px] ">
//       <div className="mb-6">
//         <h2 className="text-[20px] font-bold text-[#1C1C1C]">Payout Schedule</h2>
//         <p className="text-[14px] font-medium text-[#000000]">
//           Manage payout timing and Quick Withdraw limits.
//         </p>
//       </div>

//       <div className="grid grid-cols-2 gap-x-5 gap-y-5">
        
//         <FieldRow label="Payout Cycle">
//           <SelectPrimitive.Root
//             value={data.payoutCycle || ''}
//             onValueChange={(v) => onChange({ payoutCycle: v as PayoutCycle })}
//             disabled={!isEditing}
//           >
//             <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
//               <SelectPrimitive.Value placeholder="Select payout cycle" />
//               <SelectPrimitive.Icon asChild>
//                 <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
//               </SelectPrimitive.Icon>
//             </SelectPrimitive.Trigger>
//             <SelectPrimitive.Portal>
//               <SelectPrimitive.Content
//                 position="popper"
//                 sideOffset={4}
//                 className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]"
//               >
//                 <SelectPrimitive.Viewport className="p-0">
//                   {PAYOUT_CYCLE_OPTIONS.map((opt) => (
//                     <SelectPrimitive.Item
//                       key={opt.value}
//                       value={opt.value}
//                       className="flex cursor-pointer items-center px-4 py-2.5 text-[14px] outline-none data-[highlighted]:bg-[#F0F0F0]"
//                     >
//                       <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
//                     </SelectPrimitive.Item>
//                   ))}
//                 </SelectPrimitive.Viewport>
//               </SelectPrimitive.Content>
//             </SelectPrimitive.Portal>
//           </SelectPrimitive.Root>
//         </FieldRow>

//         <FieldRow label="Payout Day">
//           <SelectPrimitive.Root
//             value={data.payoutDay || ''}
//             onValueChange={(v) => onChange({ payoutDay: v as PayoutDay })}
//             disabled={!isEditing || data.payoutCycle === 'daily'}
//           >
//             <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
//               <SelectPrimitive.Value placeholder="Select payout day" />
//               <SelectPrimitive.Icon asChild>
//                 <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
//               </SelectPrimitive.Icon>
//             </SelectPrimitive.Trigger>
//             <SelectPrimitive.Portal>
//               <SelectPrimitive.Content
//                 position="popper"
//                 sideOffset={4}
//                 className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]"
//               >
//                 <SelectPrimitive.Viewport className="p-0">
//                   {PAYOUT_DAY_OPTIONS.map((opt) => (
//                     <SelectPrimitive.Item
//                       key={opt.value}
//                       value={opt.value}
//                       className="flex cursor-pointer items-center px-4 py-2.5 text-[14px] outline-none data-[highlighted]:bg-[#F0F0F0]"
//                     >
//                       <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
//                     </SelectPrimitive.Item>
//                   ))}
//                 </SelectPrimitive.Viewport>
//               </SelectPrimitive.Content>
//             </SelectPrimitive.Portal>
//           </SelectPrimitive.Root>
//         </FieldRow>

//         <FieldRow label="Quick Withdraw">
//           <div className="flex h-[44px] items-center">
//             {isEditing ? (
//               <SwitchPrimitive.Root
//                 checked={data.quickWithdraw}
//                 onCheckedChange={(v) => onChange({ quickWithdraw: v })}
//                 className="relative h-[24px] w-[44px] rounded-full transition-colors data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4]"
//               >
//                 <SwitchPrimitive.Thumb className="block size-[20px] rounded-full bg-white shadow-sm transition-transform translate-x-[2px] data-[state=checked]:translate-x-[22px]" />
//               </SwitchPrimitive.Root>
//             ) : (
//               <span
//                 className={cn(
//                   'inline-flex h-[28px] min-w-[54px] items-center justify-center rounded-full px-3 text-[13px] font-semibold text-white',
//                   data.quickWithdraw ? 'bg-[#00A431]' : 'bg-[#D4D4D4]',
//                 )}
//               >
//                 {data.quickWithdraw ? 'ON' : 'OFF'}
//               </span>
//             )}
//           </div>
//         </FieldRow>

//         <FieldRow label="Withdrawal Fee">
//           <div className={cn(
//             'flex h-[30px] w-full items-stretch overflow-hidden rounded-[7px] transition-colors',
//             isEditing ? 'border border-[#D4D4D4] bg-white' : 'border border-transparent bg-[#E5E5E5]',
//           )}>
//             <input
//               type="number"
//               value={data.withdrawalFee}
//               onChange={(e) => onChange({ withdrawalFee: Number(e.target.value) || 0 })}
//               disabled={!isEditing}
//               className="w-full bg-transparent px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none disabled:opacity-100"
//             />
//             {/* YAHAN CHANGE KIYA HAI */}
//             <span className={cn(
//               "flex w-[36px] shrink-0 items-center justify-center bg-[#6B6B6B] text-[14px] font-semibold transition-colors",
//               isEditing ? "text-[#D0FF13]" : "text-[#FFFFFF]"
//             )}>
//               %
//             </span>
//           </div>
//         </FieldRow>

//         <FieldRow label="Minimum Withdraw">
//           <div className={cn(
//             'flex h-[30px] w-full items-stretch overflow-hidden rounded-[7px] transition-colors',
//             isEditing ? 'border border-[#D4D4D4] bg-white' : 'border border-transparent bg-[#E5E5E5]',
//           )}>
//             {/* YAHAN CHANGE KIYA HAI */}
//             <span className={cn(
//               "flex w-[36px] shrink-0 items-center justify-center bg-[#6B6B6B] text-[16px] font-bold transition-colors",
//               isEditing ? "text-[#D0FF13]" : "text-[#FFFFFF]"
//             )}>
//               $
//             </span>
//             <input
//               type="number"
//               value={data.minimumWithdraw}
//               onChange={(e) => onChange({ minimumWithdraw: Number(e.target.value) || 0 })}
//               disabled={!isEditing}
//               className="w-full bg-transparent px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none disabled:opacity-100"
//             />
//           </div>
//         </FieldRow>

//         <FieldRow label="Maximum Withdraw">
//           <div className={cn(
//             'flex h-[30px] w-full items-stretch overflow-hidden rounded-[7px] transition-colors',
//             isEditing ? 'border border-[#D4D4D4] bg-white' : 'border border-transparent bg-[#E5E5E5]',
//           )}>
//             {/* YAHAN CHANGE KIYA HAI */}
//             <span className={cn(
//               "flex w-[36px] shrink-0 items-center justify-center bg-[#6B6B6B] text-[16px] font-bold transition-colors",
//               isEditing ? "text-[#D0FF13]" : "text-[#FFFFFF]"
//             )}>
//               $
//             </span>
//             <input
//               type="number"
//               value={data.maximumWithdraw}
//               onChange={(e) => onChange({ maximumWithdraw: Number(e.target.value) || 0 })}
//               disabled={!isEditing}
//               className="w-full bg-transparent px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none disabled:opacity-100"
//             />
//           </div>
//         </FieldRow>

//         <FieldRow label="Request per day">
//           <input
//             type="number"
//             value={data.requestsPerDay}
//             onChange={(e) => onChange({ requestsPerDay: Number(e.target.value) || 0 })}
//             disabled={!isEditing}
//             className={inputClass(isEditing)}
//           />
//         </FieldRow>
//       </div>
//     </section>
//   );
// }

import { ChevronDown } from 'lucide-react';
import { Select as SelectPrimitive, Switch as SwitchPrimitive } from 'radix-ui';

import { cn } from '@/utils/cn';
import type { PayoutCycle, PayoutDay, PayoutSchedule } from '@/types/driver-settings.types';

import {
  PAYOUT_CYCLE_OPTIONS,
  PAYOUT_DAY_OPTIONS,
} from './config/driver-settings.config';

interface Props {
  data: PayoutSchedule;
  onChange: (patch: Partial<PayoutSchedule>) => void;
  isEditing: boolean;
}

const fieldClass = (isEditing: boolean) =>
  cn(
    'flex h-[30px] w-full items-center justify-between rounded-[7px] px-3 text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-100',
    isEditing ? 'border border-[#D4D4D4] bg-white' : 'border border-transparent bg-[#E5E5E5]',
  );

const inputClass = (isEditing: boolean) =>
  cn(
    'h-[30px] w-full rounded-[7px] px-3 text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:opacity-100',
    isEditing ? 'border border-[#D4D4D4] bg-white' : 'border border-transparent bg-[#E5E5E5]',
  );

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[140px_1fr] items-center gap-4">
      <span className="text-[14px] font-semibold text-[#1C1C1C]">{label}</span>
      {children}
    </div>
  );
}

export function PayoutScheduleSection({ data, onChange, isEditing }: Props) {
  return (
    <section className="rounded-[15px] bg-white p-[22px] ">
      <div className="mb-6">
        <h2 className="text-[20px] font-bold text-[#1C1C1C]">Payout Schedule</h2>
        <p className="text-[14px] font-medium text-[#000000]">
          Manage payout timing and Quick Withdraw limits.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-x-5 gap-y-5">
        
        <FieldRow label="Payout Cycle">
          <SelectPrimitive.Root
            value={data.payoutCycle || ''}
            onValueChange={(v) => onChange({ payoutCycle: v as PayoutCycle })}
            disabled={!isEditing}
          >
            <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
              <SelectPrimitive.Value placeholder="Select payout cycle" />
              <SelectPrimitive.Icon asChild>
                <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
              </SelectPrimitive.Icon>
            </SelectPrimitive.Trigger>
            <SelectPrimitive.Portal>
              <SelectPrimitive.Content
                position="popper"
                sideOffset={4}
                className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]"
              >
                <SelectPrimitive.Viewport className="p-0">
                  {PAYOUT_CYCLE_OPTIONS.map((opt) => (
                    <SelectPrimitive.Item
                      key={opt.value}
                      value={opt.value}
                      className="flex cursor-pointer items-center px-4 py-2.5 text-[14px] outline-none data-[highlighted]:bg-[#F0F0F0]"
                    >
                      <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
                    </SelectPrimitive.Item>
                  ))}
                </SelectPrimitive.Viewport>
              </SelectPrimitive.Content>
            </SelectPrimitive.Portal>
          </SelectPrimitive.Root>
        </FieldRow>

        <FieldRow label="Payout Day">
          <SelectPrimitive.Root
            value={data.payoutDay || ''}
            onValueChange={(v) => onChange({ payoutDay: v as PayoutDay })}
            disabled={!isEditing || data.payoutCycle === 'daily'}
          >
            <SelectPrimitive.Trigger className={fieldClass(isEditing)}>
              <SelectPrimitive.Value placeholder="Select payout day" />
              <SelectPrimitive.Icon asChild>
                <ChevronDown className="size-4 shrink-0 text-[#1C1C1C]" />
              </SelectPrimitive.Icon>
            </SelectPrimitive.Trigger>
            <SelectPrimitive.Portal>
              <SelectPrimitive.Content
                position="popper"
                sideOffset={4}
                className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]"
              >
                <SelectPrimitive.Viewport className="p-0">
                  {PAYOUT_DAY_OPTIONS.map((opt) => (
                    <SelectPrimitive.Item
                      key={opt.value}
                      value={opt.value}
                      className="flex cursor-pointer items-center px-4 py-2.5 text-[14px] outline-none data-[highlighted]:bg-[#F0F0F0]"
                    >
                      <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
                    </SelectPrimitive.Item>
                  ))}
                </SelectPrimitive.Viewport>
              </SelectPrimitive.Content>
            </SelectPrimitive.Portal>
          </SelectPrimitive.Root>
        </FieldRow>

        <FieldRow label="Quick Withdraw">
          <div className="flex h-[44px] items-center">
            {isEditing ? (
              <SwitchPrimitive.Root
                checked={data.quickWithdraw}
                onCheckedChange={(v) => onChange({ quickWithdraw: v })}
                className="relative h-[24px] w-[44px] rounded-full transition-colors data-[state=checked]:bg-[#00A431] data-[state=unchecked]:bg-[#D4D4D4]"
              >
                <SwitchPrimitive.Thumb className="block size-[20px] rounded-full bg-white shadow-sm transition-transform translate-x-[2px] data-[state=checked]:translate-x-[22px]" />
              </SwitchPrimitive.Root>
            ) : (
              <span
                className={cn(
                  'inline-flex h-[28px] min-w-[54px] items-center justify-center rounded-full px-3 text-[13px] font-semibold text-white',
                  data.quickWithdraw ? 'bg-[#00A431]' : 'bg-[#D4D4D4]',
                )}
              >
                {data.quickWithdraw ? 'ON' : 'OFF'}
              </span>
            )}
          </div>
        </FieldRow>

        <FieldRow label="Withdrawal Fee">
          <div className={cn(
            'flex h-[30px] w-full items-stretch overflow-hidden rounded-[7px] transition-colors',
            isEditing ? 'border border-[#D4D4D4] bg-white' : 'border border-transparent bg-[#E5E5E5]',
          )}>
            <input
              type="number"
              // 👇 FIX 1: value me ?? '' lagaya
              value={data.withdrawalFee ?? ''}
              // 👇 FIX 2: khali hone par null bhejne ki condition
              onChange={(e) => onChange({ withdrawalFee: e.target.value === '' ? null : Number(e.target.value) })}
              disabled={!isEditing}
              className="w-full bg-transparent px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none disabled:opacity-100"
            />
            <span className={cn(
              "flex w-[36px] shrink-0 items-center justify-center bg-[#6B6B6B] text-[14px] font-semibold transition-colors",
              isEditing ? "text-[#D0FF13]" : "text-[#FFFFFF]"
            )}>
              %
            </span>
          </div>
        </FieldRow>

        <FieldRow label="Minimum Withdraw">
          <div className={cn(
            'flex h-[30px] w-full items-stretch overflow-hidden rounded-[7px] transition-colors',
            isEditing ? 'border border-[#D4D4D4] bg-white' : 'border border-transparent bg-[#E5E5E5]',
          )}>
            <span className={cn(
              "flex w-[36px] shrink-0 items-center justify-center bg-[#6B6B6B] text-[16px] font-bold transition-colors",
              isEditing ? "text-[#D0FF13]" : "text-[#FFFFFF]"
            )}>
              $
            </span>
            <input
              type="number"
              // 👇 FIX
              value={data.minimumWithdraw ?? ''}
              onChange={(e) => onChange({ minimumWithdraw: e.target.value === '' ? null : Number(e.target.value) })}
              disabled={!isEditing}
              className="w-full bg-transparent px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none disabled:opacity-100"
            />
          </div>
        </FieldRow>

        <FieldRow label="Maximum Withdraw">
          <div className={cn(
            'flex h-[30px] w-full items-stretch overflow-hidden rounded-[7px] transition-colors',
            isEditing ? 'border border-[#D4D4D4] bg-white' : 'border border-transparent bg-[#E5E5E5]',
          )}>
            <span className={cn(
              "flex w-[36px] shrink-0 items-center justify-center bg-[#6B6B6B] text-[16px] font-bold transition-colors",
              isEditing ? "text-[#D0FF13]" : "text-[#FFFFFF]"
            )}>
              $
            </span>
            <input
              type="number"
              // 👇 FIX
              value={data.maximumWithdraw ?? ''}
              onChange={(e) => onChange({ maximumWithdraw: e.target.value === '' ? null : Number(e.target.value) })}
              disabled={!isEditing}
              className="w-full bg-transparent px-3 text-left text-[12px] font-medium text-[#1C1C1C] outline-none disabled:opacity-100"
            />
          </div>
        </FieldRow>

        <FieldRow label="Request per day">
          <input
            type="number"
            // 👇 FIX
            value={data.requestsPerDay ?? ''}
            onChange={(e) => onChange({ requestsPerDay: e.target.value === '' ? null : Number(e.target.value) })}
            disabled={!isEditing}
            className={inputClass(isEditing)}
          />
        </FieldRow>
      </div>
    </section>
  );
}