/**
 * The Inbox's filters and page, in the URL.
 *
 * ============================================================================================
 * THE QUERY STRING IS THE STATE
 * ============================================================================================
 *
 * `?handled=all&sla=breached` is a queue a desk lead can send a colleague as a link, Back works,
 * and a reload lands on the same rows. Nothing here lives in a store the URL does not describe.
 *
 * SWITCHING TAB KEEPS WHAT STILL APPLIES. The tab is a path segment and the filters ride on top
 * of it, so moving from Inbox to Resolved keeps Reason and Team and drops SLA — which means
 * nothing on a closed case.
 */
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';

import { tabSpec } from '../config/conversation-tabs';
import { ALL, HANDLED_OPTIONS, SLA_OPTIONS } from '../config/filters.config';
import type { ConversationFilters, ConversationTab, HandledFilter, SlaFilter } from '@/types/support.types';

type Change = Partial<Omit<ConversationFilters, 'tab'>>;

export interface UseConversationFilters {
  filters: ConversationFilters;
  setFilters: (change: Change) => void;
  clearFilters: () => void;
  /** Whether anything is narrowing the list beyond the tab's own default. */
  hasActiveFilters: boolean;
}

export function useConversationFilters(tab: ConversationTab): UseConversationFilters {
  const [searchParams, setSearchParams] = useSearchParams();
  const spec = tabSpec(tab);

  const filters = useMemo<ConversationFilters>(() => {
    const handled = searchParams.get('handled');
    const sla = searchParams.get('sla');
    const team = Number(searchParams.get('team'));
    const page = Number(searchParams.get('page'));

    return {
      tab,
      handled: isHandled(handled) ? handled : spec.defaultHandled,
      reason: searchParams.get('reason') ?? ALL,
      team: Number.isInteger(team) && team > 0 ? team : null,
      // SLA is dropped rather than carried on a tab that has no clock.
      sla: spec.hide.includes('sla') ? 'any' : isSla(sla) ? sla : 'any',
      q: searchParams.get('q') ?? '',
      page: Number.isInteger(page) && page > 0 ? page : 1,
    };
  }, [searchParams, spec, tab]);

  const setFilters = useCallback(
    (change: Change) =>
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current);
          for (const [key, value] of Object.entries(change)) {
            if (value === null || value === '' || value === ALL) next.delete(key);
            else next.set(key, String(value));
          }
          // Any filter change starts again at page one: page 3 of a different query is not a page
          // the admin has ever seen.
          if (change.page === undefined) next.delete('page');
          return next;
        },
        // A page change gets its own history entry, so Back goes to the previous page of results;
        // a filter replaces, so Back leaves the list rather than walking keystrokes.
        { replace: change.page === undefined },
      ),
    [setSearchParams],
  );

  const clearFilters = useCallback(() => setSearchParams({}, { replace: true }), [setSearchParams]);

  const hasActiveFilters =
    filters.handled !== spec.defaultHandled ||
    filters.reason !== ALL ||
    filters.team !== null ||
    filters.sla !== 'any' ||
    filters.q !== '';

  return { filters, setFilters, clearFilters, hasActiveFilters };
}

function isHandled(value: string | null): value is HandledFilter {
  return HANDLED_OPTIONS.some((o) => o.value === value);
}

function isSla(value: string | null): value is SlaFilter {
  return SLA_OPTIONS.some((o) => o.value === value);
}
