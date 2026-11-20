import { RenterRegisterScreen } from "@/features/renter/auth/screens/register.screen";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Create an Account" };

export default function Page() {
  return <RenterRegisterScreen />;
}
