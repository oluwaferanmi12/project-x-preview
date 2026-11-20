"use client";

import { useRouter } from "next/navigation";
import { AuthStatus } from "../components/auth-status";
import { RENTER_AUTH_ROUTES } from "../renter-auth.constants";

function RenterAccountCreatedScreen() {
  const router = useRouter();

  return (
    <AuthStatus
      title="Account created successfully"
      description="You can proceed into the application to begin exploring or listing properties"
      actionLabel="Get Started"
      onAction={() => router.push(RENTER_AUTH_ROUTES.getStarted)}
    />
  );
}

export default RenterAccountCreatedScreen;
