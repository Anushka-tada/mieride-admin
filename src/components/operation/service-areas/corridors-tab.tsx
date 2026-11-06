
// // src/components/operation/service-areas/corridors-tab.tsx
// import { useQuery, type UseQueryResult } from '@tanstack/react-query';
// import { ListFilter, Plus, SearchX } from 'lucide-react';
// import { useMemo, useState } from 'react';

// import { type Paginated } from '@/apis/client';
// import { EmptyState } from '@/components/common/feedback/empty-state';
// import { ErrorState } from '@/components/common/feedback/error-state';
// import { Button } from '@/components/common/ui/button';
// import { FilterChips, type FilterChip } from '@/components/common/ui/filter-chips';
// import { Pagination } from '@/components/common/ui/pagination';
// import { SearchInput } from '@/components/common/ui/search-input';
// import { Skeleton } from '@/components/common/ui/skeleton';
// import { cn } from '@/utils/cn';
// import type {
//   Corridor,
//   CorridorFormCity,
//   CorridorFormData,
//   CorridorPayload,
//   CorridorRouteInput,
//   CorridorSummaryChip,
  
// } from '@/types/service-areas.types';
// import { useCreateCity } from './hooks/use-service-areas'; 

// import { chipColorFor, CORRIDOR_STATUS_COLORS } from './config/service-areas.config';
// import { CorridorFormDialog } from './corridor-form/corridor-form-dialog';
// import {
//   corridorsQuery,
//   useCreateCorridor,
//   useUpdateCorridor,
// } from './hooks/use-service-areas';
// import { searchCities } from './apis/service-areas.api';

// const FALLBACK_CHIPS: FilterChip[] = [
//   { id: 'all', label: 'All', count: 0, dotColor: '#00A431' },
// ];

// interface CorridorsSummary {
//   provinces: CorridorSummaryChip[];
//   totalAll: number;
// }

// type CorridorsPage = Paginated<Corridor, CorridorsSummary>;

// /** Every (i < j) pair of city ids, with the default Figma checkbox state. */
// function buildRoutes(cities: CorridorFormCity[]): CorridorRouteInput[] {
//   const ids = cities.filter((c) => c.id !== null).map((c) => c.id!);
//   const routes: CorridorRouteInput[] = [];
//   for (let i = 0; i < ids.length; i++) {
//     for (let j = i + 1; j < ids.length; j++) {
//       routes.push({
//         from_city_id: ids[i]!,
//         to_city_id: ids[j]!,
//         outbound_pickup_at: false,
//         outbound_dropoff_by: true,
//         return_pickup_at: false,
//         return_dropoff_by: true,
//       });
//     }
//   }
//   return routes;
// }

// export function CorridorsTab() {
//   const [search, setSearch] = useState('');
//   const [province, setProvince] = useState('all');
//   const [page, setPage] = useState(1);
//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [editingCorridor, setEditingCorridor] = useState<Corridor | null>(null);

//   const filters = { search, province, page };
//   const query = useQuery(corridorsQuery(filters));

//   const createMutation = useCreateCorridor();
//   const updateMutation = useUpdateCorridor();
//   const createCityMutation = useCreateCity(); 

//   // Chips from meta.summary.provinces — fallback if not loaded yet
//   const chips: FilterChip[] = useMemo(() => {
//     const summary = (query.data as CorridorsPage | undefined)?.summary;
//     if (!summary) return FALLBACK_CHIPS;

//     return [
//       {
//         id: 'all',
//         label: 'All',
//         count: summary.totalAll,
//         dotColor: chipColorFor('all'),
//       },
//       ...summary.provinces.map((p) => ({
//         id: p.province,
//         label: p.province,
//         count: p.count,
//         dotColor: chipColorFor(p.province),
//       })),
//     ];
//   }, [query.data]);

//   const handleCreateClick = () => {
//     setEditingCorridor(null);
//     setDialogOpen(true);
//   };

//   const handleManage = (corridor: Corridor) => {
//     setEditingCorridor(corridor);
//     setDialogOpen(true);
//   };


//     const handleSubmit = async (form: CorridorFormData) => {
//     // 1. Sirf un cities ko uthao jinka naam blank na ho
//     const filledCities = form.cities.filter((c) => c.name.trim().length > 0);

