import { Container, Input, Select } from "@repo/ui";
import { NumberHeader } from "@/features/home-owner/properties/components/nuggets/number-header";
import {
  useGetLGA,
  useGetStates,
} from "@/features/general/hooks/general.hooks";
import type { StepProps } from "./step.types";

export const LocationStep = ({ preferences, onChange }: StepProps) => {
  const { data: states, isLoading: isLoadingStates } = useGetStates();
  const { data: lgas, isFetching: isLoadingLgas } = useGetLGA(
    preferences.stateId,
  );

  return (
    <>
      <NumberHeader serialNo="1" text="Where is this property located" />
      <Container className="mt-6">
        <Select
          label="State"
          hideLabel
          searchable
          searchPlaceholder="Search state..."
          loading={isLoadingStates}
          loadingText="Loading states..."
          value={preferences.stateId}
          options={[
            { label: "State", value: "" },
            ...(states ?? []).map((state) => ({
              label: state.name,
              value: state.id,
            })),
          ]}
          onChange={({ target }) =>
            onChange({ stateId: target.value, lgaId: "" })
          }
        />
        <Select
          label="Local Government Area"
          hideLabel
          searchable
          searchPlaceholder="Search LGA..."
          disabled={!preferences.stateId}
          loading={isLoadingLgas}
          loadingText="Loading local governments..."
          value={preferences.lgaId}
          options={[
            { label: "Local Government Area", value: "" },
            ...(lgas ?? []).map((lga) => ({ label: lga.name, value: lga.id })),
          ]}
          onChange={({ target }) => onChange({ lgaId: target.value })}
        />
        <Input
          label="Area/Neighbourhood"
          hideLabel
          placeholder="Area/Neighbourhood"
          value={preferences.neighbourhood}
          onChange={({ target }) => onChange({ neighbourhood: target.value })}
        />
      </Container>
    </>
  );
};
