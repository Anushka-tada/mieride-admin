// // src/components/operation/service-areas/corridor-form/corridor-preview.tsx
// import gisRoute from '@/assets/icons/gis_route.svg';
// import { cn } from '@/utils/cn';
// import type { CorridorFormData, RoutePair, TimingChoice } from '@/types/service-areas.types';

// interface Props {
//   data: CorridorFormData;
// }

// /** Build every ordered pair (i<j) from the filled cities. */
// function buildRoutePairs(cities: string[]): RoutePair[] {
//   const pairs: RoutePair[] = [];
//   for (let i = 0; i < cities.length; i++) {
//     for (let j = i + 1; j < cities.length; j++) {
//       const from = cities[i]!;
//       const to = cities[j]!;
//       pairs.push({ id: `${from}-${to}`, from, to });
//     }
//   }
//   return pairs;
// }

// /** Default timing state — dropoff checked, pickup unchecked (matches Figma). */
// const DEFAULT_OUTBOUND: TimingChoice = { pickup: false, dropoff: true };
// const DEFAULT_RETURN: TimingChoice = { pickup: false, dropoff: true };

// export function CorridorPreview({ data }: Props) {
//   const hasName = data.name.trim().length > 0;
//   const cities = data.cities.map((c) => c.trim()).filter(Boolean);
//   const pairs = buildRoutePairs(cities);

//   const routeLabel = cities.length > 0 ? cities.join(' → ') : 'Add Stop → Add Stop';

//   // 👇 direction may be null — only include when picked
//   const directionLabel =
//     data.direction === 'two_way'
//       ? 'Two Way'
//       : data.direction === 'one_way'
//         ? 'One Way'
//         : null;

//   const summaryBits = [
//     directionLabel,
//     data.ride_frequency ? `Every ${data.ride_frequency} Minutes` : null,
//     data.pricing_model ? `Pricing Model : ${data.pricing_model}` : null,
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

//       {/* Summary card */}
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

//       {/* Route strip */}
//      <div className="flex h-[40px] items-center justify-center rounded-[10px] bg-[#F7F7F7] px-4">
//   <span
//     className={cn(
//       'text-center text-[16px]',
//       cities.length > 0
//         ? 'font-semibold text-[#1C1C1C]' 
//         : 'font-normal text-[#6B6B6B]',    
//     )}
//   >
//     {routeLabel}
//   </span>
// </div>

//       {/* Pairs table */}
//       <div className="overflow-hidden border border-[#E5E5E5]">
//         {/* Header */}
//         <div className="grid grid-cols-[2.2fr_2fr_2fr] bg-[#E5E5E5] px-4 h-[30px] items-center">
//           <span className="text-[12px] text-center font-bold text-[#1C1C1C]">Route</span>
//           <span className="text-center text-[12px] font-bold text-[#1C1C1C]">
//             Outbound Timing
//           </span>
//           <span className="text-center text-[12px] font-bold text-[#1C1C1C]">
//             Return Timing
//           </span>
//         </div>

//         {/* Body */}
//         <div className="max-h-[340px] overflow-y-auto bg-white p-3">
//           {pairs.length === 0 ? (
//             <div className="flex h-[300px] items-center justify-center text-[12px] text-[#9B9B9B]">
            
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

//                 <TimingGroup choice={DEFAULT_OUTBOUND} />
//                 <TimingGroup choice={DEFAULT_RETURN} />
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// /** Pickup + Drop-off checkboxes for one timing column. */
// function TimingGroup({ choice }: { choice: TimingChoice }) {
//   return (
//     <div className="flex items-center justify-center gap-2.5">
//       <TimingCheckbox label="Pickup at" checked={choice.pickup} />
//       <TimingCheckbox label="Drop-off by" checked={choice.dropoff} />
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
      const from = cityNames[i]!;
      const to = cityNames[j]!;
      pairs.push({ id: `${from}-${to}`, from, to });
    }
  }
  return pairs;
}

