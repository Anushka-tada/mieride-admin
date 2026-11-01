/**
 * Helpdesk → Quick replies — page 17. Two panes: 280 of categories, 860 of replies.
 *
 * ============================================================================================
 * THE CATEGORY LIST IS A FILTER, NOT A TREE
 * ============================================================================================
 *
 * No nesting and no drag-ordering. The composer shows five replies by recency and nothing on the
 * agent side reads an order, so an order here would be a control that changes nothing.
 *
 * TWO LINES, THEN TRUNCATE. At 560px a longer reply turns the list into a document.
 *
 * The Used column is the one thing on this screen with no source: the column exists on the table
 * but the ported read's shape is frozen and does not select it. It prints an em dash rather than
 * a number somebody would believe.
 */
import { useQuery } from '@tanstack/react-query';
import { MessageSquareDashed, MoreVertical, Plus } from 'lucide-react';
import { useState } from 'react';

import { ErrorState } from '@/components/common/feedback/error-state';
import { EmptyState } from '@/components/common/feedback/empty-state';
import { Button } from '@/components/common/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/common/ui/dropdown-menu';
import { Skeleton } from '@/components/common/ui/skeleton';
import { cn } from '@/utils/cn';

import { quickReplyCategoryListQuery, quickReplyGroupsQuery } from './apis/quick-replies.api';
import { ConfirmDialog } from './confirm-dialog';
import { ALL } from './config/filters.config';
import type { QuickReply, QuickReplyCategory } from '@/types/support.types';
import { useQuickReplyActions } from './hooks/use-quick-replies';
import { QuickReplyCategoryDialog } from './quick-reply-category-dialog';
import { QuickReplyDialog } from './quick-reply-dialog';
import { SearchField } from './search-field';

