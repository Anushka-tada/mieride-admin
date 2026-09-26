import { screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { paths } from '@/config/paths';
import { mockSessionFor } from '@/mocks/auth.handlers';
import { renderRoutes } from '@/testing/test-utils';

import { BookingsPage } from '.';

/** The Bookings page against the mock API, which answers like the real endpoints. */

function renderBookings({ email = 'admin@mieride.test', url = '/workspace/bookings/current-group' } = {}) {
  return renderRoutes([{ path: paths.bookingsTab, Component: BookingsPage }], {
    initialEntry: url,
    session: mockSessionFor(email),
  });
}

const pagination = () => screen.getByRole('navigation', { name: 'Pagination' });
const groupCount = () => screen.getByRole('table').querySelectorAll('tbody').length;

describe('BookingsPage', () => {
  it('shows every tab, with Current Group selected', async () => {
    renderBookings();

    const tabs = await screen.findByRole('tablist', { name: 'Booking status' });
    expect(
      within(tabs)
        .getAllByRole('tab')
        .map((tab) => tab.textContent),
    ).toEqual([
      'Upcoming Group',
      'Current Group',
      'Assigned',
      'Accepted',
      'Manual',
      'Missed',
      'Enroute',
      'Hold',
      'Completed',
      'Cancelled',
    ]);
    expect(within(tabs).getByRole('tab', { name: 'Current Group' })).toHaveAttribute('aria-selected', 'true');
  });

  it('lists the current groups page by page', async () => {
    const { user, router } = renderBookings();

    expect(await screen.findByRole('navigation', { name: 'Pagination' })).toHaveTextContent('1 of 5');
    expect(groupCount()).toBe(10);

    await user.click(screen.getByRole('button', { name: 'Next page' }));

    await waitFor(() => expect(pagination()).toHaveTextContent('2 of 5'));
    expect(router.state.location.search).toBe('?page=2');
  });

  it('searches the groups on the page', async () => {
    const { user } = renderBookings();
    await screen.findByRole('table');
    const [bookingId] = screen.getAllByText(/^BID\d{5}$/);

    await user.type(
      screen.getByRole('searchbox', { name: 'Search the groups on this page' }),
      bookingId!.textContent!,
    );

    expect(groupCount()).toBe(1);
    expect(within(screen.getByRole('table')).getByText(bookingId!.textContent!)).toBeInTheDocument();
  });

  it('filters by user region', async () => {
    const { user, router } = renderBookings();
    await screen.findByRole('table');

    await user.click(screen.getByRole('combobox', { name: 'User region' }));
    await user.click(await screen.findByRole('option', { name: 'Thunder Bay' }));

    await waitFor(() => expect(router.state.location.search).toBe('?region=thunder_bay'));
    const table = screen.queryByRole('table');
    if (table) {
      for (const group of table.querySelectorAll('tbody')) expect(group.textContent).toContain('Thunder Bay');
    } else {
      expect(screen.getByText('Nothing on this page matches')).toBeInTheDocument();
    }
  });

  it('filters by pickup date', async () => {
    const { user, router } = renderBookings();
    await screen.findByRole('table');

    await user.click(screen.getByRole('button', { name: 'Filters' }));
    const dates = within(await screen.findByRole('radiogroup', { name: 'Pickup date' }));
    const [, firstDate] = await dates.findAllByRole('radio');
    await user.click(firstDate!);

    await waitFor(() => expect(router.state.location.search).toMatch(/^\?date=\d{4}-\d{2}-\d{2}$/));
    await waitFor(() => expect(pagination()).toHaveTextContent('1 of 3'));
    expect(screen.getByRole('button', { name: 'Filters (1 active)' })).toBeInTheDocument();
  });

  it('shows "coming soon" for the other tabs', async () => {
    const { user, router } = renderBookings();

    await user.click(await screen.findByRole('tab', { name: 'Assigned' }));

    await waitFor(() => expect(router.state.location.pathname).toBe('/workspace/bookings/assigned'));
    expect(await screen.findByRole('heading', { level: 2, name: 'Assigned' })).toBeInTheDocument();
  });

  it('shows an admin only the tabs they may view', async () => {
    renderBookings({ email: 'ops@mieride.test' });

    const tabs = await screen.findByRole('tablist', { name: 'Booking status' });
    expect(
      within(tabs)
        .getAllByRole('tab')
        .map((tab) => tab.textContent),
    ).toEqual(['Upcoming Group', 'Current Group', 'Hold']);
  });

  it('shows "Page not found" for an unknown tab', async () => {
    renderBookings({ url: '/workspace/bookings/nonsense' });

    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});
