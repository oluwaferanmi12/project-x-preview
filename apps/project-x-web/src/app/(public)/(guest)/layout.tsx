import type { ReactNode } from "react";
import { PublicShell } from "@/features/guest/components/public-shell";

export default function GuestLayout({ children }: { children: ReactNode }) {
  return <PublicShell>{children}</PublicShell>;
}
