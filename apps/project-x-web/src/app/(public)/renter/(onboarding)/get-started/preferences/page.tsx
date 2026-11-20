import { PreferencesScreen } from "@/features/renter/onboarding/screens/preferences.screen";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Your Preferences" };

export default function Page() {
  return <PreferencesScreen />;
}
