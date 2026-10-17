import { z } from 'zod';

/** An absolute URL, or a path such as "/api/v1" (served by the dev proxy). Trailing slashes are dropped. */
const baseUrl = z
  .string()
  .trim()
  .refine(
    (value) => value.startsWith('/') || URL.canParse(value),
    'must be an absolute URL or a path starting with "/"',
  )
  .transform((value) => value.replace(/\/+$/, ''));

const schema = z.object({
  VITE_APP_NAME: z.string().trim().min(1).default('MieRide Admin'),
  VITE_API_BASE_URL: baseUrl,
  VITE_STORAGE_BASE_URL: baseUrl,
  VITE_API_TIMEOUT_MS: z.coerce.number().int().positive().default(30_000),
  VITE_API_MOCKING: z.enum(['enabled', 'disabled']).default('disabled'),
  VITE_WEBSOCKET_HOST: z.string().optional(),
VITE_SOCKET_ENABLED: z.enum(['true', 'false']).default('true').transform((v) => v === 'true'),
});
function parseEnv() {
  const result = schema.safeParse(import.meta.env);
  if (!result.success) {
    throw new Error(
      `Invalid environment variables — check your .env files (see .env.example):\n${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}

/**
 * The app's configuration, validated once at startup. A missing or malformed variable stops the app
 * with a clear message instead of surfacing later as a broken request.
 *
 * Add a variable in three places: here, `src/types/env.d.ts` and `.env.example`.
 */
export const env = parseEnv();
