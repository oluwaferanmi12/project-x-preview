import type { ReactNode } from "react";
import { Container } from "@repo/ui";
import { ForceLightTheme } from "@/context/ForceLightTheme";
import { Navbar } from "./navbar";
import { HomeFooter } from "./homepage/footer";

// Shared chrome for every public page (guest browsing + auth flows).
// Public views are always light, even if the visitor's saved or OS
// preference is dark. Renter pages (`fromRenter`) skip the footer.
export const PublicShell = ({
  children,
  fromRenter,
}: {
  children: ReactNode;
  fromRenter?: boolean;
}) => {
  return (
    <Container className="bg-background h-full min-h-screen overflow-x-clip">
      <ForceLightTheme />
      <Navbar />
      {children}
      {fromRenter ? null : <HomeFooter />}
    </Container>
  );
};
