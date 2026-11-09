// import { ChevronDown } from 'lucide-react';
// import { Select as SelectPrimitive } from 'radix-ui';

// import { cn } from '@/utils/cn';
// import type { DriverPayRule, PayRule } from '@/types/driver-settings.types';

// import { PAY_RULE_OPTIONS } from './config/driver-settings.config';

// interface Props {
//   rules: DriverPayRule[];
//   onChange: (rules: DriverPayRule[]) => void;
//   isEditing: boolean;
// }

// // Aapka exact fieldClass (h-[30px] aur text-[12px] ke sath)
// const fieldClass = (isEditing: boolean) =>
//   cn(
//     'h-[30px] w-full rounded-[7px] text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:opacity-100',
//     isEditing ? 'border border-[#ababab] bg-white' : 'bg-[#E5E5E5]',
//   );

// // 4 columns ki jagah 3 columns kiya hai
// const CELL_GRID = 'grid grid-cols-[1fr_1.5fr_1fr] items-center gap-3';

// export function DriverPayRules({ rules, onChange, isEditing }: Props) {
//   const updateRow = (id: string, patch: Partial<DriverPayRule>) => {
//     onChange(rules.map((r) => (r.id === id ? { ...r, ...patch } : r)));
//   };

//   return (
//     // Aapka exact section (bina shadow ke, p-[22px] ke sath)
//     <section className="h-fit rounded-[15px] bg-white p-[22px]">
//       <div>
//         <h2 className="text-[20px] font-bold text-[#1C1C1C]">Driver Pay Rules</h2>
//         <p className="text-[14px] font-medium text-[#000000]">
//           Set driver pay methods and minimum earnings by ride preference.
//         </p>
//       </div>

//       {/* Aapka exact header, bas grid align kiya hai */}
//       <div className={cn(CELL_GRID, 'mt-[27px] h-[30px] rounded-[7px] bg-[#E5E5E5] px-4')}>
//         <span className="text-center text-[14px] font-semibold text-[#1C1C1C]">Ride Preference</span>
//         <span className="text-center text-[14px] font-semibold text-[#1C1C1C]">Pay Rule</span>
//         <span className="text-end text-[14px] font-semibold text-[#1C1C1C]">Minimum Pay</span>
//       </div>

//       <div className="mt-5 space-y-[10px]">
//         {rules.map((rule) => (
//           <div key={rule.id} className={CELL_GRID}>
//             {/* Aapki exact border-b-[0.5px] */}
//             <span className="border-b-[0.5px] border-b-[#E5E5E5] pl-2 py-1 text-[12px] font-semibold text-[#1C1C1C]">
//               {rule.rideGroup}
//             </span>

//             <SelectPrimitive.Root
//               value={rule.payRule}
//               onValueChange={(v) => updateRow(rule.id, { payRule: v as PayRule })}
//               disabled={!isEditing}
//             >
//               <SelectPrimitive.Trigger
//                 className={cn(
//                   fieldClass(isEditing),
//                   'flex items-center justify-between gap-2 px-3 text-left disabled:cursor-not-allowed',
//                 )}
//               >
//                 <SelectPrimitive.Value />
//                 <SelectPrimitive.Icon asChild>
//                   <ChevronDown className="size-3.5 shrink-0 text-[#1C1C1C]" />
//                 </SelectPrimitive.Icon>
//               </SelectPrimitive.Trigger>
//               <SelectPrimitive.Portal>
//                 <SelectPrimitive.Content
//                   position="popper"
//                   sideOffset={4}
//                   className={cn(
//                     'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[10px]',
//                     'border border-[#E5E5E5] bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]',
//                   )}
//                 >
//                   <SelectPrimitive.Viewport className="p-0">
//                     {PAY_RULE_OPTIONS.map((opt) => (
//                       <SelectPrimitive.Item
//                         key={opt.value}
//                         value={opt.value}
//                         className={cn(
//                           'flex cursor-pointer items-center px-4 py-2.5 text-[12px] outline-none',
//                           'data-[highlighted]:bg-[#F0F0F0]',
//                         )}
//                       >
//                         <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
//                       </SelectPrimitive.Item>
//                     ))}
//                   </SelectPrimitive.Viewport>
//                 </SelectPrimitive.Content>
//               </SelectPrimitive.Portal>
//             </SelectPrimitive.Root>

//             {/* Input Wrapper */}
//             <div
//               className={cn(
//                 // Aapka exact h-[30px], bas w-[110px] ko w-full kiya hai taaki right side me pura stretch ho
//                 'flex h-[30px] w-full items-stretch overflow-hidden rounded-[7px] transition-colors',
//                 isEditing ? 'border border-[#ababab] bg-white' : 'bg-[#E5E5E5]',
//               )}
//             >
//               {/* Aapka exact $ span (White text, dark grey bg) */}
//               <span className="flex w-[28px] shrink-0 items-center justify-center bg-[#6B6B6B] text-[12px] font-semibold text-[#FFFFFF]">
//                 $
//               </span>
//               <input
//                 type="text"
//                 inputMode="decimal"
//                 // FIX: Yahan se `$` hata diya hai taaki double na dikhe
//                 value={rule.minimumPay ? rule.minimumPay.toFixed(2) : ''}
//                 onChange={(e) => {
//                   const raw = e.target.value.replace(/[^0-9.]/g, '');
//                   updateRow(rule.id, { minimumPay: Number(raw) || 0 });
//                 }}
//                 disabled={!isEditing}
//                 className="w-full bg-transparent px-3 text-left text-[12px] text-[#1C1C1C] outline-none disabled:opacity-100"
//               />
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

//mieride-admin-panel\src\components\operation\driver-settings\driver-pay-rules.tsx

