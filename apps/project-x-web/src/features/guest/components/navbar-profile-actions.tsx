"use client";

import { BellBadge, ChevronArrowDown, OutlineMessages } from "@repo/icons";
import { Container, Text } from "@repo/ui";
import { getInitials } from "@repo/utils";
import { ProfileDropdown } from "@/features/home-owner/navbar/profile-dropdown";
import { useAuthStore } from "@/store/useAuthStore";

// Shown in the public navbar once a user is signed in, in place of the
// "List a property" / "Rent a home" calls to action.
export const NavbarProfileActions = () => {
  const user = useAuthStore((s) => s.user);

  return (
    <Container className="flex items-center gap-4">
      <BellBadge className="text-primary" aria-label="Notifications" />
      <OutlineMessages className="text-primary" aria-label="Messages" />
      <ProfileDropdown>
        <Container className="flex items-center justify-center rounded-xl bg-p50 p-2">
          <Text tone="p300" variant="h4">
            {user ? getInitials(user.firstName, user.lastName) : ""}
          </Text>
        </Container>
        <ChevronArrowDown className="text-secondary" />
      </ProfileDropdown>
    </Container>
  );
};
