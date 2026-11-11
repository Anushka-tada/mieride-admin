import { describe, expect, it } from 'vitest';

import type { ConversationRow } from '@/types/support.types';

import {
  ago,
  assigneeLabel,
  costLabel,
  elapsed,
  initials,
  reasonLabel,
  rowAction,
  slaTone,
  threadTime,
} from './conversation-format';

function row(over: Partial<ConversationRow> = {}): ConversationRow {
  return {
    id: 1,
    reference: 'SR-010428',
    requester_type: 'user',
    requester_id: 4412,
    requester_name: 'Maya R.',
    subject: 'Driver never arrived',
    new_messages: 0,
    category_name: 'Safety',
    status: 'open',
    handled_by: 'elaya',
    elaya_state: 'handed_off',
    reason: 'Safety',
    team_id: 4,
    team_name: 'Safety',
    assigned_to_id: null,
    assigned_to_name: null,
    waiting: '26m',
    sla: 'breached',
    sla_label: 'Breached',
    due_at: null,
    resolution: null,
    last_activity_at: '2026-09-18T13:41:00.000Z',
    ...over,
  };
}

describe('slaTone', () => {
  it('fills only Breached', () => {
    expect(slaTone('breached')).toBe('danger');
    expect(slaTone('due_soon')).toBe('warning');
    expect(slaTone('on_time')).toBe('success');
    expect(slaTone('paused')).toBe('neutral');
    expect(slaTone('none')).toBe('neutral');
  });
});

describe('rowAction', () => {
  it('claims an unassigned row and opens my own', () => {
    expect(rowAction(row(), 1)).toBe('claim');
    expect(rowAction(row({ assigned_to_id: 1, assigned_to_name: 'Me' }), 1)).toBe('open');
    expect(rowAction(row({ assigned_to_id: 2, assigned_to_name: 'Priya' }), 1)).toBe('view');
  });

  it('never offers Claim while ELAYA is mid-run, even on an unassigned row', () => {
    expect(rowAction(row({ elaya_state: 'running' }), 1)).toBe('watch');
  });

  it('views a resolved row', () => {
    expect(rowAction(row({ status: 'resolved', assigned_to_id: null }), 1)).toBe('view');
  });
});

describe('assigneeLabel', () => {
  it('names ELAYA rather than printing an em dash on a live row', () => {
    expect(assigneeLabel(row({ elaya_state: 'running' }))).toBe('ELAYA');
    expect(assigneeLabel(row())).toBe('—');
    expect(assigneeLabel(row({ assigned_to_name: 'John Doe' }))).toBe('John Doe');
  });
});

describe('reasonLabel', () => {
  it('uses lower case while ELAYA still owns the case', () => {
    expect(reasonLabel(row({ elaya_state: 'running' }))).toBe('answering…');
    expect(reasonLabel(row({ elaya_state: 'resolved' }))).toBe('resolved by ELAYA');
  });

  it('prints the resolution on a resolved row, not the handoff reason', () => {
    expect(reasonLabel(row({ status: 'resolved', resolution: 'Refunded $8.20' }))).toBe('Refunded $8.20');
  });

  it('falls back to the category, so the column is never blank', () => {
    expect(reasonLabel(row({ handled_by: 'direct', reason: 'Account' }))).toBe('Account');
  });
});

describe('threadTime', () => {
  const now = new Date('2026-09-18T18:00:00.000Z'); // 14:00 in Toronto

  it('shows the clock alone inside today', () => {
    // 13:41Z is 09:41 in Toronto.
    expect(threadTime('2026-09-18T13:41:00.000Z', now)).toBe('09:41');
  });

  it('adds the date once the day changes', () => {
    expect(threadTime('2026-09-17T13:41:00.000Z', now)).toBe('17 Sep 09:41');
  });
});

describe('ago and elapsed', () => {
  const now = new Date('2026-09-18T13:45:00.000Z');

  it('reads in words in the header and in seconds beside a run', () => {
    expect(ago('2026-09-18T13:41:00.000Z', now)).toBe('4 minutes ago');
    expect(ago('2026-09-18T13:44:52.000Z', now)).toBe('8 seconds ago');
    expect(elapsed('2026-09-18T13:44:52.000Z', now)).toBe('8s');
    expect(elapsed('2026-09-18T13:43:40.000Z', now)).toBe('1m 20s');
  });
});

describe('costLabel', () => {
  it('keeps three decimals, so a real run is not printed as nothing', () => {
    expect(costLabel(4000)).toBe('$0.004');
    expect(costLabel(0)).toBe('$0.000');
  });
});

describe('initials', () => {
  it('takes the first and last letter, and copes with one name', () => {
    expect(initials('Sidhu Patel')).toBe('SP');
    expect(initials('Sidhu')).toBe('S');
    expect(initials(null)).toBe('?');
  });
});
