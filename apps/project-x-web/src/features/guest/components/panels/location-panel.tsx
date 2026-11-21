import { useState } from "react";
import { Button, Container, Input, Select, Text } from "@repo/ui";
import { CheckIcon } from "@repo/icons";
import {
  useGetLGA,
  useGetStates,
} from "@/features/general/hooks/general.hooks";
import type { AvailablePropertyFilters } from "../../guest.types";
import { FilterPanel } from "./filter-panel";

type LocationFilters = Pick<
  AvailablePropertyFilters,
  "stateId" | "lgaId" | "neighbourhood"
>;

export const LocationPanel = ({
  value,
  onApply,
}: {
  value: LocationFilters;
  onApply: (value: LocationFilters) => void;
}) => {
  // Edited here and only sent up on Apply.
  const [draft, setDraft] = useState(value);
  const { data: states, isLoading: isLoadingStates } = useGetStates();
  const { data: lgas, isFetching: isLoadingLGA } = useGetLGA(
    draft.stateId ?? "",
  );

  return (
    <FilterPanel>
      <Text variant="h5" tone="primary">
        Select a Location
      </Text>
      <Container className="mt-4 flex flex-col">
        <Select
          className="bg-background!"
          label=""
          loading={isLoadingStates}
          loadingText="Loading states..."
          searchable
          searchPlaceholder="Search state..."
          options={[
            { label: "Any state", value: "" },
            ...(states ?? []).map((state) => ({
              label: state.name,
              value: state.id,
            })),
          ]}
          value={draft.stateId ?? ""}
          // A new state makes the old LGA invalid.
          onChange={({ target }) =>
            setDraft({ ...draft, stateId: target.value, lgaId: undefined })
          }
        />
        <Select
          className="bg-background!"
          label=""
          disabled={!draft.stateId}
          loading={isLoadingLGA}
          loadingText="Loading local governments..."
          searchable
          searchPlaceholder="Search LGA..."
          options={[
            { label: "Any Local Government Area", value: "" },
            ...(lgas ?? []).map((lga) => ({ label: lga.name, value: lga.id })),
          ]}
          value={draft.lgaId ?? ""}
          onChange={({ target }) => setDraft({ ...draft, lgaId: target.value })}
        />
        <Input
          className="bg-background!"
          label=""
          placeholder="Area/Neighborhood"
          value={draft.neighbourhood ?? ""}
          onChange={({ target }) =>
            setDraft({ ...draft, neighbourhood: target.value })
          }
        />
      </Container>
      <Button
        rightIcon={<CheckIcon className="text-inverted" size={20} />}
        className="w-full"
        variant="secondary"
        onClick={() =>
          onApply({
            stateId: draft.stateId || undefined,
            lgaId: draft.lgaId || undefined,
            neighbourhood: draft.neighbourhood?.trim() || undefined,
          })
        }
      >
        Apply
      </Button>
    </FilterPanel>
  );
};
