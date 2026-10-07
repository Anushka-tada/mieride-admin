// // src/components/operation/ride-categories/ride-categories-panel.tsx
// import { useState } from 'react';

// import type { RideItem } from '@/types/ride-categories.types';
// import { RIDE_CATEGORIES_FIXTURE, RIDE_TYPES_FIXTURE } from '@/mocks/fixtures/ride-categories';

// import { RideCategoryCard } from './ride-category-card';
// import { RideCategoryStatusDialog } from './ride-category-status-dialog';
// import { RideTypeCard } from './ride-type-card';

// export function RideCategoriesPanel() {
//   const [activeItem, setActiveItem] = useState<RideItem | null>(null);
//   const [dialogOpen, setDialogOpen] = useState(false);

//   const handleSetStatus = (item: RideItem) => {
//     setActiveItem(item);
//     setDialogOpen(true);
//   };

//   const handleSubmit = (payload: { status: string; maintenanceUntil?: string }) => {
//     console.log('Submit', { itemId: activeItem?.id, ...payload });
//     setDialogOpen(false);
//   };

//   return (
//     <div className="space-y-10">
//       {/* ───── Ride Categories (5 cols) ───── */}
//       <section className="space-y-4">
//         <div>
//           <h2 className="text-[20px] font-bold text-black">Ride Categories</h2>
//           <p className="text-[14px] font-medium text-black">
//             Manage booking groups based on purpose and journey type.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
//           {RIDE_CATEGORIES_FIXTURE.map((item) => (
//             <RideCategoryCard key={item.id} item={item} onSetStatus={handleSetStatus} />
//           ))}
//         </div>
//       </section>

//       {/* ───── Ride Type (4 cols — Figma: 4 top + 3 bottom left-aligned) ───── */}
//       <section className="space-y-4">
//         <div>
//           <h2 className="text-[20px] font-bold text-black">Ride Type</h2>
//           <p className="text-[14px] font-medium text-black">
//             Manage ride options based on service level and seating capacity.
//           </p>
//         </div>

//        <div className="flex flex-wrap gap-3.5">
//     {RIDE_TYPES_FIXTURE.map((item) => (
//       <div key={item.id} className="min-w-[280px] flex-1">
//         <RideTypeCard item={item} onSetStatus={handleSetStatus} />
//       </div>
//     ))}
//   </div>
//       </section>

//       <RideCategoryStatusDialog
//         category={activeItem}
//         open={dialogOpen}
//         onOpenChange={setDialogOpen}
//         onSubmit={handleSubmit}
//       />
//     </div>
//   );
// }

// api integration

// src/components/operation/ride-categories/ride-categories-panel.tsx
import { useState } from 'react';

import type { RideItem, StatusUpdatePayload } from '@/types/ride-categories.types';
import { useRideCategories, useRideTypes, useUpdateRideStatus } from './hooks/use-ride-categories';

import { RideCategoryCard } from './ride-category-card';
import { RideCategoryStatusDialog } from './ride-category-status-dialog';
import { RideTypeCard } from './ride-type-card';

export function RideCategoriesPanel() {
  const [activeItem, setActiveItem] = useState<RideItem | null>(null);
  const [isCategory, setIsCategory] = useState<boolean>(true); // 👈 Track karein ki Category hai ya Type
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