//     // 2. Duplicate naamo ko hatao
//     const uniqueCities = Array.from(
//       new Map(filledCities.map((c) => [c.name.trim().toLowerCase(), c])).values()
//     );

//     try {
//       // 3. Un cities ko dhundo jinka ID null hai
//       const newCities = uniqueCities.filter((c) => c.id === null);
      
//       // Fix 1: Map me province bhi add kar diya taaki TypeScript khush rahe
//       const uniqueNewCitiesMap = new Map<string, { name: string; province: string }>();
      
//       newCities.forEach((c) => {
//         const cityName = c.name.trim();
//         if (!uniqueNewCitiesMap.has(cityName)) {
//           uniqueNewCitiesMap.set(cityName, { 
//             name: cityName,
//             province: c.province || 'Ontario' // Fallback province
//           });
//         }
//       });

//       const citiesToCreate = Array.from(uniqueNewCitiesMap.values());
//       const createdCityIdsByName = new Map<string, number>();

//       // 4. Nayi cities create karein
//       if (citiesToCreate.length > 0) {
//         await Promise.all(
//           citiesToCreate.map(async (cityPayload) => {
//             try {
//               const createdCity = await createCityMutation.mutateAsync(cityPayload);
//               createdCityIdsByName.set(cityPayload.name, createdCity.id);
//             } catch (error: unknown) { // Fix 2: any ki jagah unknown use kiya
              
//               // Error ko safely type kiya
//               const err = error as { response?: { data?: { error?: { code?: string } } } };
//               const errorCode = err?.response?.data?.error?.code;
              
//               if (errorCode === 'CITY_ALREADY_EXISTS') {
//                 const existingCities = await searchCities(cityPayload.name);
//                 const match = existingCities.find(
//                   (c) => c.name.toLowerCase() === cityPayload.name.toLowerCase() && c.id !== null
//                 );
                
//                 if (match && match.id) {
//                   createdCityIdsByName.set(cityPayload.name, match.id);
//                 } else {
//                   // Fix 3: Error ke andar cause: error pass kar diya
//                   throw new Error(`City exists but ID not found: ${cityPayload.name}`, { cause: error });
//                 }
//               } else {
//                 throw error; 
//               }
//             }
//           })
//         );
//       }

//       // 5. Ab final cities array (Objects) banayein
//       const finalCitiesPayload = uniqueCities.map((c) => {
//         let finalId = c.id;
//         if (finalId === null) {
//           finalId = createdCityIdsByName.get(c.name.trim())!;
//         }
//         return {
//           id: finalId,
//           name: c.name.trim(),
//           province: c.province || 'Ontario',
//         };
//       });

//       // 6. Routes banane ke liye IDs nikaalein
//       const finalCityIds = finalCitiesPayload.map((c) => c.id);
//       const citiesForRoutes = finalCityIds.map((id) => ({ id, name: '' } as CorridorFormCity));
//       const routes = buildRoutes(citiesForRoutes);

//       // 7. Final Payload
//       const body: CorridorPayload = {
//         name: form.name.trim(),
//         province: 'Ontario',
//         pricing_model_id: form.pricing_model_id!,
//         ride_frequency_minutes: form.ride_frequency_minutes!,
//         direction: form.direction!,
//         cities: finalCitiesPayload, 
//         routes,
//       };

//       // 8. Save/Update
//       if (editingCorridor) {
//         updateMutation.mutate(
//           { id: editingCorridor.id, payload: body },
//           { onSuccess: () => setDialogOpen(false) }
//         );
//       } else {
//         createMutation.mutate(body, { onSuccess: () => setDialogOpen(false) });
//       }
//     } catch (error) {
//       console.error('Failed to submit corridor:', error);
//     }
//   };

//   const isSubmitting = createMutation.isPending || updateMutation.isPending;

//   return (
//     <div className="space-y-4 pt-4">
//       {/* Filter chips row */}
//       <div className="flex flex-wrap items-center gap-3">
//         <FilterChips
//           chips={chips}
//           value={province}
//           onChange={(id) => {
//             setProvince(id);
//             setPage(1);
//           }}
//         />

