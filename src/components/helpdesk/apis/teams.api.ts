/**
 * Teams and their members — pages 21 and 22. Every call here is live.
 *
 * ADD AND REMOVE BOTH ANSWER WITH THE MEMBER LIST, so the sheet re-renders from what the server
 * says rather than from what it hoped happened. There is no Save on that sheet; these are the
 * writes.
 */
import { queryOptions } from '@tanstack/react-query';

import { http, type ApiEnvelope } from '@/apis/client';
import { queryKeys } from '@/config/query-keys';

import type { SupportDirectoryEntry, SupportTeam, SupportTeamMember } from '@/types/support.types';

const BASE = '/admin/support/teams';

export async function listTeams(archived: boolean, signal?: AbortSignal): Promise<SupportTeam[]> {
  const { data: body } = await http.get<ApiEnvelope<SupportTeam[]>>(BASE, {
    params: archived ? { archived: 'true' } : undefined,
    signal,
    skipSuccessToast: true,
    skipErrorToast: true,
  });
  return body.data;
}

export async function createTeam(name: string): Promise<SupportTeam> {
  const { data: body } = await http.post<ApiEnvelope<SupportTeam>>(BASE, { name });
  return body.data;
}

/** Rename — the sheet's title is editable in place — or archive and restore. */
export async function updateTeam(
  id: number,
  input: { name?: string; archived?: boolean },
): Promise<SupportTeam> {
  const { data: body } = await http.patch<ApiEnvelope<SupportTeam>>(`${BASE}/${id}`, input);
  return body.data;
}

/** Refused while a category routes to it — D8. Allowed with members in it. */
export async function deleteTeam(id: number): Promise<void> {
  await http.delete(`${BASE}/${id}`);
}

export async function listMembers(teamId: number, signal?: AbortSignal): Promise<SupportTeamMember[]> {
  const { data: body } = await http.get<ApiEnvelope<SupportTeamMember[]>>(`${BASE}/${teamId}/members`, {
    signal,
    skipSuccessToast: true,
    skipErrorToast: true,
  });
  return body.data;
}

/** An admin already in the team comes back flagged, not missing. */
export async function searchDirectory(
  teamId: number,
  q: string,
  signal?: AbortSignal,
): Promise<SupportDirectoryEntry[]> {
  const { data: body } = await http.get<ApiEnvelope<SupportDirectoryEntry[]>>(`${BASE}/${teamId}/directory`, {
    params: q === '' ? undefined : { q },
    signal,
    skipSuccessToast: true,
    skipErrorToast: true,
  });
  return body.data;
}

export async function addMember(teamId: number, adminId: number): Promise<SupportTeamMember[]> {
  const { data: body } = await http.post<ApiEnvelope<SupportTeamMember[]>>(`${BASE}/${teamId}/members`, {
    admin_id: adminId,
  });
  return body.data;
}

export async function removeMember(teamId: number, adminId: number): Promise<SupportTeamMember[]> {
  const { data: body } = await http.delete<ApiEnvelope<SupportTeamMember[]>>(
    `${BASE}/${teamId}/members/${adminId}`,
  );
  return body.data;
}

export function teamsQuery(archived = false) {
  return queryOptions({
    queryKey: queryKeys.support.teams(archived),
    queryFn: ({ signal }: { signal: AbortSignal }) => listTeams(archived, signal),
  });
}

export function membersQuery(teamId: number) {
  return queryOptions({
    queryKey: queryKeys.support.teamMembers(teamId),
    queryFn: ({ signal }: { signal: AbortSignal }) => listMembers(teamId, signal),
  });
}

export function directoryQuery(teamId: number, q: string) {
  return queryOptions({
    queryKey: queryKeys.support.teamDirectory(teamId, q),
    queryFn: ({ signal }: { signal: AbortSignal }) => searchDirectory(teamId, q, signal),
    // Only once somebody has typed. An unfiltered directory is a list nobody asked for.
    enabled: q.trim().length > 0,
  });
}
