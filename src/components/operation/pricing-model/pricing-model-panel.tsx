// // src/components/operation/pricing-model/pricing-model-panel.tsx
// import { useState } from 'react';

// import { PRICING_MODEL_FIXTURE } from '@/mocks/fixtures/pricing-model';

// import { PricingModelSection } from './pricing-model-section';
// import { useUpdatePricingModel } from './hooks/use-pricing-model';
// import { hasChanges } from './utils/pricing-model.utils';

// export function PricingModelPanel() {
//   const data = PRICING_MODEL_FIXTURE;

//   const [draft, setDraft] = useState<Record<string, Record<string, number>>>({});
//   const [isEditing, setIsEditing] = useState(false);

//   const updateMutation = useUpdatePricingModel();

//   const handleChange = (rowId: string, columnId: string, value: number) => {
//     setDraft((prev) => ({
//       ...prev,
//       [rowId]: { ...(prev[rowId] ?? {}), [columnId]: value },
//     }));
//   };

//   const dirty = hasChanges(data.sections, draft);

//   const handleEdit = () => setIsEditing(true);

//   const handleDiscard = () => {
//     setDraft({});
//     setIsEditing(false);
//   };

//   const handleSave = () => {
//     const updates = Object.entries(draft).flatMap(([rowId, cols]) =>
//       Object.entries(cols).map(([columnId, value]) => ({ rowId, columnId, value })),
//     );

//     updateMutation.mutate(
//       { updates },
//       {
//         onSuccess: () => {
//           setIsEditing(false);
//           setDraft({});
//         },
//       },
//     );
//   };

//   return (
//     <div className="space-y-10">
//       {/* Sections */}
//       {data.sections.map((section) => (
//         <PricingModelSection
//           key={section.id}
//           section={section}
//           draft={draft}
//           onChange={handleChange}
//           isEditing={isEditing}
//         />
//       ))}

//       {/* Bottom action buttons */}
//       <div className="flex justify-end gap-3 pt-4">
//         {isEditing ? (
//           <>
//             <button
//               type="button"
//               onClick={handleDiscard}
//               disabled={updateMutation.isPending}
//               className="h-[50px] w-[200px] rounded-[10px] border border-[#1C1C1C] bg-white text-[16px] font-semibold text-[#1C1C1C] transition-colors hover:bg-[#F7F7F7] disabled:cursor-not-allowed disabled:opacity-50 shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
//             >
//               Discard Changes
//             </button>
//             <button
//               type="button"
//               onClick={handleSave}
//               disabled={!dirty || updateMutation.isPending}
//               className="h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white transition-colors hover:bg-[#333333] disabled:cursor-not-allowed disabled:bg-[#E5E5E5] disabled:text-[#9B9B9B] disabled:opacity-100"
//             >
//               {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
//             </button>
//           </>
//         ) : (
//           <button
//             type="button"
//             onClick={handleEdit}
//             className="h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white transition-colors hover:bg-[#333333]"
//           >
//             Edit
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }

// api integration

// src/components/operation/pricing-model/pricing-model-panel.tsx
// src/components/operation/pricing-model/pricing-model-panel.tsx
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

import type {
  PricingModelUpdate,
  PricingRow,
} from '@/types/pricing-model.types';

import {  NUMERIC_ROW_KEYS} from './config/pricing-model.config';
import { pricingModelQuery, useUpdatePricingModel } from './hooks/use-pricing-model';
import { PricingModelSection } from './pricing-model-section';
import { hasChanges } from './utils/pricing-model.utils';

type CellValue = string | number | null | undefined;

/** Kind ke hisaab se value ko number ya string me convert karo. */
function coerce(value: CellValue, rowKey: string): string | number | null {
  if (value === null || value === '' || value === undefined) return null;

  if (NUMERIC_ROW_KEYS.has(rowKey)) {
    const n = Number(value);
    return Number.isNaN(n) ? String(value) : n;
  }

  return String(value);
}

