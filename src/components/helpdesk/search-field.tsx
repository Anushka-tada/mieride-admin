/**
 * The search box the three settings screens and the quick replies page share.
 *
 * Debounced, so a list is not re-read on every keystroke, and the draft is kept in sync with the
 * value above it — a cleared filter or a Back has to reach the box.
 *
 * The Inbox has its own, because its value lives in the URL and this one's does not.
 */
import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';

import { cn } from '@/utils/cn';

import { SEARCH_DEBOUNCE_MS } from './config/filters.config';

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  /** Names the thing. It does not list the fields. */
  placeholder: string;
  className?: string;
}

export function SearchField({ value, onChange, placeholder, className }: SearchFieldProps) {
  const [draft, setDraft] = useState(value);
  const [applied, setApplied] = useState(value);

  // The value above this box can change on its own — a cleared filter, a Back. Adjusting the
  // draft DURING THE RENDER that brings the new value is React's own answer to that; an effect
  // would paint the stale text first and then correct it.
  if (applied !== value) {
    setApplied(value);
    setDraft(value);
  }

  useEffect(() => {
    if (draft === value) return;
    const timer = setTimeout(() => onChange(draft), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [draft, value, onChange]);

  return (
    <div className={cn('relative', className)}>
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <input
        type="search"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cn(
          'h-10 w-80 rounded-lg border bg-surface pr-3 pl-9 text-sm transition-colors outline-none',
          'placeholder:text-muted-foreground focus-visible:border-foreground',
          value === '' ? 'border-input' : 'border-foreground',
        )}
      />
    </div>
  );
}
