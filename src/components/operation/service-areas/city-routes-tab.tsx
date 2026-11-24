// src/components/operation/service-areas/city-routes-tab.tsx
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
  CityRoute,
  CityRouteFormData,
  CityRouteSummaryChip,
   CityRouteStatus,
   
} from '@/types/service-areas.types';

import {
  chipColorFor,
  CITY_ROUTE_TIME_LABELS,
  CORRIDOR_STATUS_COLORS,
} from './config/service-areas.config';
import { CityRouteFormDialog } from './city-route-form/city-route-form-dialog';
import {
  cityRoutesQuery,
  useCreateCityRoute,
  useUpdateCityRoute,
  useCreateCity, 
} from './hooks/use-service-areas';
import { Can } from '@/auth'; 
import { searchCities } from './apis/service-areas.api';
import type { CityPayload } from '@/types/service-areas.types';

const FALLBACK_CHIPS: FilterChip[] = [
  { id: 'all', label: 'All', count: 0, dotColor: '#00A431' },
];

interface CityRoutesSummary {
  provinces: CityRouteSummaryChip[];
  totalAll: number;
}

type CityRoutesPage = Paginated<CityRoute, CityRoutesSummary>;

export function CityRoutesTab() {
  const [search, setSearch] = useState('');
  const [province, setProvince] = useState('all');
  const [page, setPage] = useState(1);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingRoute, setEditingRoute] = useState<CityRoute | null>(null);

  const filters = { search, province, page };
  const query = useQuery(cityRoutesQuery(filters));

  const createMutation = useCreateCityRoute();
  const updateMutation = useUpdateCityRoute();

  const chips: FilterChip[] = useMemo(() => {
    const summary = (query.data as CityRoutesPage | undefined)?.summary;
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

  const handleAddCityRoute = () => {
    setEditingRoute(null);
    setDialogOpen(true);
  };

  const handleManage = (route: CityRoute) => {
    setEditingRoute(route);
    setDialogOpen(true);
  };
  const createCityMutation = useCreateCity();


  // const handleSubmit = (form: CityRouteFormData) => {
  //   const payload = {
  //     city: form.city!,
  //     pricing_model_id: form.pricing_model_id!,
  //     ride_frequency_minutes: form.ride_frequency_minutes!,
  //     pickup_at: form.pickup_at,
  //     dropoff_by: form.dropoff_by,
  //        status: (form.status || 'active') as CityRouteStatus,
  //   };

  //   if (editingRoute) {
  //     updateMutation.mutate(
  //       { id: editingRoute.id, payload },
  //       { onSuccess: () => setDialogOpen(false) },
  //     );
  //   } else {
  //     createMutation.mutate(payload, { onSuccess: () => setDialogOpen(false) });
  //   }
  // };

 
const handleSubmit = async (form: CityRouteFormData) => {
  try {
    let cityId = form.city;

  
    if (cityId === null && form.city_name.trim().length > 0) {
      const cityName = form.city_name.trim();
      try {
        const createdCity = await createCityMutation.mutateAsync({
          name: cityName,
          province_id: form.province_id ?? undefined, 
          lat: form.lat ?? undefined,
          long: form.long ?? undefined,
        } as CityPayload);
        cityId = createdCity.id;
      } catch (error: unknown) {
        const err = error as { response?: { data?: { error?: { code?: string } } } };
        if (err?.response?.data?.error?.code === 'CITY_ALREADY_EXISTS') {
          const existing = await searchCities(cityName);
          const match = existing.find(
            (c) => c.name.toLowerCase() === cityName.toLowerCase() && c.id !== null,
          );
          if (match?.id) {
            cityId = match.id;
          } else {
            throw new Error(`City exists but ID not found: ${cityName}`, { cause: error });
          }
        } else {
          throw error;
        }
      }
    }

    if (cityId === null) {
      throw new Error('City is required');
    }

    const payload = {
      city: cityId,
      pricing_model_id: form.pricing_model_id!,
      ride_frequency_minutes: form.ride_frequency_minutes!,
      pickup_at: form.pickup_at,
      dropoff_by: form.dropoff_by,
      status: (form.status || 'active') as CityRouteStatus,
    };

    if (editingRoute) {
      updateMutation.mutate(
        { id: editingRoute.id, payload },
        { onSuccess: () => setDialogOpen(false) },
      );
    } else {
      createMutation.mutate(payload, { onSuccess: () => setDialogOpen(false) });
    }
  } catch (error) {
    console.error('Failed to submit city route:', error);
  }
};

const isSubmitting =
  createMutation.isPending ||
  updateMutation.isPending ||
  createCityMutation.isPending;

  return (
    <div className="space-y-4 pt-4">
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
             <Can permission="pricing.city-routes.create">
          <button
            type="button"
            onClick={handleAddCityRoute}
            className="flex h-8.75 w-45 items-center gap-2 rounded-[7px] bg-[#1C1C1C] px-5 text-[14px] font-medium text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.20)]"
          >
            <Plus className="size-4" />
            Add City Route
          </button>
          </Can>
        </div>
      </div>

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

      <div className="mb-[10px] flex h-10 items-center gap-4 rounded-[10px] bg-[#E5E5E5] px-4 py-3">
        <span className="w-[80px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
          Sr no.
        </span>
        <span className="w-[200px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
          City Name
        </span>
        <span className="w-[160px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
          Pricing Model
        </span>
        <span className="w-[180px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
          Ride Frequency
        </span>
        <span className="flex-1 text-center text-[12px] font-semibold text-[#1C1C1E]">
          Time Option
        </span>
        <span className="w-[120px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
          Status
        </span>
        <span className="w-[130px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1E]">
          Action
        </span>
      </div>

      <CityRouteList
        query={query as UseQueryResult<CityRoutesPage>}
        onManage={handleManage}
      />

      <CityRouteFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        cityRoute={editingRoute}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}

interface ListProps {
  query: UseQueryResult<CityRoutesPage>;
  onManage: (route: CityRoute) => void;
}

function CityRouteList({ query, onManage }: ListProps) {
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
        title="Couldn't load city routes"
        error={query.error}
        onRetry={() => void query.refetch()}
      />
    );
  }

  const { items, page, perPage } = query.data;

  if (items.length === 0) {
    return <EmptyState icon={SearchX} title="No city routes found" />;
  }

  return (
    <div className="space-y-[5px]">
      {items.map((route, idx) => (
        <CityRouteRow
          key={route.id}
          route={route}
          index={(page - 1) * perPage + idx + 1}
          onManage={onManage}
        />
      ))}
    </div>
  );
}

