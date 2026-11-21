import { RenterProfileScreen } from "@/features/renter/account/screens/profile.screen";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Your Profile" };

export default function Page() {
  return <RenterProfileScreen />;
}
