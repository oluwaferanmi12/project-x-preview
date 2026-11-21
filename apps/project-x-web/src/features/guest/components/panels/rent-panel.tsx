import { useState } from "react";
import { Button, Container, Input, Text } from "@repo/ui";
import { CheckIcon } from "@repo/icons";
import type { AvailablePropertyFilters } from "../../guest.types";
import { FilterPanel } from "./filter-panel";

type RentFilters = Pick<AvailablePropertyFilters, "minRent" | "maxRent">;

// Keeps digits only, so "₦500,000" and "500000" both work.
const toAmount = (text: string) => {
  const digits = text.replace(/\D/g, "");
  return digits ? Number(digits) : undefined;
};

const formatAmount = (amount?: number) =>
  amount === undefined ? "" : amount.toLocaleString("en-NG");

export const RentPanel = ({
  value,
  onApply,
}: {
  value: RentFilters;
  onApply: (value: RentFilters) => void;
}) => {
  const [draft, setDraft] = useState(value);
  const rangeError =
    draft.minRent !== undefined &&
    draft.maxRent !== undefined &&
    draft.minRent > draft.maxRent
      ? "Maximum amount must be more than the minimum"
      : undefined;

  return (
    <FilterPanel>
      <Text variant="h5" tone="primary">
        Select rent range
      </Text>
      <Container className="mt-4 flex flex-col">
        <Input
          className="bg-background!"
          label=""
          inputMode="numeric"
          placeholder="Minimum Amount"
          value={formatAmount(draft.minRent)}
          onChange={({ target }) =>
            setDraft({ ...draft, minRent: toAmount(target.value) })
          }
        />
        <Input
          className="bg-background!"
          label=""
          inputMode="numeric"
          placeholder="Maximum Amount"
          value={formatAmount(draft.maxRent)}
          error={rangeError}
          onChange={({ target }) =>
            setDraft({ ...draft, maxRent: toAmount(target.value) })
          }
        />
      </Container>
      <Button
        rightIcon={<CheckIcon className="text-inverted" size={20} />}
        className="w-full"
        variant={rangeError ? "disabled" : "secondary"}
        disabled={!!rangeError}
        onClick={() => onApply(draft)}
      >
        Apply
      </Button>
    </FilterPanel>
  );
};
