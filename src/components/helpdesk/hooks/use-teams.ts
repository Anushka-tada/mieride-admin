/**
 * The teams page and the member sheet.
 *
 * ADD AND REMOVE WRITE THE MEMBER LIST STRAIGHT INTO THE CACHE from the server's answer, because
 * both endpoints return it. The sheet then needs no refetch between a click and the row
 * disappearing — and what it shows is what the server says, not what the click hoped.
 *
 * The teams list is invalidated as well: a member count and an open-now figure on the page behind
 * the sheet both change.
 */
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/config/query-keys';

import { addMember, createTeam, deleteTeam, removeMember, updateTeam } from '../apis/teams.api';
import type { SupportTeamMember } from '@/types/support.types';

export function useTeamActions(teamId: number | null) {
  const queryClient = useQueryClient();

  const refreshTeams = () => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.support.teams(false) });
    void queryClient.invalidateQueries({ queryKey: queryKeys.support.categories() });
  };

  const onMembers = (members: SupportTeamMember[]) => {
    if (teamId !== null) queryClient.setQueryData(queryKeys.support.teamMembers(teamId), members);
    if (teamId !== null) {
      void queryClient.invalidateQueries({ queryKey: queryKeys.support.teamDirectory(teamId, '') });
    }
    refreshTeams();
  };

  const create = useMutation({
    mutationFn: (name: string) => createTeam(name),
    onSuccess: refreshTeams,
    meta: { errorToast: false },
  });

  const rename = useMutation({
    mutationFn: ({ id, name }: { id: number; name: string }) => updateTeam(id, { name }),
    onSuccess: refreshTeams,
  });

  const remove = useMutation({
    mutationFn: (id: number) => deleteTeam(id),
    onSuccess: refreshTeams,
    // D8 draws the refusal, so the toast would say it twice.
    meta: { errorToast: false },
  });

  const add = useMutation({
    mutationFn: ({ id, adminId }: { id: number; adminId: number }) => addMember(id, adminId),
    onSuccess: onMembers,
  });

  const kick = useMutation({
    mutationFn: ({ id, adminId }: { id: number; adminId: number }) => removeMember(id, adminId),
    onSuccess: onMembers,
  });

  return { create, rename, remove, add, kick };
}
