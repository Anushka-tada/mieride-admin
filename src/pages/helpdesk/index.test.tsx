import { cleanup, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { createRoutes } from '@/app/routes';
import { mockSessionFor } from '@/mocks/auth.handlers';
import { renderRoutes } from '@/testing/test-utils';

/**
 * The Helpdesk, driven the way an agent would, against the mock API.
 *
 * It renders the WHOLE route tree rather than the page alone, because three of the things worth
 * testing are route behaviour: the redirect off `/helpdesk`, the tab in the path, and the one
 * segment that means a tab in one case and a conversation in another.
 */
const INBOX = '/helpdesk/conversations/inbox';

function renderHelpdesk(url: string) {
  return renderRoutes(createRoutes(), {
    initialEntry: url,
    session: mockSessionFor('admin@mieride.test'),
  });
}

describe('Helpdesk → Conversations', () => {
  it('sends /helpdesk to the Inbox', async () => {
    const { router } = renderHelpdesk('/helpdesk');
    await waitFor(() => expect(router.state.location.pathname).toBe(INBOX));
  });

  it('shows the five tiles and the queue, oldest first', async () => {
    renderHelpdesk(INBOX);

    // "Needs a person" is both a tile label and the filter's selected value — deliberately: the
    // design says the two must be the same number. So the other four tiles are the assertion.
    expect(await screen.findByText('Deflected today')).toBeInTheDocument();
    expect(screen.getByText('Unassigned')).toBeInTheDocument();
    expect(screen.getByText('Breaching in 15m')).toBeInTheDocument();
    expect(screen.getByText('ELAYA handling now')).toBeInTheDocument();

    const table = await screen.findByRole('table');
    const rows = within(table).getAllByRole('row').slice(1);
    expect(rows.length).toBeGreaterThan(0);
    // Oldest activity first, always: the top row is what has waited longest — 1h 30m here — and
    // an agent working downwards is working the right case without having chosen a sort.
    expect(rows[0]).toHaveTextContent('Cannot see my receipt');
    const subjects = rows.map((row) => row.textContent ?? '');
    expect(subjects.findIndex((t) => t.includes('Driver never arrived'))).toBeLessThan(
      subjects.findIndex((t) => t.includes('Insurance document rejected')),
    );
  });

  it('hides the rows ELAYA is answering, and shows them once the filter is cleared', async () => {
    renderHelpdesk(INBOX);
    const table = await screen.findByRole('table');
    expect(within(table).queryByText('Where is my driver')).not.toBeInTheDocument();

    // The query string IS the state, so `?handled=all` is the cleared filter — the same thing the
    // control writes, and a queue that can be sent as a link.
    cleanup();
    renderHelpdesk(`${INBOX}?handled=all`);
    expect(await screen.findByText('Where is my driver')).toBeInTheDocument();
  });

  it('reads every filter out of the query string', async () => {
    renderHelpdesk(`${INBOX}?sla=breached`);

    const table = await screen.findByRole('table');
    const rows = within(table).getAllByRole('row').slice(1);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toHaveTextContent('Driver never arrived');
  });

  it('offers Claim on an unassigned row and Open on my own', async () => {
    renderHelpdesk(INBOX);

    const table = await screen.findByRole('table');
    const unassigned = within(table).getByText('Driver never arrived').closest('tr')!;
    expect(within(unassigned as HTMLElement).getByRole('button')).toHaveTextContent('Claim');

    const mine = within(table).getByText('Longer route than quoted').closest('tr')!;
    expect(within(mine as HTMLElement).getByRole('button')).toHaveTextContent('Open');
  });

  it('never offers Claim on a row ELAYA is mid-sentence on', async () => {
    renderHelpdesk(`${INBOX}?handled=all`);

    const live = (await screen.findByText('Where is my driver')).closest('tr')!;
    expect(within(live as HTMLElement).getByRole('button')).toHaveTextContent('Watch');
    // And it reads ELAYA, not an em dash that would invite a claim.
    expect(live).toHaveTextContent('ELAYA');
  });

  it('drops the SLA filter on Resolved and shows the resolution in its place', async () => {
    const { user } = renderHelpdesk(INBOX);

    await user.click(await screen.findByRole('tab', { name: 'Resolved' }));

    expect(await screen.findByRole('columnheader', { name: 'Resolution' })).toBeInTheDocument();
    expect(screen.queryByLabelText('SLA')).not.toBeInTheDocument();
    expect(screen.queryByRole('columnheader', { name: 'Waiting' })).not.toBeInTheDocument();
    // The Reason column shows what was DONE, which is the only thing anybody opens this tab for.
    const resolved = await screen.findByText('Wrong pickup point');
    expect(resolved.closest('tr')).toHaveTextContent('Refunded');
  });

  it('says so when a filter matches nothing, with the count that explains it', async () => {
    const { user } = renderHelpdesk(INBOX);

    await screen.findByRole('table');
    await user.type(screen.getByLabelText('Search conversations'), 'nothing matches this');

    expect(await screen.findByText('No conversations match these filters')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Clear filters' })).toBeInTheDocument();
  });
});

describe('Helpdesk → one conversation', () => {
  it('reads the reference out of the same path segment the tabs use', async () => {
    renderHelpdesk('/helpdesk/conversations/SR-010428');

    const heading = await screen.findByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('SR-010428');
    expect(heading).toHaveTextContent('Longer route than quoted');
    // The whole name, not the list's initial, and the header says who opened it.
    expect(screen.getByText(/Sidhu Patel.+rider.+opened by ELAYA/)).toBeInTheDocument();
  });

  it('shows the transcript with ELAYA, the agent and the internal note', async () => {
    renderHelpdesk('/helpdesk/conversations/SR-010428');

    expect(await screen.findByText(/the driver took a longer route/)).toBeInTheDocument();
    expect(screen.getByText(/I can see the trip was 31.4 km/)).toBeInTheDocument();
    expect(screen.getByText('Internal note')).toBeInTheDocument();
    expect(screen.getByText(/Driver took the 410/)).toBeInTheDocument();
  });

  it('keeps the tool trace closed, and opens it on demand', async () => {
    const { user } = renderHelpdesk('/helpdesk/conversations/SR-010428');

    const trigger = await screen.findByRole('button', { name: /Tools called/ });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(trigger);
    expect(await screen.findByText('getBooking(10428)')).toBeInTheDocument();
    expect(screen.getByText('BID-00001, quoted 24.0 km, $45.00 paid')).toBeInTheDocument();
  });

  it('states the policy on the booking card without judging it', async () => {
    renderHelpdesk('/helpdesk/conversations/SR-010428');

    expect(await screen.findByText('Over the 15% Assured limit')).toBeInTheDocument();
    expect(screen.getByText('Brampton → Bolton')).toBeInTheDocument();
  });

  it('sends a reply and shows it in the thread', async () => {
    const { user } = renderHelpdesk('/helpdesk/conversations/SR-010428');

    const box = await screen.findByLabelText('Reply');
    await user.type(box, 'Refund is on its way.');
    await user.click(screen.getByRole('button', { name: 'Send' }));

    expect(await screen.findByText('Refund is on its way.')).toBeInTheDocument();
  });

  it('turns the composer into a note, and changes Send with it', async () => {
    const { user } = renderHelpdesk('/helpdesk/conversations/SR-010428');

    await screen.findByLabelText('Reply');
    await user.click(screen.getByRole('button', { name: 'Note' }));

    expect(await screen.findByLabelText('Internal note')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Internal note — the rider will not see this')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save note' })).toBeInTheDocument();
  });

  it('replaces the composer while ELAYA is answering', async () => {
    renderHelpdesk('/helpdesk/conversations/SR-010441');

    expect(await screen.findByText('Taking over stops the reply in progress.')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Take over' }).length).toBeGreaterThan(0);
    expect(screen.queryByLabelText('Reply')).not.toBeInTheDocument();
  });

  it('closes the composer on a resolved case and offers Reopen', async () => {
    renderHelpdesk('/helpdesk/conversations/SR-010402');

    expect(await screen.findByText('This case is closed.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Reopen' })).toBeInTheDocument();
  });

  it('asks for the amount and the reference only when the outcome is Refunded', async () => {
    const { user } = renderHelpdesk('/helpdesk/conversations/SR-010428');

    await user.click(await screen.findByRole('button', { name: 'Resolve' }));
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText('Amount')).toBeInTheDocument();

    await user.click(within(dialog).getByRole('radio', { name: /No action needed/ }));
    expect(within(dialog).queryByText('Amount')).not.toBeInTheDocument();
  });
});

