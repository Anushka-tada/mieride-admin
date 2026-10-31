// src/pages/growth/index.tsx
import { Navigate, useLocation } from 'react-router';
import { paths } from '@/config/paths';
import { GeoDealsPanel } from '../../components/geo-deals/geo-deals-panel';
import { CreateGeoDealPanel } from '../../components/geo-deals/create-panel';

export function GrowthPage() {
  const { pathname } = useLocation();

  if (pathname === paths.growth) return <Navigate to={paths.growthGeoDeals} replace />;
  if (pathname === paths.growthGeoDeals) return <GeoDealsPanel />;
  
  if (pathname === paths.growthGeoDealsCreate) {
    return <CreateGeoDealPanel mode="create" />;
  }

  // 👇 View / Edit Mode Route Check
  if (pathname.startsWith('/growth/geo-deals/') && pathname !== paths.growthGeoDealsCreate) {
    return <CreateGeoDealPanel mode="view" />;
  }

  if (pathname === paths.growthRewards) return <div className="p-10 text-center">Rewards Coming Soon</div>;
  if (pathname === paths.growthBlogUploads) return <div className="p-10 text-center">Blog Uploads Coming Soon</div>;

  return null;
}