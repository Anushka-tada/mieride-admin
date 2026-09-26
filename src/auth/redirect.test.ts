import { describe, expect, it } from 'vitest';

import { loginHref, safeRedirectTarget } from './redirect';

describe('loginHref', () => {
  it('remembers where the admin was going', () => {
    expect(loginHref('/drivers?page=2')).toBe('/login?redirectTo=%2Fdrivers%3Fpage%3D2');
  });

  it('stays plain for the start page', () => {
    expect(loginHref('/')).toBe('/login');
    expect(loginHref()).toBe('/login');
  });
});

describe('safeRedirectTarget', () => {
  it('accepts a path inside the app', () => {
    expect(safeRedirectTarget('/drivers?page=2')).toBe('/drivers?page=2');
  });

  it.each(['https://evil.example', '//evil.example', '/\\evil.example', 'javascript:alert(1)', '', null])(
    'refuses %j and falls back to the start page',
    (value) => {
      expect(safeRedirectTarget(value)).toBe('/');
    },
  );
});
