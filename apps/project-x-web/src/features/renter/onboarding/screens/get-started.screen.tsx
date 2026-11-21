"use client";

import { useRouter } from "next/navigation";
import { Button, Container } from "@repo/ui";
import { AuthHeader } from "@/features/renter/auth/components/auth-header";
import { RENTER_AUTH_ROUTES } from "@/features/renter/auth/renter-auth.constants";
import GetStartedIllustration from "@/assets/svgs/get_started_illus.svg";
import { SkipPrompt } from "../components/skip-prompt";

export function GetStartedScreen() {
  const router = useRouter();

  return (
    <Container>
      <Container className="mb-8">
        <GetStartedIllustration
          aria-hidden="true"
          className="h-auto w-42 max-w-full"
        />
      </Container>
      <AuthHeader
        title="Find properties made for you"
        description="Tell us a little about what you’re looking for and we’ll recommend properties that match your preferences."
      />
      <Button fullWidth onClick={() => router.push(RENTER_AUTH_ROUTES.preferences)}>
        Get Started
      </Button>
      <SkipPrompt />
    </Container>
  );
}
