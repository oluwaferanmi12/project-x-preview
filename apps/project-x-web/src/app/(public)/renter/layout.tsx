import type { ReactNode } from "react";
import { GuestGuard } from "@/features/auth/providers/GuestGuard";
import { PublicShell } from "@/features/guest/components/public-shell";
import { RenterAuthLayout } from "@/features/renter/auth/renter-auth-layout";
import { RENTER_HOME_ROUTE } from "@/features/renter/auth/renter-auth.constants";

// Auth flow for renters ("Rent a home"). Home owners use the original
// flow under (auth) — "List a property".
export default function RenterAuthRouteLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <GuestGuard redirectTo={RENTER_HOME_ROUTE}>
      <PublicShell>
        <RenterAuthLayout>{children}</RenterAuthLayout>
      </PublicShell>
    </GuestGuard>
  );
}
