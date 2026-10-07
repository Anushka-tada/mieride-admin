// src/mocks/fixtures/pricing-model.ts

const RIDES = [
  { id: 101, label: 'Mie Sharing Saver' },
  { id: 102, label: 'Mie Sharing Assured' },
  { id: 103, label: 'Mie Personal Saver 4-Seater' },
  { id: 104, label: 'Mie Express Saver 4-Seater' },
  { id: 105, label: 'Mie Personal Saver 6-Seater' },
  { id: 106, label: 'Mie Express Saver 6-Seater' },
  { id: 107, label: 'Mie Premium' },
];

function allRides(value: string | null): Record<string, string | null> {
  const out: Record<string, string | null> = {};
  for (const r of RIDES) out[String(r.id)] = value;
  return out;
}

export const PRICING_MODEL_FIXTURE = {
  rides: RIDES,
  by_ride_type: [
    { key: 'rate:1', values: allRides('0.60') },
    { key: 'rate:2', values: allRides('0.70') },
    { key: 'rate:3', values: allRides('0.80') },
    { key: 'min_fare', values: allRides('10.00') },
    { key: 'free_wait_minutes', values: allRides('3') },
    { key: 'waiting_charge_per_min', values: allRides('0.37') },
  ],
  shared_rules: [
    { key: 'min_passenger', values: { '101': '3', '102': '3' } },
    { key: 'max_passenger', values: { '101': '4', '102': '4' } },
    { key: 'route_hike_percent', values: { '101': '25', '102': '25' } },
  ],
};

export const INITIAL_PRICING_MODEL_VERSION = '1';