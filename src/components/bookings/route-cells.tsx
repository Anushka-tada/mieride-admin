// src/components/bookings/route-cells.tsx
//
// The cells every booking table repeats. Text formatting lives in `utils/route-labels.ts`.
import { MapPin, MoveRight } from 'lucide-react';

import { Skeleton } from '@/components/common/ui/skeleton';
import { cn } from '@/utils/cn';

export function Pin({ kind, className }: { kind: 'pickup' | 'dropoff'; className?: string }) {
  return (
    <MapPin
      aria-hidden
      className={cn(
        'size-3.5 shrink-0',
        kind === 'pickup' ? 'fill-emerald-500 text-emerald-500' : 'fill-rose-500 text-rose-500',
        className,
      )}
    />
  );
}

/** `● Brampton → ● Bolton`, the Source/Destination cell every list shares. */
export function CityPair({
  from,
  to,
  fromTitle,
  toTitle,
  className,
}: {
  from: string;
  to: string;
  fromTitle?: string;
  toTitle?: string;
  className?: string;
}) {
  return (
    <div className={cn('flex items-center justify-center gap-1.5', className)}>
      <Pin kind="pickup" />
      <span className="truncate" title={fromTitle ?? from}>
        {from}
      </span>
      <MoveRight className="size-3 shrink-0 text-muted-foreground" />
      <Pin kind="dropoff" />
      <span className="truncate" title={toTitle ?? to}>
        {to}
      </span>
    </div>
  );
}

/**
 * The ride-type chip. `accent` is six hex digits the desk chose on the ride master, so the chip is
 * tinted from DATA rather than from a table of names the desk can add to at any time.
 */
export function RideTypeChip({
  name,
  accent,
  seats,
  className,
}: {
  name: string;
  accent?: string | null;
  seats?: number | null;
  className?: string;
}) {
  return (
    <div className={className}>
      <span
        className="inline-block rounded-[5px] px-2 py-0.5 text-[10px] font-medium  min-h-[20px]"
        style={accent ? { backgroundColor: `${accent}22`, color: accent } : undefined}
      >
        {name}
      </span>
      {seats != null && <div className="text-[10px] text-muted-foreground">{seats}-Seater</div>}
    </div>
  );
}

/** `Pickup at` / `Arrive by` over the instant — the design stacks the two. */
export function ScheduleCell({ at, choice }: { at: string | null; choice: string | null }) {
  if (at === null) return <span className="text-muted-foreground">ASAP</span>;
  return (
    <>
      <div className="text-[10px] text-muted-foreground">
        {choice === 'dropoff_by' ? 'Arrive by' : 'Pickup at'}
      </div>
      <div>{at}</div>
    </>
  );
}

export function TableSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className="h-10 w-full" />
      ))}
    </div>
  );
}
