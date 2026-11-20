import RenterAccountCreatedScreen from "@/features/renter/auth/screens/account-created.screen";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Account Created" };

export default function Page() {
  return <RenterAccountCreatedScreen />;
}
