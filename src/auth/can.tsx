import type { ReactNode } from 'react';

import { usePermission } from './permissions';

interface CanProps {
  /** A permission name, e.g. "drivers.manage.delete". */
  permission: string;
  children: ReactNode;
  /** Rendered instead when the admin lacks the permission. Nothing by default. */
  fallback?: ReactNode;
}

/** Shows `children` only to an admin who holds `permission`: <Can permission="drivers.manage.create">…</Can> */
export function Can({ permission, children, fallback = null }: CanProps) {
  return usePermission(permission) ? children : fallback;
}
