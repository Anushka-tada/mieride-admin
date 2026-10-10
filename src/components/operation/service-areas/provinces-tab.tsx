import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { SearchX } from 'lucide-react';
import { useState } from 'react';

import { isApiError, type Paginated } from '@/apis/client';
import { EmptyState } from '@/components/common/feedback/empty-state';
import { ErrorState } from '@/components/common/feedback/error-state';
import { Pagination } from '@/components/common/ui/pagination';
import { SearchInput } from '@/components/common/ui/search-input';
import { Skeleton } from '@/components/common/ui/skeleton';
import type { Province } from '@/types/service-areas.types';

import { ProvinceRow } from './province-row';
import {
  provincesQuery,
  useCreateProvince,
  useDeleteProvince,
  useUpdateProvince,
} from './hooks/use-service-areas';

export function ProvincesTab() {
  const [provinceInput, setProvinceInput] = useState('');
  const [hstInput, setHstInput] = useState('');
  const [page, setPage] = useState(1);
  const [error, setError] = useState('');
  const [deleteError, setDeleteError] = useState('');

  const filters = { search: provinceInput, page };
  const query = useQuery(provincesQuery(filters));

  const createMutation = useCreateProvince();
  const updateMutation = useUpdateProvince();
  const deleteMutation = useDeleteProvince();

const handleAddProvince = () => {
  const name = provinceInput.trim();
  const hstValue = Number(hstInput);

  if (!name) {
    setError('Enter a province name first.');
    return;
  }
  if (!Number.isFinite(hstValue) || hstValue < 0) {
    setError('Enter a valid HST value.');
    return;
  }

  setError('');
  createMutation.mutate(
    { name, hst_percent: hstValue.toFixed(2) },
    {
      onSuccess: () => {
        setProvinceInput('');
        setHstInput('');
        setPage(1);
      },
    },
  );
};

  const handleDelete = (id: number) => {
    setDeleteError('');
    deleteMutation.mutate(id, {
      onError: (err) => {
        if (isApiError(err) && err.status === 409) {
          setDeleteError(
            'Cannot delete — one or more corridors or cities still reference this province.',
          );
        } else {
          setDeleteError('Failed to delete. Please try again.');
        }
      },
    });
  };

  return (
    <div className="space-y-4 pt-4">
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={provinceInput}
          onChange={(v) => {
            setProvinceInput(v);
            setError('');
            setPage(1);
          }}
          placeholder="Search province"
        />

        <input
          type="text"
          inputMode="decimal"
          value={hstInput}
          onChange={(e) => {
            setHstInput(e.target.value);
            setError('');
          }}
          placeholder="HST (%)"
          className="h-[35px] w-[100px] rounded-[7px] border border-[0.5px] border-[#ababab] bg-white px-2.25 text-[12px] text-[#6B6B6B] outline-none"
        />

        <button
          type="button"
          onClick={handleAddProvince}
          disabled={createMutation.isPending}
          className="h-[35px] w-[120px] rounded-[7px] bg-[#1C1C1C] text-[14px] font-medium text-white disabled:opacity-50"
        >
          {createMutation.isPending ? 'Adding...' : 'Add Province'}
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

      {error && <p className="text-[12px] text-[#E53935]">{error}</p>}
      {deleteError && (
        <p className="rounded-[8px] border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-2 text-[12px] text-[#B91C1C]">
          {deleteError}
        </p>
      )}

      <div className="flex h-10 items-center gap-4 rounded-[10px] bg-[#E5E5E5] px-4 py-3">
        <span className="w-[200px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1C]">
          Sr no.
        </span>
        <span className="w-[400px] shrink-0 pl-6 text-center text-[13px] font-medium text-[#1C1C1C]">
          Province
        </span>
        <span className="w-[210px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1C]">
          HST(%)
        </span>
        <span className="w-[350px] shrink-0 text-center text-[12px] font-semibold text-[#1C1C1C]">
          Action
        </span>
      </div>

      <ProvinceList
        query={query}
       onUpdate={(id, hstPercent) =>
 updateMutation.mutate({ id, hst_percent: String(hstPercent) })
}
        onDelete={handleDelete}
        updatingId={
          updateMutation.isPending
            ? (updateMutation.variables as { id: number } | undefined)?.id
            : undefined
        }
        deletingId={
          deleteMutation.isPending
            ? (deleteMutation.variables as number | undefined)
            : undefined
        }
      />
    </div>
  );
}

interface ListProps {
  query: UseQueryResult<Paginated<Province>>;
 onUpdate: (id: number, hstPercent: string) => void;
  onDelete: (id: number) => void;
  updatingId?: number;
  deletingId?: number;
}

function ProvinceList({ query, onUpdate, onDelete, updatingId, deletingId }: ListProps) {
  if (query.isPending) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-[60px] rounded-xl" />
        ))}
      </div>
    );
  }

  if (query.isError) {
    return (
      <ErrorState
        title="Couldn't load provinces"
        error={query.error}
        onRetry={() => void query.refetch()}
      />
    );
  }

  const { items, page, perPage } = query.data;

  if (items.length === 0) {
    return <EmptyState icon={SearchX} title="No provinces found" />;
  }

  return (
    <div className="space-y-2">
      {items.map((province, idx) => (
        <ProvinceRow
          key={province.id}
          province={province}
          index={(page - 1) * perPage + idx + 1}
          onUpdate={onUpdate}
          onDelete={onDelete}
          isUpdating={updatingId === province.id}
          isDeleting={deletingId === province.id}
        />
      ))}
    </div>
  );
}