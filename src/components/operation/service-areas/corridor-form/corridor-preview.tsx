

// // src/components/operation/service-areas/corridor-form/corridor-preview.tsx
// import { useQuery } from '@tanstack/react-query';
// import gisRoute from '@/assets/icons/gis_route.svg';
// import { StarToggle } from '@/components/common/ui/star-toggle';
// import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/common/ui/tooltip';
// import { cn } from '@/utils/cn';
// import type { CorridorFormData } from '@/types/service-areas.types';
// import { pricingModelsQuery } from '../hooks/use-service-areas';
// import { DEFAULT_ROUTE_TIMINGS } from './corridor-form.config';


// interface Props {
//   data: CorridorFormData;
//   onChange: (patchOrUpdater: Partial<CorridorFormData> | ((prev: CorridorFormData) => Partial<CorridorFormData>)) => void;
// }

// interface RoutePair {
//   id: string;
//   from: string;
//   to: string;
// }

// /** One field of a route row. Keeps `handleToggle` from accepting a name nothing reads. */
// type RouteTimingField = keyof NonNullable<CorridorFormData['routeTimings']>[string];

// /**
//  * The column track, declared once.
//  *
//  * The header and the rows used to carry the same literal twice, so adding the fourth column
//  * meant changing two strings and a miss would show as a table whose headings sit over the wrong
//  * cells — the kind of break that looks like a styling accident rather than a missed edit.
//  */
// const ROUTE_GRID = 'grid-cols-[2fr_1.9fr_1.9fr_0.9fr]';

// function buildRoutePairs(cityNames: string[]): RoutePair[] {
//   const pairs: RoutePair[] = [];
//   for (let i = 0; i < cityNames.length; i++) {
//     for (let j = i + 1; j < cityNames.length; j++) {
//       const from = cityNames[i]!.trim();
//       const to = cityNames[j]!.trim();
//       pairs.push({ id: `${from}-${to}`, from, to });
//     }
//   }
//   return pairs;
// }

// export function CorridorPreview({ data, onChange }: Props) {
//   const modelsQuery = useQuery(pricingModelsQuery());

//   const hasName = data.name.trim().length > 0;
//   const cityNames = data.cities.map((c) => c.name.trim()).filter(Boolean);
//   const pairs = buildRoutePairs(cityNames);

//   const routeLabel = cityNames.length > 0 ? cityNames.join(' → ') : 'Add Stop → Add Stop';

//   const directionLabel =
//     data.direction === 'two_way' ? 'Two Way' : data.direction === 'one_way' ? 'One Way' : null;

//   const pricingModelName =
//     modelsQuery.data?.find((m) => m.id === data.pricing_model_id)?.name ?? null;

//   const summaryBits = [
//     directionLabel,
//     data.ride_frequency_minutes ? `Every ${data.ride_frequency_minutes} Minutes` : null,
//     pricingModelName ? `Pricing Model : ${pricingModelName}` : null,
//   ].filter(Boolean) as string[];

//   const fallbackSummary = '----- • ----- • Pricing Model : -----';

//   // TYPED TO THE SHAPE, not to `string`. A mistyped field name used to compile and then write a
//   // key the submit builder never reads, which looks exactly like a toggle that does not save.
//   const handleToggle = (pairId: string, field: RouteTimingField, value: boolean) => {
//     onChange((prev) => {
//       const currentTimings = prev.routeTimings || {};
//       const pairTimings = currentTimings[pairId] || DEFAULT_ROUTE_TIMINGS;

//       return {
//         routeTimings: {
//           ...currentTimings,
//           [pairId]: { ...pairTimings, [field]: value },
//         },
//       };
//     });
//   };

//   return (
//     <div className="space-y-[15px]">
//       <div>
//         <h2 className="text-[20px] font-bold text-[#000000]">Corridor Preview</h2>
//         <p className="text-[14px] font-medium text-[#000000]">Review the corridor before saving.</p>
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
//             cityNames.length > 0 ? 'font-semibold text-[#1C1C1C]' : 'font-normal text-[#6B6B6B]'
//           )}
//         >
//           {routeLabel}
//         </span>
//       </div>

