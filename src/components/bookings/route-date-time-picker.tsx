/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useMemo, useRef, useState } from 'react';
import { cn } from '@/utils/cn';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));
const PERIODS = ['AM', 'PM'];

function parseRawDate(isoString: string | null | undefined) {
  if (!isoString) {
    const now = new Date();
    return {
      year: now.getFullYear(),
      month: MONTHS[now.getMonth()] || 'Jan',
      day: String(now.getDate()).padStart(2, '0'),
      hour: String(now.getHours() % 12 || 12).padStart(2, '0'),
      minute: String(now.getMinutes()).padStart(2, '0'),
      period: now.getHours() >= 12 ? 'PM' : 'AM',
      offset: '+00:00'
    };
  }
  
  // ✅ FIX: Yahan default values ('' aur '00') add kar di hain
  const [datePart = '', timePart = '00:00:00'] = isoString.split('T');
  const [year = '2024', monthStr = '01', day = '01'] = datePart.split('-');
  const [hourStr = '00', minuteStr = '00'] = timePart.split(':');
  
  const h24 = parseInt(hourStr, 10);
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 || 12;
  
  // Extract offset like -05:00 or +05:30
  const offsetMatch = isoString.match(/([+-]\d{2}:\d{2})$/);
  const offset = offsetMatch ? offsetMatch[1] : '+00:00';

  return {
    year: parseInt(year, 10),
    month: MONTHS[parseInt(monthStr, 10) - 1] || 'Jan',
    day: day,
    hour: String(h12).padStart(2, '0'),
    minute: minuteStr,
    period,
    offset
  };
}

const ITEM_HEIGHT = 31;
const VISIBLE_ROWS = 5;
const CONTAINER_HEIGHT = ITEM_HEIGHT * VISIBLE_ROWS;
const PADDING_Y = (CONTAINER_HEIGHT - ITEM_HEIGHT) / 2;

function daysInMonth(monthLabel: string, year: number): number {
  const monthIndex = MONTHS.indexOf(monthLabel);
  if (monthIndex < 0) return 31;
  return new Date(year, monthIndex + 1, 0).getDate();
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function Wheel({ items, value, onChange, flex = 1, label }: any) {
  const ref = useRef<HTMLDivElement>(null);
  const isProgrammaticScroll = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const index = items.indexOf(value);
    if (index < 0) return;
    
    isProgrammaticScroll.current = true;
    el.scrollTop = index * ITEM_HEIGHT;
    
    const timer = setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 100);
    
    return () => clearTimeout(timer);
  }, [value, items]);

  const handleScroll = () => {
    if (isProgrammaticScroll.current) return;
    
    const el = ref.current;
    if (!el) return;
    const index = Math.round(el.scrollTop / ITEM_HEIGHT);
    const clamped = Math.max(0, Math.min(index, items.length - 1));
    const next = items[clamped];
    if (next !== undefined && next !== value) {
      onChange(next);
    }
  };

  return (
    <div style={{ flex, height: CONTAINER_HEIGHT }} className="relative" aria-label={label}>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 bg-gradient-to-b from-white to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-white to-transparent" />
      <div
        ref={ref}
        onScroll={handleScroll}
        className="h-full snap-y snap-mandatory overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingTop: PADDING_Y, paddingBottom: PADDING_Y }}
      >
        {items.map((item: string, index: number) => (
          <div
            key={item}
            onClick={() => onChange(item)}
            className={cn(
              'flex w-full cursor-pointer snap-center items-center justify-center transition-all duration-100',
              index === items.indexOf(value) ? 'text-[16px] font-bold text-black' : 'text-[14px] text-gray-400'
            )}
            style={{ height: ITEM_HEIGHT, scrollSnapAlign: 'center' }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export function RouteDateTimePicker({ value, onChange }: { value: string; onChange: (iso: string) => void }) {
  const parsed = parseRawDate(value);
  
  const [month, setMonth] = useState(parsed.month);
  const [day, setDay] = useState(parsed.day);
  const [hour, setHour] = useState(parsed.hour);
  const [minute, setMinute] = useState(parsed.minute);
  const [period, setPeriod] = useState(parsed.period);

  useEffect(() => {
    if (!value) return;
    const p = parseRawDate(value);
    setMonth(p.month);
    setDay(p.day);
    setHour(p.hour);
    setMinute(p.minute);
    setPeriod(p.period);
  }, [value]);

  const days = useMemo(() => {
    const total = daysInMonth(month, parsed.year);
    return Array.from({ length: total }, (_, i) => String(i + 1).padStart(2, '0'));
  }, [month, parsed.year]);

  useEffect(() => {
    if (!days.includes(day)) setDay(days[days.length - 1]!);
  }, [days, day]);

  const emitChange = (m: string, d: string, h: string, min: string, p: string) => {
    const monthIdx = MONTHS.indexOf(m);
    let h24 = Number(h);
    if (p === 'PM' && h24 !== 12) h24 += 12;
    if (p === 'AM' && h24 === 12) h24 = 0;
    
    // Format wapas string me (YYYY-MM-DDTHH:mm:00-05:00) - Bina timezone convert kiye
    const mm = String(monthIdx + 1).padStart(2, '0');
    const dd = d.padStart(2, '0');
    const hh = String(h24).padStart(2, '0');
    const mins = min.padStart(2, '0');
    
    const newIsoString = `${parsed.year}-${mm}-${dd}T${hh}:${mins}:00${parsed.offset}`;
    onChange(newIsoString);
  };

  const handleMonth = (v: string) => { setMonth(v); emitChange(v, day, hour, minute, period); };
  const handleDay = (v: string) => { setDay(v); emitChange(month, v, hour, minute, period); };
  const handleHour = (v: string) => { setHour(v); emitChange(month, day, v, minute, period); };
  const handleMinute = (v: string) => { setMinute(v); emitChange(month, day, hour, v, period); };
  const handlePeriod = (v: string) => { setPeriod(v); emitChange(month, day, hour, minute, v); };

  return (
    <div className="relative px-4" style={{ height: CONTAINER_HEIGHT }}>
      <div className="pointer-events-none absolute left-3 right-3 z-0 rounded-lg bg-[#D4F000]" style={{ top: PADDING_Y, height: ITEM_HEIGHT }} />
      <div className="relative z-10 flex h-full">
        <Wheel items={MONTHS} value={month} onChange={handleMonth} flex={1.3} label="Month" />
        <Wheel items={days} value={day} onChange={handleDay} flex={1} label="Day" />
        <Wheel items={HOURS} value={hour} onChange={handleHour} flex={0.9} label="Hour" />
        <Wheel items={MINUTES} value={minute} onChange={handleMinute} flex={0.9} label="Minute" />
        <Wheel items={PERIODS} value={period} onChange={handlePeriod} flex={0.9} label="AM/PM" />
      </div>
    </div>
  );
}