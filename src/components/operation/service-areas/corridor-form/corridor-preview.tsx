

// // src/components/operation/service-areas/corridor-form/corridor-preview.tsx
// import { useQuery } from '@tanstack/react-query';

// import gisRoute from '@/assets/icons/gis_route.svg';
// import { cn } from '@/utils/cn';
// import type { CorridorFormData } from '@/types/service-areas.types';

// import { pricingModelsQuery } from '../hooks/use-service-areas';

// interface Props {
//   data: CorridorFormData;
// }

// interface RoutePair {
//   id: string;
//   from: string;
//   to: string;
// }

// function buildRoutePairs(cityNames: string[]): RoutePair[] {
//   const pairs: RoutePair[] = [];
//   for (let i = 0; i < cityNames.length; i++) {
//     for (let j = i + 1; j < cityNames.length; j++) {
//       const from = cityNames[i]!;
//       const to = cityNames[j]!;
//       pairs.push({ id: `${from}-${to}`, from, to });
//     }
//   }
//   return pairs;
// }

// export function CorridorPreview({ data }: Props) {
//   const modelsQuery = useQuery(pricingModelsQuery());

//   const hasName = data.name.trim().length > 0;
//    const cityNames = data.cities
//     .map((c) => c.name.trim())
//     .filter(Boolean);
//   const pairs = buildRoutePairs(cityNames);

//   const routeLabel =
//     cityNames.length > 0 ? cityNames.join(' → ') : 'Add Stop → Add Stop';

//   const directionLabel =
//     data.direction === 'two_way'
//       ? 'Two Way'
//       : data.direction === 'one_way'
//         ? 'One Way'
//         : null;

//   const pricingModelName =
//     modelsQuery.data?.find((m) => m.id === data.pricing_model_id)?.name ?? null;

//   const summaryBits = [
//     directionLabel,
//     data.ride_frequency_minutes
//       ? `Every ${data.ride_frequency_minutes} Minutes`
//       : null,
//     pricingModelName ? `Pricing Model : ${pricingModelName}` : null,
//   ].filter(Boolean) as string[];

//   const fallbackSummary = '----- • ----- • Pricing Model : -----';

//   return (
//     <div className="space-y-[15px]">
//       <div>
//         <h2 className="text-[20px] font-bold text-[#000000]">Corridor Preview</h2>
//         <p className="text-[14px] font-medium text-[#000000]">
//           Review the corridor before saving.
//         </p>
//       </div>

//       <div className="flex items-center gap-3 rounded-[15px] bg-white p-[15px] shadow-[0px_2px_10px_0px_rgba(0,0,0,0.05)]">
//         <div className="flex size-[50px] shrink-0 items-center justify-center rounded-xl bg-[#E2FFEB]">
//           <img src={gisRoute} alt="" />
//         </div>
//         <div className="min-w-0 flex-1 space-y-0.5">
//           <p className="truncate text-[14px] font-bold text-[#1C1C1C]">
//             {hasName ? data.name : '-----'}
//           </p>
//           <p className="truncate text-[14px] font-semibold text-[#1C1C1C]">
//             {summaryBits.length > 0 ? summaryBits.join(' • ') : fallbackSummary}
//           </p>
//         </div>
//       </div>

//       <div className="flex h-[40px] items-center justify-center rounded-[10px] bg-[#F7F7F7] px-4">
//         <span
//           className={cn(
//             'text-center text-[16px]',
//             cityNames.length > 0
//               ? 'font-semibold text-[#1C1C1C]'
//               : 'font-normal text-[#6B6B6B]',
//           )}
//         >
//           {routeLabel}
//         </span>
//       </div>

//       <div className="overflow-hidden border border-[#E5E5E5]">
//         <div className="grid h-[30px] grid-cols-[2.2fr_2fr_2fr] items-center bg-[#E5E5E5] px-4">
//           <span className="text-center text-[12px] font-bold text-[#1C1C1C]">Route</span>
//           <span className="text-center text-[12px] font-bold text-[#1C1C1C]">
//             Outbound Timing
//           </span>
//           <span className="text-center text-[12px] font-bold text-[#1C1C1C]">
//             Return Timing
//           </span>
//         </div>

//         <div className="max-h-[340px] overflow-y-auto bg-white p-3">
//           {pairs.length === 0 ? (
//             <div className="flex h-[300px] items-center justify-center text-[12px] text-[#9B9B9B]">
//               Add at least 2 cities to preview routes.
//             </div>
//           ) : (
//             pairs.map((pair) => (
//               <div
//                 key={pair.id}
//                 className="grid grid-cols-[2.2fr_2fr_2fr] items-center border-b border-[#F0F0F0] px-4 py-2.5 last:border-b-0"
//               >
//                 <span className="truncate text-[14px] font-semibold text-[#1C1C1C]">
//                   {pair.from} → {pair.to}
//                 </span>

