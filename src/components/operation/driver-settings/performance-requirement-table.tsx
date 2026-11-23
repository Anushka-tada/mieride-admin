// //C:\Users\J s\OneDrive\Desktop\Project\mieride-admin-panel\src\components\operation\driver-settings\performance-requirement-table.tsx

// import { cn } from '@/utils/cn';
// import type { DriverLevel } from '@/types/driver-settings.types';



// interface Props {
//   levels: DriverLevel[];
// }

// const LEVEL_TINTS: Record<string, string> = {
//   silver: 'bg-[#C0C0C0] text-[#1C1C1C]',
//   gold: 'bg-[#FAEA93] text-[#1C1C1C]',
//   platinum: 'bg-[#A4DEF9] text-[#1C1C1C]',
//   diamond: 'bg-[#D7B9FF] text-[#1C1C1C]',
// };

// export function PerformanceRequirementTable({ levels }: Props) {
//   const metrics = [
//     { label: 'Acceptance Rate', values: ['Statng Level', '75%', '85%', '92%'] },
//     { label: 'Completion Rate', values: ['Statng Level', '90%', '95%', '98%'] },
//     { label: 'On-Time Pickup', values: ['Statng Level', '75%', '85%', '92%'] },
//     { label: 'Rider Rating', values: ['Statng Level', '4.50', '4.70', '4.85'] },
//   ];

//   const gridTemplate = {
//     gridTemplateColumns: `1.2fr repeat(${Math.max(levels.length, 1)}, 1fr)`,
//   };

//   return (
//     <div className="space-y-3">
//       <div className="mb-4 grid h-[30px] items-center rounded-[7px] bg-[#E5E5E5]" style={gridTemplate}>
//         <div className="flex h-full items-center rounded-l-[7px] bg-[#E5E5E5] px-4">
//           <span className="text-[13px] font-semibold text-[#1C1C1C]">Ride Group</span>
//         </div>
//         {levels.map((level, index) => (
//           <div
//             key={level.id}
//             className={cn(
//               'flex h-full items-center justify-center',
//               index === levels.length - 1 && 'rounded-r-[7px]',
//               LEVEL_TINTS[level.name.toLowerCase()] ?? 'bg-[#E5E5E5] text-[#1C1C1C]',
//             )}
//           >
//             <span className="text-[13px] font-semibold">{level.name}</span>
//           </div>
//         ))}
//       </div>

//       <div className="flex flex-col">
//         {metrics.map((row, i) => (
//           <div key={i} className="grid items-center py-[5px]" style={gridTemplate}>
//             <div className="flex h-[30px] items-center border-b-[1px] border-[#E5E5E5] pl-2">
//               <span className="text-[12px] font-semibold text-[#1C1C1C]">{row.label}</span>
//             </div>
//             {row.values.map((val, idx) => (
//               <div key={idx} className="flex h-[30px] items-center justify-center border-b-[1px] border-[#E5E5E5]">
//                 <span className="text-[12px] font-medium text-[#1C1C1C]">{val}</span>
//               </div>
//             ))}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import { cn } from '@/utils/cn';
import type { DriverLevel, LevelMetric } from '@/types/driver-settings.types';

// 👇 1. Dedicated type banaya taaki TS ko exact pata chale
export type RequirementData = {
  driverLevelId: number;
  metric: LevelMetric;
  threshold: number | null;
};

interface Props {
  levels: DriverLevel[];
  requirements: RequirementData[];
  onChange: (updatedRequirements: RequirementData[]) => void;
  isEditing: boolean;
}

const LEVEL_TINTS: Record<string, string> = {
  silver: 'bg-[#C0C0C0] text-[#1C1C1C]',
  gold: 'bg-[#FAEA93] text-[#1C1C1C]',
  platinum: 'bg-[#A4DEF9] text-[#1C1C1C]',
  diamond: 'bg-[#D7B9FF] text-[#1C1C1C]',
};

const METRIC_LABELS: Record<string, string> = {
  acceptance_rate: 'Acceptance Rate',
  completion_rate: 'Completion Rate',
  on_time_pickup: 'On-Time Pickup',
  rider_rating: 'Rider Rating',
};

const METRICS: LevelMetric[] = ['acceptance_rate', 'completion_rate', 'on_time_pickup', 'rider_rating'];

export function PerformanceRequirementTable({ levels, requirements, onChange, isEditing }: Props) {
  const gridTemplate = {
    gridTemplateColumns: `1.2fr repeat(${Math.max(levels.length, 1)}, 1fr)`,
  };

  const getRequirement = (driverLevelId: number, metric: LevelMetric) => {
    return requirements.find((r) => r.driverLevelId === driverLevelId && r.metric === metric);
  };

   const handleValueChange = (driverLevelId: number, metric: LevelMetric, value: string) => {
    const numericValue = value === '' ? null : Number(value);
    

    const updated = [...requirements];
    
    const existingIndex = updated.findIndex(
      (r) => r.driverLevelId === driverLevelId && r.metric === metric
    );

    if (existingIndex >= 0) {
      const existingReq = updated[existingIndex] as RequirementData;
      updated[existingIndex] = {
        driverLevelId: existingReq.driverLevelId,
        metric: existingReq.metric,
        threshold: numericValue,
      };
    } else {
      const newRequirement: RequirementData = {
        driverLevelId,
        metric,
        threshold: numericValue,
      };
      updated.push(newRequirement);
    }
    
    onChange(updated);
  };

  return (
    <div className="space-y-3">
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
              LEVEL_TINTS[level.name.toLowerCase()] ?? 'bg-[#E5E5E5] text-[#1C1C1C]',
            )}
          >
            <span className="text-[14px] font-semibold">{level.name}</span>
          </div>
        ))}
      </div>

    
      <div className="flex flex-col">
        {METRICS.map((metric) => (
          <div key={metric} className="grid items-center py-[5px]" style={gridTemplate}>
            <div className="flex h-[30px] items-center border-b-[1px] border-[#E5E5E5] pl-2">
              <span className="text-[12px] font-semibold text-[#1C1C1C]">
                {METRIC_LABELS[metric] ?? metric}
              </span>
            </div>
            {levels.map((level) => {
              const req = getRequirement(level.id, metric);
              const displayValue = req?.threshold !== null && req?.threshold !== undefined 
                ? req.threshold 
                : '';

              return (
                <div key={level.id} className="flex h-[30px] items-center justify-center border-b-[1px] border-[#E5E5E5] px-2">
                  
                  {/* 👇 YAHAN CONDITION LAGAYI HAI */}
                  {isEditing ? (
                    <input
                      type="number"
                      step="any"
                      value={displayValue}
                      onChange={(e) => handleValueChange(level.id, metric, e.target.value)}
                      className="w-full bg-transparent text-center text-[12px] font-medium outline-none"
                      placeholder="—"
                    />
                  ) : (
                    <span className="text-[12px] font-medium text-[#1C1C1C]">
                      {displayValue !== '' ? displayValue : <span className="text-[#9CA3AF]">-</span>}
                    </span>
                  )}
                  
                </div>
              );
            })}
          </div>
        ))}
      </div>
   
    </div>
  );
}