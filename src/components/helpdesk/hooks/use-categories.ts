/**
 * D6 — the one write on the routing table.
 *
 * It invalidates the queue as well as the table. A category's team is copied onto a conversation
 * at routing time, so changing it does not move open cases — but the Team filter's options come
 * from the teams a category points at, and that list has just changed.
 */
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/config/query-keys';

import { createSupportCategory, updateCategory, type UpdateCategoryInput } from '../apis/categories.api';

export function useCategoryActions() {
  const queryClient = useQueryClient();

  const update = useMutation({
    mutationFn: ({ id, input }: { id: number; input: UpdateCategoryInput }) => updateCategory(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.support.categories() });
      void queryClient.invalidateQueries({ queryKey: queryKeys.support.conversationLists() });
    },
    meta: { errorToast: false },
  });

  const create = useMutation({
    mutationFn: (input: { name: string; user_type: 'user' | 'driver' }) => createSupportCategory(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.support.categories() });
    },
    meta: { errorToast: false },
  });

  return { update, create };
}
