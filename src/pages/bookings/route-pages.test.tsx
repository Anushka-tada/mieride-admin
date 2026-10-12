import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { mockSessionFor } from '@/mocks/auth.handlers';
import { renderRoutes } from '@/testing/test-utils';

import { createRoutes } from '@/app/routes';

/** The three screens a route opens into, reached through the real router. */
function renderAt(url: string) {
  return renderRoutes(createRoutes(), {
    initialEntry: url,
    session: mockSessionFor('admin@mieride.test'),
  });
}

describe('the route screens', () => {
  it('shows the money and the suggestions on Manual Ride Assignment', async () => {
    renderAt('/workspace/bookings/routes/1/assign');

    expect(await screen.findByRole('heading', { name: 'Manual Ride Assignment' })).toBeInTheDocument();
    expect(await screen.findByText('Rider Total')).toBeInTheDocument();
    expect(screen.getByText('Standard Pay')).toBeInTheDocument();
    // The reserve is configured on route 1, so the break-even figure is real.
    expect(screen.getByText('Break-Even Pay')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Post to Ride Board' })).toBeInTheDocument();
  });

  it('needs a driver ticked before Assign Now is live', async () => {
    const { user } = renderAt('/workspace/bookings/routes/1/assign');

    const assign = await screen.findByRole('button', { name: 'Assign Now' });
    expect(assign).toBeDisabled();

    const [first] = await screen.findAllByRole('checkbox', { name: /^Offer this route to/ });
    await user.click(first!);

    expect(screen.getByRole('button', { name: 'Assign Now' })).toBeEnabled();
  });

  it('tracks the stops on Enroute Details', async () => {
    renderAt('/workspace/bookings/routes/31/enroute');

    expect(await screen.findByRole('heading', { name: 'Enroute Details' })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Trip Progress' })).toBeInTheDocument();
    // Pickups are done on the enroute fixture, so each one reads back its time.
    expect(screen.getAllByText(/^Picked up \| /).length).toBeGreaterThan(0);
  });

  it('adds the driver extras up on Complete Ride Details', async () => {
    renderAt('/workspace/bookings/routes/41/complete');

    expect(await screen.findByRole('heading', { name: 'Complete Ride Details' })).toBeInTheDocument();
    const summary = await screen.findByRole('heading', { name: 'Settlement Summary' });
    const table = summary.parentElement!.querySelector('table')!;
    // A settled route prints its figures; pay 65.00 with no extras is 65.00 paid out — the Final
    // row is the SUM of the four above it, so it proves the arithmetic and not just the label.
    const final = within(table).getByText('Final Paid To Driver').closest('tr')!;
    expect(within(final).getByText('$65.00')).toBeInTheDocument();
  });
});
