"use client";

import { BellBadge, ChevronArrowDown, OutlineMessages } from "@repo/icons";
import { Container, Text } from "@repo/ui";
import { getInitials } from "@repo/utils";
import { RenterProfileMenu } from "@/features/renter/navigation/renter-profile-menu";
import { useAuthStore } from "@/store/useAuthStore";

// Shown in the public navbar once a user is signed in, in place of the
// "List a property" / "Rent a home" calls to action.
export const NavbarProfileActions = () => {
  const user = useAuthStore((s) => s.user);

  return (
    <Container className="flex items-center gap-4">
      <BellBadge className="text-primary" aria-label="Notifications" />
      <OutlineMessages className="text-primary" aria-label="Messages" />
      {/* On mobile the profile lives in the slide-in drawer instead. */}
      <Container className="hidden lg:block">
        <RenterProfileMenu>
          <Container className="flex items-center justify-center rounded-xl bg-p50 p-2">
            <Text tone="p300" variant="h4">
              {user ? getInitials(user.firstName, user.lastName) : ""}
            </Text>
          </Container>
          <ChevronArrowDown className="text-secondary" />
        </RenterProfileMenu>
      </Container>
    </Container>
  );
};
