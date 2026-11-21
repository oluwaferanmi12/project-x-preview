import type { ReactNode } from "react";
import { PublicShell } from "@/features/guest/components/public-shell";
import { CurrentLocationProvider } from "@/context/CurrentLocationContext";
import { LocationPermissionBanner } from "@/features/guest/components/location-permission-banner";

export default function GuestLayout({ children }: { children: ReactNode }) {
  return (
    <CurrentLocationProvider>
      <PublicShell>
        {children}
        <LocationPermissionBanner />
      </PublicShell>
    </CurrentLocationProvider>
  );
}
