"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ProfileDropdown } from "@/features/home-owner/navbar/profile-dropdown";
import { RENTER_AUTH_ROUTES } from "@/features/renter/auth/renter-auth.constants";
import { RENTER_MENU_LINKS } from "./renter-menu.constants";
import { RenterMenuHeader } from "./renter-menu-header";

/** Desktop profile dropdown for signed-in renters. */
export const RenterProfileMenu = ({ children }: { children: ReactNode }) => {
  const router = useRouter();

  return (
    <ProfileDropdown
      header={<RenterMenuHeader />}
      logoutRedirectTo={RENTER_AUTH_ROUTES.login}
      items={RENTER_MENU_LINKS.map(({ label, href, icon: Icon }) => ({
        key: href,
        label,
        icon: <Icon size={20} className="text-primary" />,
        onClick: () => router.push(href),
      }))}
    >
      {children}
    </ProfileDropdown>
  );
};
