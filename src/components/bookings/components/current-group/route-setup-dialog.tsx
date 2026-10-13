// src/components/bookings/current-group/components/route-setup-dialog.tsx
import { useState } from 'react';
import { X, RefreshCw} from 'lucide-react';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/common/ui/dialog';
import { cn } from '@/utils/cn';
import type { GroupBooking } from '@/types/current-group.types';
import reorderTop from '@/assets/icons/citytop.svg';       // 👈 Add
import reorderMiddle from '@/assets/icons/cityMedium.svg'; // 👈 Add
import reorderBottom from '@/assets/icons/citybottom.svg'; 

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  booking?: GroupBooking | null;
}

const SCROLL_HIDDEN =
  '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

interface StopItem {
  number: number;
  label: string;
  status: 'new' | 'existing';
  time: string;
  address: string;
}

export function RouteSetupDialog({ open, onOpenChange, booking }: Props) {
  const [fetched, setFetched] = useState(false);
  const [groupId, setGroupId] = useState(
    booking?.group_id ? `GRP${String(booking.group_id).padStart(5, '0')}` : '',
  );

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v);
        if (!v) setFetched(false);
      }}
    >
      <DialogContent
        overlayClassName={cn(
          'fixed left-[240px] right-0 top-[62px] z-40 h-[74px]',
          'bg-black/20 backdrop-blur-sm',
          '!bottom-auto',
        )}
        className={cn(
          'fixed bottom-0 left-[240px] right-0 top-[136px] z-50',
          'w-auto max-w-none translate-x-0 translate-y-0',
          'flex flex-col p-0',
          'data-[state=open]:animate-[slide-up_300ms_cubic-bezier(0.16,1,0.3,1)]',
          'data-[state=closed]:animate-[slide-down_220ms_ease-in]',
        )}
      >
        <DialogTitle className="sr-only">Route Setup</DialogTitle>
        <DialogDescription className="sr-only">
          Find the group, adjust timing, and arrange the stop order.
        </DialogDescription>

        <DialogClose asChild>
          <button
            type="button"
            aria-label="Close"
            className={cn(
              'absolute -top-[35px] right-0 z-[60] h-[35px] w-[120px]',
              'flex items-center justify-center gap-1.5 rounded-t-[10px]',
              'bg-[#1C1C1C] px-3.5 py-1.5 text-[14px] font-semibold text-white',
            )}
          >
            <X className="size-5" />
            Close
          </button>
        </DialogClose>

        <div className="grid h-full grid-cols-[63fr_37fr] overflow-hidden bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.15)]">
          <RouteSetupColumn
            groupId={groupId}
            onGroupIdChange={setGroupId}
            fetched={fetched}
            onFetch={() => setFetched(true)}
          />
          <RoutePreviewColumn fetched={fetched} />
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface SetupProps {
  groupId: string;
  onGroupIdChange: (v: string) => void;
  fetched: boolean;
  onFetch: () => void;
}

