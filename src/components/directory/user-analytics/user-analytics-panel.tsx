// //src\components\directory\user-analytics\user-analytics-panel.tsx
// import { useQuery } from '@tanstack/react-query';
// import {
//   TrendingUp,
//   TrendingDown,
//   ChevronDown,
//   UserPlus,
//   Navigation,
//   UserCheck,
//   Mail,
// } from 'lucide-react';
// import { userAnalyticsQuery } from '../hooks/use-directory';
// import totalUsers from '@/assets/icons/total_users.svg';
// import activeUsers from '@/assets/icons/active_users.svg';
// import newUsers from '@/assets/icons/new_users.svg';
// import androidUsers from '@/assets/icons/android_users.svg';
// import iosUsers from '@/assets/icons/ios_users.svg';
// import { useState } from 'react';
// const FUNNEL_COLORS = ['#C79BFF', '#64C5E8', '#8BE0A8', '#FAD58A', '#F9B98B', '#EE8E8E'];
// const FUNNEL_W = 200;
// const SEG_H = 35;
// const GAP = 5;
// const STEP = 35;
// const DROP = 30;

// function PeriodSelect() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [selected, setSelected] = useState('Monthly');

//   const options = ['All', 'Daily', 'Weekly', 'Monthly', 'Half-yearly', 'Yearly'];

//   return (
//     <div className="relative">
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="flex items-center justify-between appearance-none bg-white border w-[130px] border-[#4B4B4B] rounded-[5px] font-medium h-[30px] pl-2.5 pr-2 text-[12px] text-[#1C1C1C] outline-none cursor-pointer"
//       >
//         <span>{selected}</span>
//         <ChevronDown
//           className={`size-3.5 text-[#1C1C1C] transition-transform duration-200 ${
//             isOpen ? 'rotate-180' : ''
//           }`}
//         />
//       </button>

//       {isOpen && (
//         <>
//           {/* Click outside to close */}
//           <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          
//           <div className="absolute top-full left-0 mt-1 w-full bg-white border border-[#E5E5E5] rounded-[8px] shadow-lg z-20 py-1 flex flex-col">
//             {options.map((opt) => (
//               <button
//                 key={opt}
//                 onClick={() => {
//                   setSelected(opt);
//                   setIsOpen(false);
//                 }}
//                 className={`text-left px-3 py-[7px] text-[12px] transition-colors ${
//                   selected === opt
//                     ? 'bg-[#E5E5E5] font-semibold text-[#1C1C1C]'
//                     : 'hover:bg-[#F5F5F5] text-[#1C1C1C]'
//                 }`}
//               >
//                 {opt}
//               </button>
//             ))}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// // --- User Growth Chart (Figma match) ---
// const PLOT_H = 180; // 25k gridline se 0 line tak
// const PX_PER_K = PLOT_H / 25;

// // Dots (label positions pe) — [x%, valueK]
// const DOT_X = [8.8, 23.1, 37.3, 51.7, 65.9, 80.2, 94.4];
// const TOTAL_DOTS = [14.5, 14.2, 16.7, 15.9, 16.1, 15.25, 16.2];
// const NEW_DOTS = [5.2, 2.8, 6.5, 7.1, 6.9, 9.5, 8.6];
// const X_LABELS = ['03 July', '04 July', '05 July', '06 July', '07 July', '08 July', '09 July'];

// // Lines ka apna shape — [x%, valueK]
// const TOTAL_LINE: [number, number][] = [
//   [0, 12.1], [11.5, 15.25], [23.1, 14.2], [37.3, 16.7], [51.7, 15.9],
//   [58, 14.9], [65.9, 16.1], [73.8, 14.06], [80.2, 15.25], [87.5, 16.7],
//   [94.4, 16.2], [100, 15.7],
// ];
// const NEW_LINE: [number, number][] = [
//   [0, 2.75], [8.8, 5.2], [12.4, 6.0], [23.1, 2.8], [33.8, 6.8],
//   [37.3, 6.5], [45.3, 5.8], [51.7, 7.1], [57.3, 8.2], [65.9, 6.9],
//   [78.8, 9.8], [80.2, 9.5], [90.3, 8.3], [94.4, 8.7], [100, 9.4],
// ];

// const toPath = (pts: [number, number][]) =>
//   pts.map(([x, v], i) => `${i === 0 ? 'M' : 'L'} ${x} ${PLOT_H - v * PX_PER_K}`).join(' ');

// function GrowthLegend() {
//   return (
//     <div className="flex items-center gap-5">
//       <div className="flex items-center gap-2">
//         <div className="size-[16px] rounded-full bg-[#87DEA9]" />
//         <span className="text-[12px] text-[#1C1C1C] font-medium">Total User</span>
//       </div>
//       <div className="flex items-center gap-2">
//         <div className="size-[16px] rounded-full bg-[#65C6E9]" />
//         <span className="text-[12px] text-[#1C1C1C] font-medium">New User</span>
//       </div>
//     </div>
//   );
// }

// function UserGrowthChart() {
//   const yLabels = ['25k', '20k', '15k', '10k', '5k', '0'];

