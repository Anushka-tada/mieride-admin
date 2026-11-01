/**
 * Helpdesk → Settings — pages 19 to 22. Three tabs, each with its own URL.
 *
 * They are tabs rather than sub-menu rows because they are one thing — how work is routed — read
 * in one sitting: a lead sets a category's team here and then checks the team's queue two tabs
 * along. Three sub-menu rows would put that walk through the rail.
 *
 * Each tab IS a route, so `/helpdesk/settings/teams` is linkable and Back works between them.
 */
import { generatePath, useNavigate } from 'react-router';

import { Tabs, TabsList, TabsTrigger } from '@/components/common/ui/tabs';
import { paths } from '@/config/paths';

import { CategoriesTable } from './categories-table';
import { SlaRulesPanel } from './sla-rules-panel';
import { TeamsTable } from './teams-table';

export type SettingsTab = 'categories' | 'teams' | 'sla';

const TABS: readonly { key: SettingsTab; label: string; path: string }[] = [
  { key: 'categories', label: 'Categories & routing', path: paths.helpdeskCategories },
  { key: 'teams', label: 'Teams', path: paths.helpdeskTeams },
  { key: 'sla', label: 'SLA rules', path: paths.helpdeskSla },
];

export function SettingsPanel({ tab }: { tab: SettingsTab }) {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <Tabs
        value={tab}
        onValueChange={(next) => {
          const target = TABS.find((item) => item.key === next);
          if (target) void navigate(generatePath(target.path));
        }}
      >
        <TabsList aria-label="Helpdesk settings">
          {TABS.map((item) => (
            <TabsTrigger key={item.key} value={item.key}>
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {tab === 'categories' && <CategoriesTable />}
      {tab === 'teams' && <TeamsTable />}
      {tab === 'sla' && <SlaRulesPanel />}
    </div>
  );
}
