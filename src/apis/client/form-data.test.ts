import { describe, expect, it } from 'vitest';

import { toFormData } from './form-data';

describe('toFormData', () => {
  it('encodes values the way the API reads multipart fields', () => {
    const photo = new File(['x'], 'photo.png', { type: 'image/png' });
    const formData = toFormData({
      name: 'Ada',
      seats: 4,
      active: true,
      archived: false,
      note: null,
      skipped: undefined,
      tags: ['a', 'b'],
      stops: [{ lat: 43.65, label: 'Union' }],
      photo,
    });

    expect([...formData.entries()]).toEqual([
      ['name', 'Ada'],
      ['seats', '4'],
      ['active', '1'],
      ['archived', '0'],
      ['note', ''],
      ['tags[0]', 'a'],
      ['tags[1]', 'b'],
      ['stops[0][lat]', '43.65'],
      ['stops[0][label]', 'Union'],
      ['photo', expect.any(File)],
    ]);
    expect((formData.get('photo') as File).name).toBe('photo.png');
  });
});
