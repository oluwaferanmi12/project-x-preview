import { Suspense } from "react";
import AvailablePropertiesScreen from "@/features/guest/screens/available-properties.screen";

export default function AvailablePropertiesPage() {
  // The screen reads the URL's search params, which Next.js requires to be
  // inside a Suspense boundary.
  return (
    <Suspense>
      <AvailablePropertiesScreen />
    </Suspense>
  );
}
