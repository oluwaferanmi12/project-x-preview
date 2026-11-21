import { AuthFooterLink } from "@/features/renter/auth/components/auth-footer-link";
import { RENTER_EXPLORE_ROUTE } from "@/features/renter/auth/renter-auth.constants";

export const SkipPrompt = () => (
  <AuthFooterLink
    prompt="You can explore properties yourself."
    linkText="Skip"
    href={RENTER_EXPLORE_ROUTE}
    className="mt-8"
  />
);
