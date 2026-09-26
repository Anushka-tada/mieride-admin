// Authentication and permissions, used across the app. Import from '@/auth'.
// Files inside src/auth import each other directly, which keeps import cycles out.
export type { AdminPermission, AdminUser, Session } from './auth.types';
export { Can } from './can';
export { RequireAuth, RequireGuest } from './guards';
export { hasPermission, requirePermission, usePermission } from './permissions';
export { loginHref, REDIRECT_PARAM, safeRedirectTarget } from './redirect';
export { signOut, useCurrentAdmin, useSessionStore } from './session-store';