//       <div className="overflow-hidden border border-[#E5E5E5]">
//         <div className={cn('grid h-[30px] items-center bg-[#E5E5E5] px-4', ROUTE_GRID)}>
//           <span className="text-center text-[12px] font-bold text-[#1C1C1C]">Route</span>
//           <span className="text-center text-[12px] font-bold text-[#1C1C1C]">Outbound Timing</span>
//           <span className="text-center text-[12px] font-bold text-[#1C1C1C]">Return Timing</span>
//           {/*
//             THE HEADER CARRIES THE EXPLANATION, NOT THE ROWS. A column of stars is only obvious
//             once somebody knows corridors can overlap, and repeating the sentence on every row
//             would be noise next to a control that is already labelled for a screen reader.
//           */}
//           <Tooltip>
//             <TooltipTrigger asChild>
//               <span className="cursor-help text-center text-[12px] font-bold text-[#1C1C1C] underline decoration-dotted decoration-from-font underline-offset-2">
//                 Preferred
//               </span>
//             </TooltipTrigger>
//             <TooltipContent>
//               When more than one corridor serves a journey, the preferred one prices it. Both
//               directions of a route follow the same star.
//             </TooltipContent>
//           </Tooltip>
//         </div>

//         <div className="max-h-[340px] overflow-y-auto bg-white p-3">
//           {pairs.length === 0 ? (
//             <div className="flex h-[300px] items-center justify-center text-[12px] text-[#9B9B9B]">
//               Add at least 2 cities to preview routes.
//             </div>
//           ) : (
//             pairs.map((pair) => {
//               const timings = data.routeTimings?.[pair.id] || DEFAULT_ROUTE_TIMINGS;

//               return (
//                 <div
//                   key={pair.id}
//                   className={cn(
//                     'grid items-center border-b border-[#F0F0F0] px-4 py-2.5 last:border-b-0',
//                     ROUTE_GRID,
//                   )}
//                 >
//                   <span className="truncate text-[14px] font-semibold text-[#1C1C1C]">
//                     {pair.from} → {pair.to}
//                   </span>

//                   <div className="flex items-center justify-center gap-2.5">
//                     <TimingCheckbox 
//                       label="Pickup at" 
//                       checked={timings.outbound_pickup_at} 
//                       onChange={(v) => handleToggle(pair.id, 'outbound_pickup_at', v)} 
//                     />
//                     <TimingCheckbox 
//                       label="Drop-off by" 
//                       checked={timings.outbound_dropoff_by} 
//                       onChange={(v) => handleToggle(pair.id, 'outbound_dropoff_by', v)} 
//                     />
//                   </div>

//                   <div className="flex items-center justify-center gap-2.5">
//                     <TimingCheckbox 
//                       label="Pickup at" 
//                       checked={timings.return_pickup_at} 
//                       onChange={(v) => handleToggle(pair.id, 'return_pickup_at', v)} 
//                     />
//                     <TimingCheckbox 
//                       label="Drop-off by" 
//                       checked={timings.return_dropoff_by} 
//                       onChange={(v) => handleToggle(pair.id, 'return_dropoff_by', v)} 
//                     />
//                   </div>

//                   <div className="flex items-center justify-center">
//                     <StarToggle
//                       pressed={timings.is_preferred}
//                       onPressedChange={(v) => handleToggle(pair.id, 'is_preferred', v)}
//                       aria-label={`Prefer this corridor for ${pair.from} to ${pair.to}`}
//                     />
//                   </div>
//                 </div>
//               );
//             })
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// function TimingCheckbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
//   return (
//     <label className="flex cursor-pointer items-center gap-1.5 select-none">
//       <input 
//         type="checkbox" 
//         className="sr-only" 
//         checked={checked} 
//         onChange={(e) => onChange(e.target.checked)} 
//       />
//       <span
//         className={cn(
//           'flex size-3.5 items-center justify-center rounded-[2px] border transition-colors',
//           checked ? 'border-[#1C1C1C] bg-[#1C1C1C]' : 'border-[#1C1C1C] bg-white'
//         )}
//       >
//         {checked && (
//           <svg viewBox="0 0 12 12" className="size-2.5 text-white" fill="none">
//             <path d="M2 6.5L4.5 9L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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
import { StarToggle } from '@/components/common/ui/star-toggle';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/common/ui/tooltip';
import { cn } from '@/utils/cn';
import type { CorridorFormData } from '@/types/service-areas.types';
import { pricingModelsQuery } from '../hooks/use-service-areas';
import { DEFAULT_ROUTE_TIMINGS } from './corridor-form.config';