function CityRouteRow({
  route,
  index,
  onManage,
}: {
  route: CityRoute;
  index: number;
  onManage: (route: CityRoute) => void;
}) {
  return (
    <div className="flex h-[50px] items-center gap-4 border-b border-b-[#E5E5E5] bg-white px-4 py-3">
      <span className="w-[80px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1C]">
        {index}.
      </span>

      <span className="w-[200px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1C]">
        {route.city}
      </span>

      <span className="w-[160px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1C]">
        {route.pricing_model}
      </span>

      <span className="w-[180px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1C]">
        Every {route.ride_frequency_minutes} Minutes
      </span>

      <span className="flex flex-1 justify-center">
        <span className="inline-flex h-[20px] min-w-[100px] items-center justify-center rounded-[4px] bg-[#F0F0F0] px-3 text-[12px] font-medium text-[#1C1C1C]">
          {CITY_ROUTE_TIME_LABELS[route.time_option] ?? route.time_option}
        </span>
      </span>

      <span className="w-[120px] shrink-0 text-center">
        <span
          className={cn(
            'inline-block h-[20px] w-[100px] rounded-[4px] text-[12px] font-medium leading-[22px]',
            CORRIDOR_STATUS_COLORS[route.status] ?? 'bg-gray-100 text-gray-600',
          )}
        >
          {route.status === 'active' ? 'Active' : 'Maintenance'}
        </span>
      </span>

      <span className="flex w-[130px] shrink-0 items-center justify-center">
         <Can permission="pricing.city-routes.update">
        <Button
          type="button"
          onClick={() => onManage(route)}
          className="h-[30px] w-[100px] rounded-[5px] bg-[#1C1C1C] text-[10px] font-medium text-white"
        >
          Manage
        </Button>
        </Can>
      </span>
    </div>
  );
}