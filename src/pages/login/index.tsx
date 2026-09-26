import { DevAccountsHint } from '@/components/login/dev-accounts-hint';
import { useSignIn } from '@/components/login/hooks/use-sign-in';
import { LoginForm } from '@/components/login/login-form';
import { env } from '@/config/env';

/**
 * /login, inside the auth layout. The page signs the admin in; the route guard then sends them on to
 * where they were going, so nothing navigates here.
 */
export function LoginPage() {
  const signIn = useSignIn();

  return (
    <>
      <title>{`Sign in · ${env.VITE_APP_NAME}`}</title>
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold">Sign in</h1>
        <p className="text-sm text-muted-foreground">Welcome back. Use your MieRide admin account.</p>
      </div>
      <LoginForm
        onSubmit={async (credentials) => {
          await signIn.mutateAsync(credentials);
        }}
      />
      {import.meta.env.DEV && env.VITE_API_MOCKING === 'enabled' && <DevAccountsHint />}
    </>
  );
}
