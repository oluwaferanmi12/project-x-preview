import { GetStartedScreen } from "@/features/renter/onboarding/screens/get-started.screen";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Get Started" };

export default function Page() {
  return <GetStartedScreen />;
}
