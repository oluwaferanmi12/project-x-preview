import { Container } from "@repo/ui";
import { PASSWORD_REQUIREMENTS } from "../renter-auth.constants";
import type { PasswordRules } from "../renter-auth.utils";
import { PasswordRequirement } from "@/features/auth/components/password-requirement";

export const PasswordRequirements = ({ rules }: { rules: PasswordRules }) => {
  return (
    <Container className="mb-6 flex flex-wrap items-center gap-2">
      {PASSWORD_REQUIREMENTS.map(({ rule, label }) => (
        <PasswordRequirement key={rule} value={label} active={rules[rule]} />
      ))}
    </Container>
  );
};
