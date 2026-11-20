import type { ReactNode } from "react";
import { Container } from "@repo/ui";
import { AuthBanner } from "./components/auth-banner";

export const RenterAuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <Container as="section" className="grid grid-cols-1 lg:grid-cols-2">
      <Container className="flex min-h-[60vh] justify-center bg-surface px-4 py-10 md:py-14 lg:min-h-160 lg:py-16">
        <Container className="flex w-full max-w-100 flex-col">
          {children}
        </Container>
      </Container>
      <AuthBanner />
    </Container>
  );
};
