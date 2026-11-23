
// import { useQuery } from '@tanstack/react-query';
// import { useState } from 'react';
// import { cn } from '@/utils/cn';

// import { AssignmentRulesSection } from './assignment-rules';
// import { DriverPayRules } from './driver-pay-rules';
// import { PayoutScheduleSection } from './payout-schedule';
// import { RateTableSection } from './rate-table-section';
// import { driverSettingsQuery, useUpdateDriverSettings } from './hooks/use-driver-settings';
// import { Can } from '@/auth'; 
// import { DriverLevelsSection } from './driver-levels-section';

// const TABS = ['Driver Pay & Payout Rules', 'Assignment Rules', 'Driver Levels'] as const;
// type Tab = typeof TABS[number];

// export function DriverSettingsPanel() {
//   const { data, isLoading, isError, error, refetch } = useQuery(driverSettingsQuery());
  
//   const [activeTab, setActiveTab] = useState<Tab>('Driver Pay & Payout Rules');
//   const [isEditing, setIsEditing] = useState(false);
//   const [draft, setDraft] = useState<typeof data | null>(null);

//   const updateMutation = useUpdateDriverSettings();
//   const current = draft ?? data;

//   const handleEdit = () => {
//     if (data) setDraft(structuredClone(data));
//     setIsEditing(true);
//   };

//   const handleDiscard = () => {
//     setDraft(null);
//     setIsEditing(false);
//   };

//   const handleSave = () => {
//     if (!draft) return;
//     updateMutation.mutate(draft, {
//       onSuccess: () => {
//         setIsEditing(false);
//         setDraft(null);
//       },
//     });
//   };

//   if (isLoading) return <div className="p-10 text-center text-[13px] text-[#6B6B6B]">Loading settings…</div>;

//   // 👇 FIX: Error UI lagaya hai
//   if (isError || !current) {
//     return (
//       <div className="flex flex-col items-center justify-center p-10 gap-3">
//         <p className="text-[14px] text-red-500 font-semibold">Failed to load driver settings.</p>
//         <pre className="text-[12px] bg-red-50 text-red-600 p-4 rounded-md max-w-2xl overflow-auto">
//           {String(error)}
//         </pre>
//         <button 
//           onClick={() => refetch()} 
//           className="mt-4 px-6 py-2 bg-[#1C1C1C] text-white rounded-[8px] text-[14px]"
//         >
//           Retry
//         </button>
//       </div>
//     );
//   }

//   // A grid figure is read under its row's pay rule — 70 is 70% of the fare where the group is on
//   // Fare Percentage and $0.70/km where it is on Per Kilometre. The card holds that choice, so the
//   // grids ask it rather than keeping a second copy that can disagree.
//   const payRuleFor = (rideGroup: string) =>
//     current.payRules.find((r) => r.id === rideGroup)?.payRule;

//   return (
//     <div className="flex flex-col gap-6">
//       {/* Top Header & Tabs */}
//       <div className="flex items-center justify-between mt-2">
//         {/* Tabs */}
//         <div className="flex gap-2 border-b border-b-[#E5E5E5] py-[1px]">
//           {TABS.map(tab => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={cn(
//                 'w-[250px] text-center py-[6px] rounded-[7px] text-[12px] font-medium transition-colors',
//                 activeTab === tab ? 'bg-[#353535] text-white' : 'text-[#1C1C1C] hover:bg-[#F7F7F7]'
//               )}
//             >
//               {tab}
//             </button>
//           ))}
//         </div>
        
//         {/* Top Right Log Button */}
//           <Can permission="drivers.settings.read">
//         <button 
//           type="button" 
//           className="bg-[#1C1C1C] text-white px-8 py-[7px] rounded-[7px] font-semibold text-[14px]"
//         >
//           Log
//         </button>
//         </Can>
//       </div>

//       {/* TAB CONTENT: Driver Pay & Payout Rules */}
//       {activeTab === 'Driver Pay & Payout Rules' && (
//         <div className="space-y-5">
//           {/* Top Row */}
//           <div className="grid grid-cols-2 gap-5">
//             <DriverPayRules
//               rules={current.payRules}
//               onChange={(rules) => setDraft({ ...current, payRules: rules })}
//               isEditing={isEditing}
//             />
//             <PayoutScheduleSection
//               data={current.payout}
//               onChange={(patch) => setDraft({ ...current, payout: { ...current.payout, ...patch } })}
//               isEditing={isEditing}
//             />
//           </div>

//           {/* The two grids. The figure a route pays is a cell of one of them: Instant Rate
//               prices a direct offer and Ride Board Rate prices the board. */}
//           <div className="grid grid-cols-2 gap-5">
//             <RateTableSection
//               title="Instant Rate"
//               subtitle="Set the rates for instant rides by ride group and driver level"
//               levels={current.levels}
//               data={current.instantRates || []}
//               payRuleFor={payRuleFor}
//               onChange={(rates) => setDraft({ ...current, instantRates: rates })}
//               isEditing={isEditing}
//             />
//             <RateTableSection
//               title="Ride Board Rate"
//               subtitle="Set the rates for ride board rides by ride group and driver level"
//               levels={current.levels}
//               data={current.rideBoardRates || []}
//               payRuleFor={payRuleFor}
//               onChange={(rates) => setDraft({ ...current, rideBoardRates: rates })}
//               isEditing={isEditing}
//             />
//           </div>
//         </div>
//       )}

