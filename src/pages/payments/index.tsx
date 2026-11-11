// src/pages/payments/index.tsx
import { Navigate, useLocation } from 'react-router';
import { env } from '@/config/env';
import { paths } from '@/config/paths';
import { NotFound } from '@/components/common/feedback/not-found';

import { UserPaymentsPanel } from '../../components/payments/user-payments/user-payments-panel';
import { usePrefetchPayments } from '../../components/payments/hooks/use-prefetch-payments';
// 👇 Naya layout import kiya
import { DriverPayoutsLayout } from '../../components/payments/driver-payouts/driver-payouts-layout';

export function PaymentsPage() {
  const { pathname } = useLocation();

  usePrefetchPayments();

  if (pathname === paths.payments) {
    return <Navigate to={paths.paymentsUser} replace />;
  }

  let content: React.ReactNode;

  switch (pathname) {
    case paths.paymentsUser:
      content = <UserPaymentsPanel />;
      break;
    case paths.paymentsDriver:
      // 👇 Yahan Layout render kiya
      content = <DriverPayoutsLayout />;
      break;
    default:
      content = <NotFound />;
  }

  return (
    <>   
      <title>{`Payments · ${env.VITE_APP_NAME}`}</title>
      {content}
    </>
  );
}