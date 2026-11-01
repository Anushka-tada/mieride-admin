/**
 * Helpdesk → Settings → Categories & routing — page 19.
 *
 * ============================================================================================
 * THIS TABLE IS THE ROUTING ENGINE, AND IT IS THE WHOLE OF IT
 * ============================================================================================
 *
 * A category picks a team and an SLA target; the team is a queue; the queue is what an agent
 * filters to. There is no rules builder and nothing else to configure.
 *
 * THE ELAYA COLUMN IS THE GATE. It is the one switch that decides whether a machine speaks to a
 * customer, so it sits on a table a desk lead already reads — not on an AI settings page nobody
 * opens.
 *
 * DELETING A CATEGORY IS NOT OFFERED. It is archived instead: hidden from the rider's picker,
 * with everything that points at it left intact.
 */
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

import { ErrorState } from '@/components/common/feedback/error-state';
import { Badge } from '@/components/common/ui/badge';
import { Button } from '@/components/common/ui/button';
import { Skeleton } from '@/components/common/ui/skeleton';

import { categoriesQuery, quickReplyCategoriesQuery } from './apis/categories.api';
import { teamsQuery } from './apis/teams.api';
import { CategoryDialog } from './category-dialog';
import { NewCategoryDialog } from './new-category-dialog';
import type { SupportCategory } from '@/types/support.types';
import { useCategoryActions } from './hooks/use-categories';
import { SearchField } from './search-field';

const GATE_TONE = { yes: 'success', not_yet: 'warning', never: 'neutral' } as const;

export function CategoriesTable() {
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<SupportCategory | null>(null);
  const [creating, setCreating] = useState(false);

  const categories = useQuery(categoriesQuery());
  const teams = useQuery(teamsQuery());
  const quickReplyCategories = useQuery(quickReplyCategoriesQuery());
  const actions = useCategoryActions();

  if (categories.isError) {
    return (
      <ErrorState
        title="Could not load categories"
        error={categories.error}
        onRetry={() => void categories.refetch()}
      />
    );
  }

  const term = search.trim().toLowerCase();
  const rows = (categories.data ?? []).filter((row) => term === '' || row.name.toLowerCase().includes(term));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <SearchField value={search} onChange={setSearch} placeholder="Search categories" />
        <Button variant="accent" className="ml-auto" onClick={() => setCreating(true)}>
          New category
        </Button>
      </div>

      <div className="overflow-x-auto rounded-xl bg-surface">
        <table className="w-full min-w-[980px] table-fixed border-collapse">
          <colgroup>
            <col style={{ width: '230px' }} />
            <col style={{ width: '120px' }} />
            <col style={{ width: '170px' }} />
            <col style={{ width: '140px' }} />
            <col style={{ width: '200px' }} />
            <col style={{ width: '150px' }} />
            <col style={{ width: '110px' }} />
          </colgroup>
          <thead>
            <tr className="h-11 bg-muted text-left">
              <th scope="col" className="px-4 text-xs font-semibold">
                Category
              </th>
              <th scope="col" className="px-2 text-xs font-semibold">
                Audience
              </th>
              <th scope="col" className="px-2 text-xs font-semibold">
                Team
              </th>
              <th scope="col" className="px-2 text-xs font-semibold">
                SLA target
              </th>
              <th scope="col" className="px-2 text-xs font-semibold">
                ELAYA
              </th>
              <th scope="col" className="px-2 text-xs font-semibold">
                Quick replies
              </th>
              <th scope="col" className="px-4" />
            </tr>
          </thead>
          <tbody>
            {categories.isPending
              ? Array.from({ length: 8 }, (_, i) => (
                  <tr key={i} className="h-14 border-b border-border">
                    <td colSpan={7} className="px-4">
                      <Skeleton className="h-3.5 w-full" />
                    </td>
                  </tr>
                ))
              : rows.map((row) => (
                  <tr key={row.id} className="h-14 border-b border-border">
                    <td className="px-4 text-sm font-semibold">
                      <span className="block truncate">{row.name}</span>
                      {row.archived && <span className="text-[11px] text-muted-foreground">Archived</span>}
                    </td>
                    <td className="px-2 text-xs text-muted-foreground">{row.audience_label ?? '—'}</td>
                    {/* A category with no team routes nowhere, and that is worth seeing. */}
                    <td className="px-2 text-sm">
                      {row.team_name ?? <span className="text-muted-foreground">No team</span>}
                    </td>
                    <td className="px-2 text-sm">
                      {row.sla_target_label ?? <span className="text-muted-foreground">No target</span>}
                    </td>
                    <td className="px-2">
                      <Badge tone={GATE_TONE[row.elaya_gate]}>{row.elaya_gate_label}</Badge>
                    </td>
                    <td className="px-2 text-sm tabular-nums">
                      {row.quick_replies}
                      {row.quick_reply_category_name !== null && (
                        <span className="ml-1 text-[11px] text-muted-foreground">
                          {row.quick_reply_category_name}
                        </span>
                      )}
                    </td>
                    <td className="px-4 text-right">
                      <Button variant="outline" size="sm" onClick={() => setEditing(row)}>
                        Edit
                      </Button>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>

      <CategoryDialog
        category={editing}
        onOpenChange={(open) => setEditing(open ? editing : null)}
        teams={teams.data ?? []}
        quickReplyCategories={quickReplyCategories.data ?? []}
        submitting={actions.update.isPending}
        onSubmit={(input) =>
          editing === null ? Promise.resolve() : actions.update.mutateAsync({ id: editing.id, input })
        }
      />

      <NewCategoryDialog
        open={creating}
        onOpenChange={setCreating}
        submitting={actions.create.isPending}
        onSubmit={(values) => actions.create.mutateAsync(values)}
      />
    </div>
  );
}
