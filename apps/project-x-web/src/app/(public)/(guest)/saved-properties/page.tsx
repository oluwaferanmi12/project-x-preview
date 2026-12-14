import { AuthProvider } from "@/features/auth/providers/AuthProvider";
import { SavedPropertiesScreen } from "@/features/saved-properties/screens/saved-properties.screen";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Saved Properties" };

// Saved properties belong to any signed-in user (renter or home owner), so
// signed-out visitors are sent to pick which account to sign in with.
export default function Page() {
  return (
    <AuthProvider redirectTo="/choose-option">
      <SavedPropertiesScreen />
    </AuthProvider>
  );
}