interface Props {
  data: CorridorFormData;
  onChange: (patchOrUpdater: Partial<CorridorFormData> | ((prev: CorridorFormData) => Partial<CorridorFormData>)) => void;
}

interface RoutePair {
  id: string;
  from: string;
  to: string;
}

/** One field of a route row. Keeps `handleToggle` from accepting a name nothing reads. */
type RouteTimingField = keyof NonNullable<CorridorFormData['routeTimings']>[string];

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

  // Naya Logic: Check if it's Two Way
  const isTwoWay = data.direction === 'two_way';
  
  // Dynamic Grid: 4 columns for Two Way, 3 columns for One Way
  const routeGrid = isTwoWay 
    ? 'grid-cols-[2fr_1.9fr_1.9fr_0.9fr]' 
    : 'grid-cols-[2.5fr_2.5fr_1fr]';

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

  // TYPED TO THE SHAPE, not to `string`. A mistyped field name used to compile and then write a
  // key the submit builder never reads, which looks exactly like a toggle that does not save.
  const handleToggle = (pairId: string, field: RouteTimingField, value: boolean) => {
    onChange((prev) => {
      const currentTimings = prev.routeTimings || {};
      const pairTimings = currentTimings[pairId] || DEFAULT_ROUTE_TIMINGS;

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
        <div className={cn('grid h-[30px] items-center bg-[#E5E5E5] px-4', routeGrid)}>
          <span className="text-center text-[12px] font-bold text-[#1C1C1C]">Route</span>
          <span className="text-center text-[12px] font-bold text-[#1C1C1C]">Outbound Timing</span>
          
          {/* Sirf Two Way me Return Timing column dikhega */}
          {isTwoWay && (
            <span className="text-center text-[12px] font-bold text-[#1C1C1C]">Return Timing</span>
          )}

          {/* THE HEADER CARRIES THE EXPLANATION, NOT THE ROWS. */}
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="cursor-help text-center text-[12px] font-bold text-[#1C1C1C] underline decoration-dotted decoration-from-font underline-offset-2">
                Preferred
              </span>
            </TooltipTrigger>
            <TooltipContent>
              When more than one corridor serves a journey, the preferred one prices it. Both
              directions of a route follow the same star.
            </TooltipContent>
          </Tooltip>
        </div>

        <div className="max-h-[340px] overflow-y-auto bg-white p-3">
          {pairs.length === 0 ? (
            <div className="flex h-[300px] items-center justify-center text-[12px] text-[#9B9B9B]">
              Add at least 2 cities to preview routes.
            </div>
          ) : (
            pairs.map((pair) => {
              const timings = data.routeTimings?.[pair.id] || DEFAULT_ROUTE_TIMINGS;

              return (
                <div
                  key={pair.id}
                  className={cn(
                    'grid items-center border-b border-[#F0F0F0] px-4 py-2.5 last:border-b-0',
                    routeGrid,
                  )}
                >
                  <span className="truncate text-[14px] font-semibold text-[#1C1C1C]">
                    {pair.from} → {pair.to}
                  </span>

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

                  {/* Sirf Two Way me Return checkboxes dikhenge */}
                  {isTwoWay && (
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
                  )}

                  <div className="flex items-center justify-center">
                    <StarToggle
                      pressed={timings.is_preferred}
                      onPressedChange={(v) => handleToggle(pair.id, 'is_preferred', v)}
                      aria-label={`Prefer this corridor for ${pair.from} to ${pair.to}`}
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

function TimingCheckbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-1.5 select-none">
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