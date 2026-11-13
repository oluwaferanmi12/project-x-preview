import { useState } from "react";
import { Button, Container, Text } from "@repo/ui";
import { Check } from "@repo/icons";
import { FilterPanel } from "./filter-panel";
import { CountOptions } from "./count-options";

export const BedroomPanel = ({
  value,
  onApply,
}: {
  value: number[];
  onApply: (value: number[]) => void;
}) => {
  const [selected, setSelected] = useState(value);

  return (
    <FilterPanel size="large">
      <Container className="mb-4">
        <Text variant="h5" tone="primary">
          Select number of bedrooms
        </Text>
      </Container>
      <CountOptions value={selected} onChange={setSelected} />
      <Container className="mt-4">
        <Button
          variant="secondary"
          rightIcon={<Check size={20} className="text-inverted" />}
          className="w-full"
          onClick={() => onApply(selected)}
        >
          Apply
        </Button>
      </Container>
    </FilterPanel>
  );
};
