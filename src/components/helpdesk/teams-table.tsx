/**
 * Helpdesk → Settings → Teams — page 21.
 *
 * ============================================================================================
 * A TEAM IS A QUEUE WITH PEOPLE IN IT
 * ============================================================================================
 *
 * No skills matrix, no round-robin and no auto-assign: cases land in a team's queue and an agent
 * claims one. Claiming IS the assignment.
 *
 * OPEN NOW IS WHY THIS SCREEN IS WORTH OPENING. A team of two with nine open cases is what a desk
 * lead is looking for, and it is one column.
 *
 * MEMBERS ARE ADMINS, NOT A NEW KIND OF USER, and permissions do not travel with the team — being
 * in Refunds does not grant the refund permission.
 */
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

import { ErrorState } from '@/components/common/feedback/error-state';
import { EmptyState } from '@/components/common/feedback/empty-state';
import { Button } from '@/components/common/ui/button';
import { Skeleton } from '@/components/common/ui/skeleton';

import { categoriesQuery } from './apis/categories.api';
import { teamsQuery } from './apis/teams.api';
import type { SupportTeam } from '@/types/support.types';
import { useTeamActions } from './hooks/use-teams';
import { SearchField } from './search-field';
import { TeamDialog } from './team-dialog';
import { TeamMemberSheet } from './team-member-sheet';

export function TeamsTable() {
  const [search, setSearch] = useState('');
  const [creating, setCreating] = useState(false);
  const [managing, setManaging] = useState<SupportTeam | null>(null);

  const teams = useQuery(teamsQuery());
  // "Categories routed here" is derived from the routing table, which already carries the team on
  // every row. A second endpoint for the same join is a second thing to keep true.
  const categories = useQuery(categoriesQuery());
  const actions = useTeamActions(null);

  if (teams.isError) {
    return (
      <ErrorState title="Could not load teams" error={teams.error} onRetry={() => void teams.refetch()} />
    );
  }

  const term = search.trim().toLowerCase();
  const rows = (teams.data ?? []).filter((team) => term === '' || team.name.toLowerCase().includes(term));
  const routedTo = (teamId: number) => (categories.data ?? []).filter((c) => c.team_id === teamId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <SearchField value={search} onChange={setSearch} placeholder="Search teams" />
        <Button variant="accent" className="ml-auto" onClick={() => setCreating(true)}>
          New team
        </Button>
      </div>

      <div className="overflow-x-auto rounded-xl bg-surface">
        <table className="w-full min-w-[820px] table-fixed border-collapse">
          <colgroup>
            <col style={{ width: '220px' }} />
            <col style={{ width: '110px' }} />
            <col style={{ width: '110px' }} />
            <col />
            <col style={{ width: '120px' }} />
          </colgroup>
          <thead>
            <tr className="h-11 bg-muted text-left">
              <th scope="col" className="px-4 text-xs font-semibold">
                Team
              </th>
              <th scope="col" className="px-2 text-xs font-semibold">
                Members
              </th>
              <th scope="col" className="px-2 text-xs font-semibold">
                Open now
              </th>
              <th scope="col" className="px-2 text-xs font-semibold">
                Categories routed here
              </th>
              <th scope="col" className="px-4" />
            </tr>
          </thead>
          <tbody>
            {teams.isPending ? (
              Array.from({ length: 5 }, (_, i) => (
                <tr key={i} className="h-14 border-b border-border">
                  <td colSpan={5} className="px-4">
                    <Skeleton className="h-3.5 w-full" />
                  </td>
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  <EmptyState
                    title={search === '' ? 'No teams yet' : 'No team matches that search'}
                    description={
                      search === ''
                        ? 'A team is a queue. Create one, then point a category at it on the Categories tab.'
                        : undefined
                    }
                    action={
                      search === '' ? (
                        <Button variant="outline" size="sm" onClick={() => setCreating(true)}>
                          New team
                        </Button>
                      ) : undefined
                    }
                  />
                </td>
              </tr>
            ) : (
              rows.map((team) => (
                <tr key={team.id} className="h-14 border-b border-border">
                  <td className="px-4 text-sm font-semibold">
                    <span className="block truncate">{team.name}</span>
                    {team.archived && <span className="text-[11px] text-muted-foreground">Archived</span>}
                  </td>
                  <td className="px-2 text-sm tabular-nums">{team.members}</td>
                  <td className="px-2 text-sm tabular-nums">{team.open_now}</td>
                  <td className="px-2 text-xs text-muted-foreground">
                    {routedTo(team.id).length === 0 ? (
                      <span>Nothing routes here</span>
                    ) : (
                      <span className="block truncate">
                        {routedTo(team.id)
                          .map((category) => category.name)
                          .join(' · ')}
                      </span>
                    )}
                  </td>
                  <td className="px-4 text-right">
                    {/* Manage opens the sheet. It has no route of its own. */}
                    <Button variant="outline" size="sm" onClick={() => setManaging(team)}>
                      Manage
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <TeamDialog
        open={creating}
        onOpenChange={setCreating}
        submitting={actions.create.isPending}
        onSubmit={(name) => actions.create.mutateAsync(name)}
      />

      <TeamMemberSheet
        team={managing}
        onOpenChange={(open) => setManaging(open ? managing : null)}
        routed={managing === null ? [] : routedTo(managing.id)}
      />
    </div>
  );
}
