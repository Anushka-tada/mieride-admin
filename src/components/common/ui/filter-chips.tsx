// src/components/common/ui/filter-chips.tsx
import { cn } from '@/utils/cn';
import location from "@/assets/icons/green_location.svg"

export interface FilterChip {
  id: string;
  label: string;
  count?: number;
  /** Dot color — hex string like '#00A431'. */
  dotColor?: string;
}

interface Props {
  chips: FilterChip[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
}

export function FilterChips({ chips, value, onChange, className }: Props) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {chips.map((chip) => {
        const isActive = chip.id === value;
        return (
          <button
            key={chip.id}
            type="button"
            onClick={() => onChange(chip.id)}
            className={cn(
              'flex h-8.75 items-center gap-2 rounded-[7px] px-[15px] text-[12px] font-medium transition-colors font-semibold',
              isActive
                ? 'bg-[#1C1C1C] text-white'
                : 'border border-[#E5E5E5] border-[0.5px] bg-white text-[#1C1C1E] hover:border-gray-300',
            )}
          >
            {chip.dotColor && (
              <img
                className="size-3 rounded-full"
               src={location}
              />
            )}
            <span>
              {chip.label}
              {chip.count !== undefined && (
                <span className={cn('ml-1 ')}>
                  ({chip.count})
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}