//       {/* TAB CONTENT: Assignment Rules */}
//       {activeTab === 'Assignment Rules' && (
//         <AssignmentRulesSection
//           data={current.assignment}
//           onChange={(patch) => setDraft({ ...current, assignment: { ...current.assignment, ...patch } })}
//           isEditing={isEditing}
//         />
//       )}

//       {/* TAB CONTENT: Driver Levels */}
//       {activeTab === 'Driver Levels' && (
//         <DriverLevelsSection
         
//         />
//       )}

//       {/* Bottom Action Bar */}
//       <div className="flex items-center justify-between mt-4">
//         {/* Left Side: Checkbox (Only in Edit Mode) */}
//         <div>
//           {isEditing && (
//             <label className="flex cursor-pointer items-center gap-2.5 rounded-[10px] bg-[#E5E5E5] px-6 py-3 transition-colors hover:bg-[#EFEFEF]">
//               <input
//                 type="checkbox"
//                 // 👇 FIX: assignment.notifyDriverRouteChanges kiya
//                 checked={current.assignment.notifyDriverRouteChanges || false}
//                 onChange={(e) => setDraft({ 
//                   ...current, 
//                   assignment: { ...current.assignment, notifyDriverRouteChanges: e.target.checked } 
//                 })}
//                 className="size-[18px] rounded-0 border-[#ababab] accent-[#000000] focus:ring-[#1C1C1C]"
//               />
//               <span className="text-[16px] font-medium text-[#1C1C1C]">
//                 Notify driver about route changes
//               </span>
//             </label>
//           )}
//         </div>

//         {/* Right Side: Buttons */}
//         <div className="flex gap-4">
//             <Can permission="drivers.settings.update">
//           {isEditing ? (
//             <>
//               <button
//                 onClick={handleDiscard}
//                 className="h-[50px] w-[200px] rounded-[10px] bg-[#FFFFFF] border border-[#1C1C1C] text-[#1C1C1C] font-semibold text-[16px] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#F7F7F7] transition-colors"
//               >
//                 Discard
//               </button>
//               <button
//                 onClick={handleSave}
//                 disabled={updateMutation.isPending}
//                 className="h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-white font-semibold text-[16px] hover:bg-[#333333] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] disabled:opacity-50 transition-colors"
//               >
//                 {updateMutation.isPending ? 'Publishing...' : 'Publish Changes'}
//               </button>
//             </>
//           ) : (
//             <button
//               onClick={handleEdit}
//               className="h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white transition-colors hover:bg-[#333333] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
//             >
//               Edit
//             </button>
//           )}
//           </Can>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { cn } from '@/utils/cn';

import { AssignmentRulesSection } from './assignment-rules';
import { DriverPayRules } from './driver-pay-rules';
import { PayoutScheduleSection } from './payout-schedule';
import { RateTableSection } from './rate-table-section';
import { driverSettingsQuery, useUpdateDriverSettings } from './hooks/use-driver-settings';
import { Can } from '@/auth';
import { DriverLevelsSection } from './driver-levels-section';
import type { DriverLevelsData } from '@/types/driver-settings.types';

const TABS = ['Driver Pay & Payout Rules', 'Assignment Rules', 'Driver Levels'] as const;
type Tab = (typeof TABS)[number];