describe('Helpdesk → Settings', () => {
  it('sends /helpdesk/settings to Categories & routing', async () => {
    const { router } = renderHelpdesk('/helpdesk/settings');
    await waitFor(() => expect(router.state.location.pathname).toBe('/helpdesk/settings/categories'));
  });

  it('shows the routing table with the gate as the product word', async () => {
    renderHelpdesk('/helpdesk/settings/categories');

    // The table renders its skeleton first, so wait for a real row before reading one. The name
    // appears twice on that row — once as the category, once as its quick-reply group.
    await screen.findAllByText('Refunds & charges');
    const table = screen.getByRole('table');
    const safety = within(table).getAllByText('Safety')[0]!.closest('tr')!;
    // The screen says Off; the column says `never`.
    expect(within(safety as HTMLElement).getByText('Off')).toBeInTheDocument();
    expect(within(table).getAllByText('Classify only').length).toBeGreaterThan(0);
  });

  it('asks for a written reason before letting ELAYA answer a category that was off', async () => {
    const { user } = renderHelpdesk('/helpdesk/settings/categories');

    await screen.findAllByText('Refunds & charges');
    const table = screen.getByRole('table');
    const safety = within(table).getAllByText('Safety')[0]!.closest('tr')!;
    await user.click(within(safety as HTMLElement).getByRole('button', { name: 'Edit' }));

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).queryByText('Why')).not.toBeInTheDocument();

    await user.click(within(dialog).getByRole('radio', { name: /^On/ }));
    expect(await within(dialog).findByText('Why')).toBeInTheDocument();
    expect(within(dialog).getByText('Open cases keep their current team and target.')).toBeInTheDocument();
  });

  it('lists teams with the open queue, and opens the member sheet from Manage', async () => {
    const { user } = renderHelpdesk('/helpdesk/settings/teams');

    await screen.findByText('Driver ops');
    const table = screen.getByRole('table');
    const refunds = within(table).getAllByText('Refunds')[0]!.closest('tr')!;
    await user.click(within(refunds as HTMLElement).getByRole('button', { name: 'Manage' }));

    const sheet = await screen.findByRole('dialog');
    expect(within(sheet).getByText(/open now/)).toBeInTheDocument();
    expect(within(sheet).getByLabelText('Add an admin')).toBeInTheDocument();
    expect(within(sheet).getByText('Categories routed here')).toBeInTheDocument();
    // There is no Save: add and remove are the writes.
    expect(within(sheet).queryByRole('button', { name: 'Save' })).not.toBeInTheDocument();
  });

  it('refuses to delete a team a category still routes to, and names it', async () => {
    const { user } = renderHelpdesk('/helpdesk/settings/teams');

    await screen.findByText('Driver ops');
    const table = screen.getByRole('table');
    const refunds = within(table).getAllByText('Refunds')[0]!.closest('tr')!;
    await user.click(within(refunds as HTMLElement).getByRole('button', { name: 'Manage' }));
    await user.click(await screen.findByRole('button', { name: 'Delete team' }));

    expect(await screen.findByText(/Move 1 category first/)).toBeInTheDocument();
    expect(screen.getByText(/Refunds & charges routes to this team/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open Categories' })).toBeInTheDocument();
  });

  it('prints the four SLA rules read-only', async () => {
    renderHelpdesk('/helpdesk/settings/sla');

    expect(await screen.findByText('It starts at escalation, not at the first message')).toBeInTheDocument();
    expect(screen.getByText('Safety ignores the category target')).toBeInTheDocument();
  });
});

