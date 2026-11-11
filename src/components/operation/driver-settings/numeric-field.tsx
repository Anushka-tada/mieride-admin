import { useState } from 'react';

import { cn } from '@/utils/cn';

/**
 * A money, percentage or per-kilometre box.
 *
 * ============================================================================================
 * IT HOLDS WHAT IS BEING TYPED AND ONLY FORMATS ON BLUR
 * ============================================================================================
 *
 * Formatting on every keystroke re-renders `5` as `5.00` mid-entry, and the next digit lands on
 * a value that has already rounded — so `70` commits as `7` and no figure above 9 can be typed
 * at all. A per-kilometre rate makes it worse: `0.80` cannot be reached through `0.8` if the
 * field rewrites itself after each character. While the box is being edited `draft` is the text;
 * `null` hands display back to the stored number.
 *
 * NULL IS AN EMPTY BOX, NOT A ZERO. An unset rate falls back to the pay rule on the server, and
 * drawing it as `0.00` would show the desk a figure nobody set and save it on the next Publish.
 */
export function NumericField({
  value,
  onCommit,
  unit,
  unitSide,
  isEditing,
  label,
  decimals = 2,
  className,
}: {
  value: number | null;
  onCommit: (value: number | null) => void;
  /** The adornment: `$`, `%`, `$/Km`. Omitted on a grid cell, where the column header says it. */
  unit?: string;
  unitSide?: 'start' | 'end';
  isEditing: boolean;
  /** Every row repeats these boxes, so the unit alone does not say what this one pays. */
  label: string;
  decimals?: number;
  className?: string;
}) {
  const [draft, setDraft] = useState<string | null>(null);

  const adornment =
    unit === undefined ? null : (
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
        className,
      )}
    >
      {unitSide === 'start' && adornment}
      <input
        type="text"
        inputMode="decimal"
        aria-label={label}
        value={draft ?? (value === null ? '' : value.toFixed(decimals))}
        onChange={(e) => {
          // Digits and a single point: `7.5.5` is not a number and would commit as 0.
          const [whole = '', ...rest] = e.target.value.replace(/[^0-9.]/g, '').split('.');
          const raw = rest.length > 0 ? `${whole}.${rest.join('')}` : whole;
          setDraft(raw);
          // Emptied on purpose is an empty cell, which is not the same as a rate of nothing.
          onCommit(raw === '' ? null : Number(raw) || 0);
        }}
        onBlur={() => setDraft(null)}
        disabled={!isEditing}
        className={cn(
          'w-full bg-transparent px-3 text-[12px] text-[#1C1C1C] outline-none disabled:opacity-100',
          unit === undefined ? 'text-center' : 'text-left',
        )}
      />
      {unitSide === 'end' && adornment}
    </div>
  );
}
