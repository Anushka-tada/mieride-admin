import { NavLink, useLocation } from 'react-router';

// import { Can } from '@/auth';
import { menuSectionFor, type SubMenuItem } from '@/config/navigation';
import { cn } from '@/utils/cn';

export function SubMenu({ className }: { className?: string }) {
  const section = menuSectionFor(useLocation().pathname);
  if (!section) return <div className={cn('w-45', className)} />;

  const items: SubMenuItem[] =
    section.items.length > 0
      ? section.items
      : [{ label: section.label, to: section.to, icon: section.icon }];

  return (
    <nav
      aria-label={`${section.label} menu`}
      className={cn('w-45 flex-col gap-1 overflow-y-auto p-2.5', className)}
    >
      {items.map((item) =>
        // item.permission ? (
        //   <Can key={item.to} permission={item.permission}>
        //     <SubMenuLink item={item} />
        //   </Can>
        // ) : (
        //   <SubMenuLink key={item.to} item={item} />
        // ),
         <SubMenuLink key={item.to} item={item} />
      )}
    </nav>
  );
}

function SubMenuLink({ item }: { item: SubMenuItem }) {
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-[5px] rounded-lg px-3 py-2 text-xs font-medium transition-colors h-[30px]',
          'focus-visible:outline-2 focus-visible:outline-accent',
          isActive
            ? 'bg-surface font-semibold text-foreground'
            : 'text-chrome-foreground hover:bg-white/10',
        )
      }
    >
      {/* Yahan children ko function bana diya taaki isActive mil sake */}
      {({ isActive }) => (
        <>
          {/* Same pattern as MainMenu — string path → <img>, Lucide → component */}
          {typeof item.icon === 'string' ? (
            <img
              src={item.icon}
              alt=""
              aria-hidden
              className={cn(
                'size-4 shrink-0 transition-all',
                // Agar active hai, toh white icon ko black kar do
                isActive && 'brightness-0' 
              )}
            />
          ) : (
            <item.icon aria-hidden className="size-4 shrink-0" />
          )}
          <span className="truncate font-medium">{item.label}</span>
        </>
      )}
    </NavLink>
  );
}