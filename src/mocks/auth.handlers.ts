import { delay, http, HttpResponse } from 'msw';

import type { AdminPermission, AdminUser, Session } from '@/auth';

import { apiUrl, readBody } from './utils';

/**
 * Mock of the admin sign-in endpoints, answering exactly as the real API does — including its quirks
 * (a wrong password is HTTP 200 with `status: "failure"`). Also the API's auth guard for the other
 * mock handlers.
 */

const PASSWORD = 'password123';

interface MockAccount {
  token: string;
  admin: AdminUser;
  permissions: AdminPermission[];
}

function adminRow(
  id: number,
  firstName: string,
  lastName: string,
  email: string,
  isSuperadmin: 0 | 1,
): AdminUser {
  return {
    id,
    unique_id: `ADM-${String(id).padStart(4, '0')}`,
    first_name: firstName,
    last_name: lastName,
    username: null,
    email,
    country_code: '+1',
    contact_no: null,
    image: null,
    status: 'active',
    is_superadmin: isSuperadmin,
    is_mierideuser: 0,
    is_broadcastuser: 0,
    created_at: '2026-06-02T08:42:46.000000Z',
    updated_at: '2026-06-02T08:42:46.000000Z',
  };
}

function permission(id: number, name: string, display: string): AdminPermission {
  return {
    permission_id: id,
    permission_name: name,
    display_name: display,
    group: 'Booking Dashboard',
    level: 2,
    sort_order: id,
  };
}

const ACCOUNTS: Record<string, MockAccount> = {
  'admin@mieride.test': {
    token: 'mock-token-superadmin',
    admin: adminRow(1, 'John', 'Doe', 'admin@mieride.test', 1),
    permissions: [],
  },
  'ops@mieride.test': {
    token: 'mock-token-ops',
    admin: adminRow(2, 'Olivia', 'Tremblay', 'ops@mieride.test', 0),
    permissions: [
      permission(6, 'booking.dashboard.view', 'Booking Dashboard'),
      permission(7, 'booking.dashboard.sharing_ride.view', 'Booking Dashboard - Sharing Ride'),
      permission(
        16,
        'booking.dashboard.sharing_ride.upcoming_group.view',
        'Sharing Ride - Upcoming Group - View',
      ),
      permission(
        20,
        'booking.dashboard.sharing_ride.current_group.view',
        'Sharing Ride - Current Group - View',
      ),
    ],
  },
};

function accountFor(request: Request): MockAccount | undefined {
  const token = request.headers.get('Authorization')?.replace(/^Bearer\s+/i, '');
  return Object.values(ACCOUNTS).find((account) => account.token === token);
}

/**
 * The API's auth guard: the 401 response to send, or null when the request carries a valid mock
 * token. Other handlers start with `authError(request) ?? …`.
 */
export function authError(request: Request): Response | null {
  if (!request.headers.has('Authorization'))
    return HttpResponse.json({ message: 'Token required' }, { status: 401 });
  if (!accountFor(request)) return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });
  return null;
}

/** The session a mock account has once signed in, for tests that start signed in. */
export function mockSessionFor(email: string): Session {
  const account = ACCOUNTS[email];
  if (!account) throw new Error(`No mock account ${email}`);
  const { token, admin, permissions } = account;
  return { token, admin, isSuperadmin: admin.is_superadmin === 1, permissions };
}

export const authHandlers = [
  http.post(apiUrl('/auth/admin/sessions'), async ({ request }) => {
    await delay();
    const body = await readBody(request);
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    // Validation failure: HTTP 400, messages per field under `data`.
    const errors: Record<string, string[]> = {};
    if (!email) errors.email = ['The email field is required.'];
    if (password.length < 6) errors.password = ['The password field must be at least 6 characters.'];
    if (Object.keys(errors).length > 0) {
      return HttpResponse.json(
        { message: 'Validation failed', status: 'failure', statusCode: '400', data: errors },
        { status: 400 },
      );
    }

    // Refusals: HTTP 200 with status "failure".
    const account = ACCOUNTS[email];
    if (!account)
      return HttpResponse.json({ message: 'Email not registered', status: 'failure', statusCode: '400' });
    if (password !== PASSWORD) {
      return HttpResponse.json({ message: 'Incorrect password', status: 'failure', statusCode: '400' });
    }

    return HttpResponse.json({
      message: 'Admin login successfully',
      status: 'success',
      statusCode: '200',
      isMieRideAdmin: 0,
      token: account.token,
      tokenGuard: 'admin',
      data: account.admin,
    });
  }),

  http.get(apiUrl('/admin/profile/permissions'), async ({ request }) => {
    await delay();
    const account = accountFor(request);
    if (!account)
      return authError(request) ?? HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });
    return HttpResponse.json({
      message: 'Permissions retrieved successfully',
      status: 'success',
      statusCode: '200',
      is_superadmin: account.admin.is_superadmin,
      data: account.permissions,
    });
  }),
];
