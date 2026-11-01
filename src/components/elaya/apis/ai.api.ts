/**
 * `/admin/ai/**` — everything the ELAYA console reads and the four things it writes.
 *
 * THE KEY IS NOT HERE AND NEVER WILL BE. `AI_PROVIDER_API_KEY` is an environment variable on the
 * API and the worker; this surface only reports whether one is set. A credential a screen could
 * write would be the only one in the platform held in a table, and protecting it needs a master
 * key that is itself an environment variable.
 */
import { queryOptions } from '@tanstack/react-query';

import { http, type ApiEnvelope } from '@/apis/client';
import { queryKeys } from '@/config/query-keys';

import type { AiAgent, AiModel, AiProviderStatus, AiRole, AiRun, AiSpend } from '@/types/ai.types';

const BASE = '/admin/ai';

/** A read: no toast on the way in, and its own error state on the way out. */
const READ = { skipSuccessToast: true, skipErrorToast: true } as const;

export async function getProvider(signal?: AbortSignal): Promise<AiProviderStatus> {
  const { data: body } = await http.get<ApiEnvelope<AiProviderStatus>>(`${BASE}/provider`, {
    signal,
    ...READ,
  });
  return body.data;
}

export async function getSpend(signal?: AbortSignal): Promise<AiSpend> {
  const { data: body } = await http.get<ApiEnvelope<AiSpend>>(`${BASE}/spend`, { signal, ...READ });
  return body.data;
}

export async function listRuns(signal?: AbortSignal): Promise<AiRun[]> {
  const { data: body } = await http.get<ApiEnvelope<AiRun[]>>(`${BASE}/runs`, { signal, ...READ });
  return body.data;
}

export async function listModels(signal?: AbortSignal): Promise<AiModel[]> {
  const { data: body } = await http.get<ApiEnvelope<AiModel[]>>(`${BASE}/models`, { signal, ...READ });
  return body.data;
}

export async function listRoles(signal?: AbortSignal): Promise<AiRole[]> {
  const { data: body } = await http.get<ApiEnvelope<AiRole[]>>(`${BASE}/roles`, { signal, ...READ });
  return body.data;
}

export async function listAgents(signal?: AbortSignal): Promise<AiAgent[]> {
  const { data: body } = await http.get<ApiEnvelope<AiAgent[]>>(`${BASE}/agents`, { signal, ...READ });
  return body.data;
}

/** Pull the catalogue from the provider. Answers how many were seen and how many retired. */
export async function syncModels(): Promise<{ seen: number; retired: number }> {
  const { data: body } = await http.post<ApiEnvelope<{ seen: number; retired: number }>>(
    `${BASE}/models/sync`,
    {},
  );
  return body.data;
}

export async function setModelEnabled(id: number, enabled: boolean): Promise<void> {
  await http.patch(`${BASE}/models/${id}`, { enabled });
}

/** Refused when the model cannot do what the role requires — the server decides, not the screen. */
export async function assignRole(role: string, modelId: number): Promise<void> {
  await http.post(`${BASE}/roles/${role}`, { model_id: modelId });
}

export async function setAgentEnabled(name: string, enabled: boolean): Promise<void> {
  await http.patch(`${BASE}/agents/${name}`, { enabled });
}

export function providerQuery() {
  return queryOptions({
    queryKey: queryKeys.ai.provider(),
    queryFn: ({ signal }: { signal: AbortSignal }) => getProvider(signal),
  });
}

export function spendQuery() {
  return queryOptions({
    queryKey: queryKeys.ai.spend(),
    queryFn: ({ signal }: { signal: AbortSignal }) => getSpend(signal),
  });
}

export function runsQuery() {
  return queryOptions({
    queryKey: queryKeys.ai.runs(),
    queryFn: ({ signal }: { signal: AbortSignal }) => listRuns(signal),
  });
}

export function modelsQuery() {
  return queryOptions({
    queryKey: queryKeys.ai.models(),
    queryFn: ({ signal }: { signal: AbortSignal }) => listModels(signal),
  });
}

export function rolesQuery() {
  return queryOptions({
    queryKey: queryKeys.ai.roles(),
    queryFn: ({ signal }: { signal: AbortSignal }) => listRoles(signal),
  });
}

export function agentsQuery() {
  return queryOptions({
    queryKey: queryKeys.ai.agents(),
    queryFn: ({ signal }: { signal: AbortSignal }) => listAgents(signal),
  });
}