//   return (
//     <div className="w-full pt-[9px]">
//       <div className="flex">
//         {/* Y Axis Labels */}
//         <div className="relative w-[33px] shrink-0" style={{ height: PLOT_H }}>
//           {yLabels.map((l, i) => (
//             <span
//               key={l}
//               className="absolute right-[3px] -translate-y-1/2 text-[12px] font-medium leading-none text-[#1C1C1C]"
//               style={{ top: i * (PLOT_H / 5) }}
//             >
//               {l}
//             </span>
//           ))}
//         </div>

//         {/* Plot area */}
//         <div className="relative flex-1" style={{ height: PLOT_H }}>
//           {/* Grid lines */}
//           {yLabels.map((_, i) => (
//             <div
//               key={i}
//               className="absolute left-0 w-full border-t border-dashed border-[#B5B5B5]"
//               style={{ top: i * (PLOT_H / 5) }}
//             />
//           ))}

//           {/* Lines */}
//           <svg
//             viewBox={`0 0 100 ${PLOT_H}`}
//             preserveAspectRatio="none"
//             className="absolute inset-0 w-full h-full overflow-visible"
//           >
//             <path
//               d={toPath(TOTAL_LINE)}
//               fill="none"
//               stroke="#87DEA9"
//               strokeWidth="2"
//               strokeLinejoin="round"
//               strokeLinecap="round"
//               vectorEffect="non-scaling-stroke"
//             />
//             <path
//               d={toPath(NEW_LINE)}
//               fill="none"
//               stroke="#65C6E9"
//               strokeWidth="2"
//               strokeLinejoin="round"
//               strokeLinecap="round"
//               vectorEffect="non-scaling-stroke"
//             />
//           </svg>

//           {/* Dots (HTML so they stay perfect circles) */}
//           {DOT_X.map((x, i) => (
//             <div
//               key={`t-${i}`}
//               className="absolute size-3 rounded-full bg-[#00A431] -translate-x-1/2 -translate-y-1/2"
//               style={{ left: `${x}%`, top: PLOT_H - (TOTAL_DOTS[i] || 0) * PX_PER_K }}

//             />
//           ))}
//           {DOT_X.map((x, i) => (
//             <div
//               key={`n-${i}`}
//               className="absolute size-3 rounded-full bg-[#3B82F6] -translate-x-1/2 -translate-y-1/2"
//               style={{ left: `${x}%`, top: PLOT_H - (NEW_DOTS[i] || 0) * PX_PER_K }}
//             />
//           ))}

//           {/* X Axis Labels */}
//           {DOT_X.map((x, i) => (
//             <span
//               key={`x-${i}`}
//               className="absolute whitespace-nowrap text-[12px] leading-none text-[#6B6B6B] -translate-x-1/2"
//               style={{ left: `calc(${x}% + 8px)`, top: PLOT_H + 24 }}
//             >
//               {X_LABELS[i]}
//             </span>
//           ))}
//         </div>
//       </div>

//       {/* x labels ke liye space */}
//       <div className="h-[44px]" />
//     </div>
//   );
// }

// // --- NEW: Recently Registered Users Component ---
// function RecentlyRegisteredUsers() {
//   const users = [
//     { id: 1, name: 'John Doe', city: 'Brampton', join: 'Today', status: 'Active' },
//     { id: 2, name: 'John Doe', city: 'Brampton', join: 'Today', status: 'In-Active' },
//     { id: 3, name: 'John Doe', city: 'Brampton', join: 'Yesterday', status: 'Active' },
//     { id: 4, name: 'John Doe', city: 'Brampton', join: '01 Jul 2026', status: 'In-Active' },
//   ];

//   return (
//     <div className="bg-white rounded-[15px] p-5 shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)] h-full">
//       <h2 className="text-[16px] font-bold text-[#1C1C1C] mb-[15px]">Recently Registered Users</h2>
//       <div className="overflow-x-auto">
//         <table className="w-full text-left border-collapse">
//           <thead>
//             <tr className="bg-[#E5E5E5] rounded-t-[7px]">
//               <th className="py-[6px] px-4 text-[12px] font-semibold text-[#1C1C1C] rounded-l-lg">Sr. no.</th>
//               <th className="py-[6px] px-4 text-[12px] font-semibold text-[#1C1C1C]">Username</th>
//               <th className="py-[6px] px-4 text-[12px] font-semibold text-[#1C1C1C]">City</th>
//               <th className="py-[6px] px-4 text-[12px] font-semibold text-[#1C1C1C] text-center">Join</th>
//               <th className="py-[6px] px-4 text-[12px] font-semibold text-[#1C1C1C] text-center rounded-r-lg">Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.map((user, ) => (
//               <tr key={user.id} className="border-b border-[#F0F0F0] last:border-0">
//                 <td className="py-[5.3px] px-4 text-[12px] font-medium text-[#1C1C1C]">{user.id}.</td>
//                 <td className="py-[5.3px] text-[12px] font-medium text-[#1C1C1C]">{user.name}</td>
//                 <td className="py-[5.3px] text-[12px]  font-medium text-[#1C1C1C]">{user.city}</td>
//                 <td className="py-[5.3px] text-[12px] font-medium text-center text-[#1C1C1C]">{user.join}</td>
//                 <td className="py-[5.3px] text-center">
//                   <span
//                     className={`inline-block w-[100px] h-[22px] flex justify-center items-center px-3 py-1 rounded-[5px] text-[11px] font-medium ${
//                       user.status === 'Active'
//                         ? 'bg-[#E2FFEB] text-[#00A431]'
//                         : 'bg-[#FFECEB] text-[#DD4132]'
//                     }`}
//                   >
//                     {user.status}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// // --- NEW: Recent User Activities Component ---
// function RecentUserActivities() {
//   const activities = [
//     { icon: UserCheck, title: 'John Doe booked a new ride', time: '10:30 AM', color: '#00A431', bg: '#E2FFEB' },
//     { icon: Navigation, title: 'John Doe referred a new user', time: '10:21 AM', color: '#3B82F6', bg: '#E8F1FF' },
//     { icon: UserPlus, title: 'John Doe updated profile', time: '10:07 AM', color: '#EF4444', bg: '#FFECEB' },
//     { icon: Mail, title: 'John Doe completed 100 rides', time: '09:58 AM', color: '#F59E0B', bg: '#FFF6E6' },
//   ];

