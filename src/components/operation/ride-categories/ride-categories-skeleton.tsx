// src/components/operation/ride-categories/ride-categories-skeleton.tsx
import { cn } from '@/utils/cn';

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-gray-200", className)}
      {...props}
    />
  );
}

export function RideCategoriesSkeleton() {
  return (
    <div className="space-y-10">
      {/* ───── Ride Categories Skeleton ───── */}
      <section className="space-y-4">
        <div>
          <Skeleton className="h-[24px] w-[150px] mb-2" />
          <Skeleton className="h-[16px] w-[300px]" />
        </div>

        <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex h-[200px] w-full flex-col justify-between rounded-[15px] bg-white p-2.5 shadow-[0px_6px_20px_0px_rgba(0,0,0,0.05)]">
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <Skeleton className="size-10 shrink-0 rounded-lg" />
                  <Skeleton className="h-[20px] w-[100px] mt-1" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-[12px] w-full" />
                  <Skeleton className="h-[12px] w-[80%]" />
                </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <Skeleton className="h-[30px] w-[70px] rounded-[6px]" />
                <Skeleton className="h-[30px] w-[80px] rounded-[6px]" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───── Ride Types Skeleton ───── */}
      <section className="space-y-4">
        <div>
          <Skeleton className="h-[24px] w-[100px] mb-2" />
          <Skeleton className="h-[16px] w-[350px]" />
        </div>

        <div className="flex flex-wrap gap-3.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="min-w-[280px] flex-1">
              <div className="flex h-[100px] w-full flex-col justify-between rounded-[10px] bg-gray-50 p-2.5">
                <div className="flex items-start gap-2.5">
                  <Skeleton className="size-[30px] shrink-0 rounded-full" />
                  <div className="w-full space-y-1.5">
                    <Skeleton className="h-[16px] w-[120px]" />
                    <Skeleton className="h-[12px] w-[180px]" />
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <Skeleton className="h-[30px] w-[80px] rounded-[7px]" />
                  <Skeleton className="h-[30px] w-[90px] rounded-[6px]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}