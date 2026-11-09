/**
 * The Driver Settings read and save, against the keys the API actually uses.
 *
 * These rows are keyed by RIDE PREFERENCE (`driver_ride_preferences`) — `preference_id` and
 * `preference`. An earlier shape called them `ride_id` and `ride`, and reading the old names off
 * the new body is silent: `rideGroup` becomes `undefined`, which renders as an empty cell, and
 * `id` becomes the string "undefined", which breaks the level-rate join and the row keys. Nothing
 * throws and the table still draws, so only a test pins it.
 */
import { http as mock, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';

import { DRIVER_SETTINGS_FIXTURE } from '@/mocks/fixtures/driver-settings';
import { server } from '@/mocks/server';
import { apiUrl } from '@/mocks/utils';

import { fetchDriverSettings, updateDriverSettings } from './driver-settings.api';

/**
 * A response in the API's own shape. The first pay rule is a verbatim staging row.
 *
 * The ids are deliberately NOT 1, 2: `preference_id` 4 sits in the second row, so a join that
 * leans on array order instead of the id would pass with the wrong rates and be caught here.
 */
const BODY = {
  data: {
    pay_rules: [
      {
        preference_id: 1,
        preference: 'Shared Ride - Instant',
        pay_rule: 'fare_percentage',
        rate: '0.00',
        minimum_pay: '0.00',
      },
      {
        preference_id: 4,
        preference: 'Personal · 6-Seater',
        pay_rule: 'per_kilometre',
        rate: '1.80',
        minimum_pay: '20.00',
      },
    ],
    payout: {
      payout_cycle: 'weekly',
      payout_day: 'monday',
      quick_withdraw_enabled: true,
      minimum_withdraw: '25.00',
      maximum_withdraw: '500.00',
      withdrawal_fee_percent: '2.50',
      requests_per_day: 2,
    },
    assignment: {
      instant_method: 'direct_offer',
      scheduled_method: 'ride_board',
      reconfirmation_minutes: 30,
      confirmation_limit_minutes: 5,
      offer_response_seconds: 60,
      availability_required: true,
      board_availability_required: false,
      auto_reassign: true,
      reassignment_attempts: 3,
      after_failed_attempts: 'post_to_ride_board',
      retry_delay_seconds: 10,
      keep_on_board_minutes: 120,
      auto_repost: true,
      repost_attempts: 2,
      after_board_expiry: 'move_to_manual',
      repost_interval_minutes: 30,
      notify_driver_route_changes: true,
    },
    levels: [
      { id: 1, name: 'Silver', position: 1 },
      { id: 2, name: 'Gold', position: 2 },
      { id: 3, name: 'Platinum', position: 3 },
      { id: 4, name: 'Diamond', position: 4 },
    ],
    level_rates: [
      { preference_id: 1, driver_level_id: 1, channel: 'instant', rate: '70.00' },
      { preference_id: 1, driver_level_id: 2, channel: 'instant', rate: '72.50' },
      { preference_id: 4, driver_level_id: 4, channel: 'board', rate: '95.00' },
    ],
  },
};

function serveRead(): void {
  server.use(mock.get(apiUrl('/admin/driver-settings'), () => HttpResponse.json(BODY)));
}

describe('fetchDriverSettings', () => {
  it('names every pay rule from `preference`', async () => {
    serveRead();

    const settings = await fetchDriverSettings();

    expect(settings.payRules.map((r) => r.rideGroup)).toEqual([
      'Shared Ride - Instant',
      'Personal · 6-Seater',
    ]);
  });

  it('identifies a pay rule by its `preference_id`', async () => {
    serveRead();

    const settings = await fetchDriverSettings();

    // The row key and the level-rate join both read this, so "undefined" breaks the grids too.
    expect(settings.payRules.map((r) => r.id)).toEqual(['1', '4']);
    expect(settings.payRules[0]).toMatchObject({ payRule: 'fare_percentage', minimumPay: 0 });
    expect(settings.payRules[1]).toMatchObject({ payRule: 'per_kilometre', minimumPay: 20 });
  });

  it('joins the rate grids on `preference_id`, by id and not by position', async () => {
    serveRead();

    const settings = await fetchDriverSettings();

    // Preference 1 has instant rates for Silver and Gold only; the untouched cells read 0.
    expect(settings.instantRates[0]).toEqual({
      id: '1',
      rideGroup: 'Shared Ride - Instant',
      silver: 70,
      gold: 72.5,
      platinum: 0,
      diamond: 0,
    });
    // Preference 4's only rate is on the board channel, so its instant row stays empty.
    expect(settings.instantRates[1]).toMatchObject({ id: '4', silver: 0, diamond: 0 });
    expect(settings.rideBoardRates[1]).toMatchObject({
      id: '4',
      rideGroup: 'Personal · 6-Seater',
      diamond: 95,
    });
  });
});

describe('updateDriverSettings', () => {
  it('sends `preference_id` on pay rules and level rates, as the API requires', async () => {
    serveRead();
    const settings = await fetchDriverSettings();

    let body: Record<string, unknown> = {};
    server.use(
      mock.patch(apiUrl('/admin/driver-settings'), async ({ request }) => {
        body = (await request.json()) as Record<string, unknown>;
        return HttpResponse.json(BODY);
      }),
    );

    await updateDriverSettings(settings);

    expect(body.pay_rules).toEqual([
      { preference_id: 1, pay_rule: 'fare_percentage', rate: '0.00', minimum_pay: '0.00' },
      { preference_id: 4, pay_rule: 'per_kilometre', rate: '1.80', minimum_pay: '20.00' },
    ]);
    // A save keyed by the old name would be rejected by the API's own validation, not silently —
    // but it would also address the wrong preference if both keys were ever accepted.
    expect(body.level_rates).toContainEqual({
      preference_id: 4,
      driver_level_id: 4,
      channel: 'board',
      rate: '95.00',
    });
    for (const row of body.level_rates as Record<string, unknown>[]) {
      expect(row).not.toHaveProperty('ride_id');
    }
  });
});
