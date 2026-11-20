"use client";

import { useEffect, type ReactNode } from "react";
import { Container, Text } from "@repo/ui";
import { ProfileSwitchWrapper } from "@/features/home-owner/navbar/profile-switch-wrapper";
import { LogoutWrapper } from "@/features/home-owner/navbar/logout-wrapper";
import { RENTER_AUTH_ROUTES } from "@/features/renter/auth/renter-auth.constants";
import { RENTER_MENU_LINKS } from "./renter-menu.constants";
import { RenterMenuHeader } from "./renter-menu-header";

type RenterMobileDrawerProps = {
  open: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
  /** The public site links (Available Properties, How It Works, …). */
  siteLinks: { text: string; link: string }[];
};

const MenuButton = ({
  onClick,
  children,
}: {
  onClick: () => void;
  children: ReactNode;
}) => (
  <Container
    as="button"
    type="button"
    onClick={onClick}
    className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-2 py-3 text-left transition-colors hover:bg-p50"
  >
    {children}
  </Container>
);

/** Mobile slide-in menu for signed-in renters. */
export const RenterMobileDrawer = ({
  open,
  onClose,
  onNavigate,
  siteLinks,
}: RenterMobileDrawerProps) => {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {open ? (
        <Container
          className="fixed inset-0 z-1100 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      ) : null}

      <Container
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        className={`fixed left-0 top-0 z-1200 flex h-dvh w-[90%] max-w-82.5 flex-col bg-background transition-transform duration-300 lg:hidden ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <RenterMenuHeader onClose={onClose} />

        <Container className="flex-1 overflow-y-auto px-4 py-5">
          <Container className="flex flex-col">
            {siteLinks.map((item) => (
              <MenuButton key={item.link} onClick={() => onNavigate(item.link)}>
                <Text variant="action-label" tone="primary">
                  {item.text}
                </Text>
              </MenuButton>
            ))}
          </Container>

          <Container className="my-4 h-px bg-line" />

          <Container className="flex flex-col">
            {RENTER_MENU_LINKS.map(({ label, href, icon: Icon }) => (
              <MenuButton key={href} onClick={() => onNavigate(href)}>
                <Icon size={20} className="text-primary" />
                <Text variant="action-label" tone="primary">
                  {label}
                </Text>
              </MenuButton>
            ))}
          </Container>

          <Container className="my-4 border-y border-line py-4">
            <ProfileSwitchWrapper />
          </Container>
          <LogoutWrapper redirectTo={RENTER_AUTH_ROUTES.login} />
        </Container>
      </Container>
    </>
  );
};