//                 <TimingGroup pickup={false} dropoff={true} />
//                 <TimingGroup pickup={false} dropoff={true} />
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// function TimingGroup({ pickup, dropoff }: { pickup: boolean; dropoff: boolean }) {
//   return (
//     <div className="flex items-center justify-center gap-2.5">
//       <TimingCheckbox label="Pickup at" checked={pickup} />
//       <TimingCheckbox label="Drop-off by" checked={dropoff} />
//     </div>
//   );
// }

// function TimingCheckbox({ label, checked }: { label: string; checked: boolean }) {
//   return (
//     <label className="flex cursor-pointer items-center gap-1.5">
//       <span
//         className={cn(
//           'flex size-3.5 items-center justify-center rounded-[2px] border transition-colors',
//           checked ? 'border-[#1C1C1C] bg-[#1C1C1C]' : 'border-[#1C1C1C] bg-white',
//         )}
//       >
//         {checked && (
//           <svg viewBox="0 0 12 12" className="size-2.5 text-white" fill="none">
//             <path
//               d="M2 6.5L4.5 9L10 3"
//               stroke="currentColor"
//               strokeWidth="2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//           </svg>
//         )}
//       </span>
//       <span className="text-[12px] font-medium text-[#1C1C1C]">{label}</span>
//     </label>
//   );
// }

// src/components/operation/service-areas/corridor-form/corridor-preview.tsx
import { useQuery } from '@tanstack/react-query';
import gisRoute from '@/assets/icons/gis_route.svg';
import { cn } from '@/utils/cn';
import type { CorridorFormData } from '@/types/service-areas.types';
import { pricingModelsQuery } from '../hooks/use-service-areas';

interface Props {
  data: CorridorFormData;
  // 👇 onChange me updater function bhi accept karega
  onChange: (patchOrUpdater: Partial<CorridorFormData> | ((prev: CorridorFormData) => Partial<CorridorFormData>)) => void;
}

interface RoutePair {
  id: string;
  from: string;
  to: string;
}

function buildRoutePairs(cityNames: string[]): RoutePair[] {
  const pairs: RoutePair[] = [];
  for (let i = 0; i < cityNames.length; i++) {
    for (let j = i + 1; j < cityNames.length; j++) {
      const from = cityNames[i]!.trim();
      const to = cityNames[j]!.trim();
      pairs.push({ id: `${from}-${to}`, from, to });
    }
  }
  return pairs;
}

