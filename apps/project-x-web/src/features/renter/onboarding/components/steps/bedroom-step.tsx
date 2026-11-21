import { Container } from "@repo/ui";
import { NumberHeader } from "@/features/home-owner/properties/components/nuggets/number-header";
import { BEDROOM_OPTIONS } from "../../onboarding.constants";
import { OptionRow } from "../option-row";
import type { StepProps } from "./step.types";

export const BedroomStep = ({ preferences, onChange }: StepProps) => {
  return (
    <>
      <NumberHeader serialNo="3" text="How much space do you need?" />
      <Container className="mt-6 flex flex-col gap-3">
        {BEDROOM_OPTIONS.map((option) => (
          <OptionRow
            key={option.label}
            type="radio"
            name="bedroomCount"
            label={option.label}
            checked={preferences.bedroomCount === option.value}
            onChange={() => onChange({ bedroomCount: option.value })}
          />
        ))}
      </Container>
    </>
  );
};
