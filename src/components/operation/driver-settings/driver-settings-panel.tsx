// // src/components/operation/driver-settings/driver-settings-panel.tsx
// import { useState } from 'react';

// import { DRIVER_SETTINGS_FIXTURE } from '@/mocks/fixtures/driver-settings';
// import type { AssignmentRules, DriverPayRule, PayoutSchedule } from '@/types/driver-settings.types';

// import { AssignmentRulesSection } from './assignment-rules';
// import { DriverPayRules } from './driver-pay-rules';
// import { PayoutScheduleSection } from './payout-schedule';
// import { useUpdateDriverSettings } from './hooks/use-driver-settings';

// export function DriverSettingsPanel() {
//   const [data, setData] = useState(DRIVER_SETTINGS_FIXTURE);
//   const [isEditing, setIsEditing] = useState(false);

//   const updateMutation = useUpdateDriverSettings();

//   const handleSave = () => {
//     updateMutation.mutate(data, {
//       onSuccess: () => setIsEditing(false),
//     });
//   };

//   return (
//     <div className="">
//       {/* Top: Pay Rules + Payout Schedule */}
//       <div className="grid grid-cols-[1.4fr_1fr] gap-6">
//         <DriverPayRules
//           rules={data.payRules}
//           onChange={(rules: DriverPayRule[]) => setData((d) => ({ ...d, payRules: rules }))}
//           isEditing={isEditing}
//         />
//         <PayoutScheduleSection
//           data={data.payout}
//           onChange={(patch: Partial<PayoutSchedule>) =>
//             setData((d) => ({ ...d, payout: { ...d.payout, ...patch } }))
//           }
//           isEditing={isEditing}
//         />
//       </div>

//       {/* Bottom: Assignment Rules */}
//       <AssignmentRulesSection
//         data={data.assignment}
//         onChange={(patch: Partial<AssignmentRules>) =>
//           setData((d) => ({ ...d, assignment: { ...d.assignment, ...patch } }))
//         }
//         isEditing={isEditing}
//       />

//       {/* Action button */}
//       <div className="flex justify-end">
//         {isEditing ? (
//           <button
//             type="button"
//             onClick={handleSave}
//             disabled={updateMutation.isPending}
//             className="h-[50px] w-[200px] rounded-[10px] mt-12 bg-[#1C1C1C] text-[16px] font-semibold text-white transition-colors hover:bg-[#333333] disabled:cursor-not-allowed disabled:bg-[#E5E5E5] disabled:text-[#9B9B9B]"
//           >
//             {updateMutation.isPending ? 'Saving...' : 'Save Setting'}
//           </button>
//         ) : (
//           <button
//             type="button"
//             onClick={() => setIsEditing(true)}
//             className="h-[50px] w-[200px] rounded-[10px] mt-12 bg-[#1C1C1C] text-[16px] font-semibold text-white transition-colors hover:bg-[#333333]"
//           >
//             Edit Setting
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }

// api integrated

import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

import { AssignmentRulesSection } from './assignment-rules';
import { DriverPayRules } from './driver-pay-rules';
import { PayoutScheduleSection } from './payout-schedule';
import { driverSettingsQuery, useUpdateDriverSettings } from './hooks/use-driver-settings';
import type { AssignmentRules, DriverPayRule, PayoutSchedule } from '@/types/driver-settings.types';

export function DriverSettingsPanel() {
  const { data, isLoading, isError, error, refetch } = useQuery(driverSettingsQuery());
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<typeof data | null>(null);

  const updateMutation = useUpdateDriverSettings();

  const current = draft ?? data;

  const handleEdit = () => {
    if (data) setDraft(structuredClone(data));
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!draft) return;
    updateMutation.mutate(draft, {
      onSuccess: () => {
        setIsEditing(false);
        setDraft(null);
      },
    });
  };

  if (isLoading) {
    return <div className="p-10 text-center text-[13px] text-[#6B6B6B]">Loading settings…</div>;
  }

  if (isError || !current) {
    return (
      <div className="flex flex-col items-center gap-3 p-10 text-center">
        <p className="text-[13px] text-red-500">Couldn't load driver settings.</p>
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
    <div>
      <div className="grid grid-cols-[1.4fr_1fr] gap-6">
        <DriverPayRules
          rules={current.payRules}
          onChange={(rules: DriverPayRule[]) =>
            setDraft({ ...current, payRules: rules })
          }
          isEditing={isEditing}
        />
        <PayoutScheduleSection
          data={current.payout}
          onChange={(patch: Partial<PayoutSchedule>) =>
            setDraft({ ...current, payout: { ...current.payout, ...patch } })
          }
          isEditing={isEditing}
        />
      </div>

      <AssignmentRulesSection
        data={current.assignment}
        onChange={(patch: Partial<AssignmentRules>) =>
          setDraft({ ...current, assignment: { ...current.assignment, ...patch } })
        }
        isEditing={isEditing}
      />

      <div className="flex justify-end">
        {isEditing ? (
          <button
            type="button"
            onClick={handleSave}
            disabled={updateMutation.isPending}
            className="mt-12 h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white transition-colors hover:bg-[#333333] disabled:cursor-not-allowed disabled:bg-[#E5E5E5] disabled:text-[#9B9B9B]"
          >
            {updateMutation.isPending ? 'Saving...' : 'Save Setting'}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleEdit}
            className="mt-12 h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white transition-colors hover:bg-[#333333]"
          >
            Edit Setting
          </button>
        )}
      </div>
    </div>
  );
}