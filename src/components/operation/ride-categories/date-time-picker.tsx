// // src/components/operation/ride-categories/date-time-picker.tsx
// import { useEffect, useMemo, useRef, useState } from 'react';

// import { cn } from '@/utils/cn';

// // ---------- Full value arrays ----------
// const MONTHS = [
//   'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
//   'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
// ];

// const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')); // 01–12
// const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));   // 00–59
// const PERIODS = ['AM', 'PM'];

// /** Years: current year − 2 → current year + 5 (8 years, like the reference). */
// const CURRENT_YEAR = new Date().getFullYear();
// const YEARS = Array.from({ length: 8 }, (_, i) => String(CURRENT_YEAR - 2 + i));

// /** Days depend on the selected month & year (handles Feb / leap years). */
// function daysInMonth(monthLabel: string, yearLabel: string): number {
//   const monthIndex = MONTHS.indexOf(monthLabel);
//   const year = Number(yearLabel);
//   if (monthIndex < 0 || Number.isNaN(year)) return 31;
//   return new Date(year, monthIndex + 1, 0).getDate();
// }

// const ITEM_HEIGHT = 31;
// const VISIBLE_ROWS = 5;
// const CONTAINER_HEIGHT = ITEM_HEIGHT * VISIBLE_ROWS;
// const PADDING_Y = (CONTAINER_HEIGHT - ITEM_HEIGHT) / 2;

// interface WheelProps {
//   items: string[];
//   value: string;
//   onChange: (value: string) => void;
//   flex?: number;
//   label: string;
// }

// function Wheel({ items, value, onChange, flex = 1, label }: WheelProps) {
//   const ref = useRef<HTMLDivElement>(null);
//   const skipNextScroll = useRef(false);
//   const selectedIndex = items.indexOf(value);

//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     if (skipNextScroll.current) {
//       skipNextScroll.current = false;
//       return;
//     }
//     const index = items.indexOf(value);
//     if (index < 0) return;
//     el.scrollTop = index * ITEM_HEIGHT;
//   }, [value, items]);

//   const handleScroll = () => {
//     const el = ref.current;
//     if (!el) return;
//     const index = Math.round(el.scrollTop / ITEM_HEIGHT);
//     const clamped = Math.max(0, Math.min(index, items.length - 1));
//     const next = items[clamped];
//     if (next !== undefined && next !== value) {
//       skipNextScroll.current = true;
//       onChange(next);
//     }
//   };

//   return (
//     <div style={{ flex, height: CONTAINER_HEIGHT }} className="relative" aria-label={label}>
//       {/* Top fade */}
//       <div
//         aria-hidden
//         className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 bg-gradient-to-b from-white to-transparent"
//       />
//       {/* Bottom fade */}
//       <div
//         aria-hidden
//         className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-white to-transparent"
//       />

//       <div
//         ref={ref}
//         onScroll={handleScroll}
//         className="h-full snap-y snap-mandatory overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
//         style={{ paddingTop: PADDING_Y, paddingBottom: PADDING_Y }}
//         role="listbox"
//       >
//         {items.map((item, index) => {
//           const isSelected = index === selectedIndex;
//           return (
//             <div
//               key={item}
//               role="option"
//               aria-selected={isSelected}
//               onClick={() => onChange(item)}
//               className={cn(
//                 'flex w-full cursor-pointer snap-center items-center justify-center transition-all duration-100',
//                 isSelected
//                   ? 'text-[16px]  font-bold text-black'
//                   : 'text-[14px] text-gray-400',
//               )}
//               style={{ height: ITEM_HEIGHT, scrollSnapAlign: 'center' }}
//             >
//               {item}
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// interface DateTimePickerProps {
//   onChange: (value: string) => void;
// }

// export function DateTimePicker({ onChange }: DateTimePickerProps) {
//   const [day, setDay] = useState('28');
//   const [month, setMonth] = useState('Feb');
//   const [year, setYear] = useState(String(CURRENT_YEAR));
//   const [hour, setHour] = useState('01');
//   const [minute, setMinute] = useState('45');
//   const [period, setPeriod] = useState('AM');

//   // Days adjust to the selected month & year (Feb = 28/29, etc.).
//   const days = useMemo(() => {
//     const total = daysInMonth(month, year);
//     return Array.from({ length: total }, (_, i) => String(i + 1).padStart(2, '0'));
//   }, [month, year]);

//   // If the current day is out of range for the new month (e.g. 31 → Feb), clamp it.
//   useEffect(() => {
//     // eslint-disable-next-line react-hooks/set-state-in-effect
//     if (!days.includes(day)) setDay(days[days.length - 1]!);
//   }, [days, day]);

//   useEffect(() => {
//     onChange(`${day} ${month} ${year} ${hour}:${minute} ${period}`);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [day, month, year, hour, minute, period]);

//   return (
//     <div className="relative px-4" style={{ height: CONTAINER_HEIGHT }}>
//       {/* Highlight band */}
//       <div
//         aria-hidden
//         className="pointer-events-none absolute left-3 right-3 z-0 rounded-lg bg-[#D4F000]"
//         style={{ top: PADDING_Y, height: ITEM_HEIGHT }}
//       />

//       {/* Six wheels */}
//       <div className="relative z-10 flex h-full">
//         <Wheel items={days} value={day} onChange={setDay} flex={1} label="Day" />
//         <Wheel items={MONTHS} value={month} onChange={setMonth} flex={1.3} label="Month" />
//         <Wheel items={YEARS} value={year} onChange={setYear} flex={1.3} label="Year" />
//         <Wheel items={HOURS} value={hour} onChange={setHour} flex={0.75} label="Hour" />
//         <Wheel items={MINUTES} value={minute} onChange={setMinute} flex={0.75} label="Minute" />
//         <Wheel items={PERIODS} value={period} onChange={setPeriod} flex={0.8} label="AM/PM" />
//       </div>
//     </div>
//   );
// }

// src/components/operation/ride-categories/date-time-picker.tsx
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