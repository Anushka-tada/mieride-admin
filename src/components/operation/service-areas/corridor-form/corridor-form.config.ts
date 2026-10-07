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