import { Outlet } from 'react-router';

import logoMark from '@/assets/brand/logo-mark-dark.webp';
import wordmark from '@/assets/brand/wordmark-lime.webp';

/** The frame of the signed-out pages (/login): the brand on the dark chrome, the page beside it. */
export function AuthLayout() {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <aside className="flex items-center gap-4 bg-chrome px-6 py-5 lg:flex-col lg:items-start lg:justify-between lg:p-12">
        <Brand />
        <div className="hidden space-y-3 text-chrome-foreground lg:block">
          <p className="text-3xl leading-tight font-bold">
            Fixed-price rideshare,
            <br />
            <span className="text-accent">run from one place.</span>
          </p>
          <p className="max-w-sm text-sm text-chrome-muted-foreground">
            Bookings, drivers, payments and support for the MieRide team.
          </p>
        </div>
        <span aria-hidden className="hidden lg:block" />
      </aside>
      <main className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm space-y-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-4">
      <span className="flex size-11 items-center justify-center rounded-xl bg-accent">
        <img src={logoMark} alt="" className="h-8 w-auto" />
      </span>
      <img src={wordmark} alt="MIE RIDE" className="h-auto w-40" />
    </div>
  );
}