//         <div className="ml-auto">
//           <button
//             type="button"
//             onClick={handleCreateClick}
//             className="flex h-8.75 w-45 items-center gap-2 rounded-[7px] bg-[#1C1C1C] px-5 text-[14px] font-medium text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.20)]"
//           >
//             <Plus className="size-4" />
//             Create Corridor
//           </button>
//         </div>
//       </div>

//       {/* Search + filter + pagination */}
//       <div className="flex flex-wrap items-center gap-3">
//         <SearchInput
//           value={search}
//           onChange={(v) => {
//             setSearch(v);
//             setPage(1);
//           }}
//           placeholder="Search..."
//         />

//         <button
//           type="button"
//           aria-label="Filters"
//           className="flex size-8.75 items-center justify-center rounded-full bg-[#353535]"
//         >
//           <ListFilter className="size-5 text-[#FFFFFF]" />
//         </button>

//         {query.data && (
//           <div className="ml-auto">
//             <Pagination
//               page={query.data.page}
//               totalPages={query.data.lastPage}
//               disabled={query.isPlaceholderData}
//               onPageChange={setPage}
//             />
//           </div>
//         )}
//       </div>

//       {/* Header strip */}
//       <div className="mb-[10px] flex h-10 items-center gap-4 rounded-[10px] bg-[#E5E5E5] px-4 py-3">
//         <span className="w-[80px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
//           Sr no.
//         </span>
//         <span className="w-[120px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
//           Corridor Code
//         </span>
//         <span className="w-[160px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
//           Corridor Name
//         </span>
//         <span className="w-[120px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
//           Pricing Model
//         </span>
//         <span className="w-[300px] flex-1 text-center text-[13px] font-semibold text-[#1C1C1E]">
//           Corridor Cities
//         </span>
//         <span className="w-[150px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
//           Ride Frequency
//         </span>
//         <span className="w-[110px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
//           Status
//         </span>
//         <span className="w-[120px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
//           Action
//         </span>
//       </div>

//       <CorridorList query={query as UseQueryResult<CorridorsPage>} onManage={handleManage} />

//       <CorridorFormDialog
//         open={dialogOpen}
//         onOpenChange={setDialogOpen}
//         corridor={editingCorridor}
//         onSubmit={handleSubmit}
//         isSubmitting={isSubmitting}
//       />
//     </div>
//   );
// }

// interface ListProps {
//   query: UseQueryResult<CorridorsPage>;
//   onManage: (corridor: Corridor) => void;
// }

// function CorridorList({ query, onManage }: ListProps) {
//   if (query.isPending) {
//     return (
//       <div className="space-y-[5px]">
//         {Array.from({ length: 6 }).map((_, i) => (
//           <Skeleton key={i} className="h-[50px]" />
//         ))}
//       </div>
//     );
//   }

//   if (query.isError) {
//     return (
//       <ErrorState
//         title="Couldn't load corridors"
//         error={query.error}
//         onRetry={() => void query.refetch()}
//       />
//     );
//   }

//   const { items, page, perPage } = query.data;

//   if (items.length === 0) {
//     return <EmptyState icon={SearchX} title="No corridors found" />;
//   }

//   return (
//     <div className="space-y-[5px]">
//       {items.map((corridor, idx) => (
//         <CorridorRow
//           key={corridor.id}
//           corridor={corridor}
//           index={(page - 1) * perPage + idx + 1}
//           onManage={onManage}
//         />
//       ))}
//     </div>
//   );
// }

// function CorridorRow({
//   corridor,
//   index,
//   onManage,
// }: {
//   corridor: Corridor;
//   index: number;
//   onManage: (corridor: Corridor) => void;
// }) {
//   const cityNames = corridor.cities
//     .slice()
//     .sort((a, b) => a.position - b.position)
//     .map((c) => c.name)
//     .join(' → ');

//   return (
//     <div className="flex h-[50px] items-center gap-4 border-b border-b-[#E5E5E5] bg-white px-4 py-3">
//       <span className="w-[80px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1C]">
//         {index}.
//       </span>

//       <span className="w-[120px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1C]">
//         {corridor.code}
//       </span>

