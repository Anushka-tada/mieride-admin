// src/components/operation/ride-categories/ride-category-status-dialog.tsx
import {
  BriefcaseBusiness,
  CalendarClock,
  CarFront,
  HelpCircle,
  Info,
  Sparkles,
  User,
  UserCircle,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { cn } from '@/utils/cn';
import type { RideItem, StatusUpdatePayload, DisplayStatus } from '@/types/ride-categories.types';

import { DateTimePickerField } from './date-time-picker-field';

// ────────────────────────────────────────────────────────────────────────
// Constants
// ────────────────────────────────────────────────────────────────────────

const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'maintenance', label: 'Maintenance' },
] as const;

const SCHEDULE_OPTIONS = [
  { value: 'start_now', label: 'Start Now' },
  { value: 'schedule_later', label: 'Schedule Later' },
] as const;

const ICON_MAP: Record<string, LucideIcon> = {
  CarFront,
  CalendarClock,
  BriefcaseBusiness,
  Sparkles,
  Users,
  User,
  UserCircle,
};

type StatusValue = (typeof STATUS_OPTIONS)[number]['value'];
type ScheduleValue = (typeof SCHEDULE_OPTIONS)[number]['value'];
type OpenDateField = 'start' | 'end' | null;

// ────────────────────────────────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────────────────────────────────


function parsePickerDate(dateStr: string): string {
  if (!dateStr) return '';

  
  const match = dateStr.match(/^(\w+)\s+(\d+),\s+(\d+):(\d+)\s+(AM|PM)$/);
  if (!match) return '';

  const [, monthStr, dayStr, hourStr, minuteStr, period] = match;
  const monthMap: Record<string, number> = {
    Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
    Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
  };
  const monthIndex = monthMap[monthStr!];
  if (monthIndex === undefined) return '';

  let hour = Number(hourStr);
  if (period === 'PM' && hour !== 12) hour += 12;
  if (period === 'AM' && hour === 12) hour = 0;

  const currentYear = new Date().getFullYear();
  const date = new Date(
    currentYear,
    monthIndex,
    Number(dayStr),
    hour,
    Number(minuteStr),
  );
  return date.toISOString();
}


function formatForPicker(isoStr: string | null | undefined): string {
  if (!isoStr) return '';
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return '';
  const month = date.toLocaleString('en-US', { month: 'short' });
  const day = String(date.getDate()).padStart(2, '0');
  const time = date.toLocaleString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  return `${month} ${day}, ${time}`;
}

// ────────────────────────────────────────────────────────────────────────
// Main component
// ────────────────────────────────────────────────────────────────────────

interface Props {
  category: RideItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (payload: StatusUpdatePayload) => void; 
  isSubmitting?: boolean;
   itemLabel?: string;  
    isLoading?: boolean;
}

