import { useEffect, useState } from 'react';

/**
 * A clock that ticks, for the two places on this desk where the number IS the recency: the
 * elapsed counter beside a live run, and "opened 4 minutes ago" in the case header.
 *
 * NOT FOR THE SLA CHIP OR THE WAITING COLUMN. Those arrive from the server already derived
 * against one `now`, and re-deriving them here against a different one is how row 1 comes to
 * read On time above a younger row marked Due soon.
 */
export function useNow(intervalMs = 1000): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);

  return now;
}
