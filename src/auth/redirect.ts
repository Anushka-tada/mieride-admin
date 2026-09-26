import { paths } from '@/config/paths';

/** The login page's query parameter holding where to go after signing in. */
export const REDIRECT_PARAM = 'redirectTo';

/** The login page URL, remembering `from` (a path in this app) when there is one. */
export function loginHref(from?: string): string {
  if (!from || from === paths.root) return paths.login;
  return `${paths.login}?${new URLSearchParams({ [REDIRECT_PARAM]: from }).toString()}`;
}

/**
 * Where to go after signing in. Only a path in this app is accepted ("/drivers?page=2"), never
 * another site ("https://evil.example", "//evil.example", "/\evil.example"): the login link must not
 * be usable to bounce an admin elsewhere.
 */
export function safeRedirectTarget(value: string | null | undefined): string {
  if (value && value.startsWith('/') && !value.startsWith('//') && !value.startsWith('/\\')) return value;
  return paths.root;
}
