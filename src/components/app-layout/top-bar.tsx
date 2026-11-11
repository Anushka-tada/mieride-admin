import NoticationIcon from "@/assets/icons/notification.svg"
import { Link } from 'react-router';

import { useCurrentAdmin } from '@/auth';
import { Button } from '@/components/common/ui/button';
import { paths } from '@/config/paths';
import { formatClock, greetingFor } from '@/utils/date-time';

import { useNow } from './hooks/use-now';
import { ProfileMenu } from './profile-menu';
import { RegionSelect } from './region-select';

/** The bar across the top: greeting, business clock, province, notifications and account. */
export function TopBar() {
  const admin = useCurrentAdmin();
  const now = useNow();
  const name = [admin?.first_name, admin?.last_name].filter(Boolean).join(' ');

  return (
    <div className="flex min-w-0 flex-1 items-center gap-4 px-4 md:px-5">
      <p className="hidden truncate text-xl font-bold text-chrome-foreground sm:block">
        {greetingFor(now)}
        {name && `, ${name}`}
      </p>
      <div className="ml-auto flex items-center gap-5">
        <time
          dateTime={now.toISOString()}
          className="hidden h-[30px] w-[228px] items-center rounded-[7px] bg-chrome-deep px-4 text-sm font-semibold whitespace-nowrap text-chrome-foreground lg:flex"
        >
          {formatClock(now)}
        </time>
        <RegionSelect />
       <div className="flex gap-[6px]">
         <Button asChild variant="chrome" className="px-0">
          <Link to={paths.notifications} aria-label="Notifications">
          <img src={NoticationIcon} alt="Notifications" />
          </Link>
        </Button>
        <ProfileMenu />
       </div>
      </div>
    </div>
  );
}
