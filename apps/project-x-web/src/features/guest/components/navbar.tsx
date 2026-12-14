"use client";

import { useState } from "react";
import { CloseIcon, LogoPlaceholderIcon, Menu } from "@repo/icons";
import { Button, Container, GeneralSpacer, Text } from "@repo/ui";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { RENTER_AUTH_ROUTES } from "@/features/renter/auth/renter-auth.constants";
import { useAuthStore } from "@/store/useAuthStore";
import { NavbarProfileActions } from "./navbar-profile-actions";
import { RenterMobileDrawer } from "@/features/renter/navigation/renter-mobile-drawer";

// "List a property" → home-owner auth flow; "Rent a home" → renter auth flow.
const LIST_PROPERTY_ROUTE = "/login";
const RENT_HOME_ROUTE = RENTER_AUTH_ROUTES.login;

const NAV_ITEMS = [
  { text: "Available Properties", link: "/available-properties" },
  { text: "How It Works", link: "/how-it-works" },
  { text: "Coverage", link: "/coverage" },
  { text: "Contact us", link: "/contact-us" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const goTo = (route: string) => {
    setOpen(false);
    router.push(route);
  };
  const isActive = (link: string) => !!link && pathname.startsWith(link);
  const isSignedIn = useAuthStore((s) => s._hasHydrated && s.isAuthenticated);

  // Mobile menu toggle, shown to everyone below lg: signed-in users get the
  // renter drawer, guests get the dropdown with the auth buttons.
  const menuButton = (
    <Button
      variant="transparent"
      shorter
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      onClick={() => setOpen((prev) => !prev)}
      className="text-primary lg:hidden"
    >
      {open ? <CloseIcon size={24} /> : <Menu size={24} />}
    </Button>
  );

  return (
    <Container className="sticky top-0 z-60 bg-surface py-4.5 ">
      <GeneralSpacer>
        <Container className="flex items-center justify-between">
          <Link href="/" aria-label="Go to home page">
            <LogoPlaceholderIcon className="text-primary" />
          </Link>

          <Container className="hidden items-center lg:flex">
            {NAV_ITEMS.map((item) => (
              <Link key={item.text} href={item.link} className="group">
                <Container className="px-3 py-2">
                  <Text
                    variant="action-button"
                    tone="p300"
                    className={`transition-colors group-hover:text-s300! ${isActive(item.link) ? "text-s300!" : ""}`}
                  >
                    {item.text}
                  </Text>
                </Container>
              </Link>
            ))}
          </Container>

          {isSignedIn ? (
            <Container className="flex items-center gap-2">
              <NavbarProfileActions />
              {menuButton}
            </Container>
          ) : (
            <>
              <Container className="hidden items-center gap-5 lg:flex">
                <Button
                  variant="secondary"
                  shorter
                  title="List a property"
                  onClick={() => goTo(LIST_PROPERTY_ROUTE)}
                >
                  List a property
                </Button>
                <Button
                  shorter
                  title="Rent a home"
                  onClick={() => goTo(RENT_HOME_ROUTE)}
                >
                  Rent a home
                </Button>
              </Container>
              {menuButton}
            </>
          )}
        </Container>
      </GeneralSpacer>

      {isSignedIn ? (
        <RenterMobileDrawer
          open={open}
          onClose={() => setOpen(false)}
          onNavigate={goTo}
          siteLinks={NAV_ITEMS}
        />
      ) : null}

      {open && !isSignedIn && (
        <Container className="absolute inset-x-0 top-full z-50 border-t border-line bg-surface pb-5 shadow-lg lg:hidden">
          <GeneralSpacer>
            <Container className="flex flex-col pt-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.text}
                  href={item.link}
                  className="group"
                  onClick={() => setOpen(false)}
                >
                  <Container className="py-3">
                    <Text
                      variant="action-button"
                      tone="p300"
                      className={`transition-colors group-hover:!text-s300 ${isActive(item.link) ? "!text-s300" : ""}`}
                    >
                      {item.text}
                    </Text>
                  </Container>
                </Link>
              ))}
            </Container>
            {isSignedIn ? null : (
              <Container className="mt-3 flex flex-col gap-3">
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={() => goTo(LIST_PROPERTY_ROUTE)}
                >
                  List a property
                </Button>
                <Button fullWidth onClick={() => goTo(RENT_HOME_ROUTE)}>
                  Rent a home
                </Button>
              </Container>
            )}
          </GeneralSpacer>
        </Container>
      )}
    </Container>
  );
};
