import { useMatches } from 'react-router';

import { ComingSoon } from '@/components/common/feedback/coming-soon';

/**
 * Every route that has no screen yet. The router names the screen in the route's `handle`:
 *   { path: paths.helpdesk, handle: { title: 'Helpdesk' }, lazy: … ComingSoonPage }
 */
export function ComingSoonPage() {
  const handle = useMatches().at(-1)?.handle;
  const title =
    typeof handle === 'object' && handle !== null && 'title' in handle && typeof handle.title === 'string'
      ? handle.title
      : 'Coming soon';
  return <ComingSoon title={title} />;
}