describe('Helpdesk → Quick replies', () => {
  it('shows the categories beside the replies', async () => {
    renderHelpdesk('/helpdesk/quick-replies');

    expect(await screen.findByText(/Thanks — I can see the route ran long/)).toBeInTheDocument();
    // The left pane is a filter, not a tree: every category, with its count.
    expect(screen.getAllByText('Refunds & charges').length).toBeGreaterThan(0);
    expect(screen.getByText('All categories')).toBeInTheDocument();
  });

  it('filters the replies to one category', async () => {
    const { user } = renderHelpdesk('/helpdesk/quick-replies');

    await screen.findByText(/Thanks — I can see the route ran long/);
    await user.click(screen.getByRole('button', { name: 'Safety' }));

    expect(await screen.findByText(/passed this to our safety team/)).toBeInTheDocument();
    expect(screen.queryByText(/Thanks — I can see the route ran long/)).not.toBeInTheDocument();
  });

  it('counts the characters against the 600 the editor allows', async () => {
    const { user } = renderHelpdesk('/helpdesk/quick-replies');

    await user.click(await screen.findByRole('button', { name: 'New quick reply' }));
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText('0 / 600')).toBeInTheDocument();

    await user.type(within(dialog).getByRole('textbox'), 'Hello');
    expect(within(dialog).getByText('5 / 600')).toBeInTheDocument();
  });
});