export function DriverSettingsPanel() {
  const { data, isLoading, isError, error, refetch } = useQuery(driverSettingsQuery());

  const [activeTab, setActiveTab] = useState<Tab>('Driver Pay & Payout Rules');
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<typeof data | null>(null);

  const updateMutation = useUpdateDriverSettings();
  const current = draft ?? data;

  const handleEdit = () => {
    if (data) setDraft(structuredClone(data));
    setIsEditing(true);
  };

  const handleDiscard = () => {
    setDraft(null);
    setIsEditing(false);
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

  const handleLevelsChange = (patch: Partial<DriverLevelsData>) => {
    if (!draft) return;

    const next: DriverLevelsData = { ...draft.levelPolicy, ...patch };

    if (patch.calculationRules) {
      next.upgradeDowngradeRules = {
        ...next.upgradeDowngradeRules,
        insufficientActivityAction: patch.calculationRules.insufficientActivity,
      };
    }
    if (patch.upgradeDowngradeRules) {
      next.calculationRules = {
        ...next.calculationRules,
        insufficientActivity: patch.upgradeDowngradeRules.insufficientActivityAction,
      };
    }

    setDraft({ ...draft, levelPolicy: next });
  };

  if (isLoading)
    return <div className="p-10 text-center text-[13px] text-[#6B6B6B]">Loading settings…</div>;

  if (isError || !current) {
    return (
      <div className="flex flex-col items-center justify-center p-10 gap-3">
        <p className="text-[14px] text-red-500 font-semibold">Failed to load driver settings.</p>
        <pre className="text-[12px] bg-red-50 text-red-600 p-4 rounded-md max-w-2xl overflow-auto">
          {String(error)}
        </pre>
        <button
          onClick={() => refetch()}
          className="mt-4 px-6 py-2 bg-[#1C1C1C] text-white rounded-[8px] text-[14px]"
        >
          Retry
        </button>
      </div>
    );
  }

  const payRuleFor = (rideGroup: string) =>
    current.payRules.find((r) => r.id === rideGroup)?.payRule;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between mt-2">
        <div className="flex gap-2 border-b border-b-[#E5E5E5] py-[1px]">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'w-[250px] text-center py-[6px] rounded-[7px] text-[12px] font-medium transition-colors',
                activeTab === tab
                  ? 'bg-[#353535] text-white'
                  : 'text-[#1C1C1C] hover:bg-[#F7F7F7]'
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <Can permission="drivers.settings.read">
          <button
            type="button"
            className="bg-[#1C1C1C] text-white px-8 py-[7px] rounded-[7px] font-semibold text-[14px]"
          >
            Log
          </button>
        </Can>
      </div>

      {activeTab === 'Driver Pay & Payout Rules' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-5">
            <DriverPayRules
              rules={current.payRules}
              onChange={(rules) => setDraft({ ...current, payRules: rules })}
              isEditing={isEditing}
            />
            <PayoutScheduleSection
              data={current.payout}
              onChange={(patch) =>
                setDraft({ ...current, payout: { ...current.payout, ...patch } })
              }
              isEditing={isEditing}
            />
          </div>

          <div className="grid grid-cols-2 gap-5">
            <RateTableSection
              title="Instant Rate"
              subtitle="Set the rates for instant rides by ride group and driver level"
              levels={current.levels}
              data={current.instantRates || []}
              payRuleFor={payRuleFor}
              onChange={(rates) => setDraft({ ...current, instantRates: rates })}
              isEditing={isEditing}
            />
            <RateTableSection
              title="Ride Board Rate"
              subtitle="Set the rates for ride board rides by ride group and driver level"
              levels={current.levels}
              data={current.rideBoardRates || []}
              payRuleFor={payRuleFor}
              onChange={(rates) => setDraft({ ...current, rideBoardRates: rates })}
              isEditing={isEditing}
            />
          </div>
        </div>
      )}

      {activeTab === 'Assignment Rules' && (
        <AssignmentRulesSection
          data={current.assignment}
          onChange={(patch) =>
            setDraft({ ...current, assignment: { ...current.assignment, ...patch } })
          }
          isEditing={isEditing}
        />
      )}

      {activeTab === 'Driver Levels' && (
        <DriverLevelsSection
          data={current.levelPolicy}
          onChange={handleLevelsChange}
          isEditing={isEditing}
          levels={current.levels}
        />
      )}

      <div className="flex items-center justify-between mt-4">
        <div>
          {isEditing && (
            <label className="flex cursor-pointer items-center gap-2.5 rounded-[10px] bg-[#E5E5E5] px-6 py-3 transition-colors hover:bg-[#EFEFEF]">
              <input
                type="checkbox"
                checked={current.assignment.notifyDriverRouteChanges || false}
                onChange={(e) =>
                  setDraft({
                    ...current,
                    assignment: {
                      ...current.assignment,
                      notifyDriverRouteChanges: e.target.checked,
                    },
                  })
                }
                className="size-[18px] rounded-0 border-[#ababab] accent-[#000000] focus:ring-[#1C1C1C]"
              />
              <span className="text-[16px] font-medium text-[#1C1C1C]">
                Notify driver about route changes
              </span>
            </label>
          )}
        </div>

        <div className="flex gap-4">
          <Can permission="drivers.settings.update">
            {isEditing ? (
              <>
                <button
                  onClick={handleDiscard}
                  className="h-[50px] w-[200px] rounded-[10px] bg-[#FFFFFF] border border-[#1C1C1C] text-[#1C1C1C] font-semibold text-[16px] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#F7F7F7] transition-colors"
                >
                  Discard
                </button>
                <button
                  onClick={handleSave}
                  disabled={updateMutation.isPending}
                  className="h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-white font-semibold text-[16px] hover:bg-[#333333] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] disabled:opacity-50 transition-colors"
                >
                  {updateMutation.isPending ? 'Publishing...' : 'Publish Changes'}
                </button>
              </>
            ) : (
              <button
                onClick={handleEdit}
                className="h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white transition-colors hover:bg-[#333333] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
              >
                Edit
              </button>
            )}
          </Can>
        </div>
      </div>
    </div>
  );
}