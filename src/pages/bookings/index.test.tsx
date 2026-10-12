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
const bodyRows = () => screen.getByRole('table').querySelectorAll('tbody > tr');

describe('BookingsPage', () => {
  it('shows every tab, with Current Group selected', async () => {
    renderBookings();

    const tabs = await screen.findByRole('tablist', { name: 'Booking status' });
    expect(
      within(tabs)
        .getAllByRole('tab')
        .map((tab) => tab.textContent),
    ).toEqual([
      'AI Console',
      'Current Group',
      'Upcoming Group',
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

  it('lists the bookings waiting for a route, page by page', async () => {
    const { user, router } = renderBookings();

    await screen.findByRole('table');
    expect(bodyRows().length).toBeGreaterThan(0);
    expect(pagination()).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Next page' }));

    await waitFor(() => expect(router.state.location.search).toBe('?page=2'));
  });

  it('puts the search in the URL', async () => {
    const { user, router } = renderBookings();
    await screen.findByRole('table');

    await user.type(screen.getByRole('searchbox'), 'Bolton');

    await waitFor(() => expect(router.state.location.search).toBe('?q=Bolton'));
  });

  it('offers to build a route once bookings are ticked', async () => {
    const { user } = renderBookings();
    await screen.findByRole('table');

    const [first] = screen.getAllByRole('checkbox', { name: /^Select BID/ });
    await user.click(first!);

    expect(screen.getByRole('button', { name: 'Build Route' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add to Route' })).toBeInTheDocument();
  });

  it('lists the routes waiting for a driver on Manual', async () => {
    const { user, router } = renderBookings();

    await user.click(await screen.findByRole('tab', { name: 'Manual' }));

    await waitFor(() => expect(router.state.location.pathname).toBe('/workspace/bookings/manual'));
    await screen.findByRole('columnheader', { name: 'Total Route Time' });
    expect(screen.getAllByRole('button', { name: 'Assign Dr.' }).length).toBeGreaterThan(0);
  });

  it('expands a route to its stops', async () => {
    const { user } = renderBookings({ url: '/workspace/bookings/manual' });

    await screen.findByRole('columnheader', { name: 'Total Route Time' });
    const [expand] = screen.getAllByRole('button', { name: /^Expand GRP/ });
    await user.click(expand!);

    expect(await screen.findByText(/Pickup-1/)).toBeInTheDocument();
  });

  it('counts down the offer on Assigned', async () => {
    renderBookings({ url: '/workspace/bookings/assigned' });

    await screen.findByRole('columnheader', { name: 'Schedule' });
    expect(screen.getAllByText('Open for Claim').length).toBeGreaterThan(0);
    expect(screen.getAllByRole('button', { name: 'Withdraw' }).length).toBeGreaterThan(0);
  });

  it('shows the refund outcome on Cancelled', async () => {
    renderBookings({ url: '/workspace/bookings/cancelled' });

    await screen.findByRole('columnheader', { name: 'Status' });
    expect(screen.getAllByText('Fully Refunded').length).toBeGreaterThan(0);
    expect(screen.getAllByText('No Refund').length).toBeGreaterThan(0);
  });

  it('shows "coming soon" for a tab with no screen behind it', async () => {
    const { user, router } = renderBookings();

    await user.click(await screen.findByRole('tab', { name: 'Hold' }));

    await waitFor(() => expect(router.state.location.pathname).toBe('/workspace/bookings/hold'));
    expect(await screen.findByRole('heading', { level: 2, name: 'Hold' })).toBeInTheDocument();
  });

  it('shows an admin only the tabs they may view', async () => {
    renderBookings({ email: 'ops@mieride.test' });

    const tabs = await screen.findByRole('tablist', { name: 'Booking status' });
    expect(
      within(tabs)
        .getAllByRole('tab')
        .map((tab) => tab.textContent),
    ).toEqual(['Current Group', 'Upcoming Group', 'Hold']);
  });

  it('shows "Page not found" for an unknown tab', async () => {
    renderBookings({ url: '/workspace/bookings/nonsense' });

    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});
