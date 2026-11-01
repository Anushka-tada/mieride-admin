/**
 * ELAYA → Settings. The four things that have to be true before a model answers anybody.
 *
 * ============================================================================================
 * ONE COLUMN, IN THE ORDER THEY ARE DONE
 * ============================================================================================
 *
 * A key, a synced catalogue, a model enabled, a role assigned, an agent switched on. They are
 * read in one sitting by one person turning the thing on, so they are sections on one screen
 * rather than tabs: a tab would hide the step that was missed.
 *
 * The agents come before the models deliberately. The switch is the thing somebody opens this
 * screen to find; the catalogue is what they set up once.
 */
import { AgentsPanel } from './agents-panel';
import { ModelsTable } from './models-table';
import { ProviderCard } from './provider-card';
import { RolesPanel } from './roles-panel';

export function ElayaSettingsPanel() {
  return (
    <div className="space-y-6">
      <ProviderCard />
      <AgentsPanel />
      <RolesPanel />
      <ModelsTable />
    </div>
  );
}
