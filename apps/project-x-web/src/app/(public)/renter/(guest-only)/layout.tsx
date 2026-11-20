import type { ReactNode } from "react";
import { GuestGuard } from "@/features/auth/providers/GuestGuard";
import { RenterAuthLayout } from "@/features/renter/auth/renter-auth-layout";
import { RENTER_HOME_ROUTE } from "@/features/renter/auth/renter-auth.constants";

// Signed-out only. `entryOnly` lets verification sign the user in and move
// on to account-created without the guard redirecting first.
export default function RenterGuestOnlyLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <GuestGuard redirectTo={RENTER_HOME_ROUTE} entryOnly>
      <RenterAuthLayout>{children}</RenterAuthLayout>
    </GuestGuard>
  );
}
