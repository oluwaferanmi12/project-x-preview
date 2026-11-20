import { Checkbox, Radio } from "@repo/ui";
import { ContentWrapper } from "@/features/home-owner/properties/components/nuggets/content-wrapper";

type OptionRowProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** "checkbox" for multi-select questions, "radio" for single-select. */
  type?: "checkbox" | "radio";
  name?: string;
};

// The control's own <label> spans the row, so the whole row is clickable
// without a second click handler toggling it back.
export const OptionRow = ({
  label,
  checked,
  onChange,
  type = "checkbox",
  name,
}: OptionRowProps) => {
  const Control = type === "radio" ? Radio : Checkbox;
  return (
    <ContentWrapper>
      <Control
        name={name}
        checked={checked}
        onChange={onChange}
        label={label}
        className="w-full gap-3"
      />
    </ContentWrapper>
  );
};
