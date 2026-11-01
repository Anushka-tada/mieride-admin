/**
 * Helpdesk — the whole rail section, as one page.
 *
 * ============================================================================================
 * FIVE ROUTES, ONE PAGE
 * ============================================================================================
 *
 * The sub-menu and the tabs do the navigating and this page swaps its panel on the URL, which is
 * the shape Operation and Payments already use. Conversations, Quick replies and Settings are
 * sub-menu rows; the four queues and the three settings screens are tabs inside them, because
 * each set is one list under several presets and promoting them would put the same table behind
 * several URLs.
 *
 * ============================================================================================
 * ONE SEGMENT, TWO MEANINGS, AND NO AMBIGUITY
 * ============================================================================================
 *
 * `/helpdesk/conversations/inbox` is a tab and `/helpdesk/conversations/SR-000123` is a
 * conversation. Only ONE route is registered for that pattern (`routes.ts` says why: two
 * identical patterns rank equally and would resolve by declaration order), so the decision is
 * made here, from a closed list of four tab names. It is a rule about the VALUE, which cannot
 * break when somebody reorders a list.
 *
 * The page heading is visually hidden, as it is on Bookings: the greeting in the top bar is the
 * visible heading, and a second one inside the content would be a second H1.
 */
import { VisuallyHidden } from 'radix-ui';
import { Navigate, useLocation, useParams } from 'react-router';

import { isConversationTab } from '@/components/helpdesk/config/conversation-tabs';
import { ConversationPanel } from '@/components/helpdesk/conversation-panel';
import { ConversationsPanel } from '@/components/helpdesk/conversations-panel';
import { QuickRepliesPanel } from '@/components/helpdesk/quick-replies-panel';
import { SettingsPanel } from '@/components/helpdesk/settings-panel';
import { useSupportEvents } from '@/components/helpdesk/hooks/use-support-events';
import { env } from '@/config/env';
import { paths } from '@/config/paths';

export function HelpdeskPage() {
  const { pathname } = useLocation();
  // The one dynamic segment: a tab name, or a conversation's reference.
  const { tab: segment } = useParams();

  // Mounted here, not in the list panel, so the conversation screen is nudged too.
  useSupportEvents();

  const { title, content } = screenFor(pathname, segment);

  return (
    <>
      <title>{`${title} · Helpdesk · ${env.VITE_APP_NAME}`}</title>
      <VisuallyHidden.Root asChild>
        <h1>Helpdesk</h1>
      </VisuallyHidden.Root>
      {content}
    </>
  );
}

function screenFor(pathname: string, segment: string | undefined) {
  if (pathname === paths.helpdeskQuickReplies) {
    return { title: 'Quick replies', content: <QuickRepliesPanel /> };
  }
  if (pathname === paths.helpdeskCategories) {
    return { title: 'Categories & routing', content: <SettingsPanel tab="categories" /> };
  }
  if (pathname === paths.helpdeskTeams) {
    return { title: 'Teams', content: <SettingsPanel tab="teams" /> };
  }
  if (pathname === paths.helpdeskSla) {
    return { title: 'SLA rules', content: <SettingsPanel tab="sla" /> };
  }

  if (segment === undefined) {
    return { title: 'Conversations', content: <Navigate to={paths.helpdeskInbox} replace /> };
  }
  if (isConversationTab(segment)) {
    return { title: 'Conversations', content: <ConversationsPanel tab={segment} /> };
  }
  // Anything else in that position is a reference. The API decides whether it exists; a 404 shows
  // the conversation screen's own error state, which offers a retry a "page not found" cannot.
  return { title: segment, content: <ConversationPanel reference={segment} /> };
}
