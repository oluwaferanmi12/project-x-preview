import { RenterAccountRecoveredSuccessScreen } from "@/features/renter/auth/screens/account-recovered-success.screen";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Account Recovered" };

export default function Page() {
  return <RenterAccountRecoveredSuccessScreen />;
}
