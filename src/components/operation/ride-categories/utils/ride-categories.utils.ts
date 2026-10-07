// src/components/operation/ride-categories/utils/ride-categories.utils.ts
import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { RideCategory } from '../../../../types/ride-categories.types';

/** Returns the lucide icon component for a category's icon name. */
export function iconForCategory(name: string): LucideIcon {
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[name];
  return Icon ?? Icons.Car;
}

/** Splits the list into default and specialized categories. */
export function splitCategories(categories: RideCategory[]) {
  return {
    defaultCategory: categories.find((c) => c.is_default) ?? null,
    specialized: categories.filter((c) => !c.is_default),
  };
}