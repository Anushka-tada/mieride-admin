import { BUSINESS_TIME_ZONE } from '@/config/locale';

type Parts = Record<Intl.DateTimeFormatPartTypes, string>;

function partsOf(date: Date, options: Intl.DateTimeFormatOptions): Partial<Parts> {
  return Object.fromEntries(
    new Intl.DateTimeFormat('en-US', options).formatToParts(date).map((part) => [part.type, part.value]),
  );
}

/** "Friday, 18 Sep (09:49 AM)": `date` on the business clock (Toronto). */
export function formatClock(date: Date, timeZone = BUSINESS_TIME_ZONE): string {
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
export function businessHour(date: Date, timeZone = BUSINESS_TIME_ZONE): number {
  const p = partsOf(date, { timeZone, hour: 'numeric', hourCycle: 'h23' });
  return Number(p.hour);
}

/** "Good Morning" before noon, "Good Afternoon" until 5 pm, then "Good Evening". */
export function greetingFor(date: Date, timeZone = BUSINESS_TIME_ZONE): string {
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
