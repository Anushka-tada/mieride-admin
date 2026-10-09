import { describe, expect, it } from 'vitest';

import { filtersFromParams, paramsWithChange } from '../components/current-group/utils/current-group-params';

describe('filtersFromParams', () => {
  it('reads the filters from the query string', () => {
    expect(filtersFromParams(new URLSearchParams('page=3&date=2026-09-17&region=thunder_bay'))).toEqual({
      page: 3,
      perPage: 10,
      date: '2026-09-17',
      region: 'thunder_bay',
    });
  });

  it('falls back to defaults for missing or invalid values', () => {
    expect(filtersFromParams(new URLSearchParams('page=0&date=tomorrow&region=mars'))).toMatchObject({
      page: 1,
      date: '',
      region: '',
    });
  });
});

describe('paramsWithChange', () => {
  it('goes back to page 1 when a filter changes', () => {
    expect(paramsWithChange(new URLSearchParams('page=4'), { region: 'ontario' }).toString()).toBe(
      'region=ontario',
    );
  });

  it('keeps defaults out of the URL', () => {
    expect(
      paramsWithChange(new URLSearchParams('date=2026-09-17&page=2'), { date: '', page: 1 }).toString(),
    ).toBe('');
  });
});
