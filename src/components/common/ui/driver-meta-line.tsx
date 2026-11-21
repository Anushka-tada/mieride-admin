// src/components/common/ui/driver-meta-line.tsx
interface Props {
  rating: string | null;
  routes_completed: number;
  acceptance_rate: number | null;
}

export function DriverMetaLine({ rating, routes_completed, acceptance_rate }: Props) {
  const parts: string[] = [];

  // Rating: null = "New", never "0.0"
  if (rating === null) parts.push('New');
  else parts.push(`★ ${rating}`);

  // Rides: 0 = "1st Ride"
  if (routes_completed === 0) parts.push('1st Ride');
  else parts.push(`${routes_completed} Rides`);

  // AR: null = hide
  if (acceptance_rate !== null) parts.push(`${acceptance_rate}% AR`);

  return (
    // whitespace-nowrap lagaya hai taaki text neeche wrap na ho
    <p className="whitespace-nowrap text-[12px] font-medium text-[#1C1C1C]">
      {parts.join(' · ')}
    </p>
  );
}