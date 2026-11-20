import type { ComponentType } from "react";
import { BookmarkIcon, OutlineStar, ProfileIcon } from "@repo/icons";

export type RenterMenuLink = {
  label: string;
  href: string;
  icon: ComponentType<{ size?: number; className?: string }>;
};

export const RENTER_MENU_LINKS: RenterMenuLink[] = [
  // TODO: the renter profile page hasn't been designed yet.
  { label: "Profile", href: "/renter/profile", icon: ProfileIcon },
  {
    label: "Saved Properties",
    href: "/renter/saved-properties",
    icon: BookmarkIcon,
  },
  {
    label: "Reviewed Properties",
    href: "/renter/reviewed-properties",
    icon: OutlineStar,
  },
];

export const RENTER_MENU_BACKGROUND = "/menu-drawer-background-renter.svg";
