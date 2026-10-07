// src/components/operation/service-areas/service-areas-panel.tsx
import { useState } from 'react';

import {
  SegmentedTabs,
  SegmentedTabsContent,
  SegmentedTabsList,
  SegmentedTabsTrigger,
} from '@/components/common/ui/segmented-tabs';

import { CityRoutesTab } from './city-routes-tab';
import { CorridorsTab } from './corridors-tab';
import { ProvincesTab } from './provinces-tab';
import { SERVICE_AREA_TABS, type ServiceAreaTabKey } from './config/service-areas.config';

export function ServiceAreasPanel() {
  const [activeTab, setActiveTab] = useState<ServiceAreaTabKey>('provinces');

  return (
    <div className="space-y-4 ">
      <SegmentedTabs value={activeTab} onValueChange={(v) => setActiveTab(v as ServiceAreaTabKey)}>
        <SegmentedTabsList
          className="grid border-b border-b-[#E5E5E5]"
          style={{ gridTemplateColumns: `repeat(${SERVICE_AREA_TABS.length}, 1fr)` }}
        >
          {SERVICE_AREA_TABS.map((tab) => (
            <SegmentedTabsTrigger key={tab.key} value={tab.key}>
              {tab.label}
            </SegmentedTabsTrigger>
          ))}
        </SegmentedTabsList>

        <SegmentedTabsContent value="provinces">
          <ProvincesTab />
        </SegmentedTabsContent>
        <SegmentedTabsContent value="corridors">
          <CorridorsTab />
        </SegmentedTabsContent>
        <SegmentedTabsContent value="city-routes">
          <CityRoutesTab />
        </SegmentedTabsContent>
      </SegmentedTabs>
    </div>
  );
}