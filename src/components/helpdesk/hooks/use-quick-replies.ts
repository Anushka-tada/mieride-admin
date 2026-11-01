/**
 * The six quick-reply writes. All of them already exist; all of them are Laravel-shaped.
 *
 * Each one invalidates the grouped read and the category list, because the left pane's count and
 * the right pane's rows come from different calls and a reply added to a category changes both.
 */
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/config/query-keys';

import {
  createQuickReply,
  createQuickReplyCategory,
  deleteQuickReply,
  deleteQuickReplyCategory,
  renameQuickReplyCategory,
  updateQuickReply,
} from '../apis/quick-replies.api';

export function useQuickReplyActions() {
  const queryClient = useQueryClient();

  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.support.quickReplies({}) });
    void queryClient.invalidateQueries({ queryKey: queryKeys.support.quickReplyGroups() });
    void queryClient.invalidateQueries({ queryKey: queryKeys.support.quickReplyCategories() });
    // The routing table prints a reply count per category.
    void queryClient.invalidateQueries({ queryKey: queryKeys.support.categories() });
  };

  const create = useMutation({
    mutationFn: (input: { category_id: number; user_type: string; message: string }) =>
      createQuickReply(input),
    onSuccess: refresh,
    meta: { errorToast: false },
  });

  const edit = useMutation({
    mutationFn: ({ id, message }: { id: number; message: string }) => updateQuickReply(id, message),
    onSuccess: refresh,
    meta: { errorToast: false },
  });

  const remove = useMutation({
    mutationFn: (id: number) => deleteQuickReply(id),
    onSuccess: refresh,
  });

  const createCategory = useMutation({
    mutationFn: (input: { name: string; user_type: string }) => createQuickReplyCategory(input),
    onSuccess: refresh,
    meta: { errorToast: false },
  });

  const renameCategory = useMutation({
    mutationFn: ({ id, name }: { id: number; name: string }) => renameQuickReplyCategory(id, name),
    onSuccess: refresh,
    meta: { errorToast: false },
  });

  const removeCategory = useMutation({
    mutationFn: (id: number) => deleteQuickReplyCategory(id),
    onSuccess: refresh,
  });

  return { create, edit, remove, createCategory, renameCategory, removeCategory };
}
