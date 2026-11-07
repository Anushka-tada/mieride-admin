import { useQuery } from '@tanstack/react-query';
import {
  Users,
  UserCheck,
  UserPlus,
  TrendingUp,
  TrendingDown,
  ChevronDown,
  Smartphone, // 👈 FaAndroid ki jagah
  Apple,      // 👈 FaApple ki jagah
} from 'lucide-react';
import { userAnalyticsQuery } from '../hooks/use-directory';

// Fallbacks (Figma colors) – agar API se color na aaye
const FUNNEL_COLORS = ['#C79BFF', '#64C5E8', '#8BE0A8', '#FAD58A', '#F9B98B', '#EE8E8E'];
const LOCATION_COLORS = ['#C79BFF', '#8BE0A8', '#EE8E8E', '#F9B98B', '#666666'];

// Funnel geometry
const FUNNEL_W = 190;
const SEG_H = 34;
const GAP = 4;
const STEP = 32; // har slice ka top itna narrow hota hai
const DROP = 30; // slice ke andar top -> bottom narrowing

function PeriodSelect() {
  return (
    <div className="relative">
      <select className="appearance-none bg-white border border-[#4B4B4B] rounded-md h-7 pl-2.5 pr-7 text-[12px] text-[#1C1C1C] outline-none cursor-pointer">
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
    { label: 'Total Users', data: stats.totalUsers, icon: Users, color: '#3B82F6', bg: '#E3EEFF' },
    { label: 'Active Users', data: stats.activeUsers, icon: UserCheck, color: '#16A34A', bg: '#DCFCE7' },
    { label: 'New Users', data: stats.newUsers, icon: UserPlus, color: '#EF4444', bg: '#FEE2E2' },
    { label: 'Android Users', data: stats.androidUsers, icon: Smartphone, color: '#A21CAF', bg: '#F5D0FE' },
    { label: 'IOS Users', data: stats.iosUsers, icon: Apple, color: '#F97316', bg: '#FFEDD5' },
  ];

  const funnelHeight = funnel.length * SEG_H + (funnel.length - 1) * GAP;

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* Stats Grid */}
      <div className="grid grid-cols-5 gap-3.5">
        {STATS_CONFIG.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl p-2.5 flex flex-col gap-1 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
            <div className="flex items-start justify-between">
              <span className="text-[14px] font-medium text-[#1C1C1C] leading-5">{stat.label}</span>
              <div
                className="size-7 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: stat.bg }}
              >
                <stat.icon className="size-4" style={{ color: stat.color }} />
              </div>
            </div>
            <h3 className="text-[24px] font-bold leading-8 text-[#1C1C1C]">{stat.data.value}</h3>
            <div className="flex items-center gap-1">
              {stat.data.isUp ? (
                <TrendingUp className="size-3.5 text-green-600" />
              ) : (
                <TrendingDown className="size-3.5 text-red-500" />
              )}
              <span className={`text-[11px] font-medium ${stat.data.isUp ? 'text-green-600' : 'text-red-500'}`}>
                {stat.data.trend}
              </span>
              <span className="text-[11px] text-[#6B6B6B]">From last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[1.28fr_1fr] gap-5">
        {/* Funnel Chart */}
        <div className="bg-white rounded-xl p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[16px] font-semibold text-[#1C1C1C]">User Growth Funnel</h2>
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
                  className="flex items-end justify-between border-b pb-1 text-[12px] text-[#1C1C1C]"
                  style={{ height: SEG_H, borderColor: item.color ?? FUNNEL_COLORS[i] }}
                >
                  <span>{item.label}</span>
                  <span>
                    {item.value} • {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Locations */}
        <div className="bg-white rounded-xl p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-semibold text-[#1C1C1C]">Top Locations</h2>
            <PeriodSelect />
          </div>

          <div className="flex flex-col gap-[30px] mt-11">
            {locations.map((loc, i) => (
              <div key={i} className="flex items-center">
                <span className="w-[86px] shrink-0 text-[12px] text-[#1C1C1C]">{loc.name}</span>
                <div className="flex-1 h-2.5 bg-[#E5E5E5] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: loc.value, backgroundColor: loc.color ?? LOCATION_COLORS[i] }}
                  />
                </div>
                <span className="w-[47px] shrink-0 text-right text-[12px] text-[#1C1C1C]">{loc.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}