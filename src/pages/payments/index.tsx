// src/pages/payments/index.tsx
import { Navigate, useLocation } from 'react-router';
import { env } from '@/config/env';
import { paths } from '@/config/paths';
import { NotFound } from '@/components/common/feedback/not-found';

// 👇 Direct panels import karein, wrapper nahi
import { UserPaymentsPanel } from '../../components/payments/user-payments/user-payments-panel';
import { usePrefetchPayments } from '../../components/payments/hooks/use-prefetch-payments';

// import { DriverPayoutsPanel } from '../../components/payments/driver-payouts/driver-payouts-panel';

export function PaymentsPage() {
  const { pathname } = useLocation();

   usePrefetchPayments();


  // Direct /payments pe aane par user-payments par redirect
  if (pathname === paths.payments) {
    return <Navigate to={paths.paymentsUser} replace />;
  }

  let content: React.ReactNode;

  switch (pathname) {
    case paths.paymentsUser:
      content = <UserPaymentsPanel />;
      break;
    case paths.paymentsDriver:
      content = (
        <div className="p-10 text-center bg-white rounded-[15px] shadow-[0px_6px_20px_0px_rgba(0,0,0,0.06)] text-[14px] text-[#6B6B6B]">
          Driver Payouts Coming Soon...
        </div>
      );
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