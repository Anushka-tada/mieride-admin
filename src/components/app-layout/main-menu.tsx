// import { Link, useLocation } from 'react-router';

// import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/common/ui/tooltip';
// import { MENU_SECTIONS, menuSectionFor } from '@/config/navigation'; // 👈 menuSectionFor
// import { cn } from '@/utils/cn';

// /** The icon rail: one entry per menu section. The section of the current page is lime. */
// export function MainMenu() {
//   const active = menuSectionFor(useLocation().pathname); // 👈 function call, not type

//   return (
//     <nav
//       aria-label="Main menu"
//       className="flex  shrink-0 flex-col items-center  gap-1.5 overflow-y-auto border-r border-chrome-border py-3"
//     >
//       {MENU_SECTIONS.map((section) => {
//         const isActive = section === active;
//         return (
//           <Tooltip key={section.label}>
//             <TooltipTrigger asChild>
//               <Link
//                 to={section.to}
//                 aria-current={isActive ? 'true' : undefined}
//                 className={cn(
//                   'flex w-[50px] ml-[5px] mr-[5px]  flex-col items-center gap-1 rounded-lg px-0.5 py-2 text-[9px] font-semibold tracking-tight transition-colors',
//                   'focus-visible:outline-2 focus-visible:outline-accent',
//                   isActive
//                     ? 'bg-accent text-accent-foreground'
//                     : 'text-chrome-muted-foreground hover:bg-white/10 hover:text-chrome-foreground',
//                 )}
//               >
//                 {typeof section.icon === 'string' ? (
//                   <img
//                     src={section.icon}
//                     alt=""
//                     aria-hidden
//                     className={cn('size-[18px] transition-[filter]', isActive && 'brightness-0')}
//                   />
//                 ) : (
//                   <section.icon aria-hidden className="size-5" />
//                 )}
//                 <span className="w-full truncate text-center text-[8px]">{section.label}</span>
//               </Link>
//             </TooltipTrigger>
//             <TooltipContent side="right">{section.label}</TooltipContent>
//           </Tooltip>
//         );
//       })}
//     </nav>
//   );
// }

import { Link, useLocation } from 'react-router';
import elaya from "@/assets/icons/elaya.svg"

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/common/ui/tooltip';
import { MENU_SECTIONS, menuSectionFor } from '@/config/navigation';
import { cn } from '@/utils/cn';

/** The icon rail: one entry per menu section. The section of the current page is lime. */
export function MainMenu() {
  const active = menuSectionFor(useLocation().pathname);

  return (
    <nav
      aria-label="Main menu"
   
      className="flex h-full shrink-0 flex-col items-center gap-1.5 overflow-y-auto border-r border-chrome-border py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {/* Menu Items */}
      {MENU_SECTIONS.map((section) => {
        const isActive = section === active;
        return (
          <Tooltip key={section.label}>
            <TooltipTrigger asChild>
              <Link
                to={section.to}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'flex w-[50px] ml-[5px] mr-[5px] flex-col items-center gap-1 rounded-lg px-0.5 py-2 text-[9px] font-semibold tracking-tight transition-colors',
                  'focus-visible:outline-2 focus-visible:outline-accent',
                  isActive
                    ? 'bg-accent text-accent-foreground'
                    : 'text-chrome-muted-foreground hover:bg-white/10 hover:text-chrome-foreground',
                )}
              >
                {typeof section.icon === 'string' ? (
                  <img
                    src={section.icon}
                    alt=""
                    aria-hidden
                    className={cn('size-[18px] transition-[filter]', isActive && 'brightness-0')}
                  />
                ) : (
                  <section.icon aria-hidden className="size-5" />
                )}
                <span className="w-full truncate text-center text-[8px]">{section.label}</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">{section.label}</TooltipContent>
          </Tooltip>
        );
      })}

      
      <div className="mt-4  flex w-[50px] shrink-0 flex-col items-center gap-4 rounded-[15px] bg-gradient-to-b from-[#6B6B6B] to-[#999999] py-4">
     
        <div className="flex rotate-180 items-center gap-1.5 [writing-mode:vertical-rl]">
          <span className="text-[12px] font-extrabold tracking-wider text-[#353535] ">ELAYA</span>
          <span className="text-[10px] font-normal text-[#000000] ">
            — Monitor. Decide. Optimize.
          </span>
        </div>

       
        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-lg bg-[#353535] shadow-[inset_2px_2px_5px_0px_rgba(0,0,0,0.5)] text-white transition-colors hover:bg-white/20"
          aria-label="Admin Settings"
        >
         <img src={elaya} alt="ELAYA"/>
        </button>
      </div>
    </nav>
  );
}