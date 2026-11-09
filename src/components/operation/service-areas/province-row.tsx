import location from '@/assets/icons/green_location.svg';
import { useState } from 'react';

import { Button } from '@/components/common/ui/button';
import { cn } from '@/utils/cn';
import type { Province } from '@/types/service-areas.types';
import { Can } from '@/auth';

interface Props {
  province: Province;
  index: number;
  onUpdate: (id: number, hstPercent: string) => void;
  onDelete: (id: number) => void;
  isUpdating?: boolean;
  isDeleting?: boolean;
}

/** "8.0000000" → "8.00" */
function formatHst(value: string): string {
  const num = Number(value);
  if (!Number.isFinite(num)) return value;
  return num.toFixed(2);
}

export function ProvinceRow({
  province,
  index,
  onUpdate,
  onDelete,
  isUpdating,
  isDeleting,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftHst, setDraftHst] = useState<string>('');

  const handleEdit = () => {
    setDraftHst(formatHst(province.hst_percent));
    setIsEditing(true);
  };

  const handleUpdate = () => {
    const num = Number(draftHst);
    if (!Number.isFinite(num)) return;
    onUpdate(province.id, num.toFixed(2));
    setIsEditing(false);
  };

  return (
    <div className="flex items-center gap-4 rounded-xl bg-white px-4 py-3 shadow-[0px_2px_6px_0px_rgba(0,0,0,0.04)]">
      <span className="w-[200px] shrink-0 text-center text-[12px] font-medium text-[#1C1C1E]">
        {index}.
      </span>

      <div className="flex w-[400px] flex-1 items-center justify-center gap-2 pl-6">
        <img src={location} className="size-4" alt="" />
        <span className="text-[12px] text-[#1C1C1E]">{province.name}</span>
      </div>

      <div className="flex w-[210px] shrink-0 justify-center">
        {isEditing ? (
          <input
            type="text"
            inputMode="decimal"
            value={draftHst}
            onChange={(e) => setDraftHst(e.target.value)}
            autoFocus
            className={cn(
              'h-[30px] w-[100px] rounded-[7px] border border-[0.5px] border-[#6B6B6B] bg-white px-3 text-center text-[12px] outline-none',
            )}
          />
        ) : (
          <p className="text-center text-[12px] text-[#1C1C1E]">
            {formatHst(province.hst_percent)}
          </p>
        )}
      </div>

      <div className="flex w-[350px] shrink-0 items-center justify-center gap-3">
           <Can permission="pricing.provinces.update">
        {isEditing ? (
          <Button
            type="button"
            onClick={handleUpdate}
            disabled={isUpdating}
            className="h-[30px] w-[100px] rounded-[5px] bg-[#1C1C1C] text-[12px] font-medium text-white"
          >
            Update
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            onClick={handleEdit}
            className="h-[30px] w-[100px] rounded-[5px] border border-[0.5px] border-[#1C1C1C] bg-white text-[12px] font-medium text-[#1C1C1C] shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)]"
          >
            Edit
          </Button>
        )}
        </Can>
         
           <Can permission="pricing.provinces.delete">
        <Button
          type="button"
          onClick={() => onDelete(province.id)}
          disabled={isDeleting}
          className="h-[30px] w-[100px] rounded-[5px] bg-[#DD4132] text-[12px] font-medium text-white shadow-[2px_2px_10px_0px_rgba(0,0,0,0.25)] hover:bg-[#DD4132]"
        >
          Delete
        </Button>
        </Can>
      </div>
    </div>
  );
}