// src/components/common/ui/segmented-tabs.tsx
import { Tabs as TabsPrimitive } from 'radix-ui';
import * as React from 'react';

import { cn } from '@/utils/cn';

const SegmentedTabs = TabsPrimitive.Root;

const SegmentedTabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      'grid w-full overflow-hidden rounded-[7px]   h-[32px] ',
      className,
    )}
    {...props}
  />
));
SegmentedTabsList.displayName = 'SegmentedTabsList';

const SegmentedTabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      ' text-[12px] font-medium text-[#1C1C1C] transition-colors',
      'data-[state=active]:bg-[#353535] data-[state=active]:text-white',
      'focus-visible:outline-none rounded-[7px]',
      className,
    )}
    {...props}
  />
));
SegmentedTabsTrigger.displayName = 'SegmentedTabsTrigger';

const SegmentedTabsContent = TabsPrimitive.Content;

export {
  SegmentedTabs,
  SegmentedTabsContent,
  SegmentedTabsList,
  SegmentedTabsTrigger,
};