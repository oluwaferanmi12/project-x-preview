import { Suspense } from "react";
import AvailablePropertiesScreen from "@/features/guest/screens/available-properties.screen";

export default function AvailablePropertiesPage() {
  return (
    <Suspense fallback={null}>
      <AvailablePropertiesScreen />
    </Suspense>
  );
}
