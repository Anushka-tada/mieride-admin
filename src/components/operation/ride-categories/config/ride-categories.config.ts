// src/components/operation/ride-categories/config/ride-categories.config.ts

export const RIDE_CATEGORY_QUERY_KEYS = {
  all: ['ride-categories'] as const,
  list: () => [...RIDE_CATEGORY_QUERY_KEYS.all, 'list'] as const,
};

export const RIDE_CATEGORY_STALE_TIME = 5 * 60_000;

/**
 * Card theme colors.
 * - `bg`     → the icon box + decorative circle
 * - `softBg` → the whole card background for Ride Type cards (very light tint)
 * - `iconColor` → icon stroke color
 */
export const CARD_THEMES: Record<
  string,
  { bg: string; softBg: string; iconColor: string }
> = {
 
  '#F8FFD8': { bg: 'bg-[#D0FF13]', softBg: 'bg-[#F8FFD8]', iconColor: 'text-[#1C1C1C]' }, // lime
  '#E8F1FF': { bg: 'bg-[#E8F1FF]', softBg: 'bg-[#E8F1FF]', iconColor: 'text-[#1C1C1C]' }, // blue
  '#F4EAFF': { bg: 'bg-[#F4EAFF]', softBg: 'bg-[#F4EAFF]', iconColor: 'text-[#1C1C1C]' }, // purple
  '#FFF1CF': { bg: 'bg-[#FFF1CF]', softBg: 'bg-[#FFF1CF]', iconColor: 'text-[#1C1C1C]' }, // yellow
  '#E2FFEB': { bg: 'bg-[#E2FFEB]', softBg: 'bg-[#E2FFEB]', iconColor: 'text-[#1C1C1C]' }, // teal
  '#F1F8D5': { bg: 'bg-[#F1F8D5]', softBg: 'bg-[#F1F8D5]', iconColor: 'text-[#1C1C1C]' }, // green
  '#F9F1DE': { bg: 'bg-[#F9F1DE]', softBg: 'bg-[#F9F1DE]', iconColor: 'text-[#FFB500]' }, // lightYellow
};


export const RIDE_CATEGORY_ICONS = [
  { value: 'CarFront', label: 'Car Front' },
  { value: 'CalendarClock', label: 'Calendar Clock' },
  { value: 'BriefcaseBusiness', label: 'Briefcase' },
  { value: 'Sparkles', label: 'Sparkles' },
  { value: 'Users', label: 'Users' },
  { value: 'User', label: 'User' },
  { value: 'UserCircle', label: 'User Circle' },
] as const;