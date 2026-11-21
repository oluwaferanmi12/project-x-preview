import { ReviewedPropertiesScreen } from "@/features/renter/account/screens/reviewed-properties.screen";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Reviewed Properties" };

export default function Page() {
  return <ReviewedPropertiesScreen />;
}
