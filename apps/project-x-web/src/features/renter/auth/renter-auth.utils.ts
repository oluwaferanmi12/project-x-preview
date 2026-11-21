export type PasswordRules = {
  hasLowercase: boolean;
  hasUppercase: boolean;
  hasNumber: boolean;
  hasMinLength: boolean;
  hasSpecialChar: boolean;
};

export const getPasswordRules = (password: string): PasswordRules => ({
  hasLowercase: /[a-z]/.test(password),
  hasUppercase: /[A-Z]/.test(password),
  hasNumber: /[0-9]/.test(password),
  hasMinLength: password.length >= 8,
  hasSpecialChar: /[^a-zA-Z0-9]/.test(password),
});

export const isPasswordStrong = (password: string) =>
  Object.values(getPasswordRules(password)).every(Boolean);

/** Returns the first unmet password rule as a message, or "" when valid. */
export const getPasswordError = (password: string): string => {
  if (!password) return "Password is required";
  const rules = getPasswordRules(password);
  if (!rules.hasMinLength) return "Password must be at least 8 characters";
  if (!rules.hasLowercase)
    return "Password must contain at least one lowercase letter";
  if (!rules.hasUppercase)
    return "Password must contain at least one uppercase letter";
  if (!rules.hasNumber) return "Password must contain at least one number";
  if (!rules.hasSpecialChar)
    return "Password must contain at least one special character";
  return "";
};

/** Strips formatting and a leading trunk "0", then prefixes the country code. */
export const toInternationalPhone = (countryCode: string, phone: string) =>
  `${countryCode}${phone.replace(/\D/g, "").replace(/^0/, "")}`;

export const startGoogleAuth = () => {
  window.location.href = `${process.env.NEXT_PUBLIC_PLAIN_BASE_URL}/oauth2/authorization/google`;
};