export function CorridorPreview({ data }: Props) {
  const modelsQuery = useQuery(pricingModelsQuery());

  const hasName = data.name.trim().length > 0;
  const cityNames = data.cities
    .filter((c) => c.id !== null)
    .map((c) => c.name.trim())
    .filter(Boolean);
  const pairs = buildRoutePairs(cityNames);

  const routeLabel =
    cityNames.length > 0 ? cityNames.join(' → ') : 'Add Stop → Add Stop';

  const directionLabel =
    data.direction === 'two_way'
      ? 'Two Way'
      : data.direction === 'one_way'
        ? 'One Way'
        : null;

  const pricingModelName =
    modelsQuery.data?.find((m) => m.id === data.pricing_model_id)?.name ?? null;

  const summaryBits = [
    directionLabel,
    data.ride_frequency_minutes
      ? `Every ${data.ride_frequency_minutes} Minutes`
      : null,
    pricingModelName ? `Pricing Model : ${pricingModelName}` : null,
  ].filter(Boolean) as string[];

  const fallbackSummary = '----- • ----- • Pricing Model : -----';

  return (
    <div className="space-y-[15px]">
      <div>
        <h2 className="text-[20px] font-bold text-[#000000]">Corridor Preview</h2>
        <p className="text-[14px] font-medium text-[#000000]">
          Review the corridor before saving.
        </p>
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
            cityNames.length > 0
              ? 'font-semibold text-[#1C1C1C]'
              : 'font-normal text-[#6B6B6B]',
          )}
        >
          {routeLabel}
        </span>
      </div>

      <div className="overflow-hidden border border-[#E5E5E5]">
        <div className="grid h-[30px] grid-cols-[2.2fr_2fr_2fr] items-center bg-[#E5E5E5] px-4">
          <span className="text-center text-[12px] font-bold text-[#1C1C1C]">Route</span>
          <span className="text-center text-[12px] font-bold text-[#1C1C1C]">
            Outbound Timing
          </span>
          <span className="text-center text-[12px] font-bold text-[#1C1C1C]">
            Return Timing
          </span>
        </div>

        <div className="max-h-[340px] overflow-y-auto bg-white p-3">
          {pairs.length === 0 ? (
            <div className="flex h-[300px] items-center justify-center text-[12px] text-[#9B9B9B]">
              Add at least 2 cities to preview routes.
            </div>
          ) : (
            pairs.map((pair) => (
              <div
                key={pair.id}
                className="grid grid-cols-[2.2fr_2fr_2fr] items-center border-b border-[#F0F0F0] px-4 py-2.5 last:border-b-0"
              >
                <span className="truncate text-[14px] font-semibold text-[#1C1C1C]">
                  {pair.from} → {pair.to}
                </span>

                <TimingGroup pickup={false} dropoff={true} />
                <TimingGroup pickup={false} dropoff={true} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function TimingGroup({ pickup, dropoff }: { pickup: boolean; dropoff: boolean }) {
  return (
    <div className="flex items-center justify-center gap-2.5">
      <TimingCheckbox label="Pickup at" checked={pickup} />
      <TimingCheckbox label="Drop-off by" checked={dropoff} />
    </div>
  );
}

function TimingCheckbox({ label, checked }: { label: string; checked: boolean }) {
  return (
    <label className="flex cursor-pointer items-center gap-1.5">
      <span
        className={cn(
          'flex size-3.5 items-center justify-center rounded-[2px] border transition-colors',
          checked ? 'border-[#1C1C1C] bg-[#1C1C1C]' : 'border-[#1C1C1C] bg-white',
        )}
      >
        {checked && (
          <svg viewBox="0 0 12 12" className="size-2.5 text-white" fill="none">
            <path
              d="M2 6.5L4.5 9L10 3"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className="text-[12px] font-medium text-[#1C1C1C]">{label}</span>
    </label>
  );
}