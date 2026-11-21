import { Checkbox, Text } from "@repo/ui";

/** A full-width checkbox tile used by the filter panels; the whole tile toggles. */
export const OptionCheckbox = ({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) => (
  <Checkbox
    checked={checked}
    onChange={onChange}
    className="w-full gap-3 rounded-lg bg-background px-3 py-3.5"
    label={
      <Text as="span" variant="action-label" tone="primary">
        {label}
      </Text>
    }
  />
);

/** Adds the value if it's missing, removes it if it's there. */
export const toggleValue = <T,>(values: T[], value: T) =>
  values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value];
