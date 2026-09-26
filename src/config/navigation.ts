import {
  CalendarCheck,
  CarFront,
  ChartNoAxesCombined,
  CircleUserRound,
  Headset,
  LayoutGrid,
  MapPinned,
  Megaphone,
  Settings,
  ShieldUser,
  SquareUserRound,
  Wallet,
  type LucideIcon,
} from 'lucide-react';

import { paths } from './paths';

/** A link in the sub menu. */
export interface SubMenuItem {
  label: string;
  to: string;
  icon: LucideIcon;
  /** Hidden from admins without it. */
  permission?: string;
}

/** An entry of the main menu (the icon rail) and the sub menu it opens. */
export interface MenuSection {
  label: string;
  icon: LucideIcon;
  /** Every path under this prefix belongs to the section: it lights up in the main menu. */
  base: string;
  /** Where the main menu entry leads. */
  to: string;
  items: SubMenuItem[];
}

/** The app's navigation, top to bottom. A section without items has no screens yet. */
export const MENU_SECTIONS: MenuSection[] = [
  { label: 'Dashboard', icon: LayoutGrid, base: paths.dashboard, to: paths.dashboard, items: [] },
  {
    label: 'Workspace',
    icon: SquareUserRound,
    base: paths.workspace,
    to: paths.bookings,
    items: [
      {
        label: 'Bookings',
        to: paths.bookings,
        icon: CalendarCheck,
        permission: 'booking.dashboard.sharing_ride.view',
      },
      { label: 'Driver Availability', to: paths.driverAvailability, icon: CarFront },
      { label: 'Out of Area', to: paths.outOfArea, icon: MapPinned },
    ],
  },
  { label: 'Helpdesk', icon: Headset, base: paths.helpdesk, to: paths.helpdesk, items: [] },
  { label: 'Payments', icon: Wallet, base: paths.payments, to: paths.payments, items: [] },
  { label: 'Directory', icon: CircleUserRound, base: paths.directory, to: paths.directory, items: [] },
  { label: 'Outreach', icon: Megaphone, base: paths.outreach, to: paths.outreach, items: [] },
  { label: 'Growth', icon: ChartNoAxesCombined, base: paths.growth, to: paths.growth, items: [] },
  { label: 'Operation', icon: Settings, base: paths.operation, to: paths.operation, items: [] },
  {
    label: 'Administration',
    icon: ShieldUser,
    base: paths.administration,
    to: paths.administration,
    items: [],
  },
];

/** The menu section a path belongs to: /workspace/bookings/current-group → Workspace. */
export function menuSectionFor(pathname: string): MenuSection | undefined {
  return MENU_SECTIONS.find(
    (section) => pathname === section.base || pathname.startsWith(`${section.base}/`),
  );
}