//       <span className="w-[160px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1C]">
//         {corridor.name}
//       </span>

//       <span className="w-[120px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1C]">
//         {corridor.pricing_model}
//       </span>

//       <span className="w-[300px] flex-1 text-center text-[12px] font-medium text-[#1C1C1C]">
//         {cityNames}
//       </span>

//       <span className="w-[150px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1C]">
//         {corridor.ride_frequency_minutes} Minutes
//       </span>

//       <span className="w-[110px] shrink-0 text-center">
//         <span
//           className={cn(
//             'inline-block h-[20px] w-[90px] rounded-[4px] text-[12px] font-semibold',
//             CORRIDOR_STATUS_COLORS[corridor.status] ?? 'bg-gray-100 text-gray-600',
//           )}
//         >
//           {corridor.status === 'active' ? 'Active' : 'Maintenance'}
//         </span>
//       </span>

//       <span className="w-[120px] shrink-0 text-center">
//         <Button
//           type="button"
//           onClick={() => onManage(corridor)}
//           className="h-[30px] w-[80px] rounded-[5px] bg-[#1C1C1C] text-[10px] font-medium text-white"
//         >
//           Manage
//         </Button>
//       </span>
//     </div>
//   );
// }

// src/components/operation/service-areas/corridors-tab.tsx
import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { ListFilter, Plus, SearchX } from 'lucide-react';
import { useMemo, useState } from 'react';

import { type Paginated } from '@/apis/client';
import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Button } from '@/components/common/ui/button';
import { FilterChips, type FilterChip } from '@/components/common/ui/filter-chips';
import { Pagination } from '@/components/common/ui/pagination';
import { SearchInput } from '@/components/common/ui/search-input';
import { Skeleton } from '@/components/common/ui/skeleton';
import { cn } from '@/utils/cn';
import type {
  Corridor,
  CorridorFormData,
  CorridorPayload,
  CorridorRouteInput,
  CorridorSummaryChip,
} from '@/types/service-areas.types';
import { useCreateCity } from './hooks/use-service-areas'; 

import { chipColorFor, CORRIDOR_STATUS_COLORS } from './config/service-areas.config';
import { CorridorFormDialog } from './corridor-form/corridor-form-dialog';
import {
  corridorsQuery,
  useCreateCorridor,
  useUpdateCorridor,
} from './hooks/use-service-areas';
import { searchCities } from './apis/service-areas.api';

const FALLBACK_CHIPS: FilterChip[] = [
  { id: 'all', label: 'All', count: 0, dotColor: '#00A431' },
];

interface CorridorsSummary {
  provinces: CorridorSummaryChip[];
  totalAll: number;
}

type CorridorsPage = Paginated<Corridor, CorridorsSummary>;

