"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";

function GuestLoader() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-line border-t-p300" />
    </div>
  );
}

export function GuestGuard({
  children,
  redirectTo = "/properties",
  entryOnly = false,
}: {
  children: React.ReactNode;
  redirectTo?: string;
  /**
   * Only bounce users who were already signed in when they arrived.
   * Lets a flow sign the user in mid-way (e.g. OTP verification) and
   * handle its own next navigation without the guard racing it.
   */
  entryOnly?: boolean;
}) {
  const { isAuthenticated, _hasHydrated } = useAuthStore();
  const router = useRouter();
  // Auth state at the moment the guard mounted (null until the persisted
  // store has rehydrated). Later sign-ins don't change it.
  const [authenticatedOnEntry, setAuthenticatedOnEntry] = useState<
    boolean | null
  >(() => {
    const state = useAuthStore.getState();
    return state._hasHydrated ? state.isAuthenticated : null;
  });

  useEffect(() => {
    if (authenticatedOnEntry !== null) return;
    return useAuthStore.persist.onFinishHydration((state) =>
      setAuthenticatedOnEntry(state.isAuthenticated),
    );
  }, [authenticatedOnEntry]);

  const shouldRedirect = entryOnly
    ? authenticatedOnEntry === true
    : isAuthenticated;

  useEffect(() => {
    if (_hasHydrated && shouldRedirect) {
      router.replace(redirectTo);
    }
  }, [_hasHydrated, shouldRedirect, router, redirectTo]);

  // Wait for Zustand to rehydrate — prevents the auth page from flashing
  // before the redirect fires for already-authenticated users
  if (
    !_hasHydrated ||
    (entryOnly && authenticatedOnEntry === null) ||
    shouldRedirect
  ) {
    return <GuestLoader />;
  }

  return <>{children}</>;
}
