import {  LogOut, UserRound } from 'lucide-react';
import Adminuser from "@/assets/icons/adminIcon.svg"
import { Link } from 'react-router';

import { signOut, useCurrentAdmin } from '@/auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/common/ui/dropdown-menu';
import { paths } from '@/config/paths';
import { storageUrl } from '@/utils/storage-url';

/** The avatar at the top right, opening the account menu (Radix DropdownMenu). */
export function ProfileMenu() {
  const admin = useCurrentAdmin();
  const name = [admin?.first_name, admin?.last_name].filter(Boolean).join(' ') || 'Admin';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Account menu"
        className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Avatar className="size-9 bg-transparent">
          <AvatarImage src={storageUrl(admin?.image)} alt="" />
          <AvatarFallback className="bg-transparent text-chrome-foreground">
            {/* <CircleUserRound aria-hidden className="size-8" /> */}
            <img src={Adminuser} alt="Admin" />
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>
          <p className="font-semibold">{name}</p>
          {admin?.email && <p className="text-xs text-muted-foreground">{admin.email}</p>}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to={paths.profile}>
            <UserRound aria-hidden />
            Profile
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={signOut}>
          <LogOut aria-hidden />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
