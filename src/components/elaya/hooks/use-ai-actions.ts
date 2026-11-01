/**
 * The console's four writes, and what each one makes stale.
 *
 * NOTHING IS WRITTEN INTO THE CACHE OPTIMISTICALLY. A sync retires models, a role assignment can
 * be refused for a capability the screen did not check, and an agent switch is read back through
 * a ten-second flag cache — in all four cases what the server says is the only thing worth
 * showing, so every one of them invalidates and re-reads.
 */
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/config/query-keys';

import { assignRole, setAgentEnabled, setModelEnabled, syncModels } from '../apis/ai.api';

export function useAiActions() {
  const queryClient = useQueryClient();

  const refresh = (...keys: readonly (readonly unknown[])[]) => {
    for (const queryKey of keys) void queryClient.invalidateQueries({ queryKey });
  };

  const sync = useMutation({
    mutationFn: () => syncModels(),
    // A sync changes what is available, which changes whether a role still holds.
    onSuccess: () => refresh(queryKeys.ai.models(), queryKeys.ai.roles(), queryKeys.ai.provider()),
  });

  const enableModel = useMutation({
    mutationFn: ({ id, enabled }: { id: number; enabled: boolean }) => setModelEnabled(id, enabled),
    onSuccess: () => refresh(queryKeys.ai.models(), queryKeys.ai.roles(), queryKeys.ai.provider()),
  });

  const assign = useMutation({
    mutationFn: ({ role, modelId }: { role: string; modelId: number }) => assignRole(role, modelId),
    onSuccess: () => refresh(queryKeys.ai.roles()),
  });

  const enableAgent = useMutation({
    mutationFn: ({ name, enabled }: { name: string; enabled: boolean }) => setAgentEnabled(name, enabled),
    onSuccess: () => refresh(queryKeys.ai.agents()),
  });

  return { sync, enableModel, assign, enableAgent };
}
