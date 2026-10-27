import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { interacRequestsQuery } from '../user-payments/interac-e-transfer/hooks/use-interac-e-transfer';
import { quickDepositsQuery } from '../user-payments/quick-deposit/hooks/use-quick-deposit';
import { emailsQuery } from '../user-payments/email/hooks/use-email';

export const usePrefetchPayments = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const prefetchAllTabs = async () => {
      try {
        await Promise.all([
          // 1. Interac e-Transfer (Pending / New Requests)
          // 👇 FIX: Object format me pass kiya
          queryClient.prefetchQuery(
            interacRequestsQuery({ state: 'pending', page: 1 })
          ),

          // 2. Interac e-Transfer History
          // 👇 FIX: Object format me pass kiya
          queryClient.prefetchQuery(
            interacRequestsQuery({ state: 'all', page: 1 })
          ),

          // 3. Quick Deposit
          queryClient.prefetchQuery(
            quickDepositsQuery({ page: 1, q: '', status: '' })
          ),

          // 4. Email (Inbox)
          queryClient.prefetchQuery(emailsQuery('inbox')),

          // 5. Email (Spam)
          queryClient.prefetchQuery(emailsQuery('spam')),
        ]);

        console.log('✅ Payments data prefetched successfully');
      } catch (error) {
        // Prefetch fail hone par UI block nahi hona chahiye, isliye sirf log kar rahe hain
        console.error('❌ Payments prefetching failed:', error);
      }
    };

    prefetchAllTabs();
  }, [queryClient]);
};