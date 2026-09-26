import { env } from '@/config/env';

/** The full URL of an API path, as the app requests it: apiUrl('/admin/drivers/search'). */
export function apiUrl(path: string): string {
  return `${env.VITE_API_BASE_URL}${path}`;
}

/** A request body as a plain object, whether it was sent as JSON, multipart or a urlencoded form. */
export async function readBody(request: Request): Promise<Record<string, unknown>> {
  const type = request.headers.get('Content-Type') ?? '';
  if (type.includes('multipart/form-data') || type.includes('application/x-www-form-urlencoded')) {
    return Object.fromEntries((await request.formData()).entries());
  }
  if (type.includes('application/json')) {
    const body: unknown = await request.json();
    return typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {};
  }
  return {};
}
