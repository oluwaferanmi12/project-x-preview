import type { ReactNode } from "react";
import { AuthProvider } from "@/features/auth/providers/AuthProvider";
import { RenterAuthLayout } from "@/features/renter/auth/renter-auth-layout";
import { RENTER_AUTH_ROUTES } from "@/features/renter/auth/renter-auth.constants";

// Signed-in only: account-created and the "Get Started" preferences flow.
export default function RenterOnboardingLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AuthProvider redirectTo={RENTER_AUTH_ROUTES.login}>
      <RenterAuthLayout>{children}</RenterAuthLayout>
    </AuthProvider>
  );
}
