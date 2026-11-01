/**
 * The filter bar — page 6. Six controls, 40px tall, 12px apart.
 *
 * ============================================================================================
 * AN APPLIED FILTER IS FILLED; AN UNAPPLIED ONE IS OUTLINED
 * ============================================================================================
 *
 * "Needs a person" opens FILLED, because it is on by default. The other three read "All …" and
 * are outlined, so the bar states how much of the queue is hidden — a queue that silently hides
 * two thirds of itself is how an agent comes to believe the desk is quiet.
 *
 * Reason and Team are served, not hard-coded: a new handoff reason or a new team needs no
 * release.
 */
import { useId } from 'react';

import { Pagination } from '@/components/common/ui/pagination';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/common/ui/select';
import { cn } from '@/utils/cn';

import { tabSpec } from './config/conversation-tabs';
import { ALL, HANDLED_OPTIONS, SLA_OPTIONS } from './config/filters.config';
import { SearchField } from './search-field';
import type { ConversationFilters, SupportTeam } from '@/types/support.types';
import type { UseConversationFilters } from './hooks/use-conversation-filters';

interface ConversationFiltersBarProps extends Pick<UseConversationFilters, 'filters' | 'setFilters'> {
  reasons: readonly string[];
  teams: readonly SupportTeam[];
  total: number;
  page: number;
  lastPage: number;
  /** How many rows the current page actually holds, for "1–8 of 23". */
  shown: number;
  perPage: number;
  busy: boolean;
}

export function ConversationFiltersBar({
  filters,
  setFilters,
  reasons,
  teams,
  total,
  page,
  lastPage,
  shown,
  perPage,
  busy,
}: ConversationFiltersBarProps) {
  const spec = tabSpec(filters.tab);

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/*
        Debounced over three fields: the reference, the opener's name and the subject. NOT message
        bodies — that is a different index, and a box that sometimes reads transcripts is one
        nobody can predict.
      */}
      <SearchField value={filters.q} onChange={(q) => setFilters({ q })} placeholder="Search conversations" />

      <FilterSelect
        label="Handled by"
        value={filters.handled}
        applied={filters.handled !== 'all'}
        onChange={(handled) => setFilters({ handled: handled as ConversationFilters['handled'] })}
        options={HANDLED_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
      />

      <FilterSelect
        label={spec.reasonLabel}
        value={filters.reason}
        applied={filters.reason !== ALL}
        onChange={(reason) => setFilters({ reason })}
        options={[
          { value: ALL, label: `All ${spec.reasonLabel.toLowerCase()}s` },
          ...reasons.map((reason) => ({ value: reason, label: reason })),
        ]}
      />

      <FilterSelect
        label="Team"
        value={filters.team === null ? ALL : String(filters.team)}
        applied={filters.team !== null}
        onChange={(team) => setFilters({ team: team === ALL ? null : Number(team) })}
        options={[
          { value: ALL, label: 'All teams' },
          ...teams.map((team) => ({ value: String(team.id), label: team.name })),
        ]}
      />

      {/* SLA means nothing on a closed case, so the control is not drawn on that tab. */}
      {!spec.hide.includes('sla') && (
        <FilterSelect
          label="SLA"
          value={filters.sla}
          applied={filters.sla !== 'any'}
          onChange={(sla) => setFilters({ sla: sla as ConversationFilters['sla'] })}
          options={SLA_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
        />
      )}

      <div className="ml-auto flex items-center gap-3">
        <span className="text-xs text-muted-foreground tabular-nums">
          {range(page, perPage, shown, total)}
        </span>
        <Pagination
          page={page}
          totalPages={Math.max(lastPage, 1)}
          disabled={busy}
          onPageChange={(next) => setFilters({ page: next })}
        />
      </div>
    </div>
  );
}

/** "1–8 of 23", and "0 of 0" when nothing matched. The page size is the API's, never a guess. */
function range(page: number, perPage: number, shown: number, total: number): string {
  if (total === 0 || shown === 0) return '0 of 0';
  const first = (page - 1) * perPage + 1;
  return `${first}–${first + shown - 1} of ${total}`;
}

function FilterSelect({
  label,
  value,
  applied,
  options,
  onChange,
}: {
  label: string;
  value: string;
  applied: boolean;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  const id = useId();

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        id={id}
        aria-label={label}
        className={cn(
          'h-10 w-[170px] rounded-lg border px-3 text-sm',
          applied
            ? 'border-foreground bg-foreground font-semibold text-primary-foreground data-[state=open]:text-primary-foreground'
            : 'border-input bg-surface text-foreground data-[state=open]:text-foreground',
        )}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