//   return (
//     <div className="bg-white rounded-[15px] p-5 shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)] h-full">
//       <h2 className="text-[16px] font-bold text-[#1C1C1C] mb-[8px]">Recent User Activities</h2>
//       <div className="flex flex-col ">
//         {activities.map((act, i) => (
//           <div key={i} className="flex items-center gap-3 py-2 border-b border-b-[#E5E5E5]">
//             <div
//               className="size-[30px] rounded-[7px] flex items-center justify-center shrink-0"
//               style={{ backgroundColor: act.bg }}
//             >
//               <act.icon className="size-4" style={{ color: act.color }} />
//             </div>
//             <div className="flex-1 flex items-center justify-between">
//               <span className="text-[14px] text-[#1C1C1C] font-semibold">{act.title}</span>
//               <span className="text-[12px] font-medium text-[#6B6B6B]">{act.time}</span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export function UserAnalyticsPanel() {
//   const { data, isLoading, isError } = useQuery(userAnalyticsQuery());

//   if (isLoading) return <div className="p-10 text-center text-[#6B6B6B]">Loading analytics...</div>;
//   if (isError || !data) return <div className="p-10 text-center text-red-500">Failed to load analytics.</div>;

//   const { stats, funnel } = data;

//   const STATS_CONFIG = [
//     { label: 'Total Users', data: stats.totalUsers, icon: totalUsers, color: '#3B82F6', bg: '#E8F1FF' },
//     { label: 'Active Users', data: stats.activeUsers, icon: activeUsers, color: '#16A34A', bg: '#E2FFEB' },
//     { label: 'New Users', data: stats.newUsers, icon: newUsers, color: '#EF4444', bg: '#FFECEB' },
//     { label: 'Android Users', data: stats.androidUsers, icon: androidUsers, color: '#A21CAF', bg: '#F8E7FF' },
//     { label: 'IOS Users', data: stats.iosUsers, icon: iosUsers, color: '#F97316', bg: '#FFF6E6' },
//   ];

//   const funnelHeight = funnel.length * SEG_H + (funnel.length - 1) * GAP;

//   return (
//     <div className="flex flex-col gap-5 w-full">
//       {/* Stats Grid */}
//       <div className="grid grid-cols-5 gap-3.5">
//         {STATS_CONFIG.map((stat, i) => (
//           <div key={i} className="bg-white rounded-[10px] p-2.5 px-2.5 flex flex-col shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)]">
//             <div className="flex items-start justify-between">
//               <span className="text-[14px] font-semibold text-[#1C1C1C] leading-5">{stat.label}</span>
//               <div
//                 className="size-[30px] rounded-[5px] flex items-center justify-center"
//                 style={{ backgroundColor: stat.bg }}
//               >
//                 <img src={stat.icon} alt={stat.label} />
//               </div>
//             </div>
//             <h3 className="text-[25px] font-bold leading-8 text-[#1C1C1C]">{stat.data.value}</h3>
//             <div className="flex items-center gap-1">
//               {stat.data.isUp ? (
//                 <TrendingUp className="size-3.5 text-[#00A431]" />
//               ) : (
//                 <TrendingDown className="size-3.5 text-[#DD4132]" />
//               )}
//               <span className={`text-[12px] font-normal ${stat.data.isUp ? 'text-[#00A431]' : 'text-[#DD4132]'}`}>
//                 {stat.data.trend}
//               </span>
//               <span className="text-[11px] text-[#6B6B6B]">From last month</span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Middle Section: Funnel & User Growth */}
//       <div className="grid grid-cols-[42%_58%] gap-5">
//         {/* Funnel Chart */}
//         <div className="bg-white rounded-[15px] p-5 shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)]">
//           <div className="flex items-center justify-between mb-4">
//             <h2 className="text-[16px] font-bold text-[#1C1C1C]">User Growth Funnel</h2>
//             <PeriodSelect />
//           </div>