export function CorridorPreview({ data, onChange }: Props) {
  const modelsQuery = useQuery(pricingModelsQuery());

  const hasName = data.name.trim().length > 0;
  const cityNames = data.cities.map((c) => c.name.trim()).filter(Boolean);
  const pairs = buildRoutePairs(cityNames);

  const routeLabel = cityNames.length > 0 ? cityNames.join(' → ') : 'Add Stop → Add Stop';

  const directionLabel =
    data.direction === 'two_way' ? 'Two Way' : data.direction === 'one_way' ? 'One Way' : null;

  const pricingModelName =
    modelsQuery.data?.find((m) => m.id === data.pricing_model_id)?.name ?? null;

  const summaryBits = [
    directionLabel,
    data.ride_frequency_minutes ? `Every ${data.ride_frequency_minutes} Minutes` : null,
    pricingModelName ? `Pricing Model : ${pricingModelName}` : null,
  ].filter(Boolean) as string[];

  const fallbackSummary = '----- • ----- • Pricing Model : -----';

  // 👇 React Stale State Fix: Functional updater use kar rahe hain
  const handleToggle = (pairId: string, field: string, value: boolean) => {
    onChange((prev) => {
      const currentTimings = prev.routeTimings || {};
      const defaultTimings = {
        outbound_pickup_at: false,
        outbound_dropoff_by: true,
        return_pickup_at: false,
        return_dropoff_by: true,
      };

      const pairTimings = currentTimings[pairId] || defaultTimings;

      return {
        routeTimings: {
          ...currentTimings,
          [pairId]: { ...pairTimings, [field]: value },
        },
      };
    });
  };

  return (
    <div className="space-y-[15px]">
      <div>
        <h2 className="text-[20px] font-bold text-[#000000]">Corridor Preview</h2>
        <p className="text-[14px] font-medium text-[#000000]">Review the corridor before saving.</p>
      </div>

      <div className="flex items-center gap-3 rounded-[15px] bg-white p-[15px] shadow-[0px_2px_10px_0px_rgba(0,0,0,0.05)]">
        <div className="flex size-[50px] shrink-0 items-center justify-center rounded-xl bg-[#E2FFEB]">
          <img src={gisRoute} alt="" />
        </div>
        <div className="min-w-0 flex-1 space-y-0.5">
          <p className="truncate text-[14px] font-bold text-[#1C1C1C]">
            {hasName ? data.name : '-----'}
          </p>
          <p className="truncate text-[14px] font-semibold text-[#1C1C1C]">
            {summaryBits.length > 0 ? summaryBits.join(' • ') : fallbackSummary}
          </p>
        </div>
      </div>

      <div className="flex h-[40px] items-center justify-center rounded-[10px] bg-[#F7F7F7] px-4">
        <span
          className={cn(
            'text-center text-[16px]',
            cityNames.length > 0 ? 'font-semibold text-[#1C1C1C]' : 'font-normal text-[#6B6B6B]'
          )}
        >
          {routeLabel}
        </span>
      </div>

      <div className="overflow-hidden border border-[#E5E5E5]">
        <div className="grid h-[30px] grid-cols-[2.2fr_2fr_2fr] items-center bg-[#E5E5E5] px-4">
          <span className="text-center text-[12px] font-bold text-[#1C1C1C]">Route</span>
          <span className="text-center text-[12px] font-bold text-[#1C1C1C]">Outbound Timing</span>
          <span className="text-center text-[12px] font-bold text-[#1C1C1C]">Return Timing</span>
        </div>

        <div className="max-h-[340px] overflow-y-auto bg-white p-3">
          {pairs.length === 0 ? (
            <div className="flex h-[300px] items-center justify-center text-[12px] text-[#9B9B9B]">
              Add at least 2 cities to preview routes.
            </div>
          ) : (
            pairs.map((pair) => {
              const timings = data.routeTimings?.[pair.id] || {
                outbound_pickup_at: false,
                outbound_dropoff_by: true,
                return_pickup_at: false,
                return_dropoff_by: true,
              };

              return (
                <div
                  key={pair.id}
                  className="grid grid-cols-[2.2fr_2fr_2fr] items-center border-b border-[#F0F0F0] px-4 py-2.5 last:border-b-0"
                >
                  <span className="truncate text-[14px] font-semibold text-[#1C1C1C]">
                    {pair.from} → {pair.to}
                  </span>

                  {/* Outbound Checkboxes */}
                  <div className="flex items-center justify-center gap-2.5">
                    <TimingCheckbox 
                      label="Pickup at" 
                      checked={timings.outbound_pickup_at} 
                      onChange={(v) => handleToggle(pair.id, 'outbound_pickup_at', v)} 
                    />
                    <TimingCheckbox 
                      label="Drop-off by" 
                      checked={timings.outbound_dropoff_by} 
                      onChange={(v) => handleToggle(pair.id, 'outbound_dropoff_by', v)} 
                    />
                  </div>

                  {/* Return Checkboxes */}
                  <div className="flex items-center justify-center gap-2.5">
                    <TimingCheckbox 
                      label="Pickup at" 
                      checked={timings.return_pickup_at} 
                      onChange={(v) => handleToggle(pair.id, 'return_pickup_at', v)} 
                    />
                    <TimingCheckbox 
                      label="Drop-off by" 
                      checked={timings.return_dropoff_by} 
                      onChange={(v) => handleToggle(pair.id, 'return_dropoff_by', v)} 
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

// Checkbox Component
function TimingCheckbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-1.5 select-none">
      {/* 👇 Yahan hidden ki jagah sr-only kiya gaya hai taaki click register ho */}
      <input 
        type="checkbox" 
        className="sr-only" 
        checked={checked} 
        onChange={(e) => onChange(e.target.checked)} 
      />
      <span
        className={cn(
          'flex size-3.5 items-center justify-center rounded-[2px] border transition-colors',
          checked ? 'border-[#1C1C1C] bg-[#1C1C1C]' : 'border-[#1C1C1C] bg-white'
        )}
      >
        {checked && (
          <svg viewBox="0 0 12 12" className="size-2.5 text-white" fill="none">
            <path d="M2 6.5L4.5 9L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <span className="text-[12px] font-medium text-[#1C1C1C]">{label}</span>
    </label>
  );
}