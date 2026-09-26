import { describe, expect, it } from 'vitest';

import { formatClock, formatWallClock, greetingFor } from './date-time';

describe('formatClock', () => {
  it('shows the time on the business clock, as in the design', () => {
    // 13:49 UTC is 09:49 in Toronto (EDT, UTC-4).
    expect(formatClock(new Date('2026-09-18T13:49:00Z'))).toBe('Friday, 18 Sep (09:49 AM)');
  });
});

describe('greetingFor', () => {
  it('follows the business clock', () => {
    expect(greetingFor(new Date('2026-09-18T13:49:00Z'))).toBe('Good Morning');
    expect(greetingFor(new Date('2026-09-18T18:00:00Z'))).toBe('Good Afternoon');
    expect(greetingFor(new Date('2026-09-18T23:30:00Z'))).toBe('Good Evening');
  });
});

describe('formatWallClock', () => {
  it('formats the stored date and time without shifting them', () => {
    expect(formatWallClock('2026-09-17', '14:45')).toBe('17 Sep, 02:45 PM');
    expect(formatWallClock('2026-09-17', '09:05:00')).toBe('17 Sep, 09:05 AM');
  });

  it('copes with a missing time or an unreadable date', () => {
    expect(formatWallClock('2026-09-17', null)).toBe('17 Sep');
    expect(formatWallClock('soon', '14:45')).toBeNull();
  });
});