//           <div className="flex gap-5">
//             <svg
//               width={FUNNEL_W}
//               height={funnelHeight}
//               viewBox={`0 0 ${FUNNEL_W} ${funnelHeight}`}
//               className="shrink-0"
//             >
//               {funnel.map((item, i) => {
//                 const topW = FUNNEL_W - i * STEP;
//                 const botW = Math.max(0, topW - DROP);
//                 const y = i * (SEG_H + GAP);
//                 const tx = (FUNNEL_W - topW) / 2;
//                 const bx = (FUNNEL_W - botW) / 2;
//                 const points = `${tx},${y} ${tx + topW},${y} ${bx + botW},${y + SEG_H} ${bx},${y + SEG_H}`;
//                 return <polygon key={i} points={points} fill={item.color ?? FUNNEL_COLORS[i]} />;
//               })}
//             </svg>

//             <div className="flex-1 flex flex-col" style={{ gap: GAP }}>
//               {funnel.map((item, i) => (
//                 <div
//                   key={i}
//                   className="flex items-end justify-between border-b pb-1 text-[12px] font-medium text-[#1C1C1C]"
//                   style={{ height: SEG_H, borderColor: item.color ?? FUNNEL_COLORS[i] }}
//                 >
//                   <span>{item.label}</span>
//                   <span className="font-semibold">
//                     {item.value} • {item.count}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* User Growth Chart */}
//     {/* User Growth Chart */}
// <div className="bg-white rounded-[15px] p-5 shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)]">
//   <div className="flex items-center justify-between mb-[27px]">
//     <h2 className="text-[16px] font-bold text-[#1C1C1C]">User Growth</h2>
//     <div className="flex items-center gap-5">
//       <GrowthLegend />
//       <PeriodSelect />
//     </div>
//   </div>
//   <UserGrowthChart />
// </div>   
//       </div>

//       {/* Bottom Section: Recently Registered Users & Recent User Activities */}
//       <div className="grid grid-cols-[1.28fr_1fr] gap-5">
//         <RecentlyRegisteredUsers />
//         <RecentUserActivities />
//       </div>
//     </div>
//   );
// }
// src/components/directory/user-analytics/user-analytics-panel.tsx
import { useQuery } from '@tanstack/react-query';
import {
  TrendingUp,
  TrendingDown,
  ChevronDown,
  UserPlus,
  Navigation,
  UserCheck,
  Mail,
} from 'lucide-react';
import { http } from '@/apis/client';
import { useState } from 'react';
import type {
  AnalyticsSummary,
  AnalyticsFunnel,
  AnalyticsGrowth,
  RecentUser,
  RecentActivity,
  RecentUserResponse,
  RecentActivityResponse,
} from '@/types/directory.types';

import totalUsers from '@/assets/icons/total_users.svg';
import activeUsers from '@/assets/icons/active_users.svg';
import newUsers from '@/assets/icons/new_users.svg';
import androidUsers from '@/assets/icons/android_users.svg';
import iosUsers from '@/assets/icons/ios_users.svg';
import { cn } from '@/utils/cn';

type AnalyticsPeriod = 'all' | 'daily' | 'weekly' | 'monthly' | 'half_yearly' | 'yearly';

const API_DT_RE = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];


