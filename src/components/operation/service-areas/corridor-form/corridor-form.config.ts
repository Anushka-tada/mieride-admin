// // src/components/operation/service-areas/corridor-form/corridor-form.config.ts

// export const PRICING_MODEL_OPTIONS = [
//   { value: 'MIE Flow', label: 'Mie Flow' },
//   { value: 'MIE Standard', label: 'Mie Standard' },
//   { value: 'MIE Coverage', label: 'Mie Coverage' },
//   { value: 'MIE Premium', label: 'Mie Premium' },
// ] as const;

// export const RIDE_FREQUENCY_OPTIONS = [
//   { value: 15, label: 'Every 15 Minutes' },
//   { value: 30, label: 'Every 30 Minutes' },
//   { value: 45, label: 'Every 45 Minutes' },
//   { value: 60, label: 'Every 60 Minutes' },
// ] as const;

// export const DIRECTION_OPTIONS = [
//   { value: 'one_way', label: 'One Way' },
//   { value: 'two_way', label: 'Two Way' },
// ] as const;

// /**
//  * Status dropdown options.
//  * The first entry ('') acts as a placeholder — never submitted as-is.
//  */
// export const STATUS_OPTIONS = [
//   { value: 'active', label: 'Active' },
//   { value: 'maintenance', label: 'Maintenance' },
// ] as const;

// export const MIN_CITIES = 2;

// src/components/operation/service-areas/corridor-form/corridor-form.config.ts

export const RIDE_FREQUENCY_OPTIONS = [
  { value: 15, label: 'Every 15 Minutes' },
  { value: 30, label: 'Every 30 Minutes' },
  { value: 60, label: 'Every 60 Minutes' },
] as const;

export const DIRECTION_OPTIONS = [
  { value: 'one_way', label: 'One Way' },
  { value: 'two_way', label: 'Two Way' },
] as const;

export const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'maintenance', label: 'Maintenance' },
] as const;

export const MIN_CITIES = 2;

/**
 * What one route row starts at before the desk touches it.
 *
 * ONE COPY, BECAUSE THERE WERE FOUR. The preview seeded a row, the preview's toggle seeded it
 * again, the submit builder seeded it a third time and the edit loader built its own — so a field
 * added to the shape had to be added in four places, and the one that was missed would send
 * `undefined` to the API without anything looking wrong on screen.
 *
 * IT MATCHES THE BACKEND'S OWN DEFAULTS (`DEFAULT_ROUTE_FLAGS`): arrive-by, which is bookable,
 * and NOT preferred — a new route claims no priority over a corridor that already serves the
 * journey, and the save refuses it by name if two of them end up claiming none.
 */
export const DEFAULT_ROUTE_TIMINGS = {
  outbound_pickup_at: false,
  outbound_dropoff_by: true,
  return_pickup_at: false,
  return_dropoff_by: true,
  is_preferred: false,
} as const;