export function RideCategoryStatusDialog({
  category,
  open,
  onOpenChange,
  onSubmit,
  isSubmitting = false,
  itemLabel = 'Ride Category',
}: Props) {
  const [status, setStatus] = useState<StatusValue>('active');
  const [schedule, setSchedule] = useState<ScheduleValue>('start_now');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [openDateField, setOpenDateField] = useState<OpenDateField>(null);


  useEffect(() => {
    if (!open || !category) return;
    
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStatus(category.status || 'active');
    setReason(category.maintenance?.reason || '');
    setEndDate(formatForPicker(category.maintenance?.end));
    
    if (category.maintenance?.start) {
      setSchedule('schedule_later');
      setStartDate(formatForPicker(category.maintenance.start));
    } else {
      setSchedule('start_now');
      setStartDate('');
    }
    setOpenDateField(null);
  }, [open, category]);

  const isMaintenance = status === 'maintenance';
  const isScheduleLater = schedule === 'schedule_later';
  
 
  const canSubmit = !isMaintenance || !!endDate;

  const handleSubmit = () => {
    if (!canSubmit) return;

   
    if (status === 'active') {
      onSubmit({ status: 'active' });
      return;
    }

    const payload: StatusUpdatePayload = {
      status: 'maintenance',
      maintenance: {
        start: isScheduleLater ? parsePickerDate(startDate) : null, 
        end: parsePickerDate(endDate),
        reason: reason.trim() || undefined,
      },
    };
    onSubmit(payload);
  };

  if (!category) return null;

  const headerTitle = status === 'active' ? 'Set Status' : 'Update Status';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName={cn(
          'fixed left-[240px] right-0 top-[62px] bottom-0 z-40',
          'bg-black/10 backdrop-blur-xs',
        )}
        className={cn(
          'fixed right-0 top-[62px] bottom-0 left-auto z-50',
          'translate-x-0 translate-y-0',
          'w-[500px] max-w-full',
          'flex flex-col gap-0 p-0',
          'bg-transparent',
          'data-[state=open]:animate-[slide-in-right_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-out-right_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only mb-0 text-[20px]">{headerTitle}</DialogTitle>
        <DialogDescription className="sr-only text-[14px] font-medium text-[#000000]">
          Choose whether this service is active or under maintenance.
        </DialogDescription>

        {/* Vertical Close tab */}
        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -left-9 top-1/2 z-30 -translate-y-1/2',
              'flex h-[120px] w-[35px] flex-col items-center justify-center gap-2',
              'rounded-l-[10px] bg-[#1C1C1C] text-[12px] font-semibold text-white',
              'transition-colors hover:bg-[#333333]',
            )}
          >
            <span className="rotate-180 [writing-mode:vertical-rl] tracking-wide">
              Close
            </span>
            <X className="size-4" />
          </button>
        </DialogClose>

        {/* Sheet body */}
        <div className="flex h-full w-full flex-col overflow-y-auto rounded-l-2xl bg-white shadow-[-8px_0_30px_rgba(0,0,0,0.15)]">
          {/* ───── Header ───── */}
          <div className="space-y-1 px-6 pt-6">
            <h2 className="mb-0 text-[20px] font-bold text-[#1C1C1C]">{headerTitle}</h2>
            <p className="text-[14px] text-[#000000]">
              Choose whether this service is active or under maintenance.
            </p>
          </div>

          {/* ───── Item card ───── */}
          <div className="px-6 pt-5">
          <ItemCard item={category} itemLabel={itemLabel} />
          </div>

          {/* ───── Select Status ───── */}
          <div className="space-y-2.5 px-6 pt-6">
            <h3 className="mb-0 text-[14px] font-semibold text-[#1C1C1C]">
              Select Status
            </h3>
            <p className="text-[12px] text-[#1C1C1C]">
              Choose how riders schedule their ride
            </p>

            <div className="grid grid-cols-2 gap-5 pt-2">
           {STATUS_OPTIONS.map((opt) => (
  <SegmentButton
    key={opt.value}
    value={opt.value}
    label={opt.label}
    selected={status === opt.value}
    onClick={() => setStatus(opt.value)}
  />
))}
            </div>
          </div>

          {/* ───── Maintenance-only sections ───── */}
          {isMaintenance && (
            <>
              <div className="space-y-2 px-6 pt-6">
                <h3 className="mb-0 text-[14px] font-semibold text-[#1C1C1C]">
                  Maintenance Schedule
                </h3>
                <p className="text-[12px] text-[#1C1C1C]">
                  Set when maintenance starts and ends
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  {SCHEDULE_OPTIONS.map((opt) => (
                    <SegmentButton
                      key={opt.value}
                      value={opt.value}
                      label={opt.label}
                      selected={schedule === opt.value}
                      onClick={() => setSchedule(opt.value)}
                      noDot
                    />
                  ))}
                </div>
              </div>

              <div
                className={cn(
                  'grid gap-3 px-6 pt-5',
                  isScheduleLater ? 'grid-cols-2' : 'grid-cols-1',
                )}
              >
                {isScheduleLater && (
                  <DateTimePickerField
                    label="Start Date & Time"
                    value={startDate}
                    onChange={setStartDate}
                    open={openDateField === 'start'}
                    onOpenChange={(isOpen) => setOpenDateField(isOpen ? 'start' : null)}
                  />
                )}

                <DateTimePickerField
                  label="End Date & Time"
                  value={endDate}
                  onChange={setEndDate}
                  open={openDateField === 'end'}
                  onOpenChange={(isOpen) => setOpenDateField(isOpen ? 'end' : null)}
                />
              </div>

              <div className="space-y-2 px-6 pt-5">
                <label
                  htmlFor="maintenance-reason"
                  className="block text-[12px] font-semibold text-[#1C1C1C]"
                >
                  Reason <span className="text-[12px] text-[#6B6B6B]">(optional)</span>
                </label>
                <textarea
                  id="maintenance-reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Enter reason...."
                  rows={4}
                  className={cn(
                    'w-full resize-none rounded-[10px] border border-[#ababab] bg-white px-3 py-2.5',
                    'text-[14px] text-[#1C1C1C] outline-none transition-colors',
                    'placeholder:text-[#6B6B6B] focus:border-[#1C1C1C]',
                  )}
                />
              </div>

              <div className="px-6 pt-5">
                <div className="flex items-center gap-2.5 rounded-[10px] bg-[#F7F7F7] p-2.5">
                  <Info className="mt-0.5 size-4 shrink-0 text-[#1C1C1C]" />
                  <p className="text-[12px] font-light leading-[16px] text-[#6B6B6B]">
                    Existing bookings remain active. New bookings will be unavailable
                    during maintenance.
                  </p>
                </div>
              </div>
            </>
          )}

          {/* ───── Footer button ───── */}
          <div className="mt-auto px-6 pb-6 pt-8">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!canSubmit || isSubmitting}
              className={cn(
                'h-[50px] w-full rounded-[10px] text-[16px] font-semibold transition-colors',
                canSubmit && !isSubmitting
                  ? 'bg-[#1C1C1C] text-white hover:bg-[#333333]'
                  : 'cursor-not-allowed bg-[#E5E5E5] text-[#9B9B9B]',
              )}
            >
              {isSubmitting ? 'Updating...' : 'Update Status'}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ────────────────────────────────────────────────────────────────────────
