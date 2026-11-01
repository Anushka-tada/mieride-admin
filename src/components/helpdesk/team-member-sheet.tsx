/**
 * S1 — the member sheet behind Manage. Page 22. 480 wide, full height, from the right.
 *
 * ============================================================================================
 * NOTHING HERE IS SUBMITTED
 * ============================================================================================
 *
 * Add and remove take effect as they are pressed, so there is no Save and no unsaved state to
 * lose. Both endpoints answer with the member list, so the sheet re-renders from what the server
 * says rather than from what the click hoped happened.
 *
 * A SHEET, NOT A PAGE. The list behind it is the context, and the route already names the thing
 * being edited. Manage has no route of its own.
 *
 * REMOVING THE LAST MEMBER IS ALLOWED. A team with nobody in it is a queue nobody works, which
 * the Open now column on the page behind makes visible — hiding that by refusing the removal
 * would just move the problem somewhere nobody looks.
 */
import { useQuery } from '@tanstack/react-query';
import { Check, Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import { Button } from '@/components/common/ui/button';
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/common/ui/sheet';
import { Skeleton } from '@/components/common/ui/skeleton';
import { paths } from '@/config/paths';
import { storageUrl } from '@/utils/storage-url';
import { cn } from '@/utils/cn';

import { directoryQuery, membersQuery } from './apis/teams.api';
import { ConfirmDialog } from './confirm-dialog';
import type { SupportCategory, SupportTeam } from '@/types/support.types';
import { useTeamActions } from './hooks/use-teams';
import { initials } from './utils/conversation-format';

interface TeamMemberSheetProps {
  team: SupportTeam | null;
  onOpenChange: (open: boolean) => void;
  /** The categories that route here — read-only on this sheet, edited on the Categories tab. */
  routed: readonly SupportCategory[];
}

export function TeamMemberSheet({ team, onOpenChange, routed }: TeamMemberSheetProps) {
  const teamId = team?.id ?? null;
  const members = useQuery({ ...membersQuery(teamId ?? 0), enabled: teamId !== null });
  const actions = useTeamActions(teamId);

  const [search, setSearch] = useState('');
  const directory = useQuery({ ...directoryQuery(teamId ?? 0, search), enabled: teamId !== null });
  const [confirmDelete, setConfirmDelete] = useState(false);

  // The sheet is reused for every team, so the search box is emptied when a different one opens.
  // Adjusted during the render that brings the new team, not in an effect: an effect would show
  // the previous team's search results for one frame.
  const [shownTeam, setShownTeam] = useState(teamId);
  if (shownTeam !== teamId) {
    setShownTeam(teamId);
    setSearch('');
  }

  const blocked = routed.length > 0;

  return (
    <Sheet open={team !== null} onOpenChange={onOpenChange}>
      <SheetContent className="max-w-120">
        <SheetHeader>
          {team !== null && (
            <RenameableTitle
              name={team.name}
              onRename={(name) => actions.rename.mutate({ id: team.id, name })}
            />
          )}
          <p className="text-xs text-muted-foreground">
            {team === null
              ? null
              : [
                  members.data === undefined
                    ? `${team.members} members`
                    : members.data.length === 0
                      ? 'No members'
                      : `${members.data.length} member${members.data.length === 1 ? '' : 's'}`,
                  `${team.open_now} open now`,
                ].join('  ·  ')}
          </p>
        </SheetHeader>

        <SheetBody>
          <section className="space-y-3">
            <h3 className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
              Members
            </h3>

            {/* Selecting a result adds them at once — there is no Save on this sheet. */}
            <div className="relative">
              <Search
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Add an admin"
                aria-label="Add an admin"
                className="h-10 w-full rounded-lg border border-input bg-surface pr-3 pl-9 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-foreground"
              />
            </div>

            {search.trim() !== '' ? (
              <ul className="space-y-1">
                {directory.isPending ? (
                  <li>
                    <Skeleton className="h-12" />
                  </li>
                ) : (directory.data ?? []).length === 0 ? (
                  <li className="px-1 py-2 text-xs text-muted-foreground">No admin matches that.</li>
                ) : (
                  (directory.data ?? []).map((entry) => (
                    <li key={entry.admin_id}>
                      <button
                        type="button"
                        // An admin already in the team is listed and disabled, never dropped:
                        // removing them is how a lead searches for the same person three times
                        // wondering whether the box is broken.
                        disabled={entry.in_team || actions.add.isPending}
                        onClick={() =>
                          teamId !== null &&
                          actions.add.mutate(
                            { id: teamId, adminId: entry.admin_id },
                            { onSuccess: () => setSearch('') },
                          )
                        }
                        className={cn(
                          'flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors',
                          entry.in_team ? 'opacity-60' : 'hover:bg-muted/60',
                        )}
                      >
                        <Avatar className="size-8">
                          <AvatarFallback>{initials(entry.name)}</AvatarFallback>
                        </Avatar>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">{entry.name}</span>
                          <span className="block truncate text-[11px] text-muted-foreground">
                            {entry.email ?? '—'}
                          </span>
                        </span>
                        {entry.in_team && (
                          <span className="flex shrink-0 items-center gap-1 text-[11px] text-muted-foreground">
                            <Check aria-hidden className="size-3" />
                            Already a member
                          </span>
                        )}
                      </button>
                    </li>
                  ))
                )}
              </ul>
            ) : members.isPending ? (
              <Skeleton className="h-12" />
            ) : (members.data ?? []).length === 0 ? (
              <p className="px-1 py-2 text-xs text-muted-foreground">No members yet</p>
            ) : (
              <ul className="space-y-1">
                {(members.data ?? []).map((member) => (
                  <li key={member.admin_id} className="flex items-center gap-3 px-2 py-2">
                    <Avatar className="size-8">
                      {member.photo !== null && <AvatarImage src={storageUrl(member.photo)} alt="" />}
                      <AvatarFallback>{initials(member.name)}</AvatarFallback>
                    </Avatar>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{member.name}</span>
                      <span className="block truncate text-[11px] text-muted-foreground">
                        {member.email ?? '—'}
                      </span>
                    </span>
                    {/* Open cases anywhere, not just here. It is why a lead opens this sheet
                        before removing somebody. */}
                    <span className="shrink-0 text-[11px] text-muted-foreground tabular-nums">
                      {member.open_now === 0 ? '—' : `${member.open_now} open`}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={actions.kick.isPending}
                      onClick={() =>
                        teamId !== null && actions.kick.mutate({ id: teamId, adminId: member.admin_id })
                      }
                    >
                      Remove
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="space-y-2 border-t border-border pt-4">
            <h3 className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
              Categories routed here
            </h3>
            {routed.length === 0 ? (
              <p className="text-xs text-muted-foreground">Nothing routes here yet.</p>
            ) : (
              <ul className="space-y-1">
                {routed.map((category) => (
                  <li key={category.id} className="text-sm">
                    {category.name}
                  </li>
                ))}
              </ul>
            )}
            {/* One editor for the relationship. Offering it in two places is how the two come to
                disagree. */}
            <Link
              to={paths.helpdeskCategories}
              className="inline-block text-xs text-muted-foreground underline underline-offset-2"
            >
              Edit on Categories
            </Link>
          </section>
        </SheetBody>

        <SheetFooter className="flex flex-row items-center justify-between">
          <Button
            variant="outline"
            className="border-danger text-danger hover:bg-danger/10"
            onClick={() => setConfirmDelete(true)}
          >
            Delete team
          </Button>
          <Button variant="primary" onClick={() => onOpenChange(false)}>
            Done
          </Button>
        </SheetFooter>
      </SheetContent>

      {/* D8 — the refusal. The categories are the thing that has to move, so they are named. */}
      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title={
          blocked
            ? `Move ${routed.length} categor${routed.length === 1 ? 'y' : 'ies'} first`
            : `Delete ${team?.name ?? 'this team'}?`
        }
        body={
          blocked
            ? `${routed.map((c) => c.name).join(', ')} route${routed.length === 1 ? 's' : ''} to this team. A team can be deleted once nothing routes to it.`
            : 'Members keep their open cases. Only the queue goes.'
        }
        confirmLabel="Delete team"
        destructive
        submitting={actions.remove.isPending}
        onConfirm={() =>
          teamId !== null &&
          actions.remove.mutate(teamId, {
            onSuccess: () => {
              setConfirmDelete(false);
              onOpenChange(false);
            },
          })
        }
        instead={
          blocked ? (
            <>
              <Button variant="outline" onClick={() => setConfirmDelete(false)}>
                Cancel
              </Button>
              <Button asChild>
                <Link to={paths.helpdeskCategories}>Open Categories</Link>
              </Button>
            </>
          ) : undefined
        }
      />
    </Sheet>
  );
}

/** The title renames in place: Enter commits, Escape reverts. */
function RenameableTitle({ name, onRename }: { name: string; onRename: (name: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(name);
  const [shownName, setShownName] = useState(name);
  const field = useRef<HTMLInputElement>(null);

  // A rename elsewhere, or a different team, reaches the draft during this render.
  if (shownName !== name) {
    setShownName(name);
    setDraft(name);
  }

  useEffect(() => {
    if (editing) field.current?.select();
  }, [editing]);

  const commit = () => {
    const next = draft.trim();
    setEditing(false);
    if (next !== '' && next !== name) onRename(next);
    else setDraft(name);
  };

  if (!editing) {
    return (
      <SheetTitle asChild>
        <button
          type="button"
          className="text-left text-xl font-semibold underline-offset-4 hover:underline"
          onClick={() => setEditing(true)}
          title="Click to rename"
        >
          {name}
        </button>
      </SheetTitle>
    );
  }

  return (
    <input
      ref={field}
      value={draft}
      aria-label="Team name"
      onChange={(event) => setDraft(event.target.value)}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === 'Enter') commit();
        if (event.key === 'Escape') {
          setDraft(name);
          setEditing(false);
        }
      }}
      className="w-full border-b border-foreground bg-transparent text-xl font-semibold outline-none"
    />
  );
}