function RouteSetupColumn({ groupId, onGroupIdChange, fetched, onFetch }: SetupProps) {
  return (
    <section className="flex h-full min-h-0 flex-col border-r border-[#E5E5E5]">
      <div className="mb-1 shrink-0 p-[20px]">
        <h2 className="text-[20px] font-bold text-[#1C1C1C]">Route Setup</h2>
        <p className="text-[14px] font-medium text-[#000000]">
          Find the group, adjust timing, and arrange the stop order.
        </p>
      </div>

      <div className={cn('min-h-0 flex-1 overflow-y-auto px-[20px] pb-5', SCROLL_HIDDEN)}>
        <div className="flex items-center gap-2.5">
          <label className="text-[14px] font-medium text-[#1C1C1C]">Group ID :</label>
          <div className="relative flex-1">
            <input
              type="text"
              value={groupId}
              onChange={(e) => onGroupIdChange(e.target.value)}
              placeholder="Select or Enter Group ID"
              className="h-[40px] w-full rounded-[10px] border border-[0.5px] border-[#E5E5E5] bg-white px-3.5 pr-9 text-[13px] text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
            />
            <button
              type="button"
              aria-label="Open group id list"
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[#6B6B6B]"
            >
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path
                  d="M1 1L5 5L9 1"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          <button
            type="button"
            onClick={onFetch}
            className={cn(
              'flex h-[40px] items-center gap-2.5 rounded-[10px] px-4',
              'bg-[#1C1C1C] text-[13px] font-semibold text-[#FFFFFF]',
            )}
          >
            <RefreshCw className="size-[15px]" strokeWidth={1.8} />
            Fetch Route
          </button>
        </div>

        {fetched && <RouteSetupBody />}
      </div>
    </section>
  );
}

function RouteSetupBody() {
  const pickupStops: StopItem[] = [
    { number: 1, label: 'Pickup', status: 'new', time: '04:30 PM', address: '9 Iguana Trail, Brampton, ON' },
    { number: 2, label: 'Pickup', status: 'existing', time: '04:30 PM', address: '9 Iguana Trail, Brampton, ON' },
    { number: 3, label: 'Pickup', status: 'existing', time: '04:30 PM', address: '9 Iguana Trail, Brampton, ON' },
    { number: 4, label: 'Pickup', status: 'existing', time: '04:30 PM', address: '9 Iguana Trail, Brampton, ON' },
  ];

  const dropStops: StopItem[] = [
    { number: 1, label: 'Drop-off', status: 'existing', time: '--', address: '12258 Coleraine Dr, Bolton, ON' },
    { number: 2, label: 'Drop-off', status: 'new', time: '--', address: '12258 Coleraine Dr, Bolton, ON' },
    { number: 3, label: 'Drop-off', status: 'existing', time: '--', address: '12258 Coleraine Dr, Bolton, ON' },
    { number: 4, label: 'Final Drop-off', status: 'existing', time: '--', address: '12258 Coleraine Dr, Bolton, ON' },
  ];

  return (
    <div className="mt-5 space-y-5">
      <div className="grid grid-cols-[15.625%_14.0625%_12.5%_14.0625%_23.4375%_20.3125%] items-center gap-1 rounded-[10px] bg-[#333333] px-4 py-[11px] text-white">
        <SummaryCell label="Group ID" value="GRP00012" />
        <SummaryCell label="Status">
          <span className="rounded-[5px] bg-[#D0FF13] px-3 py-0.5 text-[12px] font-medium text-[#1C1C1C]">
            Enroute
          </span>
        </SummaryCell>
        <SummaryCell label="Passengers" value="03" />
        <SummaryCell label="Driver Payout" value="$35.00" />
        <SummaryCell label="First Pickup Time" value="29 Sep, 02:45 AM" />
        <SummaryCell label="Trip Estimate" value="45 min | 15 Km" />
      </div>

      <div className="grid grid-cols-[38.6%_21.2%_21.2%_15.8%] overflow-hidden rounded-[15px] border border-[#E5E5E5] bg-[#F7F7F7] py-3 mb-8">
        <div className="border-r border-[#E5E5E5] px-3">
          <FieldBox label="First Pickup Time">
            <div className="flex h-[40px] items-center justify-between rounded-[10px] border border-[#6B6B6B] bg-[#FFFFFF] px-2.5">
              <span className="text-[13px] text-[#1C1C1C]">29 Sep, 02:45 AM</span>
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path
                  d="M1 1L5 5L9 1"
                  stroke="#6B6B6B"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </FieldBox>
        </div>

        <div className="border-r border-[#E5E5E5] px-3">
          <FieldBox label="Trip Estimate (Time)">
            <div className="flex items-center gap-2">
              <div className="flex h-[40px] flex-1 items-center rounded-[10px] border border-[#6B6B6B] bg-[#FFFFFF] px-2.5">
                <input defaultValue="45" className="w-full bg-transparent text-[13px] outline-none" />
              </div>
              <span className="shrink-0 text-[13px] text-[#6B6B6B]">Mins</span>
            </div>
          </FieldBox>
        </div>

        <div className="border-r border-[#E5E5E5] px-3">
          <FieldBox label="Trip Estimate (Distance)">
            <div className="flex items-center gap-2">
              <div className="flex h-[40px] flex-1 items-center rounded-[10px] border border-[#6B6B6B] bg-[#FFFFFF] px-2.5">
                <input defaultValue="15" className="w-full bg-transparent text-[13px] outline-none" />
              </div>
              <span className="shrink-0 text-[13px] text-[#6B6B6B]">Km</span>
            </div>
          </FieldBox>
        </div>

        <div className="px-3">
          <FieldBox label="Driver Payout">
            <div className="flex h-[40px] items-center justify-between rounded-[10px] border border-[#6B6B6B] bg-[#FFFFFF] px-2.5">
              <span className="text-[13px] text-[#6B6B6B]">$</span>
              <input
                defaultValue="35.00"
                className="w-full bg-transparent pl-1 text-[13px] outline-none"
              />
            </div>
          </FieldBox>
        </div>
      </div>

      <div className="space-y-[15px] ">
        <RouteStopGroup kind="pickup" stops={pickupStops} />
       <hr className="w-full border-0 h-px bg-[#E5E5E5]" />
        <RouteStopGroup kind="drop" stops={dropStops} />
      </div>
    </div>
  );
}

function SummaryCell({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="min-w-0 text-center">
      <p className="truncate text-[12px] font-regular text-[#FFFFFF]">{label}</p>
      {children ?? <p className="truncate text-[16px] font-bold text-white">{value}</p>}
    </div>
  );
}

function FieldBox({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 text-[12px] text-[#1C1C1C]">{label}</p>
      {children}
    </div>
  );
}

function RouteStopGroup({ kind, stops }: { kind: 'pickup' | 'drop'; stops: StopItem[] }) {
  return (
    <div className="space-y-2.5">
      {stops.map((stop, i) => (
        <RouteStopRow
          key={i}
          kind={kind}
          {...stop}
          isFirst={i === 0}
          isLast={i === stops.length - 1}
        />
      ))}
    </div>
  );
}

function RouteStopRow({
  kind,
  number,
  label,
  status,
  time,
  address,
  isFirst,
  isLast,
}: StopItem & { kind: 'pickup' | 'drop'; isFirst: boolean; isLast: boolean }) {
  const isPickup = kind === 'pickup';

  const handleIcon = isFirst
    ? reorderTop
    : isLast
      ? reorderBottom
      : reorderMiddle;

  return (
    <div className="flex items-center gap-2.5 h-[30px]">
      <span className="flex w-[24px] shrink-0 items-center justify-center">
        <img src={handleIcon} alt="" className="size-[18px]" />
      </span>

      <div className="relative flex w-[24px] shrink-0 justify-center self-stretch">
        <span
          className={cn(
            'z-10 mt-1 flex size-[24px] items-center justify-center rounded-full text-[12px] font-bold text-white',
            isPickup ? 'bg-[#00A431]' : 'bg-[#DD4132]',
          )}
        >
          {number}
        </span>
        {!isLast && (
          <span className="absolute top-[30px] bottom-[-24px] left-1/2 -translate-x-1/2 border-l border-dashed border-[#1C1C1C]/60" />
        )}
      </div>

      <span className="w-[110px] shrink-0 text-[12px] font-medium text-[#1C1C1C]">
        {label}
      </span>

      <span className="shrink-0 text-[12px] text-[#1C1C1C]">
        Booking ID: 1247 <span className="font-bold">| John Doe</span>
      </span>

      <span className="min-w-0 flex-1 truncate text-center font-medium text-[12px] text-[#1C1C1C]">
        {address}
      </span>

      <span
        className={cn(
          'flex justify-center items-center shrink-0 rounded-[4px] text-[10px] w-[50px] h-[20px] font-medium',
          status === 'new' ? 'bg-[#3B82F6] text-white' : 'bg-[#E5E5E5] text-[#1C1C1C]',
        )}
      >
        {status === 'new' ? 'New' : 'Existing'}
      </span>

      <span className="w-[70px] shrink-0 text-right text-[12px] text-[#1C1C1C]">
        {time}
      </span>
    </div>
  );
}
function RoutePreviewColumn({ fetched }: { fetched: boolean }) {
  return (
    <section className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 p-[20px]">
        <h2 className="text-[20px] font-bold text-[#1C1C1C]">Route Preview</h2>
        <p className="text-[13px] font-medium text-[#1C1C1C]">
          Review the updated route, trip impact, and driver request.
        </p>
      </div>

      <div className={cn('min-h-0 flex-1 overflow-y-auto px-7 pb-4', SCROLL_HIDDEN)}>
        {fetched ? <RoutePreviewBody /> : <RoutePreviewEmpty />}
      </div>

      {fetched && (
        <div className="shrink-0 space-y-4 border-t border-[#E5E5E5] px-7 py-5">
          <label className="flex cursor-pointer items-center gap-2.5">
            <span className="flex size-[16px] items-center justify-center rounded-[3px] border border-[#1C1C1C] bg-[#1C1C1C]">
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path
                  d="M1 4L3.5 6.5L9 1"
                  stroke="white"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-[14px] font-semibold text-[#1C1C1C]">
              Notify driver about route changes
            </span>
          </label>

          <button
            type="button"
            className="flex h-[40px] w-full items-center justify-center rounded-[20px] bg-[#D0FF13] text-[16px] font-semibold text-[#1C1C1C] shadow-[2px_2px_4px_0px_rgba(0,0,0,0.25)]"
          >
            Send Request
          </button>
        </div>
      )}
    </section>
  );
}

function RoutePreviewEmpty() {
  return (
    <div className="flex h-full items-center justify-center">
      <p className="text-[13px] text-[#6B6B6B]">Fetch a group to see the route preview.</p>
    </div>
  );
}

function RoutePreviewBody() {
  const tiles = [
    { label: 'New Pickup Time', value: '29 Sep, 02:55 AM' },
    { label: 'New Trip Estimate', value: '51 min | 18 Km' },
    { label: 'Passenger', value: '04' },
    { label: 'Driver Payout', value: '$39.00' },
  ];

  const pickupStops = [
    { label: 'Pickup-1', address: '21 Iguana Trail, Brampton' },
    { label: 'Pickup-2', address: '9 Iguana Trail, Brampton' },
    { label: 'Pickup-3', address: '46 Iguana Trail, Brampton' },
    { label: 'Pickup-4', address: '35 Iguana Trail, Brampton' },
  ];

  const dropStops = [
    { label: 'Drop-off-1', address: '312843 Coleraine Dr, Bolton, ON' },
    { label: 'Drop-off-2', address: '12258 Coleraine Dr, Bolton, ON' },
    { label: 'Drop-off-3', address: '67123 Coleraine Dr, Bolton, ON' },
    { label: 'Final Drop-off', address: '25617 Coleraine Dr, Bolton, ON' },
  ];

  return (
    <div className="space-y-5">
      {/* Top green tiles — solid green with white text (Figma) */}
      <div className="grid grid-cols-[32%_28%_17%_22%]  p-2.5 rounded-[10px]  bg-[#00A431]">
        {tiles.map((t) => (
          <div
            key={t.label}
            className=" text-center border-r border-r-[#E5E5E5] px-[3px]"
          >
            <p className="text-[12px] leading-[13px] font-medium text-white/85">
              {t.label}
            </p>
            <p className="mt-0.5 text-[14px] font-bold text-white">{t.value}</p>
          </div>
        ))}
      </div>

      {/* Impact Summary — light green (kept as-is) */}
      <div className="">
        <p className="mb-3 text-[14px] font-semibold text-[#1C1C1C]">Impact Summary</p>
       <div className="rounded-[10px] bg-[#EFFEF4] flex items-center  h-[50px]">
  <div className="grid grid-cols-4 items-center divide-x divide-[#B8E5C7]">
    <ImpactCell label="Pickup Shift" value="+10 min" />
    <ImpactCell label="Route Time" value="+6 min" />
    <ImpactCell label="Distance" value="+3 Km" />
    <ImpactCell label="Driver Payout" value="+$4.00" />
  </div>
</div>
      </div>

      {/* Pickup stops — solid black dots, no connecting line */}
      <div className="space-y-1">
        {pickupStops.map((stop, i) => (
          <PreviewStopRow
            key={i}
            label={stop.label}
            address={stop.address}
            variant="pickup"
           isLast={i === pickupStops.length - 1} 
          />
        ))}
      </div>

      {/* Drop-off stops — dashed square outline, dashed connecting line, last one solid */}
      <div>
        {dropStops.map((stop, i) => (
          <PreviewStopRow
            key={i}
            label={stop.label}
            address={stop.address}
            variant="drop"
            isLast={i === dropStops.length - 1}
          />
        ))}
      </div>
    </div>
  );
}

function PreviewStopRow({
  label,
  address,
  variant,
  isLast,
}: {
  label: string;
  address: string;
  variant: 'pickup' | 'drop';
  isLast: boolean;
}) {
  return (
    <div className="flex  gap-3">
      {/* Shape + dashed connector column */}
      <div className="relative flex w-[12px] shrink-0 flex-col items-center">
        <span
          className={cn(
            'z-10 size-[20px] shrink-0 bg-[#1C1C1C]',
            variant === 'pickup' ? 'rounded-full' : 'rounded-[3px]',
          )}
        />
        {!isLast && (
          <span
            className="w-px flex-1 border-l border-dashed border-[#1C1C1C]"
            style={{ minHeight: '15px' }}
          />
        )}
      </div>

      {/* Label */}
      <p className="w-[80px] shrink-0 text-[10px] text-[#6B6B6B] pt-1">
        {label}
      </p>

      {/* Divider */}
      <span className="w-px shrink-0 self-stretch bg-[#1C1C1C] h-[13px] flex mt-[5px] "  />

      {/* Address */}
      <p className="min-w-0 flex-1 truncate text-[14px] font-semibold text-[#1C1C1C] ">
        {address}
      </p>
    </div>
  );
}

function ImpactCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-3 text-center">
      <p className="text-[12px] text-[#1C1C1C]">{label}</p>
      <p className=" text-[16px] font-bold text-[#00A431]">{value}</p>
    </div>
  );
}