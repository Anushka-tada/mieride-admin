// src/components/operation/hooks/use-prefetch-operation.ts
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { pricingModelQuery } from '../pricing-model/hooks/use-pricing-model';
import { driverSettingsQuery } from '../driver-settings/hooks/use-driver-settings';

import {
  provincesQuery,
  corridorsQuery,
  cityRoutesQuery,
} from '../service-areas/hooks/use-service-areas';
import { cancellationSettingsQuery } from '../cancellation/hooks/use-cancellation';

export const usePrefetchOperation = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const prefetchOtherTabs = async () => {
      try {
      await Promise.all([
         
          queryClient.prefetchQuery(pricingModelQuery()),

          
          queryClient.prefetchQuery(driverSettingsQuery()),
         
        
          queryClient.prefetchQuery(provincesQuery({ page: 1, search: '' })),
          queryClient.prefetchQuery(corridorsQuery({ page: 1, search: '', province: 'all' })),
          queryClient.prefetchQuery(cityRoutesQuery({ page: 1, search: '', province: 'all' })),

          queryClient.prefetchQuery(cancellationSettingsQuery()),


        ]);

        console.log('data prefectch successfully');
      } catch (error) {
      
        console.error('❌ Prefetching failed:', error);
      }
    };

    prefetchOtherTabs();
  }, [queryClient]);
};