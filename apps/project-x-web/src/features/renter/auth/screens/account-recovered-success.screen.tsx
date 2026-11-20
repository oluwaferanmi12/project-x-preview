"use client";

import { useRouter } from "next/navigation";
import { AuthStatus } from "../components/auth-status";
import { RENTER_AUTH_ROUTES } from "../renter-auth.constants";

export const RenterAccountRecoveredSuccessScreen = () => {
  const router = useRouter();

  return (
    <AuthStatus
      title="Account recovery successful"
      description="Your password has been changed successfully, proceed to log in with your new password"
      actionLabel="Continue to Log In"
      onAction={() => router.replace(RENTER_AUTH_ROUTES.login)}
    />
  );
};
