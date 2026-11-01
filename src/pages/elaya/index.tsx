/**
 * ELAYA — the whole rail section, as one page.
 *
 * ============================================================================================
 * TEMPORARY, AND HONEST ABOUT IT
 * ============================================================================================
 *
 * The designed console (`docs/ELAYA-Console-Design.pdf`) is a larger surface: runs with their
 * transcripts, spend against a budget, prompt versions, the per-category gate. This is the
 * operating half — what it cost, and the four switches that turn it on — built so the agent can
 * be run and watched before that surface exists. Nothing here is a stub: every figure is read
 * from `/admin/ai/**` and every control writes.
 *
 * TWO SUB-MENU ROWS, ONE PAGE, which is the shape Helpdesk, Operation and Payments already use.
 * The page swaps its panel on the URL, so both halves are linkable and Back works between them.
 *
 * The heading is visually hidden, as it is on Bookings and Helpdesk: the greeting in the top bar
 * is the visible heading, and a second one inside the content would be a second H1.
 */
import { VisuallyHidden } from 'radix-ui';
import { useLocation } from 'react-router';

import { ElayaSettingsPanel } from '@/components/elaya/settings-panel';
import { UsagePanel } from '@/components/elaya/usage-panel';
import { env } from '@/config/env';
import { paths } from '@/config/paths';

export function ElayaPage() {
  const { pathname } = useLocation();
  const settings = pathname === paths.elayaSettings;

  return (
    <>
      <title>{`${settings ? 'Settings' : 'Usage'} · ELAYA · ${env.VITE_APP_NAME}`}</title>
      <VisuallyHidden.Root asChild>
        <h1>ELAYA</h1>
      </VisuallyHidden.Root>
      {settings ? <ElayaSettingsPanel /> : <UsagePanel />}
    </>
  );
}
