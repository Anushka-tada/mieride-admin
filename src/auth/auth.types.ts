/** An `admins` row, as the sign-in endpoint returns it. TINYINT(1) columns arrive as 0 | 1. */
export interface AdminUser {
  id: number;
  unique_id: string | null;
  first_name: string | null;
  last_name: string | null;
  username: string | null;
  email: string | null;
  country_code: string | null;
  contact_no: string | null;
  image: string | null;
  status: 'active' | 'inactive';
  is_superadmin: 0 | 1;
  is_mierideuser: 0 | 1;
  is_broadcastuser: 0 | 1;
  created_at: string | null;
  updated_at: string | null;
}

/** One permission the admin holds. `permission_name` is the key screens check, e.g. "drivers.manage.edit". */
export interface AdminPermission {
  permission_id: number;
  permission_name: string;
  display_name: string | null;
  group: string | null;
  level: number;
  sort_order: number;
}

/** Everything the panel knows about the signed-in admin. */
export interface Session {
  token: string;
  admin: AdminUser;
  isSuperadmin: boolean;
  permissions: AdminPermission[];
}
