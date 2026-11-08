import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';

import { TooltipProvider } from '@/components/common/ui/tooltip';
import { createQueryClient } from '@/config/query-client';
import type { CorridorFormData } from '@/types/service-areas.types';

import { CorridorPreview } from './corridor-preview';

/**
 * The preview is a controlled component, so the test owns the state the way the dialog does —
 * which is the only way to prove a click reaches `routeTimings` rather than just flipping a
 * button's own appearance.
 */
function renderPreview(cities: string[]) {
  const seen: CorridorFormData[] = [];

  function Harness() {
    const [data, setData] = useState<CorridorFormData>({
      name: 'Toronto Line',
      pricing_model_id: null,
      ride_frequency_minutes: 30,
      direction: 'two_way',
      cities: cities.map((name) => ({ id: null, name })),
      status: 'active',
      maintenance_until: '',
      routeTimings: {},
    });
    seen.push(data);
    return (
      <CorridorPreview
        data={data}
        onChange={(patchOrUpdater) =>
          setData((prev) => ({
            ...prev,
            ...(typeof patchOrUpdater === 'function' ? patchOrUpdater(prev) : patchOrUpdater),
          }))
        }
      />
    );
  }

  const user = userEvent.setup();
  render(
    <QueryClientProvider client={createQueryClient()}>
      <TooltipProvider>
        <Harness />
      </TooltipProvider>
    </QueryClientProvider>,
  );
  return { user, latest: () => seen[seen.length - 1]! };
}

/** The star for one route row, found by the label a screen reader reads. */
const starFor = (from: string, to: string) =>
  screen.getByRole('button', { name: `Prefer this corridor for ${from} to ${to}` });

describe('the corridor route preview', () => {
  it('gives every route row a Preferred star, off to begin with', () => {
    renderPreview(['Toronto', 'Barrie', 'Orillia']);

    expect(screen.getByText('Preferred')).toBeInTheDocument();
    // Three cities is three pairs, so three stars.
    expect(screen.getAllByRole('button', { name: /^Prefer this corridor for/ })).toHaveLength(3);
    expect(starFor('Toronto', 'Barrie')).toHaveAttribute('aria-pressed', 'false');
    expect(starFor('Toronto', 'Barrie')).toHaveAttribute('data-state', 'off');
  });

  it('turns is_preferred on for THAT row and no other', async () => {
    const { user, latest } = renderPreview(['Toronto', 'Barrie', 'Orillia']);

    await user.click(starFor('Toronto', 'Barrie'));

    // The state, which is what the save reads — not just the button's appearance.
    expect(latest().routeTimings?.['Toronto-Barrie']?.is_preferred).toBe(true);
    expect(latest().routeTimings?.['Toronto-Orillia']?.is_preferred).toBeUndefined();
    expect(starFor('Toronto', 'Barrie')).toHaveAttribute('aria-pressed', 'true');
    // `data-state=on` is what fills the icon, through `group-data-[state=on]:fill-current`.
    expect(starFor('Toronto', 'Barrie')).toHaveAttribute('data-state', 'on');
    expect(starFor('Toronto', 'Orillia')).toHaveAttribute('data-state', 'off');
  });

  it('clicking a lit star again clears it, so a misclick is undoable', async () => {
    const { user, latest } = renderPreview(['Toronto', 'Barrie']);

    await user.click(starFor('Toronto', 'Barrie'));
    expect(latest().routeTimings?.['Toronto-Barrie']?.is_preferred).toBe(true);

    await user.click(starFor('Toronto', 'Barrie'));
    expect(latest().routeTimings?.['Toronto-Barrie']?.is_preferred).toBe(false);
    expect(starFor('Toronto', 'Barrie')).toHaveAttribute('data-state', 'off');
  });

  it('leaves the timing checkboxes on that row alone', async () => {
    const { user, latest } = renderPreview(['Toronto', 'Barrie']);

    await user.click(starFor('Toronto', 'Barrie'));

    const timings = latest().routeTimings?.['Toronto-Barrie'];
    // The row's defaults survive the star, which is what the shared DEFAULT_ROUTE_TIMINGS is for:
    // seeding the row from a partial object used to drop whatever the desk had already ticked.
    expect(timings).toMatchObject({
      outbound_pickup_at: false,
      outbound_dropoff_by: true,
      return_pickup_at: false,
      return_dropoff_by: true,
      is_preferred: true,
    });
  });

  it('keeps a ticked timing when the star is pressed afterwards', async () => {
    const { user, latest } = renderPreview(['Toronto', 'Barrie']);

    // One pair means four checkboxes, in order: outbound pickup, outbound drop-off, then the
    // return pair. The first is the one this row's Outbound column shows.
    const [outboundPickup] = screen.getAllByRole('checkbox', { name: 'Pickup at' });
    await user.click(outboundPickup!);
    await user.click(starFor('Toronto', 'Barrie'));

    expect(latest().routeTimings?.['Toronto-Barrie']).toMatchObject({
      outbound_pickup_at: true,
      is_preferred: true,
    });
  });
});
