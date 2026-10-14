// // src/components/operation/pricing-model/pricing-model-section.tsx
// import { cn } from '@/utils/cn';
// import type { PricingSection } from '@/types/pricing-model.types';

// import { STEP_BY_TYPE } from './config/pricing-model.config';
// import { formatValue } from './utils/pricing-model.utils';

// interface Props {
//   section: PricingSection;
//   draft: Record<string, Record<string, number>>;
//   onChange: (rowId: string, columnId: string, value: number) => void;
//   isEditing: boolean;
// }

// export function PricingModelSection({ section, draft, onChange, isEditing }: Props) {
//   return (
//     <section className="space-y-4">
//       {/* Title + description */}
//       <div>
//         <h2 className="text-[20px] font-bold text-[#000000]">{section.title}</h2>
//         <p className="text-[14px] font-medium text-[#000000]">{section.description}</p>
//       </div>

//       {/* Table */}
//       <div className="w-full overflow-x-auto">
//         <div className="min-w-fit">
//           {/* Header strip */}
//           <div className="flex items-stretch rounded-[10px] bg-[#E5E5E5] h-[60px]">
//             <div className="w-[130px] shrink-0 px-6" />
//             {section.columns.map((col) => (
//               <div
//                 key={col.id}
//                 className="flex w-[154px] shrink-0 items-center justify-center px-2 text-center text-[14px] font-semibold leading-[14px] text-[#1C1C1C]"
//               >
//                 {col.label}
//               </div>
//             ))}
//           </div>

//           {/* Rows */}
//           <div className="mt-4 space-y-1">
//             {section.rows.map((row) => (
//               <div key={row.id} className="flex items-center gap-[22px]">
//                 {/* Row label */}
//                 <div className="w-[120px] shrink-0  py-1.5">
//                   <p className="text-[12px] font-bold text-[#1C1C1C]">{row.label}</p>
//                   <p className="text-[10px] font-medium text-[#1C1C1C]">({row.unit})</p>
//                 </div>

//                 {/* Cells */}
//                 {section.columns.map((col) => {
//                   const draftValue = draft[row.id]?.[col.id];
//                   const originalValue = row.values[col.id];

//                   // Draft takes priority; fall back to the fixture value.
//                   const cellValue =
//                     draftValue !== undefined ? draftValue : originalValue;

//                   // True when the cell has a real number to show.
//                   const hasValue =
//                     cellValue !== undefined &&
//                     cellValue !== null &&
//                     Number.isFinite(cellValue);

//                   if (isEditing) {
//                     return (
//                       <div key={col.id} className="w-[130px] shrink-0 px-1.5 py-1">
//                         <input
//                           type="number"
//                           step={STEP_BY_TYPE[row.inputType] ?? '0.01'}
//                           value={hasValue ? cellValue : ''}
//                           onChange={(e) => {
//                             const raw = e.target.value;
//                             const next = raw === '' ? undefined : Number(raw);
//                             onChange(row.id, col.id, next as number);
//                           }}
//                           placeholder="Enter"
//                           className={cn(
//                             'h-[30px] w-[130px] rounded-[7px] border border-[#6B6B6B] border-[0.5px] bg-white px-2 text-center text-[14px] font-medium',
//                             'text-[#1C1C1C] outline-none transition-colors',
//                             'placeholder:text-[#6B6B6B] placeholder:font-light focus:border-[#1C1C1C]',
//                             '[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none',
//                           )}
//                         />
//                       </div>
//                     );
//                   }

//                   // View mode
//                   return (
//                     <div key={col.id} className="w-[130px] shrink-0 px-1.5 py-1">
//                       <div className="flex h-[30px] items-center justify-center rounded-[7px] bg-[#F7F7F7] text-[14px] font-medium">
//                         {hasValue ? (
//                           <span className="text-[#1C1C1C] bg-[#E5E5E5] h-full w-full rounded-[7px] flex items-center justify-center">
//                             {formatValue(row, cellValue)}
//                           </span>
//                         ) : (
//                           <span className="text-[#6B6B6B] h-full w-full rounded-[7px] flex items-center justify-center border-[#9B9B9B] border-[0.5px]">Enter</span>
//                         )}
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// after api integration

