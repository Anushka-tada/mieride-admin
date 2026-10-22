// src/components/operation/cancellation/cancellation-panel.tsx
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { cancellationSettingsQuery} from './hooks/use-cancellation';

export function CancellationPanel() {
  const { isLoading } = useQuery(cancellationSettingsQuery());
  const [isEditing, setIsEditing] = useState(false);
  // const [draft, setDraft] = useState<typeof data | null>(null);
  // const updateMutation = useUpdateCancellationSettings();

  if (isLoading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="flex flex-col gap-6">
      {/* Top Header */}
      <div className="flex items-center justify-between mt-2">
        <h1 className="text-[20px] font-bold text-[#1C1C1C]">Cancellation Settings</h1>
        <button 
          type="button" 
          className="bg-[#1C1C1C] text-white px-8 py-[7px] rounded-[7px] font-semibold text-[14px]"
        >
          Log
        </button>
      </div>

      {/* Content Area (Placeholder) */}
      <div className="rounded-[15px] bg-white p-[22px] shadow-[0px_6px_20px_0px_rgba(0,0,0,0.06)] min-h-[300px] flex items-center justify-center text-[#6B6B6B]">
        Cancellation rules fields will go here...
      </div>

      {/* Bottom Action Bar */}
      <div className="flex items-center justify-end mt-4">
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-[16px] font-semibold text-white transition-colors hover:bg-[#333333] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)]"
          >
            Edit
          </button>
        ) : (
          <div className="flex gap-4">
            <button
              onClick={() => setIsEditing(false)}
              className="h-[50px] w-[200px] rounded-[10px] bg-[#FFFFFF] border border-[#1C1C1C] text-[#1C1C1C] font-semibold text-[16px] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] hover:bg-[#F7F7F7] transition-colors"
            >
              Discard
            </button>
            <button
              onClick={() => setIsEditing(false)} // Save logic baad me
              className="h-[50px] w-[200px] rounded-[10px] bg-[#1C1C1C] text-white font-semibold text-[16px] hover:bg-[#333333] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.2)] transition-colors"
            >
              Publish Changes
            </button>
          </div>
        )}
      </div>
    </div>
  );
}