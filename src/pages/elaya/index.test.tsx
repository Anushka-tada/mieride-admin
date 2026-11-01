import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { createRoutes } from '@/app/routes';
import { mockSessionFor } from '@/mocks/auth.handlers';
import { renderRoutes } from '@/testing/test-utils';

/**
 * The ELAYA console, on the mock API, driven the way a desk lead would.
 *
 * The things worth a test are the ones that cost money if they are wrong: a cost figure that does
 * not say what it means, an outcome column that calls everything a failure, and a switch that
 * reports a state the server did not confirm.
 *
 * EVERY WAIT IS ON DATA, NEVER ON A HEADING. The headings are static and render before the reads
 * land, so awaiting one proves nothing about what arrived.
 */

function renderAt(url: string) {
  return renderRoutes(createRoutes(), {
    initialEntry: url,
    session: mockSessionFor('admin@mieride.test'),
  });
}

describe('the ELAYA console', () => {
  it('shows what the agent has cost, in all three windows', async () => {
    renderAt('/elaya/usage');

    expect(await screen.findByText('Last 30 days')).toBeInTheDocument();
    expect(screen.getByText('Today')).toBeInTheDocument();
    expect(screen.getByText('Last 7 days')).toBeInTheDocument();
    // Four decimals, because a support turn costs a fraction of a cent and "$0.00" on every row
    // is a screen that cannot tell a free day from a quiet one.
    expect(screen.getAllByText(/^\$\d+\.\d{4}$/).length).toBeGreaterThan(0);
  });

  it('names every outcome a run can have, not just the failures', async () => {
    renderAt('/elaya/usage');

    // A failed run shows its code, which is the thing somebody acts on.
    expect(await screen.findByText('AI_PROVIDER_RATE_LIMIT')).toBeInTheDocument();
    expect(screen.getAllByText('Answered').length).toBeGreaterThan(0);
    expect(screen.getByText('Stopped by the person')).toBeInTheDocument();
    expect(screen.getByText('Budget spent')).toBeInTheDocument();
    expect(screen.getByText('Still running')).toBeInTheDocument();
  });

  it('switches the support agent on, and reads the state back from the server', async () => {
    const { user } = renderAt('/elaya/settings');

    const heading = await screen.findByRole('heading', { name: 'support' });
    const row = heading.closest('li');
    expect(row).not.toBeNull();

    const agent = within(row as HTMLElement);
    // The fixture is a deployment nobody has let a model speak on yet.
    expect(agent.getByText('Off')).toBeInTheDocument();
    expect(agent.getByRole('switch', { name: 'support' })).toHaveAttribute('data-state', 'unchecked');

    await user.click(agent.getByRole('switch', { name: 'support' }));

    expect(await agent.findByText('On')).toBeInTheDocument();
    expect(agent.getByRole('switch', { name: 'support' })).toHaveAttribute('data-state', 'checked');
  });

  it('says the agent reads only, and does not offer to change that', async () => {
    renderAt('/elaya/settings');

    expect(await screen.findByText('Reads only')).toBeInTheDocument();
    // The tool surface is code. There is no control for it, here or anywhere.
    expect(screen.queryByRole('button', { name: /tool/i })).not.toBeInTheDocument();
  });

  it('offers a role only the models that could actually hold it', async () => {
    const { user } = renderAt('/elaya/settings');

    // `classify` requires `json`. Sonnet has it and is enabled; Haiku has it and is NOT enabled;
    // Mistral is enabled but the provider no longer offers it. One of the three is on offer.
    expect(await screen.findByText('Classify')).toBeInTheDocument();
    const picker = screen.getByRole('combobox', { name: 'Model for Classify' });
    expect(picker).toHaveTextContent('Choose a model');

    await user.click(picker);

    const options = await screen.findAllByRole('option');
    expect(options.map((option) => option.textContent)).toEqual(['Claude Sonnet 5.5']);
  });

  it('keeps a model the provider has dropped, and marks it', async () => {
    renderAt('/elaya/settings');

    expect(await screen.findByText('Mistral Small 3')).toBeInTheDocument();
    expect(screen.getByText('No longer offered')).toBeInTheDocument();
  });
});
