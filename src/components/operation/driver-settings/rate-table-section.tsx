import { cn } from '@/utils/cn';
import type { RideRate } from '@/types/driver-settings.types';

interface Props {
  title: string;
  subtitle: string;
  data: RideRate[];
  onChange: (data: RideRate[]) => void;
  isEditing: boolean;
}

const CELL_GRID = 'grid grid-cols-[1.2fr_1fr_1fr_1fr_1fr] items-center ';

// Figma matching colors
const headerColors = {
  silver: 'bg-[#C0C0C0] text-[#1C1C1C]',
  gold: 'bg-[#FAEA93] text-[#1C1C1C]',
  platinum: 'bg-[#A4DEF9] text-[#1C1C1C]',
  diamond: 'bg-[#D7B9FF] text-[#1C1C1C]',
};

export function RateTableSection({ title, subtitle, data, onChange, isEditing }: Props) {
  const updateRow = (id: string, field: keyof RideRate, value: string) => {
    onChange(data.map(r => r.id === id ? { ...r, [field]: Number(value) || 0 } : r));
  };

  return (
    <section className="rounded-[15px] bg-white p-[22px] shadow-[0px_6px_20px_0px_rgba(0,0,0,0.06)]">
      <div className="mb-6">
        <h2 className="text-[20px] font-bold text-[#1C1C1C]">{title}</h2>
        <p className="text-[14px] font-medium text-[#000000]">{subtitle}</p>
      </div>

      {/* Header */}
      <div className={cn(CELL_GRID, 'h-[30px] mb-4 bg-[#E5E5E5] rounded-[7px]')}>
        <div className="flex h-full items-center bg-[#E5E5E5] rounded-tl-[7px] rounded-bl-[7px] px-4">
          <span className="text-[14px] font-semibold text-[#1C1C1C]">Ride Preference</span>
        </div>
        <div className={cn('flex h-full items-center justify-center', headerColors.silver)}>
          <span className="text-[14px] font-semibold">Silver</span>
        </div>
        <div className={cn('flex h-full items-center justify-center', headerColors.gold)}>
          <span className="text-[14px] font-semibold">Gold</span>
        </div>
        <div className={cn('flex h-full items-center justify-center', headerColors.platinum)}>
          <span className="text-[14px] font-semibold">Platinum</span>
        </div>
       <div className={cn('flex h-full items-center justify-center rounded-tr-[7px] rounded-br-[7px]', headerColors.diamond)}>
          <span className="text-[14px] font-semibold">Diamond</span>
        </div>
      </div>

      {/* Rows */}
      <div className="flex flex-col">
        {data.map(row => (
          <div key={row.id} className={cn(CELL_GRID, 'py-[5px]')}>
            
            {/* Ride Preference (with bottom border) */}
            <div className="flex h-[30px] items-center border-b-[1px] border-[#E5E5E5] pl-2">
              <span className="text-[12px] font-semibold text-[#1C1C1C]">{row.rideGroup}</span>
            </div>
            
            {/* Rate Inputs */}
            {(['silver', 'gold', 'platinum', 'diamond'] as const).map(level => (
              <input
                key={level}
                type="number"
                value={row[level]}
                onChange={(e) => updateRow(row.id, level, e.target.value)}
                disabled={!isEditing}
                className={cn(
                  'h-[30px]  w-[80px] flex justify-center rounded-[7px] px-3 text-center text-[12px] font-medium text-[#1C1C1C] outline-none transition-colors disabled:opacity-100',
                  isEditing ? 'border border-[#D4D4D4] bg-white' : 'border border-transparent bg-[#E5E5E5]'

                )}
                style={{justifySelf:"center"}}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}