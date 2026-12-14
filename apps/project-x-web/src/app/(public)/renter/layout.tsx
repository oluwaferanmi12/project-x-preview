import type { ReactNode } from "react";
import { PublicShell } from "@/features/guest/components/public-shell";

// Renter ("Rent a home") area: auth, onboarding and account pages, all in the
// public site chrome. Home owners use the original flow under (auth).
export default function RenterLayout({ children }: { children: ReactNode }) {
  return <PublicShell fromRenter>{children}</PublicShell>;
}
