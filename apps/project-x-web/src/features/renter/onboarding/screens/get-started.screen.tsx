"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button, Container } from "@repo/ui";
import { AuthHeader } from "@/features/renter/auth/components/auth-header";
import { RENTER_AUTH_ROUTES } from "@/features/renter/auth/renter-auth.constants";
import { GET_STARTED_ILLUSTRATION } from "../onboarding.constants";
import { SkipPrompt } from "../components/skip-prompt";

export function GetStartedScreen() {
  const router = useRouter();

  return (
    <Container>
      {GET_STARTED_ILLUSTRATION ? (
        <Container className="mb-8">
          <Image
            src={GET_STARTED_ILLUSTRATION}
            alt=""
            width={168}
            height={96}
            priority
          />
        </Container>
      ) : null}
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
