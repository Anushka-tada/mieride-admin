

// src/components/operation/ride-categories/ride-categories-panel.tsx
import { useState } from 'react';

import type { RideItem, StatusUpdatePayload } from '@/types/ride-categories.types';
import { useRideCategories, useRideTypes, useUpdateRideStatus } from './hooks/use-ride-categories';

import { RideCategoryCard } from './ride-category-card';
import { RideCategoryStatusDialog } from './ride-category-status-dialog';
import { RideTypeCard } from './ride-type-card';
import { usePrefetchOperation } from '../hooks/use-prefetch-operation';

export function RideCategoriesPanel() {

   usePrefetchOperation(); 
   
  const [activeItem, setActiveItem] = useState<RideItem | null>(null);
  const [isCategory, setIsCategory] = useState<boolean>(true); 
  const [dialogOpen, setDialogOpen] = useState(false);

  // API Hooks
  const { data: categories, isLoading: isLoadingCategories, isError: isErrorCategories } = useRideCategories();
  const { data: rideTypes, isLoading: isLoadingTypes, isError: isErrorTypes } = useRideTypes();
  const updateStatusMutation = useUpdateRideStatus();

  const handleSetStatus = (item: RideItem, isCat: boolean) => {
    setActiveItem(item);
    setIsCategory(isCat);
    setDialogOpen(true);
  };

  const handleSubmit = (payload: StatusUpdatePayload) => {
    if (!activeItem) return;

    updateStatusMutation.mutate(
      { item: activeItem, payload, isCategory },
      {
        onSuccess: () => {
          setDialogOpen(false);
          setActiveItem(null);
        },
        onError: (error) => {
          // Yahan aap error toast ya message dikha sakte hain
          console.error('Failed to update status', error);
        }
      }
    );
  };

  if (isLoadingCategories || isLoadingTypes) {
    return <div className="p-10 text-center text-gray-500">Loading ride data...</div>;
  }

  if (isErrorCategories || isErrorTypes) {
    return <div className="p-10 text-center text-red-500">Error loading data. Please try again.</div>;
  }

  return (
    <div className="space-y-10">
      {/* ───── Ride Categories ───── */}
      <section className="space-y-4">
        <div>
          <h2 className="text-[20px] font-bold text-black">Ride Categories</h2>
          <p className="text-[14px] font-medium text-black">
            Manage booking groups based on purpose and journey type.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {categories?.map((item) => (
            <RideCategoryCard 
              key={item.id} 
              item={item} 
              onSetStatus={(item) => handleSetStatus(item, true)} // 👈 isCategory=true
            />
          ))}
        </div>
      </section>

      {/* ───── Ride Type ───── */}
      <section className="space-y-4">
        <div>
          <h2 className="text-[20px] font-bold text-black">Ride Type</h2>
          <p className="text-[14px] font-medium text-black">
            Manage ride options based on service level and seating capacity.
          </p>
        </div>

        <div className="flex flex-wrap gap-3.5">
          {rideTypes?.map((item) => (
            <div key={item.id} className="min-w-[280px] flex-1">
              <RideTypeCard 
                item={item} 
                onSetStatus={(item) => handleSetStatus(item, false)} 
              />
            </div>
          ))}
        </div>
      </section>

      <RideCategoryStatusDialog
        category={activeItem}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleSubmit}
        isLoading={updateStatusMutation.isPending} 
      />
    </div>
  );
}