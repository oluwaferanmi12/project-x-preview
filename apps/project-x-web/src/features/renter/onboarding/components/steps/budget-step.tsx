import { Container, Select } from "@repo/ui";
import { NumberHeader } from "@/features/home-owner/properties/components/nuggets/number-header";
import type { RentPaymentFrequency } from "@/features/home-owner/properties/types/property.types";
import {
  PAYMENT_FREQUENCY_OPTIONS,
  RENT_RANGE_OPTIONS,
} from "../../onboarding.constants";
import type { StepProps } from "./step.types";

export const BudgetStep = ({ preferences, onChange }: StepProps) => {
  return (
    <>
      <NumberHeader serialNo="4" text="What’s your preferred rent range?" />
      <Container className="mb-4 mt-6">
        <Select
          label="Preferred rent range"
          hideLabel
          value={preferences.rentRange}
          options={[
            { label: "Select a rent range", value: "" },
            ...RENT_RANGE_OPTIONS,
          ]}
          onChange={({ target }) => onChange({ rentRange: target.value })}
        />
      </Container>
      <NumberHeader serialNo="5" text="How often do you prefer to pay?" />
      <Container className="mt-6">
        <Select
          label="Payment frequency"
          hideLabel
          value={preferences.rentPaymentFrequency}
          options={[
            { label: "Monthly, biannually or annually", value: "" },
            ...PAYMENT_FREQUENCY_OPTIONS,
          ]}
          onChange={({ target }) =>
            onChange({
              rentPaymentFrequency: target.value as RentPaymentFrequency | "",
            })
          }
        />
      </Container>
    </>
  );
};
