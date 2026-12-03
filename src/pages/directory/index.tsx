import { Navigate, useLocation } from 'react-router';
import { paths } from '@/config/paths';

import { UserAnalyticsPanel } from '../../components/directory/user-analytics/user-analytics-panel';
import { UserDirectoryPanel } from '../../components/directory/user-directory/user-directory-panel';
import { DriverDirectoryPanel } from '@/components/directory/driver-directory/driver-directory-panel';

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
   return <DriverDirectoryPanel/>
  }

  return null;
}