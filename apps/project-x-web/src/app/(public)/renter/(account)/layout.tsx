import type { ReactNode } from "react";
import { AuthProvider } from "@/features/auth/providers/AuthProvider";
import { RENTER_AUTH_ROUTES } from "@/features/renter/auth/renter-auth.constants";

// Signed-in renter pages: profile, saved and reviewed properties.
export default function RenterAccountLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AuthProvider redirectTo={RENTER_AUTH_ROUTES.login}>{children}</AuthProvider>
  );
}
