import type { SelectOption } from "@repo/ui";
import type { PasswordRules } from "./renter-auth.utils";

export const AUTH_BANNER_TAGLINE =
  "A better way to find your next home. Skip the usual hassle!";

export const OTP_RESEND_SECONDS = 50;

export const DEFAULT_COUNTRY_CODE = "+234";

export const COUNTRY_CODE_OPTIONS: SelectOption[] = [
  { label: "🇳🇬 +234", value: "+234" },
];

export const PASSWORD_REQUIREMENTS: {
  rule: keyof PasswordRules;
  label: string;
}[] = [
  { rule: "hasLowercase", label: "Lowercase" },
  { rule: "hasUppercase", label: "Uppercase" },
  { rule: "hasNumber", label: "Number" },
  { rule: "hasMinLength", label: "8 characters" },
  { rule: "hasSpecialChar", label: "Special characters" },
];

export const RENTER_AUTH_ROUTES = {
  login: "/renter/login",
  register: "/renter/register",
  verifyAccount: "/renter/verify-account",
  accountCreated: "/renter/account-created",
  forgotPassword: "/renter/forgot-password",
  forgotPasswordVerify: "/renter/forgot-password-verify",
  createNewPassword: "/renter/create-new-password",
  recoverySuccess: "/renter/account-recovery-success",
  getStarted: "/renter/get-started",
  preferences: "/renter/get-started/preferences",
} as const;

// Where a signed-in renter lands. Registered renters keep browsing the
// guest experience, with their profile in the navbar.
export const RENTER_HOME_ROUTE = "/";

// "You can explore properties yourself" — skips the Get Started flow.
export const RENTER_EXPLORE_ROUTE = "/available-properties";
