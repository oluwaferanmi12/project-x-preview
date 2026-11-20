import { SavedPropertiesScreen } from "@/features/renter/account/screens/saved-properties.screen";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Saved Properties" };

export default function Page() {
  return <SavedPropertiesScreen />;
}
