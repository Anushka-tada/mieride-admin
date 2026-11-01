/**
 * Every write a conversation takes, as one hook.
 *
 * ============================================================================================
 * ONE INVALIDATION RULE FOR ALL OF THEM
 * ============================================================================================
 *
 * Any write to a conversation can change its row, the tiles above the list and the thread, so
 * every mutation here settles by invalidating the same four things. Nine mutations each choosing
 * their own subset is nine chances for a screen to keep showing a state the write just ended.
 *
 * `errorToast: false` IS NOT SET ANYWHERE HERE. A refused claim ("Priya Sharma already has it")
 * and a refused resolve are both facts the agent has to read, and none of these writes has a form
 * field to hang the message on — the one exception is the two dialogs with fields, which call
 * `setServerErrors` themselves on top of the toast.
 */
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/config/query-keys';

import {
  askForMore,
  assignConversation,
  claimConversation,
  reopenConversation,
  resolveConversation,
  sendMessage,
  takeOverConversation,
} from '../apis/conversations.api';
import type { AssignInput, ResolveInput, SendMessageInput } from '@/types/support.types';

export function useConversationActions(reference: string | null) {
  const queryClient = useQueryClient();

  const settle = () => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.support.conversationLists() });
    void queryClient.invalidateQueries({ queryKey: queryKeys.support.metrics() });
    if (reference !== null) {
      void queryClient.invalidateQueries({ queryKey: queryKeys.support.conversation(reference) });
      void queryClient.invalidateQueries({ queryKey: queryKeys.support.thread(reference) });
    }
  };

  const claim = useMutation({
    mutationFn: (id: number) => claimConversation(id),
    onSuccess: settle,
  });

  const takeOver = useMutation({
    mutationFn: (id: number) => takeOverConversation(id),
    onSuccess: settle,
  });

  const reply = useMutation({
    mutationFn: ({ id, input }: { id: number; input: SendMessageInput }) => sendMessage(id, input),
    onSuccess: settle,
  });

  const assign = useMutation({
    mutationFn: ({ id, input }: { id: number; input: AssignInput }) => assignConversation(id, input),
    onSuccess: settle,
  });

  const ask = useMutation({
    mutationFn: ({ id, body }: { id: number; body: string }) => askForMore(id, body),
    onSuccess: settle,
  });

  const resolve = useMutation({
    mutationFn: ({ id, input }: { id: number; input: ResolveInput }) => resolveConversation(id, input),
    onSuccess: settle,
  });

  const reopen = useMutation({
    mutationFn: (id: number) => reopenConversation(id),
    onSuccess: settle,
  });

  return { claim, takeOver, reply, assign, ask, resolve, reopen };
}
