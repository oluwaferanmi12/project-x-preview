import { Button, Container, Text } from "@repo/ui";
import { RATING_SCALE } from "../../guest.constants";

type RatingScaleProps = {
  label: string;
  value?: number;
  onChange: (value: number) => void;
  error?: string;
};

/** A 1–5 score picker, one row of equal-width buttons. */
export const RatingScale = ({ label, value, onChange, error }: RatingScaleProps) => (
  <Container as="fieldset" className="m-0 min-w-0 border-0 p-0">
    <Text as="legend" variant="body-sm" tone="primary" className="mb-3 p-0">
      {label}
    </Text>
    <Container className="grid grid-cols-5 gap-3">
      {RATING_SCALE.map((score) => {
        const selected = value === score;
        return (
          <Button
            key={score}
            type="button"
            variant="surface"
            aria-pressed={selected}
            aria-label={`${label}: ${score} out of 5`}
            onClick={() => onChange(score)}
            className={`!rounded-xl border !py-2.5 ${selected ? "!border-s75 !bg-s50 !text-s300" : "border-line !text-secondary"}`}
          >
            {score}
          </Button>
        );
      })}
    </Container>
    {error ? (
      <Text variant="body-xs" tone="danger" className="mt-2">
        {error}
      </Text>
    ) : null}
  </Container>
);
