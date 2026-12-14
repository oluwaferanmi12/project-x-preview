import { ProfileScreen } from "@/features/home-owner/profile/screens/profile-screen";
import { RenterProfileScreen } from "@/features/renter/account/screens/profile.screen";
import { GeneralSpacer } from "@repo/ui";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Your Profile" };

export default function Page() {
  return (
    <GeneralSpacer>
      <ProfileScreen />
    </GeneralSpacer>
    // <RenterProfileScreen />
  );
}