export function QuickRepliesPanel() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>(ALL);

  const groups = useQuery(quickReplyGroupsQuery(search));
  const categories = useQuery(quickReplyCategoryListQuery());
  const actions = useQuickReplyActions();

  const [replyDialog, setReplyDialog] = useState<
    { mode: 'new' } | { mode: 'edit'; reply: QuickReply } | { mode: 'duplicate'; reply: QuickReply } | null
  >(null);
  const [categoryDialog, setCategoryDialog] = useState<{ editing: QuickReplyCategory | null } | null>(null);
  const [deleting, setDeleting] = useState<QuickReply | null>(null);
  const [deletingCategory, setDeletingCategory] = useState<QuickReplyCategory | null>(null);

  const countFor = (id: number) =>
    groups.data?.find((group) => group.category_id === id)?.replies.length ?? 0;

  const rows: QuickReply[] = (groups.data ?? [])
    .filter((group) => category === ALL || String(group.category_id) === category)
    .flatMap((group) => group.replies);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <SearchField value={search} onChange={setSearch} placeholder="Search quick replies" />
        <div className="ml-auto flex gap-2">
          <Button variant="outline" onClick={() => setCategoryDialog({ editing: null })}>
            New category
          </Button>
          {/* The one lime action on this screen. */}
          <Button variant="accent" onClick={() => setReplyDialog({ mode: 'new' })}>
            <Plus />
            New quick reply
          </Button>
        </div>
      </div>

      {groups.isError ? (
        <ErrorState
          title="Could not load quick replies"
          error={groups.error}
          onRetry={() => void groups.refetch()}
        />
      ) : (
        <div className="flex flex-col gap-5 lg:flex-row">
          <aside className="w-full shrink-0 rounded-xl bg-surface p-3 lg:w-70">
            <h3 className="px-2 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
              Categories
            </h3>
            <ul className="mt-2 space-y-1">
              <li>
                <CategoryRow
                  label="All categories"
                  count={rows.length}
                  active={category === ALL}
                  onSelect={() => setCategory(ALL)}
                />
              </li>
              {categories.isPending
                ? Array.from({ length: 6 }, (_, i) => (
                    <li key={i}>
                      <Skeleton className="h-9" />
                    </li>
                  ))
                : (categories.data ?? []).map((item) => (
                    <li key={item.id}>
                      <CategoryRow
                        label={item.name}
                        count={countFor(item.id)}
                        active={category === String(item.id)}
                        onSelect={() => setCategory(String(item.id))}
                        onRename={() => setCategoryDialog({ editing: item })}
                        onDelete={() => setDeletingCategory(item)}
                      />
                    </li>
                  ))}
            </ul>
          </aside>

          <div className="min-w-0 flex-1 overflow-hidden rounded-xl bg-surface">
            {groups.isPending ? (
              <RepliesSkeleton />
            ) : rows.length === 0 ? (
              <EmptyState
                icon={MessageSquareDashed}
                title={search === '' ? 'No quick replies yet' : 'No quick replies match that search'}
                action={
                  <Button variant="outline" size="sm" onClick={() => setReplyDialog({ mode: 'new' })}>
                    New quick reply
                  </Button>
                }
              />
            ) : (
              <table className="w-full table-fixed border-collapse">
                <colgroup>
                  <col />
                  <col style={{ width: '180px' }} />
                  <col style={{ width: '80px' }} />
                  <col style={{ width: '56px' }} />
                </colgroup>
                <thead>
                  <tr className="h-11 bg-muted text-left">
                    <th scope="col" className="px-4 text-xs font-semibold">
                      Reply
                    </th>
                    <th scope="col" className="px-2 text-xs font-semibold">
                      Category
                    </th>
                    <th scope="col" className="px-2 text-right text-xs font-semibold">
                      Used
                    </th>
                    <th scope="col" className="px-2" />
                  </tr>
                </thead>
                <tbody>
                  {rows.map((reply) => (
                    <tr key={reply.id} className="border-b border-border align-top">
                      <td className="px-4 py-3">
                        <p className="line-clamp-2 text-sm">{reply.message}</p>
                      </td>
                      <td className="px-2 py-3 text-xs text-muted-foreground">
                        {reply.category_name ?? '—'}
                      </td>
                      <td className="px-2 py-3 text-right text-xs tabular-nums">{reply.use_count ?? '—'}</td>
                      <td className="px-2 py-3 text-right">
                        {/* Most new quick replies are a variation on an existing one. */}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon-sm" aria-label="Quick reply actions">
                              <MoreVertical />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem onSelect={() => setReplyDialog({ mode: 'edit', reply })}>
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => setReplyDialog({ mode: 'duplicate', reply })}>
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => setDeleting(reply)}>Delete</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      <QuickReplyDialog
        open={replyDialog !== null}
        onOpenChange={(open) => setReplyDialog(open ? replyDialog : null)}
        editing={replyDialog?.mode === 'edit' ? replyDialog.reply : null}
        duplicating={replyDialog?.mode === 'duplicate' ? replyDialog.reply : null}
        categories={categories.data ?? []}
        submitting={actions.create.isPending || actions.edit.isPending}
        onSubmit={(values) =>
          replyDialog?.mode === 'edit'
            ? actions.edit.mutateAsync({ id: replyDialog.reply.id, message: values.message })
            : actions.create.mutateAsync({
                category_id: values.categoryId,
                user_type: values.userType,
                message: values.message,
              })
        }
      />

      <QuickReplyCategoryDialog
        open={categoryDialog !== null}
        onOpenChange={(open) => setCategoryDialog(open ? categoryDialog : null)}
        editing={categoryDialog?.editing ?? null}
        submitting={actions.createCategory.isPending || actions.renameCategory.isPending}
        onSubmit={(values) =>
          categoryDialog?.editing
            ? actions.renameCategory.mutateAsync({ id: categoryDialog.editing.id, name: values.name })
            : actions.createCategory.mutateAsync({ name: values.name, user_type: values.userType })
        }
      />

      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => setDeleting(open ? deleting : null)}
        title="Delete this quick reply?"
        // Deleting never rewrites history: a reply is copied into the message when inserted.
        body="Replies already sent keep their text."
        confirmLabel="Delete"
        destructive
        submitting={actions.remove.isPending}
        onConfirm={() =>
          deleting && actions.remove.mutate(deleting.id, { onSuccess: () => setDeleting(null) })
        }
      />

      <ConfirmDialog
        open={deletingCategory !== null}
        onOpenChange={(open) => setDeletingCategory(open ? deletingCategory : null)}
        title={`Delete ${deletingCategory?.name ?? 'this category'}?`}
        body="Replies already sent keep their text."
        confirmLabel="Delete"
        destructive
        submitting={actions.removeCategory.isPending}
        onConfirm={() =>
          deletingCategory &&
          actions.removeCategory.mutate(deletingCategory.id, {
            onSuccess: () => {
              setCategory(ALL);
              setDeletingCategory(null);
            },
          })
        }
      />
    </div>
  );
}

function CategoryRow({
  label,
  count,
  active,
  onSelect,
  onRename,
  onDelete,
}: {
  label: string;
  count: number;
  active: boolean;
  onSelect: () => void;
  onRename?: () => void;
  onDelete?: () => void;
}) {
  return (
    <div
      className={cn(
        'flex h-9 items-center gap-1 rounded-lg pr-1 pl-3 transition-colors',
        active ? 'bg-chrome text-chrome-foreground' : 'hover:bg-muted/60',
      )}
    >
      <button type="button" onClick={onSelect} className="min-w-0 flex-1 text-left">
        <span className="block truncate text-xs font-semibold">{label}</span>
      </button>
      <span className="shrink-0 text-xs tabular-nums opacity-70">{count}</span>
      {onRename && onDelete && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`${label} actions`}
              className={active ? 'text-chrome-foreground hover:bg-white/10' : undefined}
            >
              <MoreVertical />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onSelect={onRename}>Rename</DropdownMenuItem>
            <DropdownMenuItem onSelect={onDelete}>Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}

function RepliesSkeleton() {
  return (
    <div role="status" aria-label="Loading quick replies">
      <Skeleton className="h-11 rounded-none" />
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="space-y-2 border-b border-border px-4 py-3">
          <Skeleton className="h-3.5 w-full" />
          <Skeleton className="h-3.5 w-2/3" />
        </div>
      ))}
    </div>
  );
}
