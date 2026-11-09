// import { BUSINESS_TIME_ZONE } from '@/config/locale';

// type Parts = Record<Intl.DateTimeFormatPartTypes, string>;

// function partsOf(date: Date, options: Intl.DateTimeFormatOptions): Partial<Parts> {
//   return Object.fromEntries(
//     new Intl.DateTimeFormat('en-US', options).formatToParts(date).map((part) => [part.type, part.value]),
//   );
// }

// /** "Friday, 18 Sep (09:49 AM)": `date` on the business clock (Toronto). */
// export function formatClock(date: Date, timeZone = BUSINESS_TIME_ZONE): string {
//   const p = partsOf(date, {
//     timeZone,
//     weekday: 'long',
//     day: 'numeric',
//     month: 'short',
//     hour: '2-digit',
//     minute: '2-digit',
//     hour12: true,
//   });
//   return `${p.weekday}, ${p.day} ${p.month} (${p.hour}:${p.minute} ${p.dayPeriod})`;
// }

// /** The hour (0–23) of `date` on the business clock. */
// export function businessHour(date: Date, timeZone = BUSINESS_TIME_ZONE): number {
//   const p = partsOf(date, { timeZone, hour: 'numeric', hourCycle: 'h23' });
//   return Number(p.hour);
// }

// /** "Good Morning" before noon, "Good Afternoon" until 5 pm, then "Good Evening". */
// export function greetingFor(date: Date, timeZone = BUSINESS_TIME_ZONE): string {
//   const hour = businessHour(date, timeZone);
//   if (hour < 12) return 'Good Morning';
//   if (hour < 17) return 'Good Afternoon';
//   return 'Good Evening';
// }

// /**
//  * "17 Sep, 02:45 PM" for a date and time the API stores as wall-clock text ("2026-09-17",
//  * "14:45" or "14:45:00"). They are already local times, so they are shown as they are, without any
//  * time-zone conversion. Returns null when the values can't be read.
//  */
// export function formatWallClock(
//   date: string | null | undefined,
//   time: string | null | undefined,
// ): string | null {
//   const day = /^(\d{4})-(\d{2})-(\d{2})/.exec(date ?? '');
//   if (!day) return null;
//   const clock = /^(\d{1,2}):(\d{2})/.exec(time ?? '');
//   const [, y, m, d] = day.map(Number) as [number, number, number, number];
//   const [hours, minutes] = clock ? [Number(clock[1]), Number(clock[2])] : [0, 0];
//   const utc = new Date(Date.UTC(y, m - 1, d, hours, minutes));

//   const p = partsOf(utc, { timeZone: 'UTC', day: '2-digit', month: 'short' });
//   if (!clock) return `${p.day} ${p.month}`;
//   const t = partsOf(utc, { timeZone: 'UTC', hour: '2-digit', minute: '2-digit', hour12: true });
//   return `${p.day} ${p.month}, ${t.hour}:${t.minute} ${t.dayPeriod}`;
// }

// /**
//  * An ISO instant on the business clock — "02 Jun, 06:00 AM".
//  *
//  * The new dispatch sends absolute instants (`first_pickup_at`, `arrived_at`) rather than the
//  * date+time pairs `formatWallClock` takes, because a route crosses a day boundary and a wall
//  * clock with no zone is ambiguous the moment it does. Rendering happens here, in Toronto, so
//  * every screen shows the same moment.
//  */
// export function formatInstant(iso: string | null | undefined, timeZone = BUSINESS_TIME_ZONE): string | null {
//   if (!iso) return null;
//   const at = new Date(iso);
//   if (Number.isNaN(at.getTime())) return null;
//   const p = partsOf(at, {
//     timeZone,
//     day: '2-digit',
//     month: 'short',
//     hour: '2-digit',
//     minute: '2-digit',
//     hour12: true,
//   });
//   return `${p.day} ${p.month}, ${p.hour}:${p.minute} ${p.dayPeriod}`;
// }


// export function formatInstantTime(iso: string | null | undefined, timeZone = BUSINESS_TIME_ZONE): string | null {
//   if (!iso) return null;
//   const at = new Date(iso);
//   if (Number.isNaN(at.getTime())) return null;
//   const p = partsOf(at, { timeZone, hour: '2-digit', minute: '2-digit', hour12: true });
//   return `${p.hour}:${p.minute} ${p.dayPeriod}`;
// }

