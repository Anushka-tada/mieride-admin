import { useQuery } from '@tanstack/react-query';
import { Users, UserCheck, UserPlus, Smartphone, Apple, TrendingUp, TrendingDown } from 'lucide-react';
import { userAnalyticsQuery } from '../hooks/use-directory';

export function UserAnalyticsPanel() {
  const { data, isLoading, isError } = useQuery(userAnalyticsQuery());

  if (isLoading) return <div className="p-10 text-center text-[#6B6B6B]">Loading analytics...</div>;
  if (isError || !data) return <div className="p-10 text-center text-red-500">Failed to load analytics.</div>;

  const { stats, funnel, locations } = data;

  const STATS_CONFIG = [
    { label: 'Total Users', data: stats.totalUsers, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Active Users', data: stats.activeUsers, icon: UserCheck, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'New Users', data: stats.newUsers, icon: UserPlus, color: 'text-red-500', bg: 'bg-red-50' },
    { label: 'Android Users', data: stats.androidUsers, icon: Smartphone, color: 'text-purple-500', bg: 'bg-purple-50' },
    { label: 'IOS Users', data: stats.iosUsers, icon: Apple, color: 'text-orange-500', bg: 'bg-orange-50' },
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Stats Grid */}
      <div className="grid grid-cols-5 gap-4">
        {STATS_CONFIG.map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-[15px] border border-[#E5E5E5] flex flex-col gap-3 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-semibold text-[#6B6B6B]">{stat.label}</span>
              <div className={`p-2 rounded-full ${stat.bg}`}>
                <stat.icon className={`size-5 ${stat.color}`} />
              </div>
            </div>
            <h3 className="text-[28px] font-bold text-[#1C1C1C]">{stat.data.value}</h3>
            <div className="flex items-center gap-1.5">
              {stat.data.isUp ? <TrendingUp className="size-3.5 text-green-500" /> : <TrendingDown className="size-3.5 text-red-500" />}
              <span className={`text-[12px] font-medium ${stat.data.isUp ? 'text-green-500' : 'text-red-500'}`}>{stat.data.trend}</span>
              <span className="text-[12px] text-[#6B6B6B]">From last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Funnel Chart */}
        <div className="bg-white p-6 rounded-[15px] border border-[#E5E5E5] shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-[18px] font-bold text-[#1C1C1C]">User Growth Funnel</h2>
            <select className="border border-[#E5E5E5] rounded-md px-3 py-1.5 text-[13px] outline-none">
              <option>This Month</option>
            </select>
          </div>
          <div className="flex gap-8">
            <div className="flex flex-col items-center w-[200px]">
               {funnel.map((item, i) => (
                 <div 
                   key={i} 
                   className="w-full text-center text-white text-[12px] font-bold py-2" 
                   style={{ backgroundColor: item.color, clipPath: 'polygon(10% 0, 90% 0, 100% 100%, 0% 100%)', width: `${100 - (i * 15)}%`, marginTop: '2px' }}
                 />
               ))}
               <div className="w-0 h-0 border-l-[20px] border-r-[20px] border-t-[20px] border-l-transparent border-r-transparent border-t-[#F87171] mt-[2px]"></div>
            </div>
            <div className="flex-1 flex flex-col gap-3 justify-center">
              {funnel.map((item, i) => (
                <div key={i} className="flex items-center justify-between border-b border-[#F3F4F6] pb-2 last:border-0">
                  <span className="text-[13px] font-medium text-[#1C1C1C]">{item.label}</span>
                  <span className="text-[13px] font-bold text-[#1C1C1C]">{item.value} <span className="text-[#6B6B6B] font-normal text-[12px]">• {item.count}</span></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Locations */}
        <div className="bg-white p-6 rounded-[15px] border border-[#E5E5E5] shadow-sm">
           <div className="flex items-center justify-between mb-8">
            <h2 className="text-[18px] font-bold text-[#1C1C1C]">Top Locations</h2>
            <select className="border border-[#E5E5E5] rounded-md px-3 py-1.5 text-[13px] outline-none">
              <option>This Month</option>
            </select>
          </div>
          <div className="flex flex-col gap-5">
            {locations.map((loc, i) => (
              <div key={i} className="flex items-center gap-4">
                <span className="text-[13px] font-medium text-[#1C1C1C] w-24">{loc.name}</span>
                <div className="flex-1 h-3 bg-[#E5E5E5] rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: loc.value, backgroundColor: loc.color }} />
                </div>
                <span className="text-[13px] font-semibold text-[#1C1C1C] w-8 text-right">{loc.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}