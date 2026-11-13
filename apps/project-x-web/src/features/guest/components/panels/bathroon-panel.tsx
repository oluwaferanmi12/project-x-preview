import { useState } from "react";
import { Button, Container, Text } from "@repo/ui";
import { Check } from "@repo/icons";
import { FilterPanel } from "./filter-panel";
import { CountOptions } from "./count-options";

type BathroomFilters = { bathroomCounts: number[]; toiletCounts: number[] };

export const BathroomPanel = ({
  value,
  onApply,
}: {
  value: BathroomFilters;
  onApply: (value: BathroomFilters) => void;
}) => {
  const [draft, setDraft] = useState(value);

  return (
    <FilterPanel size="large">
      <Text variant="h5" tone="primary" className="mb-4">
        Select number of bathrooms
      </Text>
      <CountOptions
        value={draft.bathroomCounts}
        onChange={(bathroomCounts) => setDraft({ ...draft, bathroomCounts })}
      />
      <Text variant="h5" tone="primary" className="mt-6 mb-4">
        Select number of toilets
      </Text>
      <CountOptions
        value={draft.toiletCounts}
        onChange={(toiletCounts) => setDraft({ ...draft, toiletCounts })}
      />
      <Container className="mt-4">
        <Button
          variant="secondary"
          rightIcon={<Check size={20} className="text-inverted" />}
          className="w-full"
          onClick={() => onApply(draft)}
        >
          Apply
        </Button>
      </Container>
    </FilterPanel>
  );
};
