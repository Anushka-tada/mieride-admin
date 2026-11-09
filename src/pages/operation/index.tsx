// src/pages/operation/index.tsx
import { Navigate, useLocation } from 'react-router';
import { env } from '@/config/env';
import { paths } from '@/config/paths';
import { NotFound } from '@/components/common/feedback/not-found';
import { usePrefetchOperation } from '@/components/operation/hooks/use-prefetch-operation';

// Naye panels import karo
import { RideCategoriesPanel } from '../../components/operation/ride-categories/ride-categories-panel';
import { PricingModelPanel } from '../../components/operation/pricing-model/pricing-model-panel';
import { ServiceAreasPanel } from '../../components/operation/service-areas/service-areas-panel';
import { DriverSettingsPanel } from '@/components/operation/driver-settings/driver-settings-panel';
import { CancellationPanel } from '@/components/operation/cancellation/cancellation-panel';
import { OPERATION_TABS } from '@/components/operation/config/operation-tabs'; 
import { hasPermission } from '@/auth/permissions';
import { useSessionStore } from '@/auth/session-store';


export function OperationPage() {

  const { pathname } = useLocation();

   usePrefetchOperation(); 

     const session = useSessionStore((state) => state.session);
  
   

  if (pathname === paths.operation) {
    return <Navigate to={paths.operationRideCategories} replace />;
  }

   const currentTab = OPERATION_TABS.find(tab => tab.path === pathname);
  
  if (currentTab && !hasPermission(session, currentTab.permission)) {
       return <NotFound />; 
  }

   let content: React.ReactNode;


  switch (pathname) {
    case paths.operationRideCategories:
      content = <RideCategoriesPanel />;
      break;
    case paths.operationPricingModel:
      content = <PricingModelPanel />;
      break;
    case paths.operationServiceAreas:
      content = <ServiceAreasPanel />;
      break;
    case paths.operationDriverSettings:
      content = <DriverSettingsPanel />;
      break;
       case paths.operationCancellation: 
      content = <CancellationPanel/>;
      break;
    default:
      content = <NotFound />;
  }

  return (
    <>
      <title>{`Operation · ${env.VITE_APP_NAME}`}</title>
      {content}
    </>
  );
}