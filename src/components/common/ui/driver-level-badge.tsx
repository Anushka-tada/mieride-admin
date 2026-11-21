// src/components/common/ui/driver-level-badge.tsx
import type { DriverLevel } from '@/types/ride-routes.types';

import shield from '@/assets/icons/neutralShield.svg';
import silver from '@/assets/icons/neutralShield.svg';  
import gold from '@/assets/icons/gold.svg';
import platinum from '@/assets/icons/platinum.svg';
import diamond from '@/assets/icons/diamond.svg';

export function DriverLevelBadge({ level }: { level: DriverLevel | null }) {
  // null → Neutral Shield (nobody has placed this driver)
  if (!level) {
    return (
      <div className="flex size-[22px] shrink-0 items-center justify-center rounded-[5px] bg-[#E5EDEF]">
        <img src={shield} alt="New driver" className="size-[14px] object-contain" />
      </div>
    );
  }

  // Position → background gradient (Figma)
  const gradients: Record<number, string> = {
    1: 'bg-gradient-to-br from-[#E5EDEF] to-[#B3C4CC]', // Silver
    2: 'bg-gradient-to-br from-[#F1E8D9] to-[#EAC986]', // Gold
    3: 'bg-gradient-to-br from-[#EDE7F3] to-[#D6CFF9]', // Platinum
    4: 'bg-gradient-to-br from-[#E4EDEB] to-[#9CE5EC]', // Diamond
  };

  // Position → icon
  const icons: Record<number, string> = {
    1: silver,
    2: gold,
    3: platinum,
    4: diamond,
  };

  // Cyclic fallback for rungs beyond 4
  const gradientClass = gradients[level.position] ?? gradients[1];
  const iconSrc = icons[level.position] ?? icons[1];

  return (
    <div
      className={`flex size-[25px] shrink-0 items-center justify-center rounded-[5px] ${gradientClass}`}
      title={level.name}
    >
      <img src={iconSrc} alt={level.name} className="size-[15px] object-contain" />
    </div>
  );
}