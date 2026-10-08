// src/components/common/ui/date-time-picker.tsx
import { useEffect, useMemo, useRef, useState } from 'react';

import { cn } from '@/utils/cn';

// ---------- Value arrays ----------
const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')); // 01–12
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));   // 00–59
const PERIODS = ['AM', 'PM'];

/** Days in a month — uses current year (year column removed from UI). */
function daysInMonth(monthLabel: string): number {
  const monthIndex = MONTHS.indexOf(monthLabel);
  if (monthIndex < 0) return 31;
  const year = new Date().getFullYear();
  return new Date(year, monthIndex + 1, 0).getDate();
}

const ITEM_HEIGHT = 31;
const VISIBLE_ROWS = 5;
const CONTAINER_HEIGHT = ITEM_HEIGHT * VISIBLE_ROWS;
const PADDING_Y = (CONTAINER_HEIGHT - ITEM_HEIGHT) / 2;

interface WheelProps {
  items: string[];
  value: string;
  onChange: (value: string) => void;
  flex?: number;
  label: string;
}

function Wheel({ items, value, onChange, flex = 1, label }: WheelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const skipNextScroll = useRef(false);
  const selectedIndex = items.indexOf(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (skipNextScroll.current) {
      skipNextScroll.current = false;
      return;
    }
    const index = items.indexOf(value);
    if (index < 0) return;
    el.scrollTop = index * ITEM_HEIGHT;
  }, [value, items]);

  const handleScroll = () => {
    const el = ref.current;
    if (!el) return;
    const index = Math.round(el.scrollTop / ITEM_HEIGHT);
    const clamped = Math.max(0, Math.min(index, items.length - 1));
    const next = items[clamped];
    if (next !== undefined && next !== value) {
      skipNextScroll.current = true;
      onChange(next);
    }
  };

  return (
    <div style={{ flex, height: CONTAINER_HEIGHT }} className="relative" aria-label={label}>
      {/* Top fade */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 bg-gradient-to-b from-white to-transparent"
      />
      {/* Bottom fade */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-white to-transparent"
      />

      <div
        ref={ref}
        onScroll={handleScroll}
        className="h-full snap-y snap-mandatory overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingTop: PADDING_Y, paddingBottom: PADDING_Y }}
        role="listbox"
      >
        {items.map((item, index) => {
          const isSelected = index === selectedIndex;
          return (
            <div
              key={item}
              role="option"
              aria-selected={isSelected}
              onClick={() => onChange(item)}
              className={cn(
                'flex w-full cursor-pointer snap-center items-center justify-center transition-all duration-100',
                isSelected
                  ? 'text-[16px] font-bold text-black'
                  : 'text-[14px] text-gray-400',
              )}
              style={{ height: ITEM_HEIGHT, scrollSnapAlign: 'center' }}
            >
              {item}
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface DateTimePickerProps {
  onChange: (value: string) => void;
}

export function DateTimePicker({ onChange }: DateTimePickerProps) {
  const now = new Date();

  // Default to "now" so the picker starts meaningful.
  const [month, setMonth] = useState(MONTHS[now.getMonth()]!);
  const [day, setDay] = useState(String(now.getDate()).padStart(2, '0'));
  const [hour, setHour] = useState(
    String(now.getHours() % 12 === 0 ? 12 : now.getHours() % 12).padStart(2, '0'),
  );
  const [minute, setMinute] = useState(String(now.getMinutes()).padStart(2, '0'));
  const [period, setPeriod] = useState(now.getHours() >= 12 ? 'PM' : 'AM');

  // Days adjust to the selected month (Feb = 28/29 in the current year).
  const days = useMemo(() => {
    const total = daysInMonth(month);
    return Array.from({ length: total }, (_, i) => String(i + 1).padStart(2, '0'));
  }, [month]);

  // If the current day is out of range for the new month (e.g. 31 → Feb), clamp it.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!days.includes(day)) setDay(days[days.length - 1]!);
  }, [days, day]);

  // Emit the value as "Sep 28, 01:45 AM"
  useEffect(() => {
    onChange(`${month} ${day}, ${hour}:${minute} ${period}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month, day, hour, minute, period]);

  return (
    <div className="relative px-4" style={{ height: CONTAINER_HEIGHT }}>
      {/* Highlight band */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-3 right-3 z-0 rounded-lg bg-[#D4F000]"
        style={{ top: PADDING_Y, height: ITEM_HEIGHT }}
      />

      {/* Five wheels — Month, Day, Hour, Minute, AM/PM */}
      <div className="relative z-10 flex h-full">
        <Wheel items={MONTHS} value={month} onChange={setMonth} flex={1.3} label="Month" />
        <Wheel items={days} value={day} onChange={setDay} flex={1} label="Day" />
        <Wheel items={HOURS} value={hour} onChange={setHour} flex={0.9} label="Hour" />
        <Wheel items={MINUTES} value={minute} onChange={setMinute} flex={0.9} label="Minute" />
        <Wheel items={PERIODS} value={period} onChange={setPeriod} flex={0.9} label="AM/PM" />
      </div>
    </div>
  );
}