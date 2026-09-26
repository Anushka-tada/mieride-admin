import { Link, useLocation } from 'react-router';

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/common/ui/tooltip';
import { MENU_SECTIONS, menuSectionFor } from '@/config/navigation';
import { cn } from '@/utils/cn';

/** The icon rail: one entry per menu section. The section of the current page is lime. */
export function MainMenu() {
  const active = menuSectionFor(useLocation().pathname);

  return (
    <nav
      aria-label="Main menu"
      className="flex w-15 shrink-0 flex-col items-center gap-1.5 overflow-y-auto border-r border-chrome-border py-3"
    >
      {MENU_SECTIONS.map((section) => {
        const isActive = section === active;
        return (
          <Tooltip key={section.label}>
            <TooltipTrigger asChild>
              <Link
                to={section.to}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'flex w-14 flex-col items-center gap-1 rounded-lg px-0.5 py-2 text-[9px] font-semibold tracking-tight transition-colors',
                  'focus-visible:outline-2 focus-visible:outline-accent',
                  isActive
                    ? 'bg-accent text-accent-foreground'
                    : 'text-chrome-muted-foreground hover:bg-white/10 hover:text-chrome-foreground',
                )}
              >
                <section.icon aria-hidden className="size-5" />
                <span className="w-full truncate text-center">{section.label}</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">{section.label}</TooltipContent>
          </Tooltip>
        );
      })}
    </nav>
  );
}
