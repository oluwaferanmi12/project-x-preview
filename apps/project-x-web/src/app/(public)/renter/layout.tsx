import type { ReactNode } from "react";
import { PublicShell } from "@/features/guest/components/public-shell";
import { RenterAuthLayout } from "@/features/renter/auth/renter-auth-layout";

// Renter ("Rent a home") auth + onboarding. Home owners use the original
// flow under (auth) — "List a property".
export default function RenterLayout({ children }: { children: ReactNode }) {
  return (
    <PublicShell>
      <RenterAuthLayout>{children}</RenterAuthLayout>
    </PublicShell>
  );
}
