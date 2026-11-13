import type { ReactNode } from "react";
import { ForceLightTheme } from "@/context/ForceLightTheme";
import { Navbar } from "@/features/guest/components/navbar";
import { Container, GeneralSpacer } from "@repo/ui";
import { HomeFooter } from "@/features/guest/components/homepage/footer";
import { CurrentLocationProvider } from "@/context/CurrentLocationContext";
import { LocationPermissionBanner } from "@/features/guest/components/location-permission-banner";

// Landing page and guest views are always light, even if the visitor's
// saved or OS preference is dark.
export default function GuestLayout({ children }: { children: ReactNode }) {
  return (
    <CurrentLocationProvider>
      <Container className="bg-background h-full min-h-screen overflow-x-clip">
        <ForceLightTheme />
        <Navbar />
        {children}
        <HomeFooter />
        <LocationPermissionBanner />
      </Container>
    </CurrentLocationProvider>
  );
}
