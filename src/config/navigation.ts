// src/components/app-layout/navigation.ts
import {
  CalendarCheck,
  CarFront,
  Cpu,
  LayoutDashboard,
  MapPinned,
  MessageSquareQuote,
  MessagesSquare,
  Receipt,
  SlidersHorizontal,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

// Custom icons (PNG, white on transparent) — brightness-0 turns them black when active
import workspaceIcon from '@/assets/icons/workspace.svg';
import helpdeskIcon from '@/assets/icons/helpdesk.svg';
import paymentsIcon from '@/assets/icons/payment.svg';
import directoryIcon from '@/assets/icons/directory.svg';
import outreachIcon from '@/assets/icons/outreach.svg';
import growthIcon from '@/assets/icons/growth.svg';
import administrationIcon from '@/assets/icons/Administrator.svg';

// Naye Operation SVG icons imports
import rideSetupIcon from '@/assets/icons/rideSetup.svg';
import pricingModelIcon from '@/assets/icons/pricingModel.svg';
import serviceAreasIcon from '@/assets/icons/serviceAreas.svg';
import driverSettingsIcon from '@/assets/icons/driverSettings.svg';
import cancellationIcon from '@/assets/icons/cancellationIcon.png';
import userPayment from '@/assets/icons/user_payments.svg';
import driverPayment from '@/assets/icons/driver_payouts.svg';
import Rewards from '@/assets/icons/rewardsIcon.svg';
import geoDeals from '@/assets/icons/geoDeals.svg';
import blogUpdates from '@/assets/icons/blogUpdates.svg';
import userAnalyticsIcon from '@/assets/icons/userAnalytics.svg';
import userDirectoryIcon from '@/assets/icons/userDirectory.svg';
import driverDirectoryIcon from '@/assets/icons/driverDirectory.svg';
import operationIcon from '@/assets/icons/operationTab.svg'
import { paths } from './paths';

/** A Lucide icon component, or the imported path of a custom image. */
export type MenuIcon = LucideIcon | string;

export interface SubMenuItem {
  label: string;
  to: string;
  icon: MenuIcon;
  permission?: string;
}  

export interface MenuSection {
  label: string;
  icon: MenuIcon;
  base: string;
  to: string;
  items: SubMenuItem[];
}

export const MENU_SECTIONS: MenuSection[] = [
  // Dashboard — Lucide
  { label: 'Dashboard', icon: LayoutDashboard, base: paths.dashboard, to: paths.dashboard, items: [] },

  {
    label: 'Workspace',
    icon: workspaceIcon,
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

  {
    label: 'Helpdesk',
    icon: helpdeskIcon,
    base: paths.helpdesk,
    to: paths.helpdeskInbox,
    items: [
      {
        label: 'Conversations',
        to: paths.helpdeskInbox,
        icon: MessagesSquare,
        permission: 'support.conversation.view',
      },
      {
        label: 'Quick replies',
        to: paths.helpdeskQuickReplies,
        icon: MessageSquareQuote,
        permission: 'support.quick_reply.manage',
      },
      {
        label: 'Settings',
        to: paths.helpdeskCategories,
        icon: SlidersHorizontal,
        permission: 'support.settings.manage',
      },
    ],
  },
  {
    label: 'Payments',
    icon: paymentsIcon,
    base: paths.payments,
    to: paths.paymentsUser,
    items: [
      { label: 'User Payments', to: paths.paymentsUser, icon: userPayment },
      { label: 'Driver Payouts', to: paths.paymentsDriver, icon: driverPayment },
    ],
  },
  { 
    label: 'Directory', 
    icon: directoryIcon, 
    base: paths.directory, 
    to: paths.directoryUserAnalytics, 
    items: [
      { label: 'User Analytics', to: paths.directoryUserAnalytics, icon: userAnalyticsIcon },
      { label: 'User Directory', to: paths.directoryUserDirectory, icon: userDirectoryIcon },
      { label: 'Driver Directory', to: paths.directoryDriverDirectory, icon: driverDirectoryIcon },
    ] 
  },
  { label: 'Outreach', icon: outreachIcon, base: paths.outreach, to: paths.outreach, items: [] },
  {
    label: 'Growth',
    icon: growthIcon,
    base: paths.growth,
    to: paths.growthGeoDeals, // Default redirect to Geo Deals
    items: [
      { label: 'Rewards', to: paths.growthRewards, icon: Rewards },
      { label: 'Geo Deals', to: paths.growthGeoDeals, icon: geoDeals },
      { label: 'Blog Uploads', to: paths.growthBlogUploads, icon: blogUpdates },
    ],
  },

  // Operation — ab yahan custom SVG icons lag gaye hain
  
  {
    label: 'Operation',
    icon: operationIcon,
    base: paths.operation,
    to: paths.operation,
    items: [
      { 
        label: 'Ride Setup', 
        to: paths.operationRideCategories, 
        icon: rideSetupIcon,
        permission: 'content.services.read' 
      },
      { 
        label: 'Pricing Model', 
        to: paths.operationPricingModel, 
        icon: pricingModelIcon,
        permission: 'pricing.rates.read' 
      },
      { 
        label: 'Service Areas', 
        to: paths.operationServiceAreas, 
        icon: serviceAreasIcon,
        permission: 'pricing.provinces.read' 
      },
      { 
        label: 'Driver Settings', 
        to: paths.operationDriverSettings, 
        icon: driverSettingsIcon,
        permission: 'drivers.settings.read' 
      },
      { 
        label: 'Cancellation', 
        to: paths.operationCancellation, 
        icon: cancellationIcon,
        permission: 'operations.cancellation-policy.read' 
      },
    ],
  },

  /**
   * ELAYA. Its own rail item, as the console design has it — the agent is not a setting of the
   * helpdesk: it answers riders and drivers, costs money, and is switched on and off by itself.
   *
   * No `permission` on either row. `ai.settings.*` is enforced on the API, and gating the rail on
   * a permission row that may not exist yet would hide the console from the person who has to
   * turn the agent on.
   */
  {
    label: 'ELAYA',
    icon: Sparkles,
    base: paths.elaya,
    to: paths.elayaUsage,
    items: [
      { label: 'Usage', to: paths.elayaUsage, icon: Receipt },
      { label: 'Settings', to: paths.elayaSettings, icon: Cpu },
    ],
  },

  {
    label: 'Administration',
    icon: administrationIcon,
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
