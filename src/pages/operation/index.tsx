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


/**
 * Workspace → Operation. The sidebar handles the sub-navigation, so this page just
 * swaps the panel based on the current URL.
 */
export function OperationPage() {

  const { pathname } = useLocation();

   usePrefetchOperation(); 
   

  // Agar user direct /operation pe aata hai, toh use Ride Categories pe redirect kar do
  if (pathname === paths.operation) {
    return <Navigate to={paths.operationRideCategories} replace />;
  }

   let content: React.ReactNode;


  // URL ke hisaab se panel render karo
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