/** Build the PATCH body — merge draft values over originals, kind-aware. */
function buildUpdate(
  rows: PricingRow[],
  draft: Record<string, Record<string, string>>,
): Array<{ key: string; values: Record<string, string | number> }> {
  return rows.map((row) => {
    const override = draft[row.key] ?? {};
    const merged: Record<string, string | number> = {};

    for (const columnId of Object.keys(row.values)) {
      const next = override[columnId];
      const original = row.values[columnId];
      const value = next !== undefined ? next : original;
      const coerced = coerce(value, row.key); // 👈 row.key, not row.kind
      if (coerced !== null) merged[columnId] = coerced;
    }

    for (const [columnId, next] of Object.entries(override)) {
      if (!(columnId in merged) && next !== '') {
        const coerced = coerce(next, row.key); // 👈
        if (coerced !== null) merged[columnId] = coerced;
      }
    }

    return { key: row.key, values: merged };
  });
}

export function PricingModelPanel() {
  const { data, isLoading, isError, error, refetch } = useQuery(pricingModelQuery());

  const [draft, setDraft] = useState<Record<string, Record<string, string>>>({});
  const [isEditing, setIsEditing] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const updateMutation = useUpdatePricingModel();

  const handleChange = (rowKey: string, columnId: string, value: string) => {
    setDraft((prev) => ({
      ...prev,
      [rowKey]: { ...(prev[rowKey] ?? {}), [columnId]: value },
    }));
  };

  const dirty =
    !!data && hasChanges([...data.byRideType, ...data.sharedRules], draft);

  const handleEdit = () => {
    setSaveError(null);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setDraft({});
    setSaveError(null);
    setIsEditing(false);
  };

  const handleSave = () => {
    if (!data) return;

    const payload: PricingModelUpdate = {
      by_ride_type: buildUpdate(data.byRideType, draft),
      shared_rules: buildUpdate(data.sharedRules, draft),
    };

    updateMutation.mutate(
      { payload, version: data.version },
      {
        onSuccess: () => {
          setIsEditing(false);
          setDraft({});
          setSaveError(null);
        },
        onError: (err) => {
          const status =
            typeof err === 'object' && err !== null && 'response' in err
              ? (err as { response?: { status?: number } }).response?.status
              : undefined;

          if (status === 409 || status === 412) {
            setSaveError(
              'Another admin saved changes since this page loaded. Reloading the board…',
            );
            void refetch();
          } else if (status === 422) {
            setSaveError(
              'Some cells are invalid. Please check your entries and try again.',
            );
          } else {
            setSaveError('Failed to save. Please try again.');
          }
        },
      },
    );
  };

  if (isLoading) {
    return (
      <div className="p-10 text-center text-[13px] text-[#6B6B6B]">
        Loading pricing…
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex flex-col items-center gap-3 p-10 text-center">
        <p className="text-[13px] text-red-500">Couldn't load the pricing model.</p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="h-9 rounded-[8px] bg-[#1C1C1C] px-4 text-[12px] font-semibold text-white"
        >
          Retry
        </button>
        <p className="text-[11px] text-[#9B9B9B]">{String(error)}</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Error banner */}
      {saveError && (
        <div className="rounded-[10px] border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
          {saveError}
        </div>
      )}

      {/* Pricing by Ride Type */}
      <PricingModelSection
        title="Pricing by Ride Type"
        description="Set fare rates, minimum fare, and waiting charges for each ride type"
        columns={data.rides}
        rows={data.byRideType}
        draft={draft}
        onChange={handleChange}
        isEditing={isEditing}
      />

      {/* Shared Ride rule */}
      <PricingModelSection
        title="Shared Ride rule"
        description="Set passenger limits and maximum route hike for shared rides"
        columns={data.rides}
        rows={data.sharedRules}
        draft={draft}
        onChange={handleChange}
        isEditing={isEditing}
      />

      {/* Action buttons */}
      <div className="flex justify-end gap-3 pt-4">
        {isEditing ? (
          <>
            <button
              type="button"
              onClick={handleCancel}
              disabled={updateMutation.isPending}
              className="h-[50px] w-[200px] rounded-[10px] border border-[#1C1C1C] bg-white text-[16px] font-semibold text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] transition-colors hover:bg-[#F7F7F7] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Discard Changes
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={!dirty || updateMutation.isPending}
              className="h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white transition-colors hover:bg-[#333333] disabled:cursor-not-allowed disabled:bg-[#E5E5E5] disabled:text-[#9B9B9B] disabled:opacity-100"
            >
              {updateMutation.isPending ? 'Saving…' : 'Save Changes'}
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={handleEdit}
            className="h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white transition-colors hover:bg-[#333333]"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
}