import { ChevronDown } from 'lucide-react';
import { Select as SelectPrimitive } from 'radix-ui';
import { useState } from 'react';

import { cn } from '@/utils/cn';
import type { DriverPayRule, PayRule } from '@/types/driver-settings.types';

import { PAY_RULE_OPTIONS } from './config/driver-settings.config';

interface Props {
  rules: DriverPayRule[];
  onChange: (rules: DriverPayRule[]) => void;
  isEditing: boolean;
}

const fieldClass = (isEditing: boolean) =>
  cn(
    'h-[30px] w-full rounded-[7px] text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:opacity-100',
    isEditing ? 'border border-[#ababab] bg-white' : 'bg-[#E5E5E5]',
  );

const CELL_GRID = 'grid grid-cols-[1.1fr_1.5fr_1fr_1fr] items-center gap-2';

/** What a rate is quoted in. The pay rule IS the unit: a percent of the fare, or dollars per km. */
const rateUnit = (payRule: PayRule): string => (payRule === 'per_kilometre' ? '$/Km' : '%');

/**
 * A money or percentage box.
 *
 * It holds what is being typed and only formats on blur. Formatting on every keystroke instead
 * re-renders `50` as `5.00` mid-entry, and the next digit lands on a value that has already
 * rounded away — so `70` commits as `7` and no figure above 9 can be typed at all. While the
 * field is being edited `draft` is the text; `null` hands display back to the stored number.
 */
function NumericField({
  value,
  onCommit,
  unit,
  unitSide,
  isEditing,
  label,
}: {
  value: number;
  onCommit: (value: number) => void;
  unit: string;
  unitSide: 'start' | 'end';
  isEditing: boolean;
  /** Each row repeats these boxes, so the unit alone does not say which ride preference it pays. */
  label: string;
}) {
  const [draft, setDraft] = useState<string | null>(null);

  const adornment = (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center bg-[#6B6B6B] text-[12px] font-semibold transition-colors',
        unit.length > 1 ? 'w-[46px]' : 'w-[28px]',
        isEditing ? 'text-[#D0FF13]' : 'text-[#FFFFFF]',
      )}
    >
      {unit}
    </span>
  );

  return (
    <div
      className={cn(
        'flex h-[30px] w-full items-stretch overflow-hidden rounded-[7px] transition-colors',
        isEditing ? 'border border-[#ababab] bg-white' : 'bg-[#E5E5E5]',
      )}
    >
      {unitSide === 'start' && adornment}
      <input
        type="text"
        inputMode="decimal"
        aria-label={label}
        value={draft ?? (value ? value.toFixed(2) : '')}
        onChange={(e) => {
          // Digits and a single point: `7.5.5` is not a number and would commit as 0.
          const [whole = '', ...rest] = e.target.value.replace(/[^0-9.]/g, '').split('.');
          const raw = rest.length > 0 ? `${whole}.${rest.join('')}` : whole;
          setDraft(raw);
          onCommit(Number(raw) || 0);
        }}
        onBlur={() => setDraft(null)}
        disabled={!isEditing}
        className="w-full bg-transparent px-3 text-left text-[12px] text-[#1C1C1C] outline-none disabled:opacity-100"
      />
      {unitSide === 'end' && adornment}
    </div>
  );
}

export function DriverPayRules({ rules, onChange, isEditing }: Props) {
  const updateRow = (id: string, patch: Partial<DriverPayRule>) => {
    onChange(rules.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  return (
    <section className="h-fit rounded-[15px] bg-white p-[22px]">
      <div>
        <h2 className="text-[20px] font-bold text-[#1C1C1C]">Driver Pay Rules</h2>
        <p className="text-[14px] font-medium text-[#000000]">
          Set driver pay methods, rates and minimum earnings by ride preference.
        </p>
      </div>

      <div className={cn(CELL_GRID, 'mt-[27px] h-[30px] rounded-[7px] bg-[#E5E5E5] px-4')}>
        <span className="text-center text-[14px] font-semibold text-[#1C1C1C]">Ride Preference</span>
        <span className="text-center text-[14px] font-semibold text-[#1C1C1C]">Pay Rule</span>
        <span className="text-center text-[14px] font-semibold text-[#1C1C1C]">Rate</span>
        <span className="text-end text-[14px] font-semibold text-[#1C1C1C]">Minimum Pay</span>
      </div>

      <div className="mt-5 space-y-[10px]">
        {rules.map((rule) => (
          <div key={rule.id} className={CELL_GRID}>
            <span className="border-b-[0.5px] border-b-[#E5E5E5] pl-2 py-1 text-[12px] font-semibold text-[#1C1C1C]">
              {rule.rideGroup}
            </span>

            <SelectPrimitive.Root
              value={rule.payRule}
              onValueChange={(v) => updateRow(rule.id, { payRule: v as PayRule })}
              disabled={!isEditing}
            >
              <SelectPrimitive.Trigger
                className={cn(
                  fieldClass(isEditing),
                  'flex items-center justify-between gap-2 px-3 text-left disabled:cursor-not-allowed',
                )}
              >
                <SelectPrimitive.Value />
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
                    {PAY_RULE_OPTIONS.map((opt) => (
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

            {/* The figure the pay rule multiplies: the unit follows the rule, the number does not. */}
            <NumericField
              value={rule.rate}
              onCommit={(rate) => updateRow(rule.id, { rate })}
              unit={rateUnit(rule.payRule)}
              unitSide="end"
              isEditing={isEditing}
              label={`Rate for ${rule.rideGroup}`}
            />

            <NumericField
              value={rule.minimumPay}
              onCommit={(minimumPay) => updateRow(rule.id, { minimumPay })}
              unit="$"
              unitSide="start"
              isEditing={isEditing}
              label={`Minimum pay for ${rule.rideGroup}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
