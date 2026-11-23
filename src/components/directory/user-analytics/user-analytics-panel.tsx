import { useQuery } from '@tanstack/react-query';
import {
  TrendingUp,
  TrendingDown,
  ChevronDown,
} from 'lucide-react';
import { userAnalyticsQuery } from '../hooks/use-directory';
import totalUsers from '@/assets/icons/total_users.svg';
import activeUsers from '@/assets/icons/active_users.svg';
import newUsers from '@/assets/icons/new_users.svg';
import androidUsers from '@/assets/icons/android_users.svg';
import iosUsers from '@/assets/icons/ios_users.svg';


const FUNNEL_COLORS = ['#C79BFF', '#64C5E8', '#8BE0A8', '#FAD58A', '#F9B98B', '#EE8E8E'];
const LOCATION_COLORS = ['#C79BFF', '#8BE0A8', '#EE8E8E', '#F9B98B', '#666666'];


const FUNNEL_W = 200;
const SEG_H = 35;
const GAP = 5;
const STEP = 35; 
const DROP = 30; 

function PeriodSelect() {
  return (
    <div className="relative">
      <select className="appearance-none bg-white border border-[#4B4B4B] rounded-[5px] font-medium h-[30px] pl-2.5 pr-7 text-[12px] text-[#1C1C1C] outline-none cursor-pointer">
        <option>This Month</option>
      </select>
      <ChevronDown className="size-3.5 text-[#1C1C1C] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
    </div>
  );
}

export function UserAnalyticsPanel() {
  const { data, isLoading, isError } = useQuery(userAnalyticsQuery());

  if (isLoading) return <div className="p-10 text-center text-[#6B6B6B]">Loading analytics...</div>;
  if (isError || !data) return <div className="p-10 text-center text-red-500">Failed to load analytics.</div>;

  const { stats, funnel, locations } = data;

  const STATS_CONFIG = [
    { label: 'Total Users', data: stats.totalUsers, icon: totalUsers, color: '#3B82F6', bg: '#E8F1FF' },
    { label: 'Active Users', data: stats.activeUsers, icon: activeUsers, color: '#16A34A', bg: '#E2FFEB' },
    { label: 'New Users', data: stats.newUsers, icon: newUsers, color: '#EF4444', bg: '#FFECEB' },
    { label: 'Android Users', data: stats.androidUsers, icon: androidUsers, color: '#A21CAF', bg: '#F8E7FF' },
    { label: 'IOS Users', data: stats.iosUsers, icon: iosUsers, color: '#F97316', bg: '#FFF6E6' },
  ];

  const funnelHeight = funnel.length * SEG_H + (funnel.length - 1) * GAP;

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* Stats Grid */}
      <div className="grid grid-cols-5 gap-3.5">
        {STATS_CONFIG.map((stat, i) => (
          <div key={i} className="bg-white rounded-[10px] p-2.5 px-2.5 flex flex-col shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)]">
            <div className="flex items-start justify-between">
              <span className="text-[14px] font-semibold text-[#1C1C1C] leading-5">{stat.label}</span>
              <div
                className="size-[30px] rounded-[5px] flex items-center justify-center"
                style={{ backgroundColor: stat.bg }}
              >
                {/* <stat.icon className="size-4" style={{ color: stat.color }} /> */}
                <img src={stat.icon}/>
              </div>
            </div>
            <h3 className="text-[25px] font-bold leading-8 text-[#1C1C1C]">{stat.data.value}</h3>
            <div className="flex items-center gap-1">
              {stat.data.isUp ? (
                <TrendingUp className="size-3.5 text-[#00A431]" />
              ) : (
                <TrendingDown className="size-3.5 text-[#DD4132]" />
              )}
              <span className={`text-[12px] font-normal ${stat.data.isUp ? 'text-[#00A431]' : 'text-[#DD4132]'}`}>
                {stat.data.trend}
              </span>
              <span className="text-[11px] text-[#6B6B6B]">From last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[1.28fr_1fr] gap-5">
        {/* Funnel Chart */}
        <div className="bg-white rounded-[15px] p-5 shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[16px] font-bold text-[#1C1C1C]">User Growth Funnel</h2>
            <PeriodSelect />
          </div>

          <div className="flex gap-5">
            <svg
              width={FUNNEL_W}
              height={funnelHeight}
              viewBox={`0 0 ${FUNNEL_W} ${funnelHeight}`}
              className="shrink-0"
            >
              {funnel.map((item, i) => {
                const topW = FUNNEL_W - i * STEP;
                const botW = Math.max(0, topW - DROP);
                const y = i * (SEG_H + GAP);
                const tx = (FUNNEL_W - topW) / 2;
                const bx = (FUNNEL_W - botW) / 2;
                const points = `${tx},${y} ${tx + topW},${y} ${bx + botW},${y + SEG_H} ${bx},${y + SEG_H}`;
                return <polygon key={i} points={points} fill={item.color ?? FUNNEL_COLORS[i]} />;
              })}
            </svg>

            <div className="flex-1 flex flex-col" style={{ gap: GAP }}>
              {funnel.map((item, i) => (
                <div
                  key={i}
                  className="flex items-end justify-between border-b pb-1 text-[12px] font-medium text-[#1C1C1C]"
                  style={{ height: SEG_H, borderColor: item.color ?? FUNNEL_COLORS[i] }}
                >
                  <span>{item.label}</span>
                  <span className='font-semibold'>
                    {item.value} • {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Locations */}
        <div className="bg-white rounded-[15px] p-5 shadow-[0px_6px_20px_0px_rgba(20,25,40,0.05)]">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-bold text-[#1C1C1C]">Top Locations</h2>
            <PeriodSelect />
          </div>

          <div className="flex flex-col gap-[22px] mt-11">
            {locations.map((loc, i) => (
              <div key={i} className="flex items-center">
                <span className="w-[86px] shrink-0 text-[12px] font-medium text-[#1C1C1C]">{loc.name}</span>
                <div className="flex-1 h-2.5 bg-[#E5E5E5] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: loc.value, backgroundColor: loc.color ?? LOCATION_COLORS[i] }}
                  />
                </div>
                <span className="w-[47px] shrink-0 text-right text-[12px] font-semibold text-[#1C1C1C]">{loc.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}