// /**
//  * Seconds until `iso`, or null when there is no deadline.
//  *
//  * Null is not zero: a board post has no countdown at all and prints "Open for Claim", while zero
//  * means the deadline has passed. The caller must be able to tell those apart.
//  */
// export function secondsUntil(iso: string | null | undefined, now = Date.now()): number | null {
//   if (!iso) return null;
//   const at = new Date(iso).getTime();
//   if (Number.isNaN(at)) return null;
//   return Math.max(0, Math.round((at - now) / 1000));
// }

// /** `04:49` from a second count. */
// export function formatCountdown(seconds: number): string {
//   const m = Math.floor(seconds / 60);
//   const s = seconds % 60;
//   return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
// }


// import { BUSINESS_TIME_ZONE } from '@/config/locale';

type Parts = Record<Intl.DateTimeFormatPartTypes, string>;

function partsOf(date: Date, options: Intl.DateTimeFormatOptions): Partial<Parts> {
  return Object.fromEntries(
    new Intl.DateTimeFormat('en-US', options).formatToParts(date).map((part) => [part.type, part.value]),
  );
}

/** "Friday, 18 Sep (09:49 AM)": `date` on the UTC clock (backend time). */
export function formatClock(date: Date, timeZone = 'America/Toronto'): string {
  const p = partsOf(date, {
    timeZone,
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  return `${p.weekday}, ${p.day} ${p.month} (${p.hour}:${p.minute} ${p.dayPeriod})`;
}

/** The hour (0–23) of `date` on the business clock. */
export function businessHour(date: Date, timeZone = 'America/Toronto'): number {
  const p = partsOf(date, { timeZone, hour: 'numeric', hourCycle: 'h23' });
  return Number(p.hour);
}

/** "Good Morning" before noon, "Good Afternoon" until 5 pm, then "Good Evening". */
export function greetingFor(date: Date, timeZone = 'America/Toronto'): string {
  const hour = businessHour(date, timeZone);
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

/**
 * "17 Sep, 02:45 PM" for a date and time the API stores as wall-clock text ("2026-09-17",
 * "14:45" or "14:45:00"). They are already local times, so they are shown as they are, without any
 * time-zone conversion. Returns null when the values can't be read.
 */
export function formatWallClock(
  date: string | null | undefined,
  time: string | null | undefined,
): string | null {
  const day = /^(\d{4})-(\d{2})-(\d{2})/.exec(date ?? '');
  if (!day) return null;
  const clock = /^(\d{1,2}):(\d{2})/.exec(time ?? '');
  const [, y, m, d] = day.map(Number) as [number, number, number, number];
  const [hours, minutes] = clock ? [Number(clock[1]), Number(clock[2])] : [0, 0];
  const utc = new Date(Date.UTC(y, m - 1, d, hours, minutes));

  const p = partsOf(utc, { timeZone: 'UTC', day: '2-digit', month: 'short' });
  if (!clock) return `${p.day} ${p.month}`;
  const t = partsOf(utc, { timeZone: 'UTC', hour: '2-digit', minute: '2-digit', hour12: true });
  return `${p.day} ${p.month}, ${t.hour}:${t.minute} ${t.dayPeriod}`;
}

/**
 * An ISO instant on the UTC clock (backend time) — "02 Jun, 06:00 AM".
 */
export function formatInstant(iso: string | null | undefined, timeZone = 'America/Toronto'): string | null {
  if (!iso) return null;
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return null;
  const p = partsOf(at, {
    timeZone,
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  return `${p.day} ${p.month}, ${p.hour}:${p.minute} ${p.dayPeriod}`;
}
/**
 * Only the time on the UTC clock (backend time) — "06:00 AM".
 */
export function formatInstantTime(iso: string | null | undefined, timeZone = 'America/Toronto'): string | null {
  if (!iso) return null;
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return null;
  const p = partsOf(at, { timeZone, hour: '2-digit', minute: '2-digit', hour12: true });
  return `${p.hour}:${p.minute} ${p.dayPeriod}`;
}

/**
 * Seconds until `iso`, or null when there is no deadline.
 */
export function secondsUntil(iso: string | null | undefined, now = Date.now()): number | null {
  if (!iso) return null;
  const at = new Date(iso).getTime();
  if (Number.isNaN(at)) return null;
  return Math.max(0, Math.round((at - now) / 1000));
}

/** `04:49` from a second count. */
export function formatCountdown(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}