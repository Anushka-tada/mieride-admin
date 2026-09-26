import { Info } from 'lucide-react';

/** Development with the mock API only: the accounts src/mocks/auth.handlers.ts accepts. */
export function DevAccountsHint() {
  return (
    <div className="flex gap-3 rounded-lg border border-border bg-surface p-3 text-xs text-muted-foreground">
      <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
      <div className="space-y-1">
        <p className="font-semibold text-foreground">Mock API accounts</p>
        <p>
          <code>admin@mieride.test</code> (superadmin) or <code>ops@mieride.test</code> (bookings only),
          password <code>password123</code>.
        </p>
      </div>
    </div>
  );
}
