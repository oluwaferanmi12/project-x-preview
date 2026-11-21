import type { RenterPreferences } from "../../onboarding.types";

export type StepProps = {
  preferences: RenterPreferences;
  onChange: (updates: Partial<RenterPreferences>) => void;
};