// src/components/operation/pricing-model/pricing-model-section.tsx
import { cn } from '@/utils/cn';
import type { PricingColumn, PricingRow } from '@/types/pricing-model.types';

import { STEP_BY_KIND } from './config/pricing-model.config';
import { formatValue } from './utils/pricing-model.utils';

interface Props {
  title: string;
  description: string;
  columns: PricingColumn[];
  rows: PricingRow[];
  draft: Record<string, Record<string, string>>;
  onChange: (rowKey: string, columnId: string, value: string) => void;
  isEditing: boolean;
}

export function PricingModelSection({
  title,
  description,
  columns,
  rows,
  draft,
  onChange,
  isEditing,
}: Props) {
  return (
    <section className="space-y-4">
      {/* Title + description */}
      <div>
        <h2 className="text-[20px] font-bold text-[#000000]">{title}</h2>
        <p className="text-[14px] font-medium text-[#000000]">{description}</p>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <div className="min-w-fit">
          {/* Header strip */}
          <div className="flex py-4 items-stretch rounded-[10px] bg-[#E5E5E5]">
            <div className="w-[130px] shrink-0 px-6" />
            {columns.map((col) => (
              <div
                key={col.id}
                className="flex w-[154px] shrink-0 items-center justify-center px-2 text-center text-[14px] font-semibold leading-[14px] text-[#1C1C1C]"
              >
                {col.label}
              </div>
            ))}
          </div>

          {/* Rows */}
          <div className="mt-4 space-y-[10px]">
            {rows.map((row) => (
              <div key={row.key} className="flex items-center gap-[22px]">
                {/* Row label */}
                <div className="w-[120px] shrink-0">
                  <p className="text-[12px] font-bold text-[#1C1C1C]">{row.label}</p>
                  <p className="text-[10px] font-medium text-[#1C1C1C]">({row.unit})</p>
                </div>

                {/* Cells */}
                {columns.map((col) => {
                  const draftValue = draft[row.key]?.[col.id];
                  const originalValue = row.values[col.id] ?? null;
                  const cellValue =
                    draftValue !== undefined ? draftValue : originalValue;
                  const hasValue = cellValue !== null && cellValue !== '';

                  if (isEditing) {
                    return (
                      <div key={col.id} className="w-[130px] shrink-0 ">
                        <input
                          type="text"
                          inputMode="decimal"
                          step={STEP_BY_KIND[row.kind] ?? '0.01'}
                          value={hasValue ? cellValue : ''}
                          onChange={(e) => onChange(row.key, col.id, e.target.value)}
                          placeholder="Enter"
                          className={cn(
                            'h-[30px] w-[130px] rounded-[7px] border border-[0.5px] border-[#6B6B6B] bg-white px-2 text-center text-[14px] font-medium',
                            'text-[#1C1C1C] outline-none transition-colors',
                            'placeholder:font-light placeholder:text-[#6B6B6B] focus:border-[#1C1C1C]',
                          )}
                        />
                      </div>
                    );
                  }

                  return (
                    <div key={col.id} className="w-[130px] shrink-0 ">
                      <div className="flex h-[30px] items-center justify-center rounded-[7px] bg-[#F7F7F7] text-[14px] font-medium">
                        {hasValue ? (
                          <span className="flex h-full w-full items-center justify-center rounded-[7px] bg-[#E5E5E5] text-[#1C1C1C]">
                            {formatValue(row, cellValue)}
    {/* {row.unit === '%' && (
      <span className="ml-0.5 text-[#6B6B6B]">%</span>
    )} */}
                          </span>
                        ) : (
                          <span className="flex h-full w-full items-center justify-center rounded-[7px] border-[0.5px] border-[#9B9B9B] text-[#6B6B6B]">
                            Enter
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}