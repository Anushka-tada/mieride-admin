import { cn } from '@/utils/cn';
import type { DriverLevel, PayRule, RideRate } from '@/types/driver-settings.types';

import { NumericField } from './numeric-field';

interface Props {
  title: string;
  subtitle: string;
  /** The grid's columns, lowest rung first — rows of `driver_levels`, never a constant here. */
  levels: DriverLevel[];
  data: RideRate[];
  /** The pay rule each row is read under, so the header can say what its figures mean. */
  payRuleFor: (rideGroup: string) => PayRule | undefined;
  onChange: (data: RideRate[]) => void;
  isEditing: boolean;
}

/**
 * The four tints the design gives the ladder, keyed by the level's NAME.
 *
 * A LEVEL THE DESIGN DOES NOT DRAW GETS THE NEUTRAL HEADER rather than a colour picked for it.
 * `driver_levels` is a table the desk can add to, and inventing a tint for a fifth rung would
 * put a colour on screen that means nothing to anybody.
 */
const LEVEL_TINTS: Record<string, string> = {
  silver: 'bg-[#C0C0C0] text-[#1C1C1C]',
  gold: 'bg-[#FAEA93] text-[#1C1C1C]',
  platinum: 'bg-[#A4DEF9] text-[#1C1C1C]',
  diamond: 'bg-[#D7B9FF] text-[#1C1C1C]',
};

const tintFor = (name: string): string => LEVEL_TINTS[name.toLowerCase()] ?? 'bg-[#E5E5E5] text-[#1C1C1C]';

/** What a figure in this grid means — the same unit the row's pay rule gives it. */
const unitOf = (payRule: PayRule | undefined): string => (payRule === 'per_kilometre' ? '$/Km' : '%');

export function RateTableSection({ title, subtitle, levels, data, payRuleFor, onChange, isEditing }: Props) {
  const updateCell = (rideGroup: string, levelId: number, value: number | null) => {
    onChange(
      data.map((row) => (row.id === rideGroup ? { ...row, rates: { ...row.rates, [levelId]: value } } : row)),
    );
  };

  // The Ride Group column, then one per level. Written from the level count so a ladder the desk
  // has added a rung to still lines its header up with its cells.
  const gridTemplate = { gridTemplateColumns: `1.2fr repeat(${Math.max(levels.length, 1)}, 1fr)` };

  return (
    <section className="rounded-[15px] bg-white p-[22px] shadow-[0px_6px_20px_0px_rgba(0,0,0,0.06)]">
      <div className="mb-6">
        <h2 className="text-[20px] font-bold text-[#1C1C1C]">{title}</h2>
        <p className="text-[14px] font-medium text-[#000000]">{subtitle}</p>
      </div>

      {/* Header */}
      <div className="mb-4 grid h-[30px] items-center rounded-[7px] bg-[#E5E5E5]" style={gridTemplate}>
        <div className="flex h-full items-center rounded-l-[7px] bg-[#E5E5E5] px-4">
          <span className="text-[14px] font-semibold text-[#1C1C1C]">Ride Group</span>
        </div>
        {levels.map((level, index) => (
          <div
            key={level.id}
            className={cn(
              'flex h-full items-center justify-center',
              index === levels.length - 1 && 'rounded-r-[7px]',
              tintFor(level.name),
            )}
          >
            <span className="text-[14px] font-semibold">{level.name}</span>
          </div>
        ))}
      </div>

      {/* Rows */}
      <div className="flex flex-col">
        {data.map((row) => {
          const unit = unitOf(payRuleFor(row.id));
          return (
            <div key={row.id} className="grid items-center py-[5px]" style={gridTemplate}>
              <div className="flex h-[30px] items-center border-b-[1px] border-[#E5E5E5] pl-2">
                <span className="text-[12px] font-semibold text-[#1C1C1C]">{row.rideGroup}</span>
              </div>

              {levels.map((level) => (
                <NumericField
                  key={level.id}
                  value={row.rates[level.id] ?? null}
                  onCommit={(rate) => updateCell(row.id, level.id, rate)}
                  isEditing={isEditing}
                  label={`${title} for ${row.rideGroup} at ${level.name}, in ${unit}`}
                  className="w-[80px] justify-self-center"
                />
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