// Sub-components
// ────────────────────────────────────────────────────────────────────────

function ItemCard({ item, itemLabel }: { item: RideItem; itemLabel: string }) {
  const Icon = ICON_MAP[item.icon || 'CarFront'] ?? HelpCircle;
  const status = item.display_status || 'active'; // 👈 display_status use karein

  return (
    <div className="flex h-[70px] items-center gap-3 rounded-[12px] p-[15px] shadow-[0px_6px_20px_0px_rgba(0,0,0,0.08)]">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-[8px] bg-[#E5FFEC]">
        <Icon className="size-5 text-[#15803D]" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[16px] font-bold text-[#000000]">{item.name}</p>
     <p className="truncate text-[12px] text-[#000000]">{itemLabel}</p>
      </div>

      <ItemStatusBadge status={status} />
    </div>
  );
}
function SegmentButton({
  value,
  label,
  selected,
  onClick,
  noDot = false,
}: {
  value: string;
  label: string;
  selected: boolean;
  onClick: () => void;
  noDot?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      data-value={value}
      className={cn(
        'flex h-[40px] items-center justify-center gap-2.5 rounded-[10px] text-[14px] font-semibold transition-colors',
        selected
          ? 'bg-[#1C1C1C] text-[#D0FF13]'
          : 'border-[0.5px] border-[#e7e7e7] bg-white text-[#1C1C1C] hover:bg-[#F7F7F7]',
      )}
    >
      {!noDot && (
        <span
          className={cn(
            'flex size-3.5 items-center justify-center rounded-full border transition-colors',
            selected ? 'border-[#D0FF13]' : 'border-[#1C1C1C] bg-transparent',
          )}
        >
          {selected && <span className="size-2.5 rounded-full bg-[#D0FF13]" />}
        </span>
      )}
      {label}
    </button>
  );
}

function ItemStatusBadge({ status }: { status: DisplayStatus }) {
  if (status === 'maintenance') {
    return (
      <span className="inline-flex h-[30px] items-center justify-center gap-1.5 rounded-[7px] bg-[#FFF8E1] px-2.5 text-[12px] font-semibold text-[#B45309]">
        <span className="size-1.5 rounded-full bg-[#B45309]" />
        Maintenance
      </span>
    );
  }

  if (status === 'scheduled') {
    return (
      <span className="inline-flex h-[30px] items-center justify-center gap-1.5 rounded-[7px] bg-[#E0F2FE] px-2.5 text-[12px] font-semibold text-[#0369A1]">
        <span className="size-1.5 rounded-full bg-[#0369A1]" />
        Scheduled
      </span>
    );
  }

  const isActive = status === 'active';
  return (
    <span
      className={cn(
        'inline-flex h-[30px] items-center justify-center gap-1.5 rounded-[7px] px-2.5 text-[12px] font-semibold',
        isActive ? 'bg-[#E5FFEC] text-[#00A431]' : 'bg-gray-100 text-gray-600',
      )}
    >
      <span className={cn('size-1.5 rounded-full', isActive ? 'bg-[#00A431]' : 'bg-gray-400')} />
      {isActive ? 'Active' : 'Inactive'}
    </span>
  );
}