const apiDate = (iso?: string | null) => {
  const m = iso?.match(API_DT_RE);
  return m ? `${m[3]} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : '';
};


const apiTime = (iso?: string | null) => {
  const m = iso?.match(API_DT_RE);
  if (!m) return '';
  const h = Number(m[4]);
  return `${String(h % 12 || 12).padStart(2, '0')}:${m[5]} ${h >= 12 ? 'PM' : 'AM'}`;
};

const getAnalyticsSummary = async (): Promise<AnalyticsSummary> => {
  const { data } = await http.get('/admin/rider-analytics/summary');
  return data.data;
};

const getAnalyticsFunnel = async (period: AnalyticsPeriod): Promise<AnalyticsFunnel> => {
  const { data } = await http.get('/admin/rider-analytics/funnel', { params: { period } });
  return data.data;
};

const getAnalyticsGrowth = async (period: AnalyticsPeriod): Promise<AnalyticsGrowth> => {
  const { data } = await http.get('/admin/rider-analytics/growth', { params: { period } });
  return data.data;
};

const getRecentUsers = async (limit = 5): Promise<RecentUser[]> => {
  const { data } = await http.get('/admin/rider-analytics/recent-users', { params: { limit } });
  const users: RecentUserResponse[] = data.data?.users || [];
  
  return users.map((u) => ({
    id: u.id,
    name: u.username,
    city: u.city || '-',
   join: apiDate(u.joined_at),
    status: u.status,
    status_key: u.status_key,
  }));
};

const getRecentActivities = async (limit = 5): Promise<RecentActivity[]> => {
  const { data } = await http.get('/admin/rider-analytics/activities', { params: { limit } });
  const acts: RecentActivityResponse[] = data.data?.activities || [];

  const config: Record<string, { color: string; bg: string; iconType: string }> = {
    booked_ride: { color: '#00A431', bg: '#E2FFEB', iconType: 'booking' },
    cancelled_ride: { color: '#DD4132', bg: '#FFECEB', iconType: 'cancel' },
    profile_update: { color: '#3B82F6', bg: '#E8F1FF', iconType: 'profile' },
  };

  return acts.map((a) => {
    const cfg = config[a.kind] || { color: '#F59E0B', bg: '#FFF6E6', iconType: 'default' };
    return {
      type: cfg.iconType,
      title: a.message,
     time: apiTime(a.at),
      color: cfg.color,
      bg: cfg.bg,
    };
  });
};

const FUNNEL_COLORS = ['#C79BFF', '#64C5E8', '#8BE0A8', '#FAD58A', '#F9B98B', '#EE8E8E'];
const FUNNEL_W = 200;
const SEG_H = 35;
const GAP = 5;
const STEP = 35;
const DROP = 30;

const PLOT_H = 180; 

function PeriodSelect({
  value,
  onChange,
}: {
  value: AnalyticsPeriod;
  onChange: (val: AnalyticsPeriod) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const options: { label: string; value: AnalyticsPeriod }[] = [
    { label: 'All', value: 'all' },
    { label: 'Daily', value: 'daily' },
    { label: 'Weekly', value: 'weekly' },
    { label: 'Monthly', value: 'monthly' },
    { label: 'Half-yearly', value: 'half_yearly' },
    { label: 'Yearly', value: 'yearly' },
  ];

  const selectedLabel = options.find((o) => o.value === value)?.label || 'Monthly';

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between appearance-none bg-white border w-[130px] border-[#4B4B4B] rounded-[5px] font-medium h-[30px] pl-2.5 pr-2 text-[12px] text-[#1C1C1C] outline-none cursor-pointer"
      >
        <span>{selectedLabel}</span>
        <ChevronDown
          className={`size-3.5 text-[#1C1C1C] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 mt-1 w-full bg-white border border-[#E5E5E5] rounded-[8px] shadow-lg z-20 py-1 flex flex-col">
            {options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`text-left px-3 py-[7px] text-[12px] transition-colors ${
                  value === opt.value
                    ? 'bg-[#E5E5E5] font-semibold text-[#1C1C1C]'
                    : 'hover:bg-[#F5F5F5] text-[#1C1C1C]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function GrowthLegend() {
  return (
    <div className="flex items-center gap-5">
      <div className="flex items-center gap-2">
        <div className="size-[16px] rounded-full bg-[#87DEA9]" />
        <span className="text-[12px] text-[#1C1C1C] font-medium">Total User</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="size-[16px] rounded-full bg-[#65C6E9]" />
        <span className="text-[12px] text-[#1C1C1C] font-medium">New User</span>
      </div>
    </div>
  );
}

function UserGrowthChart({ points }: { points: AnalyticsGrowth['points'] }) {
  if (!points || points.length === 0) {
    return <div className="h-[180px] flex items-center justify-center text-[#6B6B6B]">No data available</div>;
  }

  const maxVal = Math.max(...points.map(p => Math.max(p.total_users, p.new_users)), 5);
  const yMax = Math.ceil(maxVal / 5) * 5;
  const pxPerUnit = PLOT_H / yMax;

  const dynamicYLabels = Array.from({ length: 6 }, (_, i) => {
    const val = yMax - (i * yMax / 5);
    return val >= 1000 ? `${val / 1000}k` : `${val}`;
  });

const paddingX = 2; 
  const usableWidth = 100 - paddingX * 2; 
  
  const xStep = usableWidth / (points.length > 1 ? points.length - 1 : 1);
  
  
  const dotX = points.map((_, i) => paddingX + i * xStep);

  const toPath = (values: number[]) =>
    values.map((v, i) => `${i === 0 ? 'M' : 'L'} ${dotX[i]} ${PLOT_H - v * pxPerUnit}`).join(' ');

  return (
    <div className="w-full pt-[9px]">
      <div className="flex">
        <div className="relative w-[33px] shrink-0" style={{ height: PLOT_H }}>
          {dynamicYLabels.map((l, i) => (
            <span
              key={l}
              className="absolute right-[3px] -translate-y-1/2 text-[12px] font-medium leading-none text-[#1C1C1C]"
              style={{ top: i * (PLOT_H / 5) }}
            >
              {l}
            </span>
          ))}
        </div>

        <div className="relative flex-1" style={{ height: PLOT_H }}>
          {dynamicYLabels.map((_, i) => (
            <div
              key={i}
              className="absolute left-0 w-full border-t border-dashed border-[#B5B5B5]"
              style={{ top: i * (PLOT_H / 5) }}
            />
          ))}

          <svg
            viewBox={`0 0 100 ${PLOT_H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full overflow-visible"
          >
            <path d={toPath(points.map(p => p.total_users))} fill="none" stroke="#87DEA9" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <path d={toPath(points.map(p => p.new_users))} fill="none" stroke="#65C6E9" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>

          {points.map((p, i) => (
            <div
              key={`t-${i}`}
              className="absolute size-3 rounded-full bg-[#00A431] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${dotX[i]}%`, top: PLOT_H - p.total_users * pxPerUnit }}
            />
          ))}
          {points.map((p, i) => (
            <div
              key={`n-${i}`}
              className="absolute size-3 rounded-full bg-[#3B82F6] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${dotX[i]}%`, top: PLOT_H - p.new_users * pxPerUnit }}
            />
          ))}

          {points.map((p, i) => {
            const showLabel = points.length <= 7 || i % 2 === 0;
            if (!showLabel) return null;
            return (
              <span
                key={`x-${i}`}
                className="absolute whitespace-nowrap text-[12px] leading-none text-[#6B6B6B] -translate-x-1/2"
                style={{ left: `calc(${dotX[i]}% + 8px)`, top: PLOT_H + 24 }}
              >
                {p.label}
              </span>
            );
          })}
        </div>
      </div>
      <div className="h-[44px]" />
    </div>
  );
}

function RecentlyRegisteredUsers({ data }: { data: RecentUser[] }) {
  return (
    <div className="bg-white rounded-[15px] p-5 shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)] h-full">
      <h2 className="text-[16px] font-bold text-[#1C1C1C] mb-[15px]">Recently Registered Users</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#E5E5E5] rounded-t-[7px]">
              <th className="py-[6px] px-4 text-[12px] font-semibold text-[#1C1C1C] rounded-l-lg">Sr. no.</th>
              <th className="py-[6px] px-4 text-[12px] font-semibold text-[#1C1C1C]">Username</th>
              <th className="py-[6px] px-4 text-[12px] font-semibold text-[#1C1C1C]">City</th>
              <th className="py-[6px] px-4 text-[12px] font-semibold text-[#1C1C1C] text-center">Join</th>
              <th className="py-[6px] px-4 text-[12px] font-semibold text-[#1C1C1C] text-center rounded-r-lg">Status</th>
            </tr>
          </thead>
          <tbody>
            {data?.map((user, i) => (
              <tr key={user.id || i} className="border-b border-[#F0F0F0] last:border-0">
                <td className="py-[5.3px] px-4 text-[12px] font-medium text-[#1C1C1C]">{i + 1}.</td>
                <td className="py-[5.3px] text-[12px] font-medium text-[#1C1C1C]">{user.name}</td>
                <td className="py-[5.3px] text-[12px] font-medium text-[#1C1C1C]">{user.city}</td>
                <td className="py-[5.3px] text-[12px] font-medium text-center text-[#1C1C1C]">{user.join}</td>
                <td className="py-[5.3px] text-center">
                  <span
                    className={`inline-block w-[100px] h-[22px] flex justify-center items-center px-3 py-1 rounded-[5px] text-[11px] font-medium ${
                      user.status_key === 'active' ? 'bg-[#E2FFEB] text-[#00A431]' : 'bg-[#FFECEB] text-[#DD4132]'
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RecentUserActivities({ data }: { data: RecentActivity[] }) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'booking': return UserCheck;
      case 'cancel': return Navigation;
      case 'profile': return UserPlus;
      case 'email': return Mail;
      default: return UserCheck;
    }
  };

  return (
    <div className="bg-white rounded-[15px] p-5 shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)] h-full">
      <h2 className="text-[16px] font-bold text-[#1C1C1C] mb-[8px]">Recent User Activities</h2>
      <div className="flex flex-col">
        {data?.map((act, i) => {
          const Icon = getIcon(act.type);
          return (
            <div key={i} className="flex items-center gap-3 py-2 border-b border-b-[#E5E5E5]">
              <div className="size-[30px] rounded-[7px] flex items-center justify-center shrink-0" style={{ backgroundColor: act.bg }}>
                <Icon className="size-4" style={{ color: act.color }} />
              </div>
              <div className="flex-1 flex items-center justify-between">
                <span className="text-[14px] text-[#1C1C1C] font-semibold">{act.title}</span>
                <span className="text-[12px] font-medium text-[#6B6B6B]">{act.time}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// SKELETONS
// ==========================================
function SkeletonBox({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded bg-[#E5E5E5]', className)} />;
}

function StatsSkeleton() {
  return (
    <div className="grid grid-cols-5 gap-3.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-[10px] p-2.5 px-2.5 flex flex-col shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)] animate-pulse"
        >
          <div className="flex items-start justify-between">
            <SkeletonBox className="h-4 w-20" />
            <SkeletonBox className="size-[30px] rounded-[5px]" />
          </div>
          <SkeletonBox className="mt-2 h-7 w-16" />
          <div className="mt-1 flex items-center gap-1.5">
            <SkeletonBox className="size-3.5 rounded-full" />
            <SkeletonBox className="h-3 w-10" />
            <SkeletonBox className="h-3 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}

function FunnelSkeleton() {
  // Roughly mirror funnel geometry
  const segCount = 5;
  return (
    <div className="bg-white rounded-[15px] p-5 shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)]">
      <div className="flex items-center justify-between mb-4">
        <SkeletonBox className="h-5 w-40" />
        <SkeletonBox className="h-[30px] w-[130px] rounded-[5px]" />
      </div>
      <div className="flex gap-5 animate-pulse">
        <div className="shrink-0 flex flex-col gap-[5px]" style={{ width: FUNNEL_W }}>
          {Array.from({ length: segCount }).map((_, i) => {
            const topW = FUNNEL_W - i * STEP;
            const botW = Math.max(0, topW - DROP);
            return (
              <div
                key={i}
                className="bg-[#E5E5E5]"
                style={{
                  height: SEG_H,
                  width: botW,
                  marginLeft: (FUNNEL_W - botW) / 2,
                  clipPath: `polygon(${((FUNNEL_W - topW) / 2) - ((FUNNEL_W - botW) / 2) >= 0 ? 0 : 0}px 0, 100% 0, calc(100% - ${(topW - botW) / 2}px) 100%, ${(topW - botW) / 2}px 100%)`,
                }}
              />
            );
          })}
        </div>
        <div className="flex-1 flex flex-col" style={{ gap: GAP }}>
          {Array.from({ length: segCount }).map((_, i) => (
            <div
              key={i}
              className="flex items-end justify-between border-b pb-1"
              style={{ height: SEG_H, borderColor: '#E5E5E5' }}
            >
              <SkeletonBox className="h-3 w-20" />
              <SkeletonBox className="h-3 w-16" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GrowthChartSkeleton() {
  return (
    <div className="bg-white rounded-[15px] p-5 shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)]">
      <div className="flex items-center justify-between mb-[27px]">
        <SkeletonBox className="h-5 w-32" />
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <SkeletonBox className="size-[16px] rounded-full" />
            <SkeletonBox className="h-3 w-16" />
          </div>
          <div className="flex items-center gap-2">
            <SkeletonBox className="size-[16px] rounded-full" />
            <SkeletonBox className="h-3 w-16" />
          </div>
          <SkeletonBox className="h-[30px] w-[130px] rounded-[5px]" />
        </div>
      </div>
      <div className="flex animate-pulse">
        <div className="relative w-[33px] shrink-0 flex flex-col justify-between" style={{ height: PLOT_H }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonBox key={i} className="h-3 w-6 ml-auto mr-1" />
          ))}
        </div>
        <div className="relative flex-1" style={{ height: PLOT_H }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="absolute left-0 w-full border-t border-dashed border-[#E5E5E5]"
              style={{ top: i * (PLOT_H / 5) }}
            />
          ))}
          {/* Shimmering line placeholders */}
          <svg
            viewBox={`0 0 100 ${PLOT_H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
          >
            <path
              d={`M 0 ${PLOT_H - 60} L 20 ${PLOT_H - 90} L 40 ${PLOT_H - 70} L 60 ${PLOT_H - 110} L 80 ${PLOT_H - 100} L 100 ${PLOT_H - 120}`}
              fill="none"
              stroke="#E5E5E5"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="flex justify-between mt-2" style={{ marginTop: PLOT_H + 12 }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonBox key={i} className="h-3 w-12" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RecentUsersSkeleton() {
  return (
    <div className="bg-white rounded-[15px] p-5 shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)] h-full">
      <SkeletonBox className="h-5 w-52 mb-[15px]" />
      <div className="animate-pulse">
        <div className="bg-[#E5E5E5] rounded-t-[7px] flex">
          {['w-16', 'w-32', 'w-20', 'w-16', 'w-24'].map((w, i) => (
            <div key={i} className="flex-1 py-[6px] px-4">
              <SkeletonBox className={cn('h-3 bg-[#D4D4D4]', w)} />
            </div>
          ))}
        </div>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex border-b border-[#F0F0F0] last:border-0">
            <div className="flex-1 py-[8px] px-4"><SkeletonBox className="h-3 w-6" /></div>
            <div className="flex-1 py-[8px] px-4"><SkeletonBox className="h-3 w-24" /></div>
            <div className="flex-1 py-[8px] px-4"><SkeletonBox className="h-3 w-20" /></div>
            <div className="flex-1 py-[8px] px-4 flex justify-center"><SkeletonBox className="h-3 w-16" /></div>
            <div className="flex-1 py-[8px] px-4 flex justify-center">
              <SkeletonBox className="h-[22px] w-[100px] rounded-[5px]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ActivitiesSkeleton() {
  return (
    <div className="bg-white rounded-[15px] p-5 shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)] h-full">
      <SkeletonBox className="h-5 w-48 mb-[8px]" />
      <div className="animate-pulse flex flex-col">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 py-2 border-b border-b-[#E5E5E5]">
            <SkeletonBox className="size-[30px] rounded-[7px]" />
            <div className="flex-1 flex items-center justify-between">
              <SkeletonBox className="h-4 w-56" />
              <SkeletonBox className="h-3 w-14" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


export function UserAnalyticsPanel() {
  const [funnelPeriod, setFunnelPeriod] = useState<AnalyticsPeriod>('monthly');
  const [growthPeriod, setGrowthPeriod] = useState<AnalyticsPeriod>('monthly');

  const { data: summaryData, isLoading: summaryLoading } = useQuery({
    queryKey: ['analytics-summary'],
    queryFn: getAnalyticsSummary,
  });

  const { data: funnelData, isLoading: funnelLoading } = useQuery({
    queryKey: ['analytics-funnel', funnelPeriod],
    queryFn: () => getAnalyticsFunnel(funnelPeriod),
  });

  const { data: growthData, isLoading: growthLoading } = useQuery({
    queryKey: ['analytics-growth', growthPeriod],
    queryFn: () => getAnalyticsGrowth(growthPeriod),
  });

  const { data: recentUsersData, isLoading: recentUsersLoading } = useQuery({
    queryKey: ['analytics-recent-users'],
    queryFn: () => getRecentUsers(5),
  });

  const { data: activitiesData, isLoading: activitiesLoading } = useQuery({
    queryKey: ['analytics-activities'],
    queryFn: () => getRecentActivities(5),
  });

  // ✅ Don't block the whole page on summary — show skeletons
  // if (summaryLoading) return ...

  const stats = summaryData || {
    total_users: { value: 0, change_percent: 0 },
    active_users: { value: 0, change_percent: 0 },
    new_users: { value: 0, change_percent: 0 },
    android_users: { value: 0, change_percent: 0 },
    ios_users: { value: 0, change_percent: 0 },
  };

  const funnel = funnelData?.stages || [];
  const funnelHeight = funnel.length * SEG_H + (funnel.length - 1) * GAP;

  const STATS_CONFIG = [
    { label: 'Total Users', data: stats.total_users, icon: totalUsers, color: '#3B82F6', bg: '#E8F1FF' },
    { label: 'Active Users', data: stats.active_users, icon: activeUsers, color: '#16A34A', bg: '#E2FFEB' },
    { label: 'New Users', data: stats.new_users, icon: newUsers, color: '#EF4444', bg: '#FFECEB' },
    { label: 'Android Users', data: stats.android_users, icon: androidUsers, color: '#A21CAF', bg: '#F8E7FF' },
    { label: 'IOS Users', data: stats.ios_users, icon: iosUsers, color: '#F97316', bg: '#FFF6E6' },
  ];

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* Stats */}
      {summaryLoading ? (
        <StatsSkeleton />
      ) : (
        <div className="grid grid-cols-5 gap-3.5">
          {STATS_CONFIG.map((stat, i) => {
            const isPositive = (stat.data?.change_percent ?? 0) > 0;
            const changeText =
              stat.data?.change_percent === null
                ? 'N/A'
                : `${Math.abs(stat.data?.change_percent ?? 0)}%`;

            return (
              <div
                key={i}
                className="bg-white rounded-[10px] p-2.5 px-2.5 flex flex-col shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)]"
              >
                <div className="flex items-start justify-between">
                  <span className="text-[14px] font-semibold text-[#1C1C1C] leading-5">
                    {stat.label}
                  </span>
                  <div
                    className="size-[30px] rounded-[5px] flex items-center justify-center"
                    style={{ backgroundColor: stat.bg }}
                  >
                    <img src={stat.icon} alt={stat.label} />
                  </div>
                </div>
                <h3 className="text-[25px] font-bold leading-8 text-[#1C1C1C]">
                  {stat.data?.value ?? 0}
                </h3>
                <div className="flex items-center gap-1">
                  {isPositive ? (
                    <TrendingUp className="size-3.5 text-[#00A431]" />
                  ) : (
                    <TrendingDown className="size-3.5 text-[#DD4132]" />
                  )}
                  <span
                    className={`text-[12px] font-normal ${
                      isPositive ? 'text-[#00A431]' : 'text-[#DD4132]'
                    }`}
                  >
                    {changeText}
                  </span>
                  <span className="text-[11px] text-[#6B6B6B]">From last month</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-[41%_59%] gap-5">
        {/* Funnel */}
        {funnelLoading ? (
          <FunnelSkeleton />
        ) : (
          <div className="bg-white rounded-[15px] p-5 shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[16px] font-bold text-[#1C1C1C]">User Growth Funnel</h2>
              <PeriodSelect value={funnelPeriod} onChange={setFunnelPeriod} />
            </div>

            <div className="flex gap-5">
              <svg
                width={FUNNEL_W}
                height={funnelHeight}
                viewBox={`0 0 ${FUNNEL_W} ${funnelHeight}`}
                className="shrink-0"
              >
                {funnel.map((_, i) => {
                  const topW = FUNNEL_W - i * STEP;
                  const botW = Math.max(0, topW - DROP);
                  const y = i * (SEG_H + GAP);
                  const tx = (FUNNEL_W - topW) / 2;
                  const bx = (FUNNEL_W - botW) / 2;
                  const points = `${tx},${y} ${tx + topW},${y} ${bx + botW},${y + SEG_H} ${bx},${y + SEG_H}`;
                  return <polygon key={i} points={points} fill={FUNNEL_COLORS[i % FUNNEL_COLORS.length]} />;
                })}
              </svg>

              <div className="flex-1 flex flex-col" style={{ gap: GAP }}>
                {funnel.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-end justify-between border-b pb-1 text-[12px] font-medium text-[#1C1C1C]"
                    style={{ height: SEG_H, borderColor: FUNNEL_COLORS[i % FUNNEL_COLORS.length] }}
                  >
                    <span>{item.label}</span>
                    <span className="font-semibold">
                      {item.percent}% • {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Growth */}
        {growthLoading ? (
          <GrowthChartSkeleton />
        ) : (
          <div className="bg-white rounded-[15px] p-5 shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)]">
            <div className="flex items-center justify-between mb-[27px]">
              <h2 className="text-[16px] font-bold text-[#1C1C1C]">User Growth</h2>
              <div className="flex items-center gap-5">
                <GrowthLegend />
                <PeriodSelect value={growthPeriod} onChange={setGrowthPeriod} />
              </div>
            </div>
            <UserGrowthChart points={growthData?.points || []} />
          </div>
        )}
      </div>

      <div className="grid grid-cols-[1.28fr_1fr] gap-5">
        {recentUsersLoading ? (
          <RecentUsersSkeleton />
        ) : (
          <RecentlyRegisteredUsers data={recentUsersData || []} />
        )}

        {activitiesLoading ? (
          <ActivitiesSkeleton />
        ) : (
          <RecentUserActivities data={activitiesData || []} />
        )}
      </div>
    </div>
  );
}