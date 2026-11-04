/* eslint-disable react-hooks/set-state-in-effect */
// src/components/common/ui/TimePicker.tsx
import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';

const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));
const PERIODS = ['AM', 'PM'];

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

// 👇 Aapke diye gaye code se Wheel component (dark theme ke hisaab se tweaked)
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
      {/* Top fade (Dark mode) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 bg-gradient-to-b from-[#1C1C1C] to-transparent"
      />
      {/* Bottom fade (Dark mode) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-[#1C1C1C] to-transparent"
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
                  ? 'text-[16px] font-bold text-[#1C1C1C]' // Highlight band par black text
                  : 'text-[14px] text-[#BDBDBD]', // Dark mode me unselected text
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

interface TimePickerProps {
  value: string; // Expects "HH:mm" (24-hour format)
  onChange: (value: string) => void;
}

export function TimePicker({ value, onChange }: TimePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Parse incoming 24h value to state
  const [hStr, mStr] = value ? value.split(':') : ['07', '00'];
  let initialH = parseInt(hStr || '07') || 7;
  const initialP = initialH >= 12 ? 'PM' : 'AM';
  initialH = initialH % 12 || 12;

  const [hour, setHour] = useState(initialH.toString().padStart(2, '0'));
  const [minute, setMinute] = useState(mStr || '00');
  const [period, setPeriod] = useState(initialP);

  // Sync state if value changes externally
  useEffect(() => {
    if (value) {
      const [h, m] = value.split(':');
      let parsedH = parseInt(h || '07') || 7;
      setPeriod(parsedH >= 12 ? 'PM' : 'AM');
      parsedH = parsedH % 12 || 12;
      setHour(parsedH.toString().padStart(2, '0'));
      setMinute(m || '00');
    }
  }, [value]);

  // Click outside to close
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Convert back to 24h and save
  const handleSave = () => {
    let h24 = parseInt(hour);
    if (period === 'PM' && h24 !== 12) h24 += 12;
    if (period === 'AM' && h24 === 12) h24 = 0;
    
    const formattedValue = `${h24.toString().padStart(2, '0')}:${minute}`;
    onChange(formattedValue);
    setIsOpen(false);
  };

  const displayValue = value ? `${hour}:${minute} ${period}` : 'Select Time';

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {/* Trigger Button (Same as Step 2 design) */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-[30px] bg-transparent text-white text-[12px] px-3  rounded-[7px] outline-none border border-[#6B6B6B] focus:border-white flex items-center justify-between text-left"
      >
        <span className={value ? 'text-white' : 'text-[#BDBDBD]'}>{displayValue}</span>
        <ChevronDown className="size-4 text-white pointer-events-none" />
      </button>

      {/* Wheel Picker Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-[220px] bg-[#1C1C1C] border border-[#353535] rounded-[10px] shadow-xl z-50 p-2 pb-3">
          
          <div className="relative px-2" style={{ height: CONTAINER_HEIGHT }}>
            {/* Highlight Band */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-1 right-1 z-0 rounded-lg bg-[#D0FF13]"
              style={{ top: PADDING_Y, height: ITEM_HEIGHT }}
            />

            {/* 3 Wheels: Hour, Minute, AM/PM */}
            <div className="relative z-10 flex h-full">
              <Wheel items={HOURS} value={hour} onChange={setHour} flex={1} label="Hour" />
              <Wheel items={MINUTES} value={minute} onChange={setMinute} flex={1} label="Minute" />
              <Wheel items={PERIODS} value={period} onChange={setPeriod} flex={1} label="AM/PM" />
            </div>
          </div>

          <div className="mt-3 flex justify-end px-2">
            <button
              type="button"
              onClick={handleSave}
              className="bg-[#D0FF13] text-[#1C1C1C] text-[12px] font-bold px-4 py-1.5 rounded-[5px] w-full hover:bg-[#bce610] transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}