export function CorridorsTab() {
  const [search, setSearch] = useState('');
  const [province, setProvince] = useState('all');
  const [page, setPage] = useState(1);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCorridor, setEditingCorridor] = useState<Corridor | null>(null);

  const filters = { search, province, page };
  const query = useQuery(corridorsQuery(filters));

  const createMutation = useCreateCorridor();
  const updateMutation = useUpdateCorridor();
  const createCityMutation = useCreateCity(); 

  const chips: FilterChip[] = useMemo(() => {
    const summary = (query.data as CorridorsPage | undefined)?.summary;
    if (!summary) return FALLBACK_CHIPS;

    return [
      {
        id: 'all',
        label: 'All',
        count: summary.totalAll,
        dotColor: chipColorFor('all'),
      },
      ...summary.provinces.map((p) => ({
        id: p.province,
        label: p.province,
        count: p.count,
        dotColor: chipColorFor(p.province),
      })),
    ];
  }, [query.data]);

  const handleCreateClick = () => {
    setEditingCorridor(null);
    setDialogOpen(true);
  };

  const handleManage = (corridor: Corridor) => {
    setEditingCorridor(corridor);
    setDialogOpen(true);
  };

  const handleSubmit = async (form: CorridorFormData) => {
    const filledCities = form.cities.filter((c) => c.name.trim().length > 0);

    const uniqueCities = Array.from(
      new Map(filledCities.map((c) => [c.name.trim().toLowerCase(), c])).values()
    );

    try {
      const newCities = uniqueCities.filter((c) => c.id === null);
      
      const uniqueNewCitiesMap = new Map<string, { name: string; province: string }>();
      
      newCities.forEach((c) => {
        const cityName = c.name.trim();
        if (!uniqueNewCitiesMap.has(cityName)) {
          uniqueNewCitiesMap.set(cityName, { 
            name: cityName,
            province: c.province || 'Ontario' 
          });
        }
      });

      const citiesToCreate = Array.from(uniqueNewCitiesMap.values());
      const createdCityIdsByName = new Map<string, number>();

      if (citiesToCreate.length > 0) {
        await Promise.all(
          citiesToCreate.map(async (cityPayload) => {
            try {
              const createdCity = await createCityMutation.mutateAsync(cityPayload);
              createdCityIdsByName.set(cityPayload.name, createdCity.id);
            } catch (error: unknown) { 
              const err = error as { response?: { data?: { error?: { code?: string } } } };
              const errorCode = err?.response?.data?.error?.code;
              
              if (errorCode === 'CITY_ALREADY_EXISTS') {
                const existingCities = await searchCities(cityPayload.name);
                const match = existingCities.find(
                  (c) => c.name.toLowerCase() === cityPayload.name.toLowerCase() && c.id !== null
                );
                
                if (match && match.id) {
                  createdCityIdsByName.set(cityPayload.name, match.id);
                } else {
                  throw new Error(`City exists but ID not found: ${cityPayload.name}`, { cause: error });
                }
              } else {
                throw error; 
              }
            }
          })
        );
      }

      const finalCitiesPayload = uniqueCities.map((c) => {
        let finalId = c.id;
        if (finalId === null) {
          finalId = createdCityIdsByName.get(c.name.trim())!;
        }
        return {
          id: finalId,
          name: c.name.trim(),
          province: c.province || 'Ontario',
        };
      });

        const routes: CorridorRouteInput[] = [];
      for (let i = 0; i < finalCitiesPayload.length; i++) {
        for (let j = i + 1; j < finalCitiesPayload.length; j++) {
          const fromCity = finalCitiesPayload[i]!;
          const toCity = finalCitiesPayload[j]!;
          
          const pairId = `${fromCity.name}-${toCity.name}`;
          
          
          const timings = form.routeTimings?.[pairId] || {
            outbound_pickup_at: false,
            outbound_dropoff_by: true,
            return_pickup_at: false,
            return_dropoff_by: true,
          };

          routes.push({
            from_city_id: fromCity.id,
            to_city_id: toCity.id,
            outbound_pickup_at: timings.outbound_pickup_at,
            outbound_dropoff_by: timings.outbound_dropoff_by,
            return_pickup_at: timings.return_pickup_at,
            return_dropoff_by: timings.return_dropoff_by,
          });
        }
      }

      // 7. Final Payload
      const body: CorridorPayload = {
        name: form.name.trim(),
        province: 'Ontario',
        pricing_model_id: form.pricing_model_id!,
        ride_frequency_minutes: form.ride_frequency_minutes!,
        direction: form.direction!,
        cities: finalCitiesPayload, 
        routes, // Yahan humara updated routes array ja raha hai
      };

      // 8. Save/Update
      if (editingCorridor) {
        updateMutation.mutate(
          { id: editingCorridor.id, payload: body },
          { onSuccess: () => setDialogOpen(false) }
        );
      } else {
        createMutation.mutate(body, { onSuccess: () => setDialogOpen(false) });
      }
    } catch (error) {
      console.error('Failed to submit corridor:', error);
    }
  };

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="space-y-4 pt-4">
      {/* Filter chips row */}
      <div className="flex flex-wrap items-center gap-3">
        <FilterChips
          chips={chips}
          value={province}
          onChange={(id) => {
            setProvince(id);
            setPage(1);
          }}
        />

        <div className="ml-auto">
          <button
            type="button"
            onClick={handleCreateClick}
            className="flex h-8.75 w-45 items-center gap-2 rounded-[7px] bg-[#1C1C1C] px-5 text-[14px] font-medium text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.20)]"
          >
            <Plus className="size-4" />
            Create Corridor
          </button>
        </div>
      </div>

      {/* Search + filter + pagination */}
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="Search..."
        />

        <button
          type="button"
          aria-label="Filters"
          className="flex size-8.75 items-center justify-center rounded-full bg-[#353535]"
        >
          <ListFilter className="size-5 text-[#FFFFFF]" />
        </button>

        {query.data && (
          <div className="ml-auto">
            <Pagination
              page={query.data.page}
              totalPages={query.data.lastPage}
              disabled={query.isPlaceholderData}
              onPageChange={setPage}
            />
          </div>
        )}
      </div>

      {/* Header strip */}
      <div className="mb-[10px] flex h-10 items-center gap-4 rounded-[10px] bg-[#E5E5E5] px-4 py-3">
        <span className="w-[80px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
          Sr no.
        </span>
        <span className="w-[120px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
          Corridor Code
        </span>
        <span className="w-[160px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
          Corridor Name
        </span>
        <span className="w-[120px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
          Pricing Model
        </span>
        <span className="w-[300px] flex-1 text-center text-[13px] font-semibold text-[#1C1C1E]">
          Corridor Cities
        </span>
        <span className="w-[150px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
          Ride Frequency
        </span>
        <span className="w-[110px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
          Status
        </span>
        <span className="w-[120px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
          Action
        </span>
      </div>

      <CorridorList query={query as UseQueryResult<CorridorsPage>} onManage={handleManage} />

      <CorridorFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        corridor={editingCorridor}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}

