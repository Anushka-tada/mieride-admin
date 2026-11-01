import { screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { mockSessionFor } from '@/mocks/auth.handlers';
import { renderRoutes } from '@/testing/test-utils';

import { createRoutes } from './routes';

/** The whole app — guards, layouts, pages — on the mock API, driven the way an admin would. */

const BOOKINGS = '/workspace/bookings/current-group';

function renderApp(url: string, { signedIn = true } = {}) {
  return renderRoutes(createRoutes(), {
    initialEntry: url,
    session: signedIn ? mockSessionFor('admin@mieride.test') : undefined,
  });
}

describe('the app', () => {
  it('sends a signed-out visitor to sign in, then back to where they were going', async () => {
    const { user, router } = renderApp(BOOKINGS, { signedIn: false });

    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    await user.type(screen.getByLabelText('Email'), 'admin@mieride.test');
    await user.type(screen.getByLabelText('Password'), 'password123');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    await waitFor(() => expect(router.state.location.pathname).toBe(BOOKINGS));
    expect(await screen.findByText(/^Good (Morning|Afternoon|Evening), John Doe$/)).toBeInTheDocument();
    expect(await screen.findByRole('navigation', { name: 'Pagination' })).toHaveTextContent('1 of 2');
  });

  it('shows an API refusal on the sign-in form', async () => {
    const { user } = renderApp('/login', { signedIn: false });

    await user.type(await screen.findByLabelText('Email'), 'admin@mieride.test');
    await user.type(screen.getByLabelText('Password'), 'wrong-password');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Incorrect password');
  });

  it('shows the main menu, with the current section and its sub menu', async () => {
    renderApp(BOOKINGS);

    const mainMenu = await screen.findByRole('navigation', { name: 'Main menu' });
    expect(
      within(mainMenu)
        .getAllByRole('link')
        .map((link) => link.textContent),
    ).toEqual([
      'Dashboard',
      'Workspace',
      'Helpdesk',
      'Payments',
      'Directory',
      'Outreach',
      'Growth',
      'Operation',
      'ELAYA',
      'Administration',
    ]);
    expect(within(mainMenu).getByRole('link', { name: 'Workspace' })).toHaveAttribute('aria-current', 'true');

    const subMenu = screen.getByRole('navigation', { name: 'Workspace menu' });
    expect(
      within(subMenu)
        .getAllByRole('link')
        .map((link) => link.textContent),
    ).toEqual(['Bookings', 'Driver Availability', 'Out of Area']);
  });

  // Helpdesk used to be the example here. It is built now, so Directory is the unbuilt one.
  it('opens "coming soon" for a section that is not built yet', async () => {
    const { user } = renderApp(BOOKINGS);

    await user.click(
      within(await screen.findByRole('navigation', { name: 'Main menu' })).getByRole('link', {
        name: 'Directory',
      }),
    );

    expect(await screen.findByRole('heading', { name: 'Directory' })).toBeInTheDocument();
    expect(screen.getByText(/coming soon/i)).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Directory menu' })).toBeInTheDocument();
  });

  it('opens the Helpdesk with its three sub-menu rows', async () => {
    const { user, router } = renderApp(BOOKINGS);

    await user.click(
      within(await screen.findByRole('navigation', { name: 'Main menu' })).getByRole('link', {
        name: 'Helpdesk',
      }),
    );

    await waitFor(() => expect(router.state.location.pathname).toBe('/helpdesk/conversations/inbox'));
    // Awaited, not read: the location changes before the lazily loaded page has arrived.
    const subMenu = await screen.findByRole('navigation', { name: 'Helpdesk menu' });
    expect(
      within(subMenu)
        .getAllByRole('link')
        .map((link) => link.textContent),
    ).toEqual(['Conversations', 'Quick replies', 'Settings']);
  });

  it("opens a booking's three panes from the queue", async () => {
    const { user } = renderApp(BOOKINGS);

    const table = await screen.findByRole('table');
    const [firstView] = within(table).getAllByRole('button', { name: 'View' });
    await user.click(firstView!);

    const dialog = await screen.findByRole('dialog');
    // The three panes arrive together: one call fills the ride, the rider and their history.
    expect(await within(dialog).findByText('Current Ride Details')).toBeInTheDocument();
    expect(within(dialog).getByText('Profile')).toBeInTheDocument();
    expect(within(dialog).getByText('Ride History')).toBeInTheDocument();
  });

  it('signs out from the account menu', async () => {
    const { user } = renderApp(BOOKINGS);

    await user.click(await screen.findByRole('button', { name: 'Account menu' }));
    await user.click(await screen.findByRole('menuitem', { name: 'Sign out' }));

    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('shows "Page not found" for an unknown address', async () => {
    renderApp('/no/such/page');

    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});
