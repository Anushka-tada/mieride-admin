import { z } from 'zod';

/** The sign-in form's rules — the API's own (email, min:6), checked first so mistakes never leave the browser. */
export const loginSchema = z.object({
  email: z.string().trim().pipe(z.email('Enter a valid email address.')),
  password: z.string().min(6, 'The password must be at least 6 characters.'),
});

export type LoginFormValues = z.output<typeof loginSchema>;
