
// // src/components/operation/service-areas/corridor-form/corridor-city-row.tsx
// import { useQuery } from '@tanstack/react-query';
// import { X } from 'lucide-react';
// import { useState } from 'react';

// import cityBottom from '@/assets/icons/citybottom.svg';
// import cityMedium from '@/assets/icons/cityMedium.svg';
// import cityTop from '@/assets/icons/citytop.svg';
// import { cn } from '@/utils/cn';
// import type { CorridorFormCity } from '@/types/service-areas.types';

// import { citiesSearchQuery } from '../hooks/use-service-areas';

// interface Props {
//   index: number;
//   total: number;
//   value: CorridorFormCity;
//   onChange: (value: CorridorFormCity) => void;
//   onRemove: () => void;
//   canRemove: boolean;
// }

// export function CorridorCityRow({
//   index,
//   total,
//   value,
//   onChange,
//   onRemove,
//   canRemove,
// }: Props) {
//   const [open, setOpen] = useState(false);
//   const [query, setQuery] = useState(value.name);

//   const citiesQuery = useQuery(citiesSearchQuery(query));

//   const isFirst = index === 0;
//   const isLast = index === total - 1;
//   const icon = isFirst ? cityTop : isLast ? cityBottom : cityMedium;

//   return (
//     <div className="relative flex items-center gap-3 border-b-[0.5px] border-b-[#E5E5E5] bg-white px-[10px] py-[5px] transition-colors focus-within:border-[#1C1C1C]">
//       {/* Position icon */}
//       <div className="flex size-5 shrink-0 items-center justify-center">
//         <img src={icon} alt="" className="size-4" aria-hidden />
//       </div>

//       {/* Number badge */}
//       <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#E5E5E5] text-[12px] font-medium text-[#1C1C1C]">
//         {index + 1}
//       </span>

//       {/* City search */}
//       <div className="relative flex-1">
//         <input
//           type="text"
//           value={query}
//           onChange={(e) => {
//             setQuery(e.target.value);
//             setOpen(true);
//             onChange({ id: null, name: e.target.value });
//           }}
//           onFocus={() => setOpen(true)}
//           onBlur={() => window.setTimeout(() => setOpen(false), 150)}
//           placeholder="Add City"
//           className="h-6 w-full bg-transparent text-[14px] font-semibold text-[#1C1C1C] outline-none placeholder:font-light placeholder:text-[#6B6B6B]"
//         />

//         {open && query.length >= 2 && citiesQuery.data && (
//           <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-[220px] overflow-y-auto rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_6px_20px_0px_rgba(0,0,0,0.08)]">
//             {citiesQuery.data.filter((c) => c.id !== null).length === 0 ? (
//               <p className="px-4 py-2 text-[12px] text-[#6B6B6B]">No cities found</p>
//             ) : (
//               citiesQuery.data
//                 .filter((c) => c.id !== null)
//                 .map((city) => (
//                   <button
//                     key={city.id!}
//                     type="button"
//                     onMouseDown={(e) => e.preventDefault()}
//                     onClick={() => {
//                       onChange({ id: city.id!, name: city.name ,  province: city.province, source: city.source, });
//                       setQuery(city.name);
//                       setOpen(false);
//                     }}
//                     className="flex w-full items-center px-4 py-2 text-left text-[13px] text-[#1C1C1C] hover:bg-[#F0F0F0]"
//                   >
//                     {city.name}
//                     {city.province && (
//                       <span className="ml-2 text-[11px] text-[#6B6B6B]">
//                         — {city.province}
//                       </span>
//                     )}
//                   </button>
//                 ))
//             )}
//           </div>
//         )}
//       </div>

//       {/* Remove */}
//       <button
//         type="button"
//         onClick={onRemove}
//         disabled={!canRemove}
//         aria-label="Remove city"
//         className={cn(
//           'flex size-5 items-center justify-center transition-colors',
//           canRemove
//             ? 'text-[#1C1C1C] hover:text-[#DD4132]'
//             : 'cursor-not-allowed text-[#1C1C1C]',
//         )}
//       >
//         <X className="size-5" />
//       </button>
//     </div>
//   );
// }

// src/components/operation/service-areas/corridor-form/corridor-city-row.tsx
import { useQuery } from '@tanstack/react-query';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

import cityBottom from '@/assets/icons/citybottom.svg';
import cityMedium from '@/assets/icons/cityMedium.svg';
import cityTop from '@/assets/icons/citytop.svg';
import { cn } from '@/utils/cn';
import type { CorridorFormCity } from '@/types/service-areas.types';

import { citiesSearchQuery } from '../hooks/use-service-areas';

interface Props {
  index: number;
  total: number;
  value: CorridorFormCity;
  onChange: (value: CorridorFormCity) => void;
  onRemove: () => void;
  canRemove: boolean;
}

export function CorridorCityRow({
  index,
  total,
  value,
  onChange,
  onRemove,
  canRemove,
}: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value.name);

  // Parent se value.name externally change ho (e.g. clear hone par) to input sync ho jaye
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuery(value.name);
  }, [value.name]);

  const citiesQuery = useQuery(citiesSearchQuery(query));

  const isFirst = index === 0;
  const isLast = index === total - 1;
  const icon = isFirst ? cityTop : isLast ? cityBottom : cityMedium;

  return (
    <div className="relative flex items-center gap-3 border-b-[0.5px] border-b-[#E5E5E5] bg-white px-[10px] py-[5px] transition-colors focus-within:border-[#1C1C1C]">
      {/* Position icon */}
      <div className="flex size-5 shrink-0 items-center justify-center">
        <img src={icon} alt="" className="size-4" aria-hidden />
      </div>

      {/* Number badge */}
      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#E5E5E5] text-[12px] font-medium text-[#1C1C1C]">
        {index + 1}
      </span>

      {/* City search */}
      <div className="relative flex-1">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            onChange({ id: null, name: e.target.value });
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 150)}
          placeholder="Add City"
          className="h-6 w-full bg-transparent text-[14px] font-semibold text-[#1C1C1C] outline-none placeholder:font-light placeholder:text-[#6B6B6B]"
        />

        {open && query.length >= 2 && citiesQuery.data && (
          <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-[220px] overflow-y-auto rounded-[10px] border border-[#E5E5E5] bg-white shadow-[0px_6px_20px_0px_rgba(0,0,0,0.08)]">
            {citiesQuery.data.filter((c) => c.id !== null).length === 0 ? (
              <p className="px-4 py-2 text-[12px] text-[#6B6B6B]">
                No cities found
              </p>
            ) : (
              citiesQuery.data
                .filter((c) => c.id !== null)
                .map((city) => (
                  <button
                    key={city.id!}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      onChange({
                        id: city.id!,
                        name: city.name,
                        province: city.province,
                        source: city.source,
                      });
                      setQuery(city.name);
                      setOpen(false);
                    }}
                    className="flex w-full items-center px-4 py-2 text-left text-[13px] text-[#1C1C1C] hover:bg-[#F0F0F0]"
                  >
                    {city.name}
                    {city.province && (
                      <span className="ml-2 text-[11px] text-[#6B6B6B]">
                        — {city.province}
                      </span>
                    )}
                  </button>
                ))
            )}
          </div>
        )}
      </div>

      {/* Remove / Clear — always enabled */}
      <button
        type="button"
        onClick={onRemove}
        aria-label={canRemove ? 'Remove city' : 'Clear city'}
        className={cn(
          'flex size-5 items-center justify-center text-[#1C1C1C] transition-colors',
          'hover:text-[#DD4132]',
        )}
      >
        <X className="size-5" />
      </button>
    </div>
  );
}