interface ListProps {
  query: UseQueryResult<CorridorsPage>;
  onManage: (corridor: Corridor) => void;
}

function CorridorList({ query, onManage }: ListProps) {
  if (query.isPending) {
    return (
      <div className="space-y-[5px]">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-[50px]" />
        ))}
      </div>
    );
  }

  if (query.isError) {
    return (
      <ErrorState
        title="Couldn't load corridors"
        error={query.error}
        onRetry={() => void query.refetch()}
      />
    );
  }

  const { items, page, perPage } = query.data;

  if (items.length === 0) {
    return <EmptyState icon={SearchX} title="No corridors found" />;
  }

  return (
    <div className="space-y-[5px]">
      {items.map((corridor, idx) => (
        <CorridorRow
          key={corridor.id}
          corridor={corridor}
          index={(page - 1) * perPage + idx + 1}
          onManage={onManage}
        />
      ))}
    </div>
  );
}

function CorridorRow({
  corridor,
  index,
  onManage,
}: {
  corridor: Corridor;
  index: number;
  onManage: (corridor: Corridor) => void;
}) {
  const cityNames = corridor.cities
    .slice()
    .sort((a, b) => a.position - b.position)
    .map((c) => c.name)
    .join(' → ');

  return (
    <div className="flex h-[50px] items-center gap-4 border-b border-b-[#E5E5E5] bg-white px-4 py-3">
      <span className="w-[80px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1C]">
        {index}.
      </span>

      <span className="w-[120px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1C]">
        {corridor.code}
      </span>

      <span className="w-[160px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1C]">
        {corridor.name}
      </span>

      <span className="w-[120px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1C]">
        {corridor.pricing_model}
      </span>

      <span className="w-[300px] flex-1 text-center text-[12px] font-medium text-[#1C1C1C]">
        {cityNames}
      </span>

      <span className="w-[150px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1C]">
        {corridor.ride_frequency_minutes} Minutes
      </span>

      <span className="w-[110px] shrink-0 text-center">
        <span
          className={cn(
            'inline-block h-[20px] w-[90px] rounded-[4px] text-[12px] font-semibold',
            CORRIDOR_STATUS_COLORS[corridor.status] ?? 'bg-gray-100 text-gray-600',
          )}
        >
          {corridor.status === 'active' ? 'Active' : 'Maintenance'}
        </span>
      </span>

      <span className="w-[120px] shrink-0 text-center">
        <Button
          type="button"
          onClick={() => onManage(corridor)}
          className="h-[30px] w-[80px] rounded-[5px] bg-[#1C1C1C] text-[10px] font-medium text-white"
        >
          Manage
        </Button>
      </span>
    </div>
  );
}