import { Navigate, useLocation } from 'react-router';
import { paths } from '@/config/paths';

import { UserAnalyticsPanel } from '../../components/directory/user-analytics/user-analytics-panel';
import { UserDirectoryPanel } from '../../components/directory/user-directory/user-directory-panel';

export function DirectoryPage() {
  const { pathname } = useLocation();

  if (pathname === paths.directory) {
    return <Navigate to={paths.directoryUserAnalytics} replace />;
  }

  if (pathname === paths.directoryUserAnalytics) {
    return <UserAnalyticsPanel />;
  }

  if (pathname === paths.directoryUserDirectory) {
    return <UserDirectoryPanel />;
  }

  if (pathname === paths.directoryDriverDirectory) {
    return <div className="p-10 text-center text-[#6B6B6B]">Driver Directory Coming Soon</div>;
  